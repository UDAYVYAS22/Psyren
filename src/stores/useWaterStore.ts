/* ==========================================================================
   Water Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { WaterLog, WaterReminder, DailyWaterSummary } from '../types';
import { WATER_GLASS_SIZES } from '../data/constants';

interface WaterState {
  logs: WaterLog[];
  goalMl: number;
  reminders: WaterReminder;
  customGlassSize: number; // ml

  // Actions
  addLog: (amount: number, source?: WaterLog['source']) => WaterLog;
  addCustomLog: (amount: number) => WaterLog;
  updateLog: (id: string, updates: Partial<WaterLog>) => void;
  deleteLog: (id: string) => void;
  getLogsByDate: (date: string) => WaterLog[];
  getDailySummary: (date: string) => DailyWaterSummary;
  setGoal: (goalMl: number) => void;
  setReminders: (reminders: Partial<WaterReminder>) => void;
  setCustomGlassSize: (ml: number) => void;
  clearLogsByDate: (date: string) => void;
  importLogs: (logs: WaterLog[]) => void;
  exportLogs: () => WaterLog[];
  reset: () => void;
}

const DEFAULT_REMINDERS: WaterReminder = {
  enabled: true,
  times: ['09:00', '12:00', '15:00', '18:00', '21:00'],
  startTime: '08:00',
  endTime: '22:00',
};

const initialState: Omit<WaterState, keyof WaterState & keyof {
  addLog: any; addCustomLog: any; updateLog: any; deleteLog: any;
  getLogsByDate: any; getDailySummary: any; setGoal: any;
  setReminders: any; setCustomGlassSize: any; clearLogsByDate: any;
  importLogs: any; exportLogs: any; reset: any;
}> = {
  logs: [],
  goalMl: 2500,
  reminders: DEFAULT_REMINDERS,
  customGlassSize: 250,
};

export const useWaterStore = create<WaterState>()(
  persist(
    (set, get) => ({
      ...initialState,

      addLog: (amount, source = 'quick-add') => {
        const now = new Date();
        const date = now.toISOString().split('T')[0];

        const newLog: WaterLog = {
          id: crypto.randomUUID(),
          amount,
          loggedAt: now.toISOString(),
          date,
          source,
        };

        set((state) => ({
          logs: [newLog, ...state.logs],
        }));

        return newLog;
      },

      addCustomLog: (amount) => {
        return get().addLog(amount, 'manual');
      },

      updateLog: (id, updates) => {
        set((state) => ({
          logs: state.logs.map((log) => (log.id === id ? { ...log, ...updates } : log)),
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

      getDailySummary: (date: string): DailyWaterSummary => {
        const dayLogs = get().getLogsByDate(date);
        const totalMl = dayLogs.reduce((sum, log) => sum + log.amount, 0);
        const goalMl = get().goalMl;
        const remainingMl = Math.max(0, goalMl - totalMl);
        const percentage = Math.min(100, Math.round((totalMl / goalMl) * 100));
        const glassesCount = Math.round(totalMl / 250);

        return {
          date,
          totalMl,
          goalMl,
          remainingMl,
          percentage,
          logs: dayLogs,
          glassesCount,
        };
      },

      setGoal: (goalMl: number) => {
        set({ goalMl: Math.max(500, Math.min(10000, goalMl)) });
      },

      setReminders: (reminders) => {
        set((state) => ({
          reminders: { ...state.reminders, ...reminders },
        }));
      },

      setCustomGlassSize: (ml: number) => {
        set({ customGlassSize: Math.max(50, Math.min(1000, ml)) });
      },

      clearLogsByDate: (date: string) => {
        set((state) => ({
          logs: state.logs.filter((log) => log.date !== date),
        }));
      },

      importLogs: (logs: WaterLog[]) => {
        set((state) => ({
          logs: [...logs, ...state.logs],
        }));
      },

      exportLogs: () => {
        return [...get().logs].sort((a, b) => b.loggedAt.localeCompare(a.loggedAt));
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'psyren-water',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectWaterLogs = (state: WaterState) => state.logs;
export const selectWaterGoal = (state: WaterState) => state.goalMl;
export const selectWaterReminders = (state: WaterState) => state.reminders;
export const selectCustomGlassSize = (state: WaterState) => state.customGlassSize;
export const selectStandardGlassSizes = () => WATER_GLASS_SIZES;

// ============================================================================
// Computed Selectors
// ============================================================================

export const selectTodaySummary = (state: WaterState): DailyWaterSummary => {
  const today = new Date().toISOString().split('T')[0];
  return get().getDailySummary(today);
};

export const selectWaterPercentage = (state: WaterState): number => {
  const today = new Date().toISOString().split('T')[0];
  return get().getDailySummary(today).percentage;
};

export const selectRemainingWater = (state: WaterState): number => {
  const today = new Date().toISOString().split('T')[0];
  return get().getDailySummary(today).remainingMl;
};

export const selectGlassesToday = (state: WaterState): number => {
  const today = new Date().toISOString().split('T')[0];
  return get().getDailySummary(today).glassesCount;
};

// ============================================================================
// Helper Functions
// ============================================================================

export function formatWaterAmount(ml: number, units: 'metric' | 'imperial' = 'metric'): string {
  if (units === 'imperial') {
    const oz = ml / 29.5735;
    if (oz >= 32) {
      return `${(oz / 32).toFixed(1)} qt`;
    }
    if (oz >= 16) {
      return `${(oz / 16).toFixed(1)} pt`;
    }
    if (oz >= 8) {
      return `${(oz / 8).toFixed(1)} cup`;
    }
    return `${oz.toFixed(1)} fl oz`;
  }
  if (ml >= 1000) {
    return `${(ml / 1000).toFixed(1)} L`;
  }
  return `${ml} ml`;
}

export function getWaterProgressColor(percentage: number): string {
  if (percentage >= 100) return '#10B981'; // success green
  if (percentage >= 75) return '#0D9488'; // teal
  if (percentage >= 50) return '#F97316'; // orange
  if (percentage >= 25) return '#F59E0B'; // amber
  return '#EF4444'; // red
}