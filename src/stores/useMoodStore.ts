/* ==========================================================================
   Mood Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { MoodLog, MoodSummary } from '../types';
import { MOOD_VALUES } from '../data/constants';

interface MoodState {
  logs: MoodLog[];

  // Actions
  addLog: (log: Omit<MoodLog, 'id' | 'loggedAt'>) => MoodLog;
  updateLog: (id: string, updates: Partial<MoodLog>) => void;
  deleteLog: (id: string) => void;
  getLogByDate: (date: string) => MoodLog | null;
  getLogsByDateRange: (start: string, end: string) => MoodLog[];
  getDailySummary: (date: string) => MoodSummary | null;
  clearLogsByDate: (date: string) => void;
  importLogs: (logs: MoodLog[]) => void;
  exportLogs: () => MoodLog[];
  reset: () => void;
}

const initialState: Omit<MoodState, keyof MoodState & keyof {
  addLog: any; updateLog: any; deleteLog: any; getLogByDate: any;
  getLogsByDateRange: any; getDailySummary: any; clearLogsByDate: any;
  importLogs: any; exportLogs: any; reset: any;
}> = {
  logs: [],
};

export const useMoodStore = create<MoodState>()(
  persist(
    (set, get) => ({
      ...initialState,

      addLog: (logData) => {
        const newLog: MoodLog = {
          ...logData,
          id: crypto.randomUUID(),
          loggedAt: new Date().toISOString(),
        };

        set((state) => ({
          logs: [newLog, ...state.logs],
        }));

        return newLog;
      },

      updateLog: (id, updates) => {
        set((state) => ({
          logs: state.logs.map((log) =>
            log.id === id ? { ...log, ...updates } : log
          ),
        }));
      },

      deleteLog: (id) => {
        set((state) => ({
          logs: state.logs.filter((log) => log.id !== id),
        }));
      },

      getLogByDate: (date: string) => {
        return get().logs.find((log) => log.date === date) || null;
      },

      getLogsByDateRange: (start: string, end: string) => {
        return get().logs.filter((log) => log.date >= start && log.date <= end);
      },

      getDailySummary: (date: string): MoodSummary | null => {
        const log = get().getLogByDate(date);
        if (!log) return null;

        const moodInfo = MOOD_VALUES.find(m => m.value === log.value);

        return {
          date,
          value: log.value,
          label: moodInfo?.label || '',
          note: log.note,
        };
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
      name: 'psyren-mood',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectMoodLogs = (state: MoodState) => state.logs;

// ============================================================================
// Computed Selectors
// ============================================================================

export const selectTodayMood = (state: MoodState): MoodSummary | null => {
  const today = new Date().toISOString().split('T')[0];
  return get().getDailySummary(today);
};

export const selectMoodAverage = (state: MoodState, days = 7): number => {
  const logs = get().getLogsByDateRange(
    new Date(Date.now() - days * 86400000).toISOString().split('T')[0],
    new Date().toISOString().split('T')[0]
  );
  if (logs.length === 0) return 3;
  return logs.reduce((sum, log) => sum + log.value, 0) / logs.length;
};

export const selectMoodTrend = (state: MoodState, days = 14): 'up' | 'down' | 'stable' => {
  const logs = get().getLogsByDateRange(
    new Date(Date.now() - days * 86400000).toISOString().split('T')[0],
    new Date().toISOString().split('T')[0]
  );
  if (logs.length < 4) return 'stable';

  const sorted = logs.sort((a, b) => a.date.localeCompare(b.date));
  const midpoint = Math.floor(sorted.length / 2);
  const firstHalf = sorted.slice(0, midpoint);
  const secondHalf = sorted.slice(midpoint);

  const firstAvg = firstHalf.reduce((sum, log) => sum + log.value, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((sum, log) => sum + log.value, 0) / secondHalf.length;

  const diff = secondAvg - firstAvg;
  if (diff > 0.3) return 'up';
  if (diff < -0.3) return 'down';
  return 'stable';
};

export const selectMoodStreak = (state: MoodState): number => {
  const logs = [...state.logs].sort((a, b) => b.date.localeCompare(a.date));
  if (logs.length === 0) return 0;

  let streak = 0;
  let currentDate = new Date();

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

export const selectMoodDistribution = (state: MoodState, days = 30) => {
  const logs = get().getLogsByDateRange(
    new Date(Date.now() - days * 86400000).toISOString().split('T')[0],
    new Date().toISOString().split('T')[0]
  );
  const dist: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  logs.forEach(log => dist[log.value]++);
  return dist;
};

// ============================================================================
// Helpers
// ============================================================================

export function getMoodLabel(value: number, language: 'en' | 'hi' | 'or' = 'en'): string {
  const mood = MOOD_VALUES.find(m => m.value === value);
  if (!mood) return '';
  if (language === 'hi') return mood.labelHi;
  if (language === 'or') return mood.labelOr;
  return mood.label;
}

export function getMoodEmoji(value: number): string {
  const mood = MOOD_VALUES.find(m => m.value === value);
  return mood?.emoji || '😐';
}

export function getMoodColor(value: number): string {
  const mood = MOOD_VALUES.find(m => m.value === value);
  return mood?.color || '#F59E0B';
}