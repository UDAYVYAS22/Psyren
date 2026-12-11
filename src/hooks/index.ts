/* ==========================================================================
   Custom Hooks
   ============================================================================ */

import { useState, useEffect, useCallback, useRef } from 'react';
import { useMediaQuery } from './useMediaQuery';
import { useReducedMotion } from './useReducedMotion';
import { useLocalStorage } from './useLocalStorage';
import { useSpeechRecognition } from './useSpeechRecognition';
import { useKeyboardNavigation } from './useKeyboardNavigation';
import { useFocusTrap } from './useFocusTrap';

export {
  useMediaQuery,
  useReducedMotion,
  useLocalStorage,
  useSpeechRecognition,
  useKeyboardNavigation,
  useFocusTrap,
};

/* ==========================================================================
   useDebounce
   ============================================================================ */

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/* ==========================================================================
   useThrottle
   ============================================================================ */

export function useThrottle<T>(value: T, limit: number): T {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRan.current >= limit) {
        setThrottledValue(value);
        lastRan.current = Date.now();
      }
    }, limit - (Date.now() - lastRan.current));

    return () => {
      clearTimeout(handler);
    };
  }, [value, limit]);

  return throttledValue;
}

/* ==========================================================================
   useClickOutside
   ============================================================================ */

export function useClickOutside(
  ref: React.RefObject<HTMLElement>,
  handler: (event: MouseEvent | TouchEvent) => void
) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return;
      }
      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]);
}

/* ==========================================================================
   useOnScreen
   ============================================================================ */

export function useOnScreen(
  ref: React.RefObject<HTMLElement>,
  rootMargin = '0px'
): boolean {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [ref, rootMargin]);

  return isIntersecting;
}

/* ==========================================================================
   useToggle
   ============================================================================ */

export function useToggle(initialValue = false): [boolean, () => void, (value: boolean) => void] {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => setValue(v => !v), []);
  const set = useCallback((v: boolean) => setValue(v), []);

  return [value, toggle, set];
}

/* ==========================================================================
   useCounter
   ============================================================================ */

export function useCounter(initialValue = 0, step = 1) {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => setCount(c => c + step), [step]);
  const decrement = useCallback(() => setCount(c => c - step), [step]);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  const set = useCallback((value: number) => setCount(value), []);

  return { count, increment, decrement, reset, set };
}

/* ==========================================================================
   useInterval
   ============================================================================ */

export function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;

    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

/* ==========================================================================
   useTimeout
   ============================================================================ */

export function useTimeout(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;

    const id = setTimeout(() => savedCallback.current(), delay);
    return () => clearTimeout(id);
  }, [delay]);
}

/* ==========================================================================
   usePrevious
   ============================================================================ */

export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T>();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}

/* ==========================================================================
   useMounted
   ============================================================================ */

export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/* ==========================================================================
   useCopyToClipboard
   ============================================================================ */

export function useCopyToClipboard(): [boolean, (text: string) => Promise<void>] {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      setCopied(false);
    }
  }, []);

  return [copied, copy];
}

/* ==========================================================================
   useId
   ============================================================================ */

export function useId(prefix = ''): string {
  const idRef = useRef<string>();
  if (!idRef.current) {
    idRef.current = `${prefix}${Math.random().toString(36).substr(2, 9)}`;
  }
  return idRef.current;
}

/* ==========================================================================
   useEventListener
   ============================================================================ */

export function useEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  element: EventTarget = window
) {
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const listener = (event: Event) => savedHandler.current(event as WindowEventMap[K]);
    element.addEventListener(eventName, listener);
    return () => element.removeEventListener(eventName, listener);
  }, [eventName, element]);
}

/* ==========================================================================
   useWindowSize
   ============================================================================ */

export function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEventListener('resize', () => {
    setSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  });

  return size;
}

/* ==========================================================================
   useScrollPosition
   ============================================================================ */

export function useScrollPosition() {
  const [scrollPosition, setScrollPosition] = useState({ x: 0, y: 0 });

  useEventListener('scroll', () => {
    setScrollPosition({ x: window.scrollX, y: window.scrollY });
  });

  return scrollPosition;
}

/* ==========================================================================
   useAnimationFrame
   ============================================================================ */

export function useAnimationFrame(callback: (time: number) => void) {
  const requestRef = useRef<number>();
  const previousTimeRef = useRef<number>();

  const animate = useCallback((time: number) => {
    if (previousTimeRef.current !== undefined) {
      callback(time - previousTimeRef.current);
    }
    previousTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  }, [callback]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [animate]);
}

/* ==========================================================================
   useDeviceOrientation
   ============================================================================ */

export function useDeviceOrientation() {
  const [orientation, setOrientation] = useState({
    alpha: 0,
    beta: 0,
    gamma: 0,
  });

  useEventListener('deviceorientation', (event: DeviceOrientationEvent) => {
    setOrientation({
      alpha: event.alpha || 0,
      beta: event.beta || 0,
      gamma: event.gamma || 0,
    });
  });

  return orientation;
}

/* ==========================================================================
   useOnlineStatus
   ============================================================================ */

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEventListener('online', () => setIsOnline(true));
  useEventListener('offline', () => setIsOnline(false));

  return isOnline;
}

/* ==========================================================================
   useBattery
   ============================================================================ */

export function useBattery() {
  const [battery, setBattery] = useState<BatteryManager | null>(null);

  useEffect(() => {
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((b: BatteryManager) => {
        setBattery(b);
      });
    }
  }, []);

  return battery;
}

/* ==========================================================================
   useWakeLock
   ============================================================================ */

export function useWakeLock() {
  const [wakeLock, setWakeLock] = useState<WakeLockSentinel | null>(null);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported('wakeLock' in navigator);
  }, []);

  const requestWakeLock = useCallback(async () => {
    if (!isSupported) return;
    try {
      const lock = await (navigator as any).wakeLock.request('screen');
      setWakeLock(lock);
      lock.addEventListener('release', () => setWakeLock(null));
    } catch (err) {
      console.error('Wake lock failed:', err);
    }
  }, [isSupported]);

  const releaseWakeLock = useCallback(async () => {
    if (wakeLock) {
      await wakeLock.release();
      setWakeLock(null);
    }
  }, [wakeLock]);

  return { wakeLock, isSupported, requestWakeLock, releaseWakeLock };
}

/* ==========================================================================
   usePermissions
   ============================================================================ */

export function usePermissions(permissionNames: PermissionName[]) {
  const [permissions, setPermissions] = useState<Record<string, PermissionState>>({});

  useEffect(() => {
    const checkPermissions = async () => {
      const results: Record<string, PermissionState> = {};
      for (const name of permissionNames) {
        try {
          const result = await navigator.permissions.query({ name });
          results[name] = result.state;
        } catch {
          results[name] = 'prompt';
        }
      }
      setPermissions(results);
    };

    checkPermissions();
  }, [permissionNames.join(',')]);

  return permissions;
}

/* ==========================================================================
   useShare
   ============================================================================ */

export function useShare() {
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported('share' in navigator);
  }, []);

  const share = useCallback(async (data: ShareData) => {
    if (!isSupported) {
      // Fallback: copy to clipboard
      const text = `${data.title || ''}\n${data.text || ''}\n${data.url || ''}`;
      await navigator.clipboard.writeText(text);
      return;
    }
    try {
      await navigator.share(data);
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        console.error('Share failed:', err);
      }
    }
  }, [isSupported]);

  return { share, isSupported };
}

/* ==========================================================================
   useVibration
   ============================================================================ */

export function useVibration() {
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported('vibrate' in navigator);
  }, []);

  const vibrate = useCallback((pattern: number | number[]) => {
    if (isSupported) {
      navigator.vibrate(pattern);
    }
  }, [isSupported]);

  return { vibrate, isSupported };
}

/* ==========================================================================
   useFullscreen
   ============================================================================ */

export function useFullscreen(elementRef: React.RefObject<HTMLElement>) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const enterFullscreen = useCallback(async () => {
    if (elementRef.current) {
      try {
        await elementRef.current.requestFullscreen();
        setIsFullscreen(true);
      } catch (err) {
        console.error('Fullscreen failed:', err);
      }
    }
  }, [elementRef]);

  const exitFullscreen = useCallback(async () => {
    try {
      await document.exitFullscreen();
      setIsFullscreen(false);
    } catch (err) {
      console.error('Exit fullscreen failed:', err);
    }
  }, []);

  useEffect(() => {
    const handleChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleChange);
    return () => document.removeEventListener('fullscreenchange', handleChange);
  }, []);

  return { isFullscreen, enterFullscreen, exitFullscreen, toggle: isFullscreen ? exitFullscreen : enterFullscreen };
}