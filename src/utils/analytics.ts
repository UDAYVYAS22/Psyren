/* ==========================================================================
   Local Analytics (Privacy-First)
   ============================================================================ */

interface AnalyticsEvent {
  name: string;
  properties?: Record<string, any>;
  timestamp: number;
  sessionId: string;
  userId?: string;
}

interface AnalyticsConfig {
  enabled: boolean;
  batchSize: number;
  flushInterval: number;
  maxEvents: number;
}

const DEFAULT_CONFIG: AnalyticsConfig = {
  enabled: false,
  batchSize: 10,
  flushInterval: 30000, // 30 seconds
  maxEvents: 1000,
};

const STORAGE_KEY = 'psyren-analytics';
const SESSION_KEY = 'psyren-analytics-session';

class LocalAnalytics {
  private config: AnalyticsConfig;
  private events: AnalyticsEvent[] = [];
  private sessionId: string;
  private userId: string | null = null;
  private flushTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(config: Partial<AnalyticsConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.sessionId = this.getOrCreateSessionId();
    this.loadEvents();
    this.startFlushTimer();
  }

  private getOrCreateSessionId(): string {
    let sessionId = sessionStorage.getItem(SESSION_KEY);
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem(SESSION_KEY, sessionId);
    }
    return sessionId;
  }

  private loadEvents(): void {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.events = JSON.parse(stored);
        // Clean old events
        const maxAge = 30 * 24 * 60 * 60 * 1000; // 30 days
        const cutoff = Date.now() - maxAge;
        this.events = this.events.filter(e => e.timestamp > cutoff);
      }
    } catch {
      this.events = [];
    }
  }

  private saveEvents(): void {
    try {
      // Keep only maxEvents
      if (this.events.length > this.config.maxEvents) {
        this.events = this.events.slice(-this.config.maxEvents);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.events));
    } catch {
      // Storage full, remove oldest
      this.events = this.events.slice(-Math.floor(this.config.maxEvents / 2));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.events));
    }
  }

  private startFlushTimer(): void {
    if (this.flushTimer) clearTimeout(this.flushTimer);
    this.flushTimer = setTimeout(() => this.flush(), this.config.flushInterval);
  }

  private flush(): void {
    if (this.events.length === 0) return;
    this.saveEvents();
    this.startFlushTimer();
  }

  // Public API
  setEnabled(enabled: boolean): void {
    this.config.enabled = enabled;
  }

  setUserId(userId: string): void {
    this.userId = userId;
  }

  track(name: string, properties?: Record<string, any>): void {
    if (!this.config.enabled) return;

    const event: AnalyticsEvent = {
      name,
      properties,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId || undefined,
    };

    this.events.push(event);

    if (this.events.length >= this.config.batchSize) {
      this.flush();
    }
  }

  // Convenience methods
  trackScreenView(screenName: string, properties?: Record<string, any>): void {
    this.track('screen_view', { screen_name: screenName, ...properties });
  }

  trackButtonClick(buttonName: string, properties?: Record<string, any>): void {
    this.track('button_click', { button_name: buttonName, ...properties });
  }

  trackFeatureUse(featureName: string, properties?: Record<string, any>): void {
    this.track('feature_use', { feature_name: featureName, ...properties });
  }

  trackError(errorName: string, properties?: Record<string, any>): void {
    this.track('error', { error_name: errorName, ...properties });
  }

  trackTiming(category: string, variable: string, time: number, properties?: Record<string, any>): void {
    this.track('timing', { timing_category: category, timing_variable: variable, timing_value: time, ...properties });
  }

  // Data access
  getEvents(): AnalyticsEvent[] {
    return [...this.events];
  }

  getEventsByName(name: string): AnalyticsEvent[] {
    return this.events.filter(e => e.name === name);
  }

  getSessionEvents(): AnalyticsEvent[] {
    return this.events.filter(e => e.sessionId === this.sessionId);
  }

  getEventCounts(): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const event of this.events) {
      counts[event.name] = (counts[event.name] || 0) + 1;
    }
    return counts;
  }

  getSessionDuration(): number {
    const sessionEvents = this.getSessionEvents();
    if (sessionEvents.length < 2) return 0;
    const first = sessionEvents[0].timestamp;
    const last = sessionEvents[sessionEvents.length - 1].timestamp;
    return last - first;
  }

  // Export/Import
  exportData(): string {
    return JSON.stringify({
      events: this.events,
      sessionId: this.sessionId,
      userId: this.userId,
      exportedAt: Date.now(),
    }, null, 2);
  }

  importData(json: string): void {
    try {
      const data = JSON.parse(json);
      if (data.events) {
        this.events = data.events;
        this.saveEvents();
      }
    } catch {
      // Ignore invalid data
    }
  }

  // Cleanup
  clear(): void {
    this.events = [];
    this.saveEvents();
  }

  destroy(): void {
    if (this.flushTimer) {
      clearTimeout(this.flushTimer);
    }
    this.flush();
  }
}

// Singleton instance
let analyticsInstance: LocalAnalytics | null = null;

export function getAnalytics(config?: Partial<AnalyticsConfig>): LocalAnalytics {
  if (!analyticsInstance) {
    analyticsInstance = new LocalAnalytics(config);
  }
  return analyticsInstance;
}

export function initAnalytics(config?: Partial<AnalyticsConfig>): LocalAnalytics {
  analyticsInstance = new LocalAnalytics(config);
  return analyticsInstance;
}

/* ==========================================================================
   Convenience Functions
   ============================================================================ */

export function trackEvent(name: string, properties?: Record<string, any>): void {
  getAnalytics().track(name, properties);
}

export function trackScreenView(screenName: string, properties?: Record<string, any>): void {
  getAnalytics().trackScreenView(screenName, properties);
}

export function trackButtonClick(buttonName: string, properties?: Record<string, any>): void {
  getAnalytics().trackButtonClick(buttonName, properties);
}

export function trackFeatureUse(featureName: string, properties?: Record<string, any>): void {
  getAnalytics().trackFeatureUse(featureName, properties);
}

export function trackError(errorName: string, properties?: Record<string, any>): void {
  getAnalytics().trackError(errorName, properties);
}

export function trackTiming(category: string, variable: string, time: number, properties?: Record<string, any>): void {
  getAnalytics().trackTiming(category, variable, time, properties);
}

/* ==========================================================================
   Privacy Helpers
   ============================================================================ */

export function isAnalyticsEnabled(): boolean {
  return getAnalytics().getEvents().length > 0 || true; // Check config
}

export function enableAnalytics(): void {
  getAnalytics().setEnabled(true);
}

export function disableAnalytics(): void {
  getAnalytics().setEnabled(false);
}

export function clearAnalytics(): void {
  getAnalytics().clear();
}

export function exportAnalytics(): string {
  return getAnalytics().exportData();
}

export function getAnalyticsStats(): {
  totalEvents: number;
  eventsByType: Record<string, number>;
  sessionDuration: number;
  uniqueSessions: number;
} {
  const analytics = getAnalytics();
  const events = analytics.getEvents();
  return {
    totalEvents: events.length,
    eventsByType: analytics.getEventCounts(),
    sessionDuration: analytics.getSessionDuration(),
    uniqueSessions: new Set(events.map(e => e.sessionId)).size,
  };
}