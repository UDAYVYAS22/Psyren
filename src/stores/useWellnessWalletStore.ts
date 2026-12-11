/* ==========================================================================
   Wellness Wallet Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { SpendEntry, MonthlyBudget, WellnessWalletSummary, SpendCategory } from '../types';
import { SPEND_CATEGORIES } from '../data/constants';

interface WellnessWalletState {
  entries: SpendEntry[];
  monthlyBudgets: MonthlyBudget[];

  // Actions
  addEntry: (entry: Omit<SpendEntry, 'id' | 'loggedAt'>) => SpendEntry;
  updateEntry: (id: string, updates: Partial<SpendEntry>) => void;
  deleteEntry: (id: string) => void;
  getEntriesByDate: (date: string) => SpendEntry[];
  getEntriesByMonth: (month: string) => SpendEntry[];
  getEntriesByCategory: (category: SpendCategory, month?: string) => SpendEntry[];
  setMonthlyBudget: (month: string, totalBudget: number, categories?: Partial<Record<SpendCategory, number>>) => void;
  getMonthlyBudget: (month: string) => MonthlyBudget | null;
  getCurrentMonthBudget: () => MonthlyBudget;
  getSummary: () => WellnessWalletSummary;
  clearEntriesByMonth: (month: string) => void;
  importEntries: (entries: SpendEntry[]) => void;
  exportEntries: () => SpendEntry[];
  reset: () => void;
}

const initialState: Omit<WellnessWalletState, keyof WellnessWalletState & keyof {
  addEntry: any; updateEntry: any; deleteEntry: any; getEntriesByDate: any;
  getEntriesByMonth: any; getEntriesByCategory: any; setMonthlyBudget: any;
  getMonthlyBudget: any; getCurrentMonthBudget: any; getSummary: any;
  clearEntriesByMonth: any; importEntries: any; exportEntries: any; reset: any;
}> = {
  entries: [],
  monthlyBudgets: [],
};

export const useWellnessWalletStore = create<WellnessWalletState>()(
  persist(
    (set, get) => ({
      ...initialState,

      addEntry: (entryData) => {
        const newEntry: SpendEntry = {
          ...entryData,
          id: crypto.randomUUID(),
          loggedAt: new Date().toISOString(),
        };

        set((state) => ({
          entries: [newEntry, ...state.entries],
        }));

        return newEntry;
      },

      updateEntry: (id, updates) => {
        set((state) => ({
          entries: state.entries.map((entry) =>
            entry.id === id ? { ...entry, ...updates } : entry
          ),
        }));
      },

      deleteEntry: (id) => {
        set((state) => ({
          entries: state.entries.filter((entry) => entry.id !== id),
        }));
      },

      getEntriesByDate: (date: string) => {
        return get().entries.filter((entry) => entry.date === date);
      },

      getEntriesByMonth: (month: string) => {
        return get().entries.filter((entry) => entry.date.startsWith(month));
      },

      getEntriesByCategory: (category: SpendCategory, month?: string) => {
        let entries = get().entries.filter((entry) => entry.category === category);
        if (month) {
          entries = entries.filter((entry) => entry.date.startsWith(month));
        }
        return entries;
      },

      setMonthlyBudget: (month, totalBudget, categories) => {
        const existingIndex = get().monthlyBudgets.findIndex(b => b.month === month);
        const monthEntries = get().getEntriesByMonth(month);
        const spent = monthEntries.reduce((sum, e) => sum + e.amount, 0);

        const categoryBudgets = categories || {
          groceries: 0,
          gym: 0,
          supplements: 0,
          medical: 0,
          other: 0,
        };

        const categorySpent: Record<SpendCategory, { budget: number; spent: number }> = {
          groceries: { budget: categoryBudgets.groceries || 0, spent: 0 },
          gym: { budget: categoryBudgets.gym || 0, spent: 0 },
          supplements: { budget: categoryBudgets.supplements || 0, spent: 0 },
          medical: { budget: categoryBudgets.medical || 0, spent: 0 },
          other: { budget: categoryBudgets.other || 0, spent: 0 },
        };

        monthEntries.forEach(entry => {
          if (categorySpent[entry.category]) {
            categorySpent[entry.category].spent += entry.amount;
          }
        });

        const newBudget: MonthlyBudget = {
          month,
          totalBudget,
          spent,
          remaining: totalBudget - spent,
          categories: categorySpent,
        };

        set((state) => {
          const budgets = [...state.monthlyBudgets];
          if (existingIndex >= 0) {
            budgets[existingIndex] = newBudget;
          } else {
            budgets.push(newBudget);
          }
          return { monthlyBudgets: budgets };
        });
      },

      getMonthlyBudget: (month: string) => {
        return get().monthlyBudgets.find(b => b.month === month) || null;
      },

      getCurrentMonthBudget: (): MonthlyBudget => {
        const currentMonth = new Date().toISOString().split('T')[0].substring(0, 7);
        let budget = get().getMonthlyBudget(currentMonth);

        if (!budget) {
          // Auto-create with zero budget
          const monthEntries = get().getEntriesByMonth(currentMonth);
          const spent = monthEntries.reduce((sum, e) => sum + e.amount, 0);
          budget = {
            month: currentMonth,
            totalBudget: 0,
            spent,
            remaining: -spent,
            categories: {
              groceries: { budget: 0, spent: 0 },
              gym: { budget: 0, spent: 0 },
              supplements: { budget: 0, spent: 0 },
              medical: { budget: 0, spent: 0 },
              other: { budget: 0, spent: 0 },
            },
          };
          monthEntries.forEach(entry => {
            if (budget!.categories[entry.category]) {
              budget!.categories[entry.category].spent += entry.amount;
            }
          });
        }

        return budget;
      },

      getSummary: (): WellnessWalletSummary => {
        const currentMonth = get().getCurrentMonthBudget();
        const previousMonths = get().monthlyBudgets
          .filter(b => b.month !== currentMonth.month)
          .sort((a, b) => b.month.localeCompare(a.month));

        const allEntries = get().entries;
        const totalSpent = allEntries.reduce((sum, e) => sum + e.amount, 0);
        const monthsWithData = new Set(allEntries.map(e => e.date.substring(0, 7))).size;
        const averageMonthly = monthsWithData > 0 ? totalSpent / monthsWithData : 0;

        // Top category
        const categoryTotals: Record<SpendCategory, number> = {
          groceries: 0,
          gym: 0,
          supplements: 0,
          medical: 0,
          other: 0,
        };
        allEntries.forEach(e => categoryTotals[e.category] += e.amount);
        const topCategory = Object.entries(categoryTotals)
          .sort((a, b) => b[1] - a[1])[0]?.[0] as SpendCategory || 'groceries';

        return {
          currentMonth,
          previousMonths,
          totalSpent,
          averageMonthly: Math.round(averageMonthly),
          topCategory,
        };
      },

      clearEntriesByMonth: (month: string) => {
        set((state) => ({
          entries: state.entries.filter(entry => !entry.date.startsWith(month)),
        }));
      },

      importEntries: (entries) => {
        set((state) => ({ entries: [...entries, ...state.entries] }));
      },

      exportEntries: () => {
        return [...get().entries].sort((a, b) => b.date.localeCompare(a.date));
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'psyren-wellness-wallet',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectWalletEntries = (state: WellnessWalletState) => state.entries;
export const selectMonthlyBudgets = (state: WellnessWalletState) => state.monthlyBudgets;

// ============================================================================
// Computed Selectors
// ============================================================================

export const selectCurrentMonthSpending = (state: WellnessWalletState) => {
  const currentMonth = new Date().toISOString().split('T')[0].substring(0, 7);
  return get().getEntriesByMonth(currentMonth);
};

export const selectCategorySpending = (state: WellnessWalletState, category: SpendCategory, month?: string) => {
  const entries = get().getEntriesByCategory(category, month);
  return entries.reduce((sum, e) => sum + e.amount, 0);
};

export const selectBudgetProgress = (state: WellnessWalletState, month?: string): number => {
  const budget = month ? get().getMonthlyBudget(month) : get().getCurrentMonthBudget();
  if (!budget || budget.totalBudget === 0) return 0;
  return Math.min(100, (budget.spent / budget.totalBudget) * 100);
};

// ============================================================================
// Helpers
// ============================================================================

export function formatCurrency(amount: number, currency = 'INR'): string {
  // Amount is in paise (for INR) or cents (for USD)
  const major = amount / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(major);
}

export function getCategoryInfo(category: SpendCategory) {
  return SPEND_CATEGORIES.find(c => c.id === category);
}

export function getCategoryColor(category: SpendCategory): string {
  return getCategoryInfo(category)?.color || '#6B7280';
}

export function getCategoryIcon(category: SpendCategory): string {
  return getCategoryInfo(category)?.icon || 'more-horizontal';
}