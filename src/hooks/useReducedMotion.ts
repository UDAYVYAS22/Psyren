/* ==========================================================================
   useReducedMotion Hook
   ============================================================================ */

import { useState, useEffect } from 'react';

/**
 * Hook to detect and respond to prefers-reduced-motion
 */
export function useReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const listener = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return reducedMotion;
}

/**
 * Hook to get animation config based on reduced motion preference
 */
export function useAnimationConfig() {
  const reducedMotion = useReducedMotion();

  return {
    reducedMotion,
    // Spring configs
    spring: reducedMotion
      ? { type: 'spring', stiffness: 1000, damping: 500 } // Instant
      : { type: 'spring', stiffness: 120, damping: 18 },
    // Transition configs
    transition: reducedMotion
      ? { duration: 0.01 }
      : { duration: 0.2, ease: 'easeOut' },
    // Page transitions
    pageTransition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 260, damping: 20 },
    // Modal transitions
    modalTransition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 260, damping: 20 },
    // Drawer transitions
    drawerTransition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 260, damping: 20 },
    // Card entrance
    cardEntrance: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 120, damping: 18 },
    // Stagger delays
    staggerDelay: reducedMotion ? 0 : 0.05,
  };
}

/**
 * Hook to conditionally apply animation props
 */
export function useAnimatedProps<T extends Record<string, any>>(
  animatedProps: T,
  staticProps: T
): T {
  const reducedMotion = useReducedMotion();
  return reducedMotion ? staticProps : animatedProps;
}

/**
 * CSS-in-JS helper for reduced motion
 */
export function getReducedMotionStyles(): React.CSSProperties {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) {
    return {
      animation: 'none !important',
      transition: 'none !important',
    };
  }
  return {};
}

/* ==========================================================================
   Framer Motion Variants (for reference)
   ============================================================================ */

export const createVariants = (reducedMotion: boolean) => ({
  page: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 260, damping: 20 },
  },
  drawer: {
    initial: { opacity: 0, x: -300 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -300 },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 260, damping: 20 },
  },
  modal: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 260, damping: 20 },
  },
  modalOverlay: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { duration: 0.2 },
  },
  card: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 120, damping: 18 },
  },
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.05,
      },
    },
  },
  listItem: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 120, damping: 18 },
  },
  button: {
    tap: reducedMotion
      ? {}
      : { scale: 0.97, transition: { duration: 0.08 } },
    hover: reducedMotion
      ? {}
      : { scale: 1.02, transition: { duration: 0.1 } },
  },
  toast: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 260, damping: 20 },
  },
  progressRing: {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { duration: 1.2, ease: 'easeOut' },
  },
  waterFill: {
    initial: { clipPath: 'inset(100% 0 0 0)' },
    animate: { clipPath: 'inset(0 0 0 0)' },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 120, damping: 18, duration: 0.6 },
  },
  confetti: {
    animate: {
      y: [-200, 0],
      opacity: [1, 0],
      scale: [0, 1, 0],
      transition: reducedMotion
        ? { duration: 0.01 }
        : { duration: 0.8, ease: 'easeOut' },
    },
  },
  badge: {
    initial: { scale: 0, rotate: -180 },
    animate: { scale: 1, rotate: 0 },
    transition: reducedMotion
      ? { duration: 0.01 }
      : { type: 'spring', stiffness: 260, damping: 12 },
  },
});