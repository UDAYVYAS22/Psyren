/* ==========================================================================
   useMediaQuery Hook
   ============================================================================ */

import { useState, useEffect } from 'react';

/**
 * Hook to track media query matches
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }

    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}

/* ==========================================================================
   Breakpoint Hooks
   ============================================================================ */

export function useIsMobile(): boolean {
  return useMediaQuery('(max-width: 639px)');
}

export function useIsTablet(): boolean {
  return useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
}

export function useIsDesktop(): boolean {
  return useMediaQuery('(min-width: 1024px)');
}

export function useIsLargeDesktop(): boolean {
  return useMediaQuery('(min-width: 1280px)');
}

export function useIsTouchDevice(): boolean {
  return useMediaQuery('(pointer: coarse)');
}

export function useIsHoverCapable(): boolean {
  return useMediaQuery('(hover: hover)');
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

export function usePrefersDarkMode(): boolean {
  return useMediaQuery('(prefers-color-scheme: dark)');
}

export function usePrefersHighContrast(): boolean {
  return useMediaQuery('(prefers-contrast: more)');
}

/* ==========================================================================
   Orientation Hooks
   ============================================================================ */

export function useIsPortrait(): boolean {
  return useMediaQuery('(orientation: portrait)');
}

export function useIsLandscape(): boolean {
  return useMediaQuery('(orientation: landscape)');
}

/* ==========================================================================
   Combined Breakpoint Hook
   ============================================================================ */

export type Breakpoint = 'mobile' | 'tablet' | 'desktop' | 'largeDesktop';

export function useBreakpoint(): Breakpoint {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isDesktop = useIsDesktop();
  const isLargeDesktop = useIsLargeDesktop();

  if (isLargeDesktop) return 'largeDesktop';
  if (isDesktop) return 'desktop';
  if (isTablet) return 'tablet';
  return 'mobile';
}

/* ==========================================================================
   Responsive Value Hook
   ============================================================================ */

type ResponsiveValue<T> = T | Partial<Record<Breakpoint, T>>;

export function useResponsiveValue<T>(value: ResponsiveValue<T>): T {
  const breakpoint = useBreakpoint();

  if (typeof value !== 'object' || value === null) {
    return value;
  }

  // Check for exact breakpoint match
  if (value[breakpoint] !== undefined) {
    return value[breakpoint]!;
  }

  // Fallback logic: mobile -> tablet -> desktop -> largeDesktop
  const fallbacks: Record<Breakpoint, Breakpoint[]> = {
    mobile: ['tablet', 'desktop', 'largeDesktop'],
    tablet: ['desktop', 'largeDesktop', 'mobile'],
    desktop: ['largeDesktop', 'tablet', 'mobile'],
    largeDesktop: ['desktop', 'tablet', 'mobile'],
  };

  for (const fallback of fallbacks[breakpoint]) {
    if (value[fallback] !== undefined) {
      return value[fallback]!;
    }
  }

  // Return first available value
  return Object.values(value)[0] as T;
}

/* ==========================================================================
   useContainerQuery (for container queries when available)
   ============================================================================ */

export function useContainerQuery(
  containerRef: React.RefObject<HTMLElement>,
  query: string
): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check if container queries are supported
    if (!('containerType' in document.documentElement.style)) {
      // Fallback to media query
      const media = window.matchMedia(query);
      setMatches(media.matches);
      const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }

    // Use ResizeObserver as fallback for container queries
    const observer = new ResizeObserver(() => {
      // In real implementation, would check container query match
      // For now, use media query as proxy
      const media = window.matchMedia(query);
      setMatches(media.matches);
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef, query]);

  return matches;
}