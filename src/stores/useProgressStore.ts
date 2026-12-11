/* ==========================================================================
   Progress Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { WeightLog, BodyMeasurements, BMIResult, Streak, Badge, ProgressSummary, WeeklyChartData, MonthlyChartData } from '../types';
import { BADGES } from '../data/badges';

interface ProgressState {
  weightLogs: WeightLog[];
  measurements: BodyMeasurements[];
  badges: Badge[];
  streaks: Streak[];
  unlockedBadgeIds: string[];

  // Actions - Weight
  addWeightLog: (log: Omit<WeightLog, 'id' | 'loggedAt'>) => WeightLog;
  updateWeightLog: (id: string, updates: Partial<WeightLog>) => void;
  deleteWeightLog: (id: string) => void;
  getWeightLogs: () => WeightLog[];
  getLatestWeight: () => WeightLog | null;
  getWeightTrend: (days?: number) => 'up' | 'down' | 'stable';

  // Actions - Measurements
  addMeasurement: (measurement: BodyMeasurements) => void;
  getMeasurements: () => BodyMeasurements[];
  getLatestMeasurement: () => BodyMeasurements | null;

  // Actions - BMI
  calculateBMI: (weightKg: number, heightCm: number) => BMIResult;

  // Actions - Streaks
  updateStreak: (type: Streak['type'], current: number, lastActiveDate: string) => void;
  getStreak: (type: Streak['type']) => Streak | undefined;
  getAllStreaks: () => Streak[];

  // Actions - Badges
  unlockBadge: (badgeId: string) => boolean;
  getUnlockedBadges: () => Badge[];
  getLockedBadges: () => Badge[];
  checkBadgeProgress: () => void;

  // Actions - Charts
  getWeeklyChartData: (weeks?: number) => WeeklyChartData[];
  getMonthlyChartData: (months?: number) => MonthlyChartData[];

  // Actions - Summary
  getProgressSummary: (heightCm: number, startWeightKg: number, targetWeightKg: number) => ProgressSummary;

  // Bulk
  importWeightLogs: (logs: WeightLog[]) => void;
  exportWeightLogs: () => WeightLog[];
  reset: () => void;
}

const initialState: Omit<ProgressState, keyof ProgressState & keyof {
  addWeightLog: any; updateWeightLog: any; deleteWeightLog: any; getWeightLogs: any;
  getLatestWeight: any; getWeightTrend: any; addMeasurement: any; getMeasurements: any;
  getLatestMeasurement: any; calculateBMI: any; updateStreak: any; getStreak: any;
  getAllStreaks: any; unlockBadge: any; getUnlockedBadges: any; getLockedBadges: any;
  checkBadgeProgress: any; getWeeklyChartData: any; getMonthlyChartData: any;
  getProgressSummary: any; importWeightLogs: any; exportWeightLogs: any; reset: any;
}> = {
  weightLogs: [],
  measurements: [],
  badges: BADGES,
  streaks: [],
  unlockedBadgeIds: [],
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // ========================================================================
      // Weight Logs
      // ========================================================================

      addWeightLog: (logData) => {
        const newLog: WeightLog = {
          ...logData,
          id: crypto.randomUUID(),
          loggedAt: new Date().toISOString(),
        };

        set((state) => ({
          weightLogs: [newLog, ...state.weightLogs],
        }));

        return newLog;
      },

      updateWeightLog: (id, updates) => {
        set((state) => ({
          weightLogs: state.weightLogs.map((log) =>
            log.id === id ? { ...log, ...updates } : log
          ),
        }));
      },

      deleteWeightLog: (id) => {
        set((state) => ({
          weightLogs: state.weightLogs.filter((log) => log.id !== id),
        }));
      },

      getWeightLogs: () => {
        return [...get().weightLogs].sort((a, b) => b.date.localeCompare(a.date));
      },

      getLatestWeight: () => {
        const logs = get().weightLogs;
        if (logs.length === 0) return null;
        return logs.reduce((latest, log) =>
          log.date > latest.date ? log : latest
        );
      },

      getWeightTrend: (days = 7) => {
        const logs = get().weightLogs;
        if (logs.length < 2) return 'stable';

        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        const cutoff = cutoffDate.toISOString().split('T')[0];

        const recentLogs = logs
          .filter(l => l.date >= cutoff)
          .sort((a, b) => a.date.localeCompare(b.date));

        if (recentLogs.length < 2) return 'stable';

        const first = recentLogs[0].weight;
        const last = recentLogs[recentLogs.length - 1].weight;
        const diff = last - first;

        if (diff > 0.5) return 'up';
        if (diff < -0.5) return 'down';
        return 'stable';
      },

      // ========================================================================
      // Measurements
      // ========================================================================

      addMeasurement: (measurement) => {
        set((state) => ({
          measurements: [measurement, ...state.measurements].filter(
            (m, i, arr) => arr.findIndex(x => x.date === m.date) === i
          ),
        }));
      },

      getMeasurements: () => {
        return [...get().measurements].sort((a, b) => b.date.localeCompare(a.date));
      },

      getLatestMeasurement: () => {
        const measurements = get().measurements;
        if (measurements.length === 0) return null;
        return measurements.reduce((latest, m) =>
          m.date > latest.date ? m : latest
        );
      },

      // ========================================================================
      // BMI
      // ========================================================================

      calculateBMI: (weightKg: number, heightCm: number): BMIResult => {
        const heightM = heightCm / 100;
        const bmi = weightKg / (heightM * heightM);
        const bmiRounded = Math.round(bmi * 10) / 10;

        let category: BMIResult['category'] = 'normal';
        let label = 'Normal weight';
        let labelHi = 'सामान्य वजन';
        let labelOr = 'ସାଧାରଣ ଭାର';

        if (bmi < 18.5) {
          category = 'underweight';
          label = 'Underweight';
          labelHi = 'कम वजन';
          labelOr = 'କମ୍ ଭାର';
        } else if (bmi < 25) {
          category = 'normal';
          label = 'Normal weight';
          labelHi = 'सामान्य वजन';
          labelOr = 'ସାଧାରଣ ଭାର';
        } else if (bmi < 30) {
          category = 'overweight';
          label = 'Overweight';
          labelHi = 'अधिक वजन';
          labelOr = 'ଅଧିକ ଭାର';
        } else {
          category = 'obese';
          label = 'Obese';
          labelHi = 'मोटापा';
          labelOr = 'ସ୍ଥୂଲତା';
        }

        // Healthy weight range for height
        const healthyMin = Math.round(18.5 * heightM * heightM);
        const healthyMax = Math.round(24.9 * heightM * heightM);

        return {
          bmi: bmiRounded,
          category,
          label,
          labelHi,
          labelOr,
          healthyRange: { min: healthyMin, max: healthyMax },
        };
      },

      // ========================================================================
      // Streaks
      // ========================================================================

      updateStreak: (type, current, lastActiveDate) => {
        set((state) => {
          const existing = state.streaks.find(s => s.type === type);
          const longest = existing ? Math.max(existing.longest, current) : current;

          return {
            streaks: existing
              ? state.streaks.map(s =>
                  s.type === type ? { ...s, current, longest, lastActiveDate } : s
                )
              : [...state.streaks, { type, current, longest, lastActiveDate }],
          };
        });
      },

      getStreak: (type) => {
        return get().streaks.find(s => s.type === type);
      },

      getAllStreaks: () => {
        return [...get().streaks];
      },

      // ========================================================================
      // Badges
      // ========================================================================

      unlockBadge: (badgeId: string) => {
        const { unlockedBadgeIds } = get();
        if (unlockedBadgeIds.includes(badgeId)) return false;

        set({
          unlockedBadgeIds: [...unlockedBadgeIds, badgeId],
        });
        return true;
      },

      getUnlockedBadges: () => {
        return get().unlockedBadgeIds
          .map(id => get().badges.find(b => b.id === id))
          .filter((b): b is Badge => b !== undefined);
      },

      getLockedBadges: () => {
        const unlocked = new Set(get().unlockedBadgeIds);
        return get().badges.filter(b => !unlocked.has(b.id));
      },

      checkBadgeProgress: () => {
        // This would be called periodically or after actions
        // Implementation depends on other stores' data
        // For now, just a placeholder
      },

      // ========================================================================
      // Chart Data
      // ========================================================================

      getWeeklyChartData: (weeks = 12) => {
        const logs = get().weightLogs;
        const data: WeeklyChartData[] = [];

        for (let i = weeks - 1; i >= 0; i--) {
          const weekStart = new Date();
          weekStart.setDate(weekStart.getDate() - weekStart.getDay() - 7 * i);
          const weekStartStr = weekStart.toISOString().split('T')[0];

          const weekEnd = new Date(weekStart);
          weekEnd.setDate(weekEnd.getDate() + 6);
          const weekEndStr = weekEnd.toISOString().split('T')[0];

          const weekLogs = logs.filter(l => l.date >= weekStartStr && l.date <= weekEndStr);

          if (weekLogs.length > 0) {
            const avgWeight = weekLogs.reduce((sum, l) => sum + l.weight, 0) / weekLogs.length;
            data.push({
              weekStart: weekStartStr,
              avgCalories: 0, // Would come from food store
              avgWater: 0, // Would come from water store
              workoutCount: 0, // Would come from workout store
              avgSleep: 0, // Would come from sleep store
              weight: Math.round(avgWeight * 10) / 10,
            });
          }
        }

        return data;
      },

      getMonthlyChartData: (months = 6) => {
        const logs = get().weightLogs;
        const data: MonthlyChartData[] = [];

        for (let i = months - 1; i >= 0; i--) {
          const monthStart = new Date();
          monthStart.setMonth(monthStart.getMonth() - i);
          monthStart.setDate(1);
          const monthStr = monthStart.toISOString().split('T')[0].substring(0, 7);

          const monthEnd = new Date(monthStart);
          monthEnd.setMonth(monthEnd.getMonth() + 1);
          monthEnd.setDate(0);
          const monthEndStr = monthEnd.toISOString().split('T')[0];

          const monthLogs = logs.filter(l => l.date >= monthStr && l.date <= monthEndStr);

          if (monthLogs.length > 0) {
            const sorted = monthLogs.sort((a, b) => a.date.localeCompare(b.date));
            data.push({
              month: monthStr,
              avgCalories: 0,
              avgWater: 0,
              workoutCount: 0,
              avgSleep: 0,
              weightStart: sorted[0].weight,
              weightEnd: sorted[sorted.length - 1].weight,
              weightChange: Math.round((sorted[sorted.length - 1].weight - sorted[0].weight) * 10) / 10,
            });
          }
        }

        return data;
      },

      // ========================================================================
      // Summary
      // ========================================================================

      getProgressSummary: (heightCm: number, startWeightKg: number, targetWeightKg: number): ProgressSummary => {
        const latestWeight = get().getLatestWeight();
        const currentWeight = latestWeight?.weight || startWeightKg;
        const bmi = get().calculateBMI(currentWeight, heightCm);
        const change = currentWeight - startWeightKg;
        const changePercent = ((change / startWeightKg) * 100);
        const trend = get().getWeightTrend();

        return {
          weight: {
            current: currentWeight,
            start: startWeightKg,
            target: targetWeightKg,
            change: Math.round(change * 10) / 10,
            changePercent: Math.round(changePercent * 10) / 10,
            trend,
          },
          bmi,
          streaks: get().getAllStreaks(),
          badges: get().getUnlockedBadges(),
          weeklyCharts: get().getWeeklyChartData(),
          monthlyCharts: get().getMonthlyChartData(),
        };
      },

      // ========================================================================
      // Bulk
      // ========================================================================

      importWeightLogs: (logs) => {
        set((state) => ({ weightLogs: [...logs, ...state.weightLogs] }));
      },

      exportWeightLogs: () => {
        return [...get().weightLogs].sort((a, b) => b.date.localeCompare(a.date));
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'psyren-progress',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectWeightLogs = (state: ProgressState) => state.weightLogs;
export const selectMeasurements = (state: ProgressState) => state.measurements;
export const selectBadges = (state: ProgressState) => state.badges;
export const selectStreaks = (state: ProgressState) => state.streaks;
export const selectUnlockedBadgeIds = (state: ProgressState) => state.unlockedBadgeIds;