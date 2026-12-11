/* ==========================================================================
   Spinner Component
   ============================================================================ */

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface SpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'dots' | 'ring' | 'bars' | 'pulse';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'alert' | 'white';
  speed?: 'slow' | 'normal' | 'fast';
  label?: string;
  className?: string;
  'aria-label'?: string;
}

const sizeClasses = {
  xs: 'w-4 h-4',
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
};

const colorClasses = {
  primary: 'text-accent-water',
  secondary: 'text-secondary',
  success: 'text-accent-success',
  warning: 'text-amber-500',
  alert: 'text-accent-alert',
  white: 'text-white',
};

export const Spinner = ({
  size = 'md',
  variant = 'default',
  color = 'primary',
  speed = 'normal',
  label,
  className,
  'aria-label': ariaLabel,
}: SpinnerProps) => {
  const colorClass = colorClasses[color];
  const sizeClass = sizeClasses[size];
  const speedClass = speed === 'slow' ? 'animate-spin-slow' : speed === 'fast' ? 'animate-spin-fast' : '';

  if (variant === 'dots') {
    return (
      <div
        className={cn('spinner-dots flex items-center gap-1', className)}
        role="status"
        aria-label={ariaLabel || label || 'Loading'}
      >
        <span className={cn('w-2 h-2 rounded-full bg-current', colorClass)} style={{ animationDelay: '0ms' }} />
        <span className={cn('w-2 h-2 rounded-full bg-current', colorClass)} style={{ animationDelay: '150ms' }} />
        <span className={cn('w-2 h-2 rounded-full bg-current', colorClass)} style={{ animationDelay: '300ms' }} />
        <span className="sr-only">{label || 'Loading'}</span>
      </div>
    );
  }

  if (variant === 'ring') {
    return (
      <motion.div
        className={cn('spinner-ring relative inline-flex items-center justify-center', sizeClass, className)}
        role="status"
        aria-label={ariaLabel || label || 'Loading'}
        animate={{ rotate: 360 }}
        transition={{ duration: speed === 'slow' ? 2 : speed === 'fast' ? 0.5 : 1, repeat: Infinity, ease: 'linear' }}
      >
        <svg className={cn('w-full h-full', colorClass)} viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            opacity="0.25"
          />
          <path
            d="M12 2a10 10 0 0 1 10 10"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            className="opacity-75"
          />
        </svg>
        <span className="sr-only">{label || 'Loading'}</span>
      </motion.div>
    );
  }

  if (variant === 'bars') {
    return (
      <div
        className={cn('spinner-bars flex items-end gap-1 h-8', className)}
        role="status"
        aria-label={ariaLabel || label || 'Loading'}
      >
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className={cn('w-1 rounded bg-current', colorClass)}
            animate={{ height: [0.2, 1, 0.2] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }}
            style={{ height: '20%' }}
          />
        ))}
        <span className="sr-only">{label || 'Loading'}</span>
      </div>
    );
  }

  if (variant === 'pulse') {
    return (
      <motion.div
        className={cn('spinner-pulse rounded-full', sizeClass, colorClass, className)}
        role="status"
        aria-label={ariaLabel || label || 'Loading'}
        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
        transition={{ duration: speed === 'slow' ? 2 : speed === 'fast' ? 0.5 : 1, repeat: Infinity }}
      >
        <span className="sr-only">{label || 'Loading'}</span>
      </motion.div>
    );
  }

  // Default spinner
  return (
    <motion.svg
      className={cn('spinner-default', sizeClass, colorClass, speedClass, className)}
      viewBox="0 0 24 24"
      fill="none"
      role="status"
      aria-label={ariaLabel || label || 'Loading'}
      animate={{ rotate: 360 }}
      transition={{ duration: speed === 'slow' ? 2 : speed === 'fast' ? 0.5 : 1, repeat: Infinity, ease: 'linear' }}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        opacity="0.25"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        className="opacity-75"
      />
      <title>{label || 'Loading'}</title>
    </motion.svg>
  );
};

/* ==========================================================================
   LoadingOverlay (full screen)
   ============================================================================ */

interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
  spinnerVariant?: 'default' | 'dots' | 'ring' | 'bars' | 'pulse';
  spinnerSize?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const LoadingOverlay = ({
  isVisible,
  message = 'Loading...',
  spinnerVariant = 'ring',
  spinnerSize = 'lg',
  className,
}: LoadingOverlayProps) => {
  if (!isVisible) return null;

  return (
    <motion.div
      className={cn(
        'loading-overlay fixed inset-0 z-50 flex items-center justify-center p-4',
        'bg-black/50 backdrop-blur-sm',
        className
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="alertdialog"
      aria-modal="true"
      aria-label="Loading"
    >
      <motion.div
        className="glass-card p-8 max-w-sm w-full text-center"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <Spinner variant="ring" size="xl" />
        {message && (
          <p className="mt-4 text-primary glass-text-wrapper">{message}</p>
        )}
      </motion.div>
    </motion.div>
  );
};

/* ==========================================================================
   InlineLoading (for buttons/inputs)
   ============================================================================ */

interface InlineLoadingProps {
  isLoading: boolean;
  children?: React.ReactNode;
  size?: 'xs' | 'sm' | 'md';
  variant?: 'default' | 'dots' | 'ring';
}

export const InlineLoading = ({
  isLoading,
  children,
  size = 'sm',
  variant = 'dots',
}: InlineLoadingProps) => {
  if (!isLoading) return <>{children}</>;

  return (
    <span className="inline-flex items-center gap-2" aria-busy="true">
      <Spinner size={size} variant={variant} />
      {children && <span className="text-sm text-muted">{children}</span>}
    </span>
  );
};

/* ==========================================================================
   Skeleton (for content placeholders)
   ============================================================================ */

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'card';
  width?: string | number;
  height?: string | number;
  className?: string;
  count?: number;
  spacing?: number;
}

export const Skeleton = ({
  variant = 'rectangular',
  width = '100%',
  height,
  className,
  count = 1,
  spacing = 12,
}: SkeletonProps) => {
  const baseStyles = {
    background: 'linear-gradient(90deg, var(--glass-bg) 25%, var(--glass-bg-hover) 50%, var(--glass-bg) 75%)',
    backgroundSize: '200% 100%',
    animation: 'skeleton-pulse 1.5s ease-in-out infinite',
    borderRadius: 'var(--radius-md)',
  };

  const variants = {
    text: { height: height || '1rem', borderRadius: 'var(--radius-sm)', width: width || '60%' },
    circular: { width: width || '3rem', height: height || '3rem', borderRadius: '50%' },
    rectangular: { width: width || '100%', height: height || '1rem', borderRadius: 'var(--radius-md)' },
    card: { width: '100%', height: height || '12rem', borderRadius: 'var(--radius-xl)' },
  };

  const skeletonStyle = { ...baseStyles, ...variants[variant], width, height };

  const skeletons = Array.from({ length: count }, (_, i) => (
    <div
      key={i}
      style={skeletonStyle}
      className={cn('skeleton', i > 0 && `mt-${spacing}`, className)}
      aria-hidden="true"
    />
  ));

  return <div className="flex flex-col gap-3">{skeletons}</div>;
};

/* ==========================================================================
   PageSkeleton (for page layouts)
   ============================================================================ */

export const PageSkeleton = () => (
  <div className="space-y-6 p-6">
    <Skeleton variant="text" width="40%" />
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <Skeleton key={i} variant="card" />
      ))}
    </div>
  </div>
);

/* ==========================================================================
   ListSkeleton (for list layouts)
   ============================================================================ */

export const ListSkeleton = ({ count = 5 }: { count?: number }) => (
  <div className="space-y-4">
    {Array.from({ length: count }, (_, i) => (
      <div key={i} className="flex items-center gap-4 p-4 glass-card rounded-xl">
        <Skeleton variant="circular" size="lg" />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
        </div>
      </div>
    ))}
  </div>
);