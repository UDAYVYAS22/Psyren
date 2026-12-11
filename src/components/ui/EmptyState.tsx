/* ==========================================================================
   EmptyState Component
   ============================================================================ */

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  illustration?: React.ReactNode;
  className?: string;
}

export const EmptyState = ({
  icon,
  title,
  description,
  action,
  secondaryAction,
  illustration,
  className,
}: EmptyStateProps) => {
  return (
    <motion.div
      className={cn('empty-state flex flex-col items-center justify-center text-center py-12 px-4', className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
    >
      {illustration ? (
        <div className="mb-6" aria-hidden="true">
          {illustration}
        </div>
      ) : (
        <div
          className="empty-state-icon mb-6 flex items-center justify-center w-20 h-20 rounded-2xl bg-glass-bg border border-glass-border"
          aria-hidden="true"
        >
          {icon || (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <line x1="9" y1="9" x2="15" y2="15" />
              <line x1="15" y1="9" x2="9" y2="15" />
            </svg>
          )}
        </div>
      )}

      <h3 className="text-xl font-bold text-primary mb-2 glass-text-wrapper">{title}</h3>
      
      {description && (
        <p className="text-muted mb-6 max-w-sm glass-text-wrapper">{description}</p>
      )}

      {(action || secondaryAction) && (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm">
          {action && (
            <button
              type="button"
              onClick={action.onClick}
              className={cn(
                'btn w-full sm:w-auto',
                action.variant === 'secondary' ? 'btn-secondary' : 'btn-primary'
              )}
            >
              {action.label}
            </button>
          )}
          {secondaryAction && (
            <button
              type="button"
              onClick={secondaryAction.onClick}
              className="btn btn-secondary w-full sm:w-auto"
            >
              {secondaryAction.label}
            </button>
          )}
        </div>
      )}
    </motion.div>
  );
};

/* ==========================================================================
   EmptyState Variants
   ============================================================================ */

export const EmptyStateVariants = {
  noData: (onAction?: () => void) => (
    <EmptyState
      title="No data yet"
      description="Get started by adding your first entry"
      action={onAction ? { label: 'Add Entry', onClick: onAction } : undefined}
      icon={
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      }
    />
  ),

  noResults: (query: string, onClear?: () => void) => (
    <EmptyState
      title="No results found"
      description={`No matches for "${query}". Try a different search term.`}
      action={onClear ? { label: 'Clear search', onClick: onClear, variant: 'secondary' } : undefined}
      icon={
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="9" y1="9" x2="9.01" y2="9.01" />
        </svg>
      }
    />
  ),

  noConnection: (onRetry?: () => void) => (
    <EmptyState
      title="No internet connection"
      description="Please check your connection and try again"
      action={onRetry ? { label: 'Retry', onClick: onRetry } : undefined}
      icon={
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
          <line x1="1" y1="1" x2="23" y2="23" />
          <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
          <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
          <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
          <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      }
    />
  ),

  emptyCart: (onShop?: () => void) => (
    <EmptyState
      title="Your cart is empty"
      description="Looks like you haven't added anything yet"
      action={onShop ? { label: 'Start Shopping', onClick: onShop } : undefined}
      secondaryAction={{ label: 'Browse Categories', onClick: () => {} }}
      icon={
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
      }
    />
  ),

  noNotifications: () => (
    <EmptyState
      title="No notifications"
      description="You're all caught up!"
      icon={
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      }
    />
  ),

  noWorkouts: (onStart?: () => void) => (
    <EmptyState
      title="No workouts yet"
      description="Start your fitness journey today"
      action={onStart ? { label: 'Start Workout', onClick: onStart } : undefined}
      icon={
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
          <path d="M22 12h-4l-3 9h6v6" />
          <path d="M22 12l-3-9h6v6" />
          <path d="M14 12l-3-9h6v6" />
          <path d="M14 12h-4l-3 9h6v6" />
          <path d="M6 12l-3-9h6v6" />
          <path d="M6 12h-4l-3 9h6v6" />
          <path d="M2 12l-3-9h6v6" />
          <path d="M2 12h-4l-3 9h6v6" />
        </svg>
      }
    />
  ),
};

/* ==========================================================================
   LoadingEmptyState (for loading states that might be empty)
   ============================================================================ */

interface LoadingEmptyStateProps {
  isLoading: boolean;
  emptyState: React.ReactNode;
  skeletonCount?: number;
}

export const LoadingEmptyState = ({
  isLoading,
  emptyState,
  skeletonCount = 3,
}: LoadingEmptyStateProps) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="skeleton h-20 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return <>{emptyState}</>;
};