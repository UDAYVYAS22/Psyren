/* ==========================================================================
   Insights Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { WeeklyInsight } from '../types';

interface InsightsState {
  weeklyInsights: WeeklyInsight[];
  lastGenerated: string | null;

  // Actions
  addInsight: (insight: WeeklyInsight) => void;
  getLatestInsight: () => WeeklyInsight | null;
  generateSummary: () => WeeklyInsight;
  clearInsights: () => void;
}

const initialState: InsightsState = {
  weeklyInsights: [],
  lastGenerated: null,
};

export const useInsightsStore = create<InsightsState>()(
  persist(
    (set, get) => ({
      ...initialState,

      addInsight: (insight) => {
        set((state) => ({
          weeklyInsights: [insight, ...state.weeklyInsights].slice(0, 52), // Keep last 52 weeks
          lastGenerated: insight.generatedAt,
        }));
      },

      getLatestInsight: () => {
        return get().weeklyInsights[0] || null;
      },

      generateSummary: (): WeeklyInsight => {
        // This would generate a summary from other stores
        // For now, return a mock summary
        const summary: WeeklyInsight = {
          weekStart: new Date().toISOString().split('T')[0],
          summary: 'You had a great week! You stayed hydrated and completed your workouts.',
          highlights: [
            {
              type: 'achievement',
              title: 'Hydration Hero',
              description: 'You hit your water goal 6 out of 7 days!',
              metric: 'water',
              value: 6,
            },
            {
              type: 'improvement',
              title: 'Consistent Workouts',
              description: 'You worked out 4 times this week.',
              metric: 'workout',
              value: 4,
            },
          ],
          suggestions: [
            {
              id: 'suggest-protein',
              type: 'food',
              title: 'Increase Protein Intake',
              description: 'Try to get 20-30g of protein per meal for better muscle recovery.',
              actionText: 'View protein foods',
              actionUrl: '/food?category=protein',
              priority: 'high',
            },
            {
              id: 'suggest-sleep',
              type: 'sleep',
              title: 'Improve Sleep Schedule',
              description: 'Try to go to bed and wake up at the same time every day.',
              actionText: 'Set sleep reminder',
              actionUrl: '/settings/reminders',
              priority: 'medium',
            },
          ],
          generatedAt: new Date().toISOString(),
        };

        get().addInsight(summary);
        return summary;
      },

      clearInsights: () => {
        set({ weeklyInsights: [], lastGenerated: null });
      },
    }),
    {
      name: 'psyren-insights',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

// Selectors
export const selectWeeklyInsights = (state: { weeklyInsights: any[] }) => state.weeklyInsights;
export const selectLatestInsight = (state: { weeklyInsights: any[] }) => state.weeklyInsights[0] || null;