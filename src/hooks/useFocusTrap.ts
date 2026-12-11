/* ==========================================================================
   useFocusTrap Hook
   ============================================================================ */

import { useEffect, useRef, useCallback } from 'react';

interface UseFocusTrapOptions {
  enabled?: boolean;
  onEscape?: () => void;
  clickOutsideToClose?: boolean;
  initialFocus?: React.RefObject<HTMLElement>;
  returnFocus?: React.RefObject<HTMLElement>;
  pauseOnMount?: boolean;
}

/**
 * Hook to trap focus within a container (for modals, drawers, etc.)
 */
export function useFocusTrap(
  containerRef: React.RefObject<HTMLElement>,
  options: UseFocusTrapOptions = {}
) {
  const {
    enabled = true,
    onEscape,
    clickOutsideToClose = false,
    initialFocus,
    returnFocus,
    pauseOnMount = false,
  } = options;

  const isPaused = useRef(pauseOnMount);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const focusableElementsRef = useRef<HTMLElement[]>([]);

  // Get all focusable elements within container
  const getFocusableElements = useCallback(() => {
    if (!containerRef.current) return [];
    
    const selector = [
      'button:not([disabled]):not([hidden])',
      '[href]:not([hidden])',
      'input:not([disabled]):not([hidden])',
      'select:not([disabled]):not([hidden])',
      'textarea:not([disabled]):not([hidden])',
      '[tabindex]:not([tabindex="-1"]):not([hidden])',
      '[contenteditable="true"]:not([hidden])',
    ].join(', ');

    return Array.from(containerRef.current.querySelectorAll<HTMLElement>(selector))
      .filter(el => {
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden' && el.offsetParent !== null;
      });
  }, [containerRef]);

  // Update focusable elements list
  const updateFocusableElements = useCallback(() => {
    focusableElementsRef.current = getFocusableElements();
  }, [getFocusableElements]);

  // Focus first element
  const focusFirst = useCallback(() => {
    if (focusableElementsRef.current.length > 0) {
      focusableElementsRef.current[0].focus();
    }
  }, []);

  // Focus last element
  const focusLast = useCallback(() => {
    const elements = focusableElementsRef.current;
    if (elements.length > 0) {
      elements[elements.length - 1].focus();
    }
  }, []);

  // Focus next element
  const focusNext = useCallback(() => {
    const elements = focusableElementsRef.current;
    const activeIndex = elements.indexOf(document.activeElement as HTMLElement);
    if (activeIndex >= 0 && activeIndex < elements.length - 1) {
      elements[activeIndex + 1].focus();
    }
  }, []);

  // Focus previous element
  const focusPrevious = useCallback(() => {
    const elements = focusableElementsRef.current;
    const activeIndex = elements.indexOf(document.activeElement as HTMLElement);
    if (activeIndex > 0) {
      elements[activeIndex - 1].focus();
    }
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!containerRef.current) return;

      // Only handle if focus is within container
      if (!containerRef.current.contains(document.activeElement)) {
        return;
      }

      switch (event.key) {
        case 'Tab':
          event.preventDefault();
          if (event.shiftKey) {
            focusPrevious();
          } else {
            focusNext();
          }
          break;
        case 'Escape':
          if (onEscape) {
            event.preventDefault();
            onEscape();
          }
          break;
        case 'ArrowDown':
          // Optional: arrow navigation for menus
          break;
        case 'ArrowUp':
          break;
        case 'Home':
          event.preventDefault();
          focusFirst();
          break;
        case 'End':
          event.preventDefault();
          focusLast();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [enabled, onEscape, focusFirst, focusLast, focusNext, focusPrevious]);

  // Handle click outside
  useEffect(() => {
    if (!enabled || !clickOutsideToClose) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onEscape?.();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [enabled, clickOutsideToClose, onEscape]);

  // Manage focus on mount/unmount
  useEffect(() => {
    if (!enabled) return;

    // Save current active element
    previousActiveElement.current = document.activeElement as HTMLElement;

    // Pause initial focus if needed
    if (isPaused.current) {
      isPaused.current = false;
      return;
    }

    // Update focusable elements
    updateFocusableElements();

    // Set initial focus
    if (initialFocus?.current) {
      initialFocus.current.focus();
    } else {
      focusFirst();
    }

    // Cleanup on unmount
    return () => {
      // Return focus to previous element
      if (returnFocus?.current) {
        returnFocus.current.focus();
      } else if (previousActiveElement.current && document.contains(previousActiveElement.current)) {
        previousActiveElement.current.focus();
      }
    };
  }, [enabled, initialFocus, returnFocus, focusFirst, updateFocusableElements]);

  // Expose methods for external control
  return {
    focusFirst,
    focusLast,
    focusNext,
    focusPrevious,
    updateFocusableElements,
    pause: () => { isPaused.current = true; },
    resume: () => { isPaused.current = false; updateFocusableElements(); },
  };
}

/* ==========================================================================
   useFocusTrap with React Portal support
   ============================================================================ */

export function useFocusTrapWithPortal(
  containerRef: React.RefObject<HTMLElement>,
  portalRef: React.RefObject<HTMLElement>,
  options: UseFocusTrapOptions = {}
) {
  const combinedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Combine container and portal for focus trapping
    combinedRef.current = containerRef.current || portalRef.current;
  }, [containerRef, portalRef]);

  return useFocusTrap(combinedRef as React.RefObject<HTMLElement>, options);
}

/* ==========================================================================
   Focus Trap Component Props
   ============================================================================ */

export interface FocusTrapProps {
  children: React.ReactNode;
  enabled?: boolean;
  onEscape?: () => void;
  clickOutsideToClose?: boolean;
  initialFocus?: React.RefObject<HTMLElement>;
  returnFocus?: React.RefObject<HTMLElement>;
  pauseOnMount?: boolean;
  containerRef?: React.RefObject<HTMLElement>;
}

/* ==========================================================================
   Focus Visible Styles (CSS-in-JS)
   ============================================================================ */

export const focusVisibleStyles = {
  outline: 'none',
  boxShadow: '0 0 0 3px var(--focus-ring, #0D9488)',
  outlineOffset: '2px',
};

export const focusVisibleStylesHighContrast = {
  outline: '3px solid var(--focus-ring)',
  outlineOffset: '2px',
};