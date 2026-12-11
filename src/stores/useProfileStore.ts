/* ==========================================================================
   Profile Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { UserProfile, Gender, ActivityLevel, GoalType, UnitSystem, Language, ThemeName, TextSize } from '../types';
import { DEFAULT_PROFILE } from '../data/constants';

interface ProfileState {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setProfile: (profile: Partial<UserProfile>) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  clearProfile: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState: Omit<ProfileState, 'setProfile' | 'updateProfile' | 'clearProfile' | 'setLoading' | 'setError' | 'reset'> = {
  profile: null,
  isLoading: false,
  error: null,
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setProfile: (profileData) => {
        const now = new Date().toISOString();
        const newProfile: UserProfile = {
          id: crypto.randomUUID(),
          ...DEFAULT_PROFILE,
          ...profileData,
          createdAt: now,
          updatedAt: now,
        };
        set({ profile: newProfile, error: null });
      },

      updateProfile: (updates) => {
        const current = get().profile;
        if (!current) return;

        const updated: UserProfile = {
          ...current,
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        set({ profile: updated, error: null });
      },

      clearProfile: () => {
        set({ profile: null, error: null });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      setError: (error) => {
        set({ error });
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'psyren-profile',
      storage: createJSONStorage(() => localStorage),
      version: 1,
      migrate: (persistedState: unknown, version: number) => {
        if (version === 0) {
          const state = persistedState as { profile?: Partial<UserProfile> };
          if (state.profile) {
            return {
              profile: {
                ...DEFAULT_PROFILE,
                ...state.profile,
                id: state.profile.id || crypto.randomUUID(),
                createdAt: state.profile.createdAt || new Date().toISOString(),
                updatedAt: new Date().toISOString(),
              } as UserProfile,
              isLoading: false,
              error: null,
            };
          }
        }
        return persistedState as ProfileState;
      },
    }
  )
);

// ============================================================================
// Selectors (for performance)
// ============================================================================

export const selectProfile = (state: ProfileState) => state.profile;
export const selectProfileName = (state: ProfileState) => state.profile?.name || '';
export const selectProfileAge = (state: ProfileState) => state.profile?.age || 0;
export const selectProfileGender = (state: ProfileState) => state.profile?.gender || 'prefer-not-to-say';
export const selectProfileHeight = (state: ProfileState) => state.profile?.height || 0;
export const selectProfileWeight = (state: ProfileState) => state.profile?.weight || 0;
export const selectProfileActivityLevel = (state: ProfileState) => state.profile?.activityLevel || 'sedentary';
export const selectProfileGoal = (state: ProfileState) => state.profile?.goal || 'maintain';
export const selectProfileUnits = (state: ProfileState) => state.profile?.units || 'metric';
export const selectProfileLanguage = (state: ProfileState) => state.profile?.language || 'en';
export const selectProfileTheme = (state: ProfileState) => state.profile?.theme || 'aurora';
export const selectProfileTextSize = (state: ProfileState) => state.profile?.textSize || 'normal';
export const selectProfileHighContrast = (state: ProfileState) => state.profile?.highContrast || false;
export const selectProfileSimpleMode = (state: ProfileState) => state.profile?.simpleMode || false;
export const selectProfileReducedMotion = (state: ProfileState) => state.profile?.reducedMotion || false;
export const selectProfileOnboardingComplete = (state: ProfileState) => state.profile?.onboardingComplete || false;
export const selectDailyCalorieGoal = (state: ProfileState) => state.profile?.dailyCalorieGoal || 2000;
export const selectDailyWaterGoal = (state: ProfileState) => state.profile?.dailyWaterGoal || 2500;
export const selectDailyStepGoal = (state: ProfileState) => state.profile?.dailyStepGoal || 8000;
export const selectTargetWeight = (state: ProfileState) => state.profile?.targetWeight;
export const selectIsLoading = (state: ProfileState) => state.isLoading;
export const selectError = (state: ProfileState) => state.error;

// ============================================================================
// Computed Selectors
// ============================================================================

export const selectBMI = (state: ProfileState): number | null => {
  const { height, weight } = state.profile || {};
  if (!height || !weight) return null;
  const heightM = height / 100;
  return weight / (heightM * heightM);
};

export const selectBMR = (state: ProfileState): number | null => {
  const { age, gender, height, weight, activityLevel } = state.profile || {};
  if (!age || !gender || !height || !weight || !activityLevel) return null;

  // Mifflin-St Jeor Equation
  let bmr = 10 * weight + 6.25 * height - 5 * age;
  if (gender === 'male') bmr += 5;
  else if (gender === 'female') bmr -= 161;
  else bmr -= 78; // average

  const multipliers: Record<ActivityLevel, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    'very-active': 1.9,
  };

  return Math.round(bmr * multipliers[activityLevel]);
};

export const selectCalorieDeficit = (state: ProfileState): number | null => {
  const bmr = selectBMR(state);
  const goal = state.profile?.dailyCalorieGoal;
  if (bmr === null || !goal) return null;
  return bmr - goal;
};