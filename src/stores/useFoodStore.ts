/* ==========================================================================
   Food Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { LoggedFoodItem, FoodItem, MealType, DailyNutritionSummary } from '../types';
import { FOOD_DATABASE, searchFood, getFoodById } from '../data/foodDatabase';
import { MEAL_TYPES } from '../data/constants';

interface FoodState {
  // Logs
  logs: LoggedFoodItem[];
  // Favorites & Recent
  favoriteIds: string[];
  recentIds: string[];
  // Search
  searchQuery: string;
  searchResults: FoodItem[];
  selectedCategory: string | null;

  // Actions - Logs
  addLog: (log: Omit<LoggedFoodItem, 'id' | 'loggedAt'>) => LoggedFoodItem;
  updateLog: (id: string, updates: Partial<LoggedFoodItem>) => void;
  deleteLog: (id: string) => void;
  getLogsByDate: (date: string) => LoggedFoodItem[];
  getLogsByDateAndMeal: (date: string, mealType: MealType) => LoggedFoodItem[];
  getDailySummary: (date: string, calorieGoal: number) => DailyNutritionSummary;

  // Actions - Favorites
  addFavorite: (foodId: string) => void;
  removeFavorite: (foodId: string) => void;
  toggleFavorite: (foodId: string) => void;
  getFavorites: () => FoodItem[];

  // Actions - Recent
  addRecent: (foodId: string) => void;
  getRecents: () => FoodItem[];

  // Actions - Search
  setSearchQuery: (query: string) => void;
  search: (query: string, category?: string) => void;
  setCategory: (category: string | null) => void;
  clearSearch: () => void;

  // Actions - Bulk
  clearLogsByDate: (date: string) => void;
  importLogs: (logs: LoggedFoodItem[]) => void;
  exportLogs: () => LoggedFoodItem[];

  // Computed
  getMealCalories: (date: string, mealType: MealType) => number;
  getTotalCalories: (date: string) => number;
  getRemainingCalories: (date: string, goal: number) => number;
}

const initialState: Omit<FoodState, keyof FoodState & keyof { 
  addLog: any; updateLog: any; deleteLog: any; getLogsByDate: any; 
  getLogsByDateAndMeal: any; getDailySummary: any; addFavorite: any; 
  removeFavorite: any; toggleFavorite: any; getFavorites: any; 
  addRecent: any; getRecents: any; setSearchQuery: any; search: any; 
  setCategory: any; clearSearch: any; clearLogsByDate: any; 
  importLogs: any; exportLogs: any; getMealCalories: any; 
  getTotalCalories: any; getRemainingCalories: any 
}> = {
  logs: [],
  favoriteIds: [],
  recentIds: [],
  searchQuery: '',
  searchResults: [],
  selectedCategory: null,
};

export const useFoodStore = create<FoodState>()(
  persist(
    (set, get) => ({
      ...initialState,

      // ========================================================================
      // Logs
      // ========================================================================

      addLog: (logData) => {
        const newLog: LoggedFoodItem = {
          ...logData,
          id: crypto.randomUUID(),
          loggedAt: new Date().toISOString(),
        };

        set((state) => ({
          logs: [newLog, ...state.logs],
        }));

        // Add to recent
        get().addRecent(logData.foodId);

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

      getLogsByDate: (date: string) => {
        return get().logs.filter((log) => log.date === date);
      },

      getLogsByDateAndMeal: (date: string, mealType: MealType) => {
        return get().logs.filter((log) => log.date === date && log.mealType === mealType);
      },

      getDailySummary: (date: string, calorieGoal: number): DailyNutritionSummary => {
        const dayLogs = get().getLogsByDate(date);
        const meals: Record<MealType, LoggedFoodItem[]> = {
          breakfast: [],
          lunch: [],
          snack: [],
          dinner: [],
        };

        let totalCalories = 0;
        let totalProtein = 0;
        let totalCarbs = 0;
        let totalFat = 0;
        let totalFiber = 0;
        let totalSugar = 0;
        let totalSodium = 0;

        dayLogs.forEach((log) => {
          meals[log.mealType].push(log);
          totalCalories += log.calories;
          totalProtein += log.protein;
          totalCarbs += log.carbs;
          totalFat += log.fat;
        });

        return {
          date,
          calories: totalCalories,
          protein: totalProtein,
          carbs: totalCarbs,
          fat: totalFat,
          fiber: totalFiber,
          sugar: totalSugar,
          sodium: totalSodium,
          water: 0, // Will be filled by water store
          meals,
          calorieGoal,
          remainingCalories: Math.max(0, calorieGoal - totalCalories),
        };
      },

      // ========================================================================
      // Favorites
      // ========================================================================

      addFavorite: (foodId) => {
        set((state) => {
          if (state.favoriteIds.includes(foodId)) return state;
          return { favoriteIds: [foodId, ...state.favoriteIds] };
        });
      },

      removeFavorite: (foodId) => {
        set((state) => ({
          favoriteIds: state.favoriteIds.filter((id) => id !== foodId),
        }));
      },

      toggleFavorite: (foodId) => {
        const { favoriteIds } = get();
        if (favoriteIds.includes(foodId)) {
          get().removeFavorite(foodId);
        } else {
          get().addFavorite(foodId);
        }
      },

      getFavorites: () => {
        return get().favoriteIds.map((id) => getFoodById(id)).filter((f): f is FoodItem => f !== undefined);
      },

      // ========================================================================
      // Recent
      // ========================================================================

      addRecent: (foodId) => {
        set((state) => {
          const filtered = state.recentIds.filter((id) => id !== foodId);
          return { recentIds: [foodId, ...filtered].slice(0, 20) };
        });
      },

      getRecents: () => {
        return get().recentIds.map((id) => getFoodById(id)).filter((f): f is FoodItem => f !== undefined);
      },

      // ========================================================================
      // Search
      // ========================================================================

      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
        if (query.trim()) {
          get().search(query, get().selectedCategory || undefined);
        } else {
          set({ searchResults: [] });
        }
      },

      search: (query: string, category?: string) => {
        const results = searchFood(query, category);
        set({ searchResults: results });
      },

      setCategory: (category: string | null) => {
        set({ selectedCategory: category });
        const { searchQuery } = get();
        if (searchQuery.trim()) {
          get().search(searchQuery, category || undefined);
        }
      },

      clearSearch: () => {
        set({ searchQuery: '', searchResults: [], selectedCategory: null });
      },

      // ========================================================================
      // Bulk Operations
      // ========================================================================

      clearLogsByDate: (date: string) => {
        set((state) => ({
          logs: state.logs.filter((log) => log.date !== date),
        }));
      },

      importLogs: (logs: LoggedFoodItem[]) => {
        set({ logs: [...logs, ...get().logs] });
      },

      exportLogs: () => {
        return [...get().logs].sort((a, b) => b.loggedAt.localeCompare(a.loggedAt));
      },

      // ========================================================================
      // Computed Helpers
      // ========================================================================

      getMealCalories: (date: string, mealType: MealType) => {
        return get().logs
          .filter((log) => log.date === date && log.mealType === mealType)
          .reduce((sum, log) => sum + log.calories, 0);
      },

      getTotalCalories: (date: string) => {
        return get().logs
          .filter((log) => log.date === date)
          .reduce((sum, log) => sum + log.calories, 0);
      },

      getRemainingCalories: (date: string, goal: number) => {
        const consumed = get().getTotalCalories(date);
        return Math.max(0, goal - consumed);
      },
    }),
    {
      name: 'psyren-food',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectFoodLogs = (state: FoodState) => state.logs;
export const selectFavoriteIds = (state: FoodState) => state.favoriteIds;
export const selectRecentIds = (state: FoodState) => state.recentIds;
export const selectSearchQuery = (state: FoodState) => state.searchQuery;
export const selectSearchResults = (state: FoodState) => state.searchResults;
export const selectSelectedCategory = (state: FoodState) => state.selectedCategory;
export const selectIsFavorite = (foodId: string) => (state: FoodState) => state.favoriteIds.includes(foodId);

// ============================================================================
// Meal Type Helpers
// ============================================================================

export const MEAL_TYPE_LABELS: Record<MealType, { label: string; labelHi: string; labelOr: string; icon: string }> = {
  breakfast: { label: 'Breakfast', labelHi: 'नाश्ता', labelOr: 'ବ୍ରେକଫାଷ୍ଟ', icon: 'sunrise' },
  lunch: { label: 'Lunch', labelHi: 'दोपहर का भोजन', labelOr: 'ଲଞ୍ଚ', icon: 'sun' },
  snack: { label: 'Snack', labelHi: 'नाश्ता', labelOr: 'ସ୍ନ୍ୟାକ୍', icon: 'cookie' },
  dinner: { label: 'Dinner', labelHi: 'रात का खाना', labelOr: 'ଡିନର', icon: 'moon' },
};

export function getMealTypeLabel(mealType: MealType, language: 'en' | 'hi' | 'or' = 'en') {
  const labels = MEAL_TYPE_LABELS[mealType];
  if (language === 'hi') return labels.labelHi;
  if (language === 'or') return labels.labelOr;
  return labels.label;
}