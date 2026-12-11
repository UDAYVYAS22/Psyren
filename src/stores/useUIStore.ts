/* ==========================================================================
   UI Store (Ephemeral - not persisted)
   ============================================================================ */

import { create } from 'zustand';
import type { UIState, SectionId, ModalId, DrawerId, Toast } from '../types';

interface UIStateExtended extends UIState {
  // Navigation
  setActiveSection: (section: SectionId) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapsed: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;

  // Modals
  openModal: (modal: ModalId) => void;
  closeModal: () => void;
  closeAllModals: () => void;

  // Drawers
  openDrawer: (drawer: DrawerId) => void;
  closeDrawer: () => void;
  closeAllDrawers: () => void;

  // Toasts
  addToast: (toast: Omit<Toast, 'id'>) => string;
  removeToast: (id: string) => void;
  clearToasts: () => void;

  // Onboarding
  setOnboardingStep: (step: number) => void;
  nextOnboardingStep: () => void;
  prevOnboardingStep: () => void;
  completeOnboarding: () => void;

  // Loading
  setGlobalLoading: (loading: boolean) => void;

  // Help
  openHelp: (context?: string) => void;
  closeHelp: () => void;

  // Reset
  resetUI: () => void;
}

const initialState: UIState = {
  activeSection: 'home',
  sidebarOpen: false,
  sidebarCollapsed: false,
  activeModal: null,
  activeDrawer: null,
  toasts: [],
  onboardingStep: 0,
  onboardingComplete: false,
  globalLoading: false,
  helpOpen: false,
  helpContext: null,
};

export const useUIStore = create<UIStateExtended>()(
  (set, get) => ({
    ...initialState,

    // ========================================================================
    // Navigation
    // ========================================================================

    setActiveSection: (section) => {
      set({ activeSection: section });
      // Close mobile drawer when navigating
      if (get().activeDrawer === 'sidebar') {
        set({ activeDrawer: null });
      }
    },

    toggleSidebar: () => {
      set((state) => ({ sidebarOpen: !state.sidebarOpen }));
    },

    setSidebarOpen: (open) => {
      set({ sidebarOpen: open });
    },

    toggleSidebarCollapsed: () => {
      set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
    },

    setSidebarCollapsed: (collapsed) => {
      set({ sidebarCollapsed: collapsed });
    },

    // ========================================================================
    // Modals
    // ========================================================================

    openModal: (modal) => {
      set({ activeModal: modal });
    },

    closeModal: () => {
      set({ activeModal: null });
    },

    closeAllModals: () => {
      set({ activeModal: null });
    },

    // ========================================================================
    // Drawers
    // ========================================================================

    openDrawer: (drawer) => {
      set({ activeDrawer: drawer });
    },

    closeDrawer: () => {
      set({ activeDrawer: null });
    },

    closeAllDrawers: () => {
      set({ activeDrawer: null });
    },

    // ========================================================================
    // Toasts
    // ========================================================================

    addToast: (toast) => {
      const id = crypto.randomUUID();
      const newToast: Toast = {
        ...toast,
        id,
        duration: toast.duration ?? 5000,
      };

      set((state) => ({
        toasts: [...state.toasts, newToast],
      }));

      // Auto-remove
      if (!newToast.persistent && newToast.duration && newToast.duration > 0) {
        setTimeout(() => {
          get().removeToast(id);
        }, newToast.duration);
      }

      return id;
    },

    removeToast: (id) => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    },

    clearToasts: () => {
      set({ toasts: [] });
    },

    // ========================================================================
    // Onboarding
    // ========================================================================

    setOnboardingStep: (step) => {
      set({ onboardingStep: step });
    },

    nextOnboardingStep: () => {
      set((state) => ({ onboardingStep: state.onboardingStep + 1 }));
    },

    prevOnboardingStep: () => {
      set((state) => ({ onboardingStep: Math.max(0, state.onboardingStep - 1) }));
    },

    completeOnboarding: () => {
      set({ onboardingComplete: true, onboardingStep: 0 });
    },

    // ========================================================================
    // Loading
    // ========================================================================

    setGlobalLoading: (loading) => {
      set({ globalLoading: loading });
    },

    // ========================================================================
    // Help
    // ========================================================================

    openHelp: (context) => {
      set({ helpOpen: true, helpContext: context || null });
    },

    closeHelp: () => {
      set({ helpOpen: false, helpContext: null });
    },

    // ========================================================================
    // Reset
    // ========================================================================

    resetUI: () => {
      set(initialState);
    },
  })
);

// ============================================================================
// Selectors
// ============================================================================

export const selectActiveSection = (state: UIState) => state.activeSection;
export const selectSidebarOpen = (state: UIState) => state.sidebarOpen;
export const selectSidebarCollapsed = (state: UIState) => state.sidebarCollapsed;
export const selectActiveModal = (state: UIState) => state.activeModal;
export const selectActiveDrawer = (state: UIState) => state.activeDrawer;
export const selectToasts = (state: UIState) => state.toasts;
export const selectOnboardingStep = (state: UIState) => state.onboardingStep;
export const selectOnboardingComplete = (state: UIState) => state.onboardingComplete;
export const selectGlobalLoading = (state: UIState) => state.globalLoading;
export const selectHelpOpen = (state: UIState) => state.helpOpen;
export const selectHelpContext = (state: UIState) => state.helpContext;

// ============================================================================
// Toast Helpers
// ============================================================================

export function showSuccessToast(title: string, message?: string, action?: Toast['action']) {
  return useUIStore.getState().addToast({
    type: 'success',
    title,
    message,
    action,
  });
}

export function showErrorToast(title: string, message?: string, action?: Toast['action']) {
  return useUIStore.getState().addToast({
    type: 'error',
    title,
    message,
    action,
  });
}

export function showWarningToast(title: string, message?: string, action?: Toast['action']) {
  return useUIStore.getState().addToast({
    type: 'warning',
    title,
    message,
    action,
  });
}

export function showInfoToast(title: string, message?: string, action?: Toast['action']) {
  return useUIStore.getState().addToast({
    type: 'info',
    title,
    message,
    action,
  });
}

export function showUndoToast(title: string, onUndo: () => void, duration = 5000) {
  return useUIStore.getState().addToast({
    type: 'info',
    title,
    action: { label: 'Undo', onClick: onUndo },
    duration,
    persistent: true,
  });
}