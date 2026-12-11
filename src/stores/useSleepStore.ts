/* ==========================================================================
   Sleep Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { SleepLog, SleepSummary } from '../types';

interface SleepState {
  logs: SleepLog[];
  goalHours: number;

  // Actions
  addLog: (log: Omit<SleepLog, 'id' | 'loggedAt' | 'durationMinutes'>) => SleepLog;
  updateLog: (id: string, updates: Partial<SleepLog>) => void;
  deleteLog: (id: string) => void;
  getLogsByDate: (date: string) => SleepLog[];
  getDailySummary: (date: string) => SleepSummary | null;
  getLogsByDateRange: (start: string, end: string) => SleepLog[];
  setGoalHours: (hours: number) => void;
  clearLogsByDate: (date: string) => void;
  importLogs: (logs: SleepLog[]) => void;
  exportLogs: () => SleepLog[];
  reset: () => void;
}

const initialState: Omit<SleepState, keyof SleepState & keyof {
  addLog: any; updateLog: any; deleteLog: any; getLogsByDate: any;
  getDailySummary: any; getLogsByDateRange: any; setGoalHours: any;
  clearLogsByDate: any; importLogs: any; exportLogs: any; reset: any;
}> = {
  logs: [],
  goalHours: 8,
};

export const useSleepStore = create<SleepState>()(
  persist(
    (set, get) => ({
      ...initialState,

      addLog: (logData) => {
        const bedtime = new Date(`${logData.date}T${logData.bedtime}`);
        const wakeTime = new Date(`${logData.date}T${logData.wakeTime}`);

        // Handle overnight sleep (bedtime > wakeTime)
        if (wakeTime <= bedtime) {
          wakeTime.setDate(wakeTime.getDate() + 1);
        }

        const durationMinutes = Math.round((wakeTime.getTime() - bedtime.getTime()) / 60000);

        const newLog: SleepLog = {
          ...logData,
          id: crypto.randomUUID(),
          durationMinutes,
          loggedAt: new Date().toISOString(),
        };

        set((state) => ({
          logs: [newLog, ...state.logs],
        }));

        return newLog;
      },

      updateLog: (id, updates) => {
        let updatedLog = updates as Partial<SleepLog> & { bedtime?: string; wakeTime?: string };

        // Recalculate duration if bedtime or wakeTime changed
        if (updates.bedtime || updates.wakeTime) {
          const existing = get().logs.find(l => l.id === id);
          if (existing) {
            const bedtime = new Date(`${existing.date}T${updates.bedtime || existing.bedtime}`);
            const wakeTime = new Date(`${existing.date}T${updates.wakeTime || existing.wakeTime}`);

            if (wakeTime <= bedtime) {
              wakeTime.setDate(wakeTime.getDate() + 1);
            }

            updatedLog = {
              ...updates,
              durationMinutes: Math.round((wakeTime.getTime() - bedtime.getTime()) / 60000),
            };
          }
        }

        set((state) => ({
          logs: state.logs.map((log) =>
            log.id === id ? { ...log, ...updatedLog } : log
          ),
        }));
      },

      deleteLog: (id) => {
        set((state) => ({
          logs: state.logs.filter((log) => log.id !== id),
        }));
      },

      getLogsByDate: (date: string) => {
        return get().logs.filter((log) => log.date === date);
      },

      getDailySummary: (date: string): SleepSummary | null => {
        const log = get().logs.find(l => l.date === date);
        if (!log) return null;

        const durationHours = log.durationMinutes / 60;
        const goalHours = get().goalHours;
        const debtHours = Math.max(0, goalHours - durationHours);

        // Determine quality label
        const qualityLabels: Record<'poor' | 'okay' | 'good', string> = {
          poor: 'Poor',
          okay: 'Okay',
          good: 'Good',
        };

        return {
          date,
          durationHours: Math.round(durationHours * 10) / 10,
          quality: log.quality,
          bedtime: log.bedtime,
          wakeTime: log.wakeTime,
          goalHours,
          debtHours,
        };
      },

      getLogsByDateRange: (start: string, end: string) => {
        return get().logs.filter((log) => log.date >= start && log.date <= end);
      },

      setGoalHours: (hours: number) => {
        set({ goalHours: Math.max(4, Math.min(12, hours)) });
      },

      clearLogsByDate: (date: string) => {
        set((state) => ({
          logs: state.logs.filter((log) => log.date !== date),
        }));
      },

      importLogs: (logs) => {
        set((state) => ({ logs: [...logs, ...state.logs] }));
      },

      exportLogs: () => {
        return [...get().logs].sort((a, b) => b.date.localeCompare(a.date));
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'psyren-sleep',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectSleepLogs = (state: SleepState) => state.logs;
export const selectSleepGoalHours = (state: SleepState) => state.goalHours;

// ============================================================================
// Computed Selectors
// ============================================================================

export const selectLastNightSleep = (state: SleepState): SleepSummary | null => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const dateStr = yesterday.toISOString().split('T')[0];
  return get().getDailySummary(dateStr);
};

export const selectSleepAverage = (state: SleepState, days = 7): number => {
  const logs = get().getLogsByDateRange(
    new Date(Date.now() - days * 86400000).toISOString().split('T')[0],
    new Date().toISOString().split('T')[0]
  );
  if (logs.length === 0) return 0;
  return logs.reduce((sum, log) => sum + log.durationMinutes, 0) / logs.length / 60;
};

export const selectSleepQualityDistribution = (state: SleepState, days = 7) => {
  const logs = get().getLogsByDateRange(
    new Date(Date.now() - days * 86400000).toISOString().split('T')[0],
    new Date().toISOString().split('T')[0]
  );
  const dist = { poor: 0, okay: 0, good: 0 };
  logs.forEach(log => dist[log.quality]++);
  return dist;
};

export const selectSleepStreak = (state: SleepState): number => {
  const logs = [...state.logs].sort((a, b) => b.date.localeCompare(a.date));
  if (logs.length === 0) return 0;

  let streak = 0;
  let currentDate = new Date();
  currentDate.setDate(currentDate.getDate() - 1); // Start from yesterday

  for (const log of logs) {
    const logDate = new Date(log.date);
    const diffDays = Math.floor((currentDate.getTime() - logDate.getTime()) / 86400000);

    if (diffDays === 0 || diffDays === streak + 1) {
      streak++;
      currentDate = logDate;
    } else {
      break;
    }
  }

  return streak;
};

// ============================================================================
// Helpers
// ============================================================================

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function getSleepQualityColor(quality: 'poor' | 'okay' | 'good'): string {
  switch (quality) {
    case 'good': return '#10B981';
    case 'okay': return '#F59E0B';
    case 'poor': return '#EF4444';
  }
}

export function getSleepQualityEmoji(quality: 'poor' | 'okay' | 'good'): string {
  switch (quality) {
    case 'good': return '😴';
    case 'okay': return '😐';
    case 'poor': return '😫';
  }
}