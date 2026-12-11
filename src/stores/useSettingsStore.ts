/* ==========================================================================
   Settings Store
   ============================================================================ */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AppSettings, ReminderSettings, NotificationPermission, UnitSystem, Language, ThemeName, TextSize } from '../types';
import { DEFAULT_SETTINGS, DEFAULT_REMINDERS, DEFAULT_NOTIFICATIONS, LANGUAGES, THEMES, TEXT_SIZES, UNIT_SYSTEMS } from '../data/constants';

interface SettingsState {
  settings: AppSettings;

  // Actions
  updateSettings: (updates: Partial<AppSettings>) => void;
  updateProfileSettings: (updates: Partial<AppSettings['profile']>) => void;
  updateGoals: (goals: Partial<AppSettings['goals']>) => void;
  updateUnits: (units: UnitSystem) => void;
  updateTheme: (theme: ThemeName) => void;
  updateTextSize: (size: TextSize) => void;
  updateLanguage: (language: Language) => void;
  toggleHighContrast: () => void;
  toggleSimpleMode: () => void;
  toggleReducedMotion: () => void;
  updateReminders: (reminders: Partial<ReminderSettings>) => void;
  updateNotifications: (notifications: Partial<NotificationPermission>) => void;
  updateDataSettings: (settings: Partial<Pick<AppSettings, 'autoBackup' | 'backupFrequency' | 'analyticsEnabled' | 'crashReportingEnabled'>>) => void;
  resetSettings: () => void;
  resetToDefaults: () => void;
}

const initialState: Omit<SettingsState, keyof SettingsState & keyof {
  updateSettings: any; updateProfileSettings: any; updateGoals: any;
  updateUnits: any; updateTheme: any; updateTextSize: any; updateLanguage: any;
  toggleHighContrast: any; toggleSimpleMode: any; toggleReducedMotion: any;
  updateReminders: any; updateNotifications: any; updateDataSettings: any;
  resetSettings: any; resetToDefaults: any;
}> = {
  settings: DEFAULT_SETTINGS,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      ...initialState,

      updateSettings: (updates) => {
        set((state) => ({
          settings: { ...state.settings, ...updates },
        }));
      },

      updateProfileSettings: (updates) => {
        set((state) => ({
          settings: {
            ...state.settings,
            profile: { ...state.settings.profile, ...updates },
          },
        }));
      },

      updateGoals: (goals) => {
        set((state) => ({
          settings: {
            ...state.settings,
            goals: { ...state.settings.goals, ...goals },
          },
        }));
      },

      updateUnits: (units: UnitSystem) => {
        set((state) => ({
          settings: { ...state.settings, units },
        }));
      },

      updateTheme: (theme: ThemeName) => {
        set((state) => ({
          settings: { ...state.settings, theme },
        }));
      },

      updateTextSize: (size: TextSize) => {
        set((state) => ({
          settings: { ...state.settings, textSize: size },
        }));
      },

      updateLanguage: (language: Language) => {
        set((state) => ({
          settings: { ...state.settings, language },
        }));
      },

      toggleHighContrast: () => {
        set((state) => ({
          settings: { ...state.settings, highContrast: !state.settings.highContrast },
        }));
      },

      toggleSimpleMode: () => {
        set((state) => ({
          settings: { ...state.settings, simpleMode: !state.settings.simpleMode },
        }));
      },

      toggleReducedMotion: () => {
        set((state) => ({
          settings: { ...state.settings, reducedMotion: !state.settings.reducedMotion },
        }));
      },

      updateReminders: (reminders) => {
        set((state) => ({
          settings: {
            ...state.settings,
            reminders: { ...state.settings.reminders, ...reminders },
          },
        }));
      },

      updateNotifications: (notifications) => {
        set((state) => ({
          settings: {
            ...state.settings,
            notifications: { ...state.settings.notifications, ...notifications },
          },
        }));
      },

      updateDataSettings: (dataSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...dataSettings },
        }));
      },

      resetSettings: () => {
        set({ settings: { ...DEFAULT_SETTINGS } });
      },

      resetToDefaults: () => {
        set({ settings: { ...DEFAULT_SETTINGS } });
      },
    }),
    {
      name: 'psyren-settings',
      storage: createJSONStorage(() => localStorage),
      version: 1,
      migrate: (persistedState: unknown, version: number) => {
        const state = persistedState as { settings?: Partial<AppSettings> };
        if (state.settings) {
          return {
            settings: {
              ...DEFAULT_SETTINGS,
              ...state.settings,
              reminders: {
                ...DEFAULT_REMINDERS,
                ...state.settings.reminders,
              },
              notifications: {
                ...DEFAULT_NOTIFICATIONS,
                ...state.settings.notifications,
              },
            },
          };
        }
        return { settings: DEFAULT_SETTINGS };
      },
    }
  )
);

// ============================================================================
// Selectors
// ============================================================================

export const selectSettings = (state: SettingsState) => state.settings;
export const selectProfileSettings = (state: SettingsState) => state.settings.profile;
export const selectGoals = (state: SettingsState) => state.settings.goals;
export const selectUnits = (state: SettingsState) => state.settings.units;
export const selectTheme = (state: SettingsState) => state.settings.theme;
export const selectTextSize = (state: SettingsState) => state.settings.textSize;
export const selectLanguage = (state: SettingsState) => state.settings.language;
export const selectHighContrast = (state: SettingsState) => state.settings.highContrast;
export const selectSimpleMode = (state: SettingsState) => state.settings.simpleMode;
export const selectReducedMotion = (state: SettingsState) => state.settings.reducedMotion;
export const selectReminders = (state: SettingsState) => state.settings.reminders;
export const selectNotifications = (state: SettingsState) => state.settings.notifications;
export const selectAutoBackup = (state: SettingsState) => state.settings.autoBackup;
export const selectBackupFrequency = (state: SettingsState) => state.settings.backupFrequency;
export const selectAnalyticsEnabled = (state: SettingsState) => state.settings.analyticsEnabled;
export const selectCrashReportingEnabled = (state: SettingsState) => state.settings.crashReportingEnabled;

// ============================================================================
// Constants Re-export
// ============================================================================

export { LANGUAGES, THEMES, TEXT_SIZES, UNIT_SYSTEMS } from '../data/constants';

// ============================================================================
// Helpers
// ============================================================================

export function getTextSizeMultiplier(size: TextSize): number {
  const sizes = { normal: 1, large: 1.25, xl: 1.5 };
  return sizes[size];
}

export function applyTextSize(size: TextSize) {
  const multiplier = getTextSizeMultiplier(size);
  document.documentElement.style.setProperty('--text-scale', multiplier.toString());
}

export function applyTheme(theme: ThemeName) {
  document.documentElement.classList.remove('theme-aurora', 'theme-sunset', 'theme-ocean', 'theme-midnight');
  document.documentElement.classList.add(`theme-${theme}`);
}

export function applyHighContrast(enabled: boolean) {
  if (enabled) {
    document.documentElement.classList.add('high-contrast');
  } else {
    document.documentElement.classList.remove('high-contrast');
  }
}

export function applySimpleMode(enabled: boolean) {
  if (enabled) {
    document.documentElement.classList.add('simple-mode');
  } else {
    document.documentElement.classList.remove('simple-mode');
  }
}

export function applyReducedMotion(enabled: boolean) {
  if (enabled) {
    document.documentElement.setAttribute('data-reduced-motion', 'true');
  } else {
    document.documentElement.removeAttribute('data-reduced-motion');
  }
}

export function applyLanguage(language: Language) {
  document.documentElement.lang = language;
}