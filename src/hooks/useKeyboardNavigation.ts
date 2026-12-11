/* ==========================================================================
   useKeyboardNavigation Hook
   ============================================================================ */

import { useEffect, useCallback, useRef } from 'react';

interface UseKeyboardNavigationOptions {
  onEscape?: () => void;
  onEnter?: () => void;
  onSpace?: () => void;
  onArrowUp?: () => void;
  onArrowDown?: () => void;
  onArrowLeft?: () => void;
  onArrowRight?: () => void;
  onTab?: (shiftKey: boolean) => void;
  enabled?: boolean;
  target?: HTMLElement | Document;
}

/**
 * Hook for keyboard navigation handling
 */
export function useKeyboardNavigation(options: UseKeyboardNavigationOptions = {}) {
  const {
    onEscape,
    onEnter,
    onSpace,
    onArrowUp,
    onArrowDown,
    onArrowLeft,
    onArrowRight,
    onTab,
    enabled = true,
    target = document,
  } = options;

  const handlersRef = useRef(options);
  handlersRef.current = options;

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const { key, shiftKey, target: eventTarget } = event;

      // Don't handle keys if user is typing in an input
      const activeElement = document.activeElement;
      const isInputFocused = activeElement instanceof HTMLInputElement ||
        activeElement instanceof HTMLTextAreaElement ||
        activeElement instanceof HTMLSelectElement ||
        activeElement?.isContentEditable;

      if (isInputFocused && key !== 'Escape' && key !== 'Tab') {
        return;
      }

      switch (key) {
        case 'Escape':
          event.preventDefault();
          handlersRef.current.onEscape?.();
          break;
        case 'Enter':
          if (eventTarget === document.body || !isInputFocused) {
            event.preventDefault();
            handlersRef.current.onEnter?.();
          }
          break;
        case ' ':
          if (!isInputFocused) {
            event.preventDefault();
            handlersRef.current.onSpace?.();
          }
          break;
        case 'ArrowUp':
          event.preventDefault();
          handlersRef.current.onArrowUp?.();
          break;
        case 'ArrowDown':
          event.preventDefault();
          handlersRef.current.onArrowDown?.();
          break;
        case 'ArrowLeft':
          event.preventDefault();
          handlersRef.current.onArrowLeft?.();
          break;
        case 'ArrowRight':
          event.preventDefault();
          handlersRef.current.onArrowRight?.();
          break;
        case 'Tab':
          handlersRef.current.onTab?.(shiftKey);
          break;
      }
    };

    target.addEventListener('keydown', handleKeyDown);
    return () => target.removeEventListener('keydown', handleKeyDown);
  }, [enabled, target]);
}

/* ==========================================================================
   useFocusManagement
   ============================================================================ */

export function useFocusManagement() {
  const focusHistory = useRef<HTMLElement[]>([]);
  const currentFocusRef = useRef<HTMLElement | null>(null);

  const saveFocus = useCallback(() => {
    const active = document.activeElement as HTMLElement;
    if (active && active !== document.body) {
      focusHistory.current.push(active);
      currentFocusRef.current = active;
    }
  }, []);

  const restoreFocus = useCallback(() => {
    const lastFocused = focusHistory.current.pop();
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
      currentFocusRef.current = lastFocused;
    }
  }, []);

  const clearHistory = useCallback(() => {
    focusHistory.current = [];
    currentFocusRef.current = null;
  }, []);

  const focusElement = useCallback((element: HTMLElement | null) => {
    if (element) {
      saveFocus();
      element.focus();
      currentFocusRef.current = element;
    }
  }, [saveFocus]);

  return {
    saveFocus,
    restoreFocus,
    clearHistory,
    focusElement,
    currentFocus: currentFocusRef.current,
    history: focusHistory.current,
  };
}

/* ==========================================================================
   useTabOrder
   ============================================================================ */

export function useTabOrder(containerRef: React.RefObject<HTMLElement>) {
  const getFocusableElements = useCallback(() => {
    if (!containerRef.current) return [];
    
    const focusableSelector = [
      'button:not([disabled])',
      '[href]',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
      '[contenteditable="true"]',
    ].join(', ');

    return Array.from(containerRef.current.querySelectorAll<HTMLElement>(focusableSelector))
      .filter(el => el.offsetParent !== null); // Visible only
  }, [containerRef]);

  const focusFirst = useCallback(() => {
    const elements = getFocusableElements();
    if (elements.length > 0) {
      elements[0].focus();
    }
  }, [getFocusableElements]);

  const focusLast = useCallback(() => {
    const elements = getFocusableElements();
    if (elements.length > 0) {
      elements[elements.length - 1].focus();
    }
  }, [getFocusableElements]);

  const focusNext = useCallback(() => {
    const elements = getFocusableElements();
    const activeIndex = elements.indexOf(document.activeElement as HTMLElement);
    if (activeIndex >= 0 && activeIndex < elements.length - 1) {
      elements[activeIndex + 1].focus();
    } else if (activeIndex === -1 && elements.length > 0) {
      elements[0].focus();
    }
  }, [getFocusableElements]);

  const focusPrevious = useCallback(() => {
    const elements = getFocusableElements();
    const activeIndex = elements.indexOf(document.activeElement as HTMLElement);
    if (activeIndex > 0) {
      elements[activeIndex - 1].focus();
    } else if (activeIndex === -1 && elements.length > 0) {
      elements[elements.length - 1].focus();
    }
  }, [getFocusableElements]);

  return {
    getFocusableElements,
    focusFirst,
    focusLast,
    focusNext,
    focusPrevious,
  };
}

/* ==========================================================================
   useArrowNavigation
   ============================================================================ */

interface UseArrowNavigationOptions {
  containerRef: React.RefObject<HTMLElement>;
  itemSelector: string;
  orientation?: 'horizontal' | 'vertical' | 'both';
  loop?: boolean;
  onSelect?: (element: HTMLElement, index: number) => void;
}

export function useArrowNavigation(options: UseArrowNavigationOptions) {
  const { containerRef, itemSelector, orientation = 'vertical', loop = true, onSelect } = options;

  const getItems = useCallback(() => {
    if (!containerRef.current) return [];
    return Array.from(containerRef.current.querySelectorAll<HTMLElement>(itemSelector))
      .filter(el => el.offsetParent !== null);
  }, [containerRef, itemSelector]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const items = getItems();
      if (items.length === 0) return;

      const activeIndex = items.indexOf(document.activeElement as HTMLElement);
      if (activeIndex === -1) return;

      let nextIndex = -1;

      switch (event.key) {
        case 'ArrowDown':
          if (orientation === 'vertical' || orientation === 'both') {
            event.preventDefault();
            nextIndex = activeIndex + 1;
          }
          break;
        case 'ArrowUp':
          if (orientation === 'vertical' || orientation === 'both') {
            event.preventDefault();
            nextIndex = activeIndex - 1;
          }
          break;
        case 'ArrowRight':
          if (orientation === 'horizontal' || orientation === 'both') {
            event.preventDefault();
            nextIndex = activeIndex + 1;
          }
          break;
        case 'ArrowLeft':
          if (orientation === 'horizontal' || orientation === 'both') {
            event.preventDefault();
            nextIndex = activeIndex - 1;
          }
          break;
        case 'Home':
          event.preventDefault();
          nextIndex = 0;
          break;
        case 'End':
          event.preventDefault();
          nextIndex = items.length - 1;
          break;
        case 'Enter':
        case ' ':
          event.preventDefault();
          onSelect?.(items[activeIndex], activeIndex);
          break;
      }

      if (nextIndex !== -1) {
        if (loop) {
          nextIndex = (nextIndex + items.length) % items.length;
        } else {
          nextIndex = Math.max(0, Math.min(nextIndex, items.length - 1));
        }
        items[nextIndex].focus();
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      if (container) {
        container.removeEventListener('keydown', handleKeyDown);
      }
    };
  }, [containerRef, itemSelector, orientation, loop, onSelect, getItems]);
}

/* ==========================================================================
   useSkipLinks
   ============================================================================ */

export function useSkipLinks() {
  const skipLinksRef = useRef<HTMLAnchorElement[]>([]);

  const registerSkipLink = useCallback((link: HTMLAnchorElement) => {
    skipLinksRef.current.push(link);
  }, []);

  const unregisterSkipLink = useCallback((link: HTMLAnchorElement) => {
    skipLinksRef.current = skipLinksRef.current.filter(l => l !== link);
  }, []);

  const focusFirstSkipLink = useCallback(() => {
    if (skipLinksRef.current.length > 0) {
      skipLinksRef.current[0].focus();
    }
  }, []);

  return {
    registerSkipLink,
    unregisterSkipLink,
    focusFirstSkipLink,
  };
}