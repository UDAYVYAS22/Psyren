/* ==========================================================================
   Badge Component
   ============================================================================ */

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'alert' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  animated?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
};

const variantClasses = {
  primary: 'bg-accent-water/15 text-accent-water border border-accent-water/30',
  secondary: 'bg-glass-bg text-primary border border-glass-border',
  success: 'bg-accent-success/15 text-accent-success border border-accent-success/30',
  warning: 'bg-amber-500/15 text-amber-500 border border-amber-500/30',
  alert: 'bg-accent-alert/15 text-accent-alert border border-accent-alert/30',
  outline: 'bg-transparent text-primary border border-glass-border',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, variant = 'primary', size = 'md', dot = false, animated = false, className }, ref) => {
    const Component = animated ? motion.span : 'span';

    return (
      <Component
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1.5 font-medium rounded-full',
          'whitespace-nowrap',
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        {dot && (
          <span
            className={cn(
              'w-1.5 h-1.5 rounded-full flex-shrink-0',
              variant === 'primary' && 'bg-accent-water',
              variant === 'success' && 'bg-accent-success',
              variant === 'warning' && 'bg-amber-500',
              variant === 'alert' && 'bg-accent-alert',
              variant === 'secondary' && 'bg-primary',
              variant === 'outline' && 'bg-primary',
            )}
            aria-hidden="true"
          />
        )}
        {children}
      </Component>
    );
  }
);

Badge.displayName = 'Badge';

/* ==========================================================================
   Badge Variants
   ============================================================================ */

export const PrimaryBadge = ({ children, ...props }: Omit<BadgeProps, 'variant'>) => (
  <Badge variant="primary" {...props}>{children}</Badge>
);

export const SuccessBadge = ({ children, ...props }: Omit<BadgeProps, 'variant'>) => (
  <Badge variant="success" {...props}>{children}</Badge>
);

export const WarningBadge = ({ children, ...props }: Omit<BadgeProps, 'variant'>) => (
  <Badge variant="warning" {...props}>{children}</Badge>
);

export const AlertBadge = ({ children, ...props }: Omit<BadgeProps, 'variant'>) => (
  <Badge variant="alert" {...props}>{children}</Badge>
);

export const OutlineBadge = ({ children, ...props }: Omit<BadgeProps, 'variant'>) => (
  <Badge variant="outline" {...props}>{children}</Badge>
);

/* ==========================================================================
   StatusBadge (for status indicators)
   ============================================================================ */

interface StatusBadgeProps {
  status: 'active' | 'inactive' | 'pending' | 'completed' | 'failed' | 'paused';
  showDot?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const statusConfig = {
  active: { variant: 'success' as const, label: 'Active' },
  inactive: { variant: 'secondary' as const, label: 'Inactive' },
  pending: { variant: 'warning' as const, label: 'Pending' },
  completed: { variant: 'primary' as const, label: 'Completed' },
  failed: { variant: 'alert' as const, label: 'Failed' },
  paused: { variant: 'warning' as const, label: 'Paused' },
};

export const StatusBadge = ({ status, showDot = true, size = 'md', className }: StatusBadgeProps) => {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} size={size} dot={showDot} className={className}>
      {config.label}
    </Badge>
  );
};

/* ==========================================================================
   CountBadge (for notification counts)
   ============================================================================ */

interface CountBadgeProps {
  count: number;
  max?: number;
  variant?: 'primary' | 'alert' | 'success';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const CountBadge = ({ count, max = 99, variant = 'primary', size = 'sm', className }: CountBadgeProps) => {
  if (count <= 0) return null;
  
  const displayCount = count > max ? `${max}+` : count.toString();
  
  return (
    <Badge variant={variant} size={size} className={cn('min-w-[20px] text-center', className)}>
      {displayCount}
    </Badge>
  );
};

/* ==========================================================================
   ProgressBadge (shows progress percentage)
   ============================================================================ */

interface ProgressBadgeProps {
  progress: number; // 0-100
  label?: string;
  variant?: 'primary' | 'success' | 'warning' | 'alert';
  size?: 'sm' | 'md' | 'lg';
  showBar?: boolean;
  className?: string;
}

export const ProgressBadge = ({ progress, label, variant = 'primary', size = 'md', showBar = false, className }: ProgressBadgeProps) => {
  const clampedProgress = Math.max(0, Math.min(100, Math.round(progress)));
  
  // Choose variant based on progress if not explicitly set
  const computedVariant = variant === 'primary' 
    ? (clampedProgress >= 100 ? 'success' : clampedProgress >= 75 ? 'primary' : clampedProgress >= 50 ? 'warning' : 'alert')
    : variant;

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <Badge variant={computedVariant} size={size} dot>
        {clampedProgress}%
      </Badge>
      {label && <span className="text-sm text-muted glass-text-wrapper">{label}</span>}
      {showBar && (
        <div className="w-20 h-1.5 bg-glass-bg rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-current rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${clampedProgress}%` }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          />
        </div>
      )}
    </div>
  );
};

/* ==========================================================================
   AchievementBadge (for unlocked achievements)
   ============================================================================ */

interface AchievementBadgeProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  unlocked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AchievementBadge = ({
  icon,
  title,
  description,
  unlocked = true,
  size = 'md',
  className,
}: AchievementBadgeProps) => {
  const sizeMap = {
    sm: { badge: 'px-2 py-1 text-xs', icon: 'w-4 h-4', title: 'text-xs', desc: 'text-[10px]' },
    md: { badge: 'px-3 py-2 text-sm', icon: 'w-5 h-5', title: 'text-sm', desc: 'text-xs' },
    lg: { badge: 'px-4 py-3 text-base', icon: 'w-7 h-7', title: 'text-base', desc: 'text-sm' },
  };

  const sizes = sizeMap[size];

  return (
    <motion.div
      className={cn('achievement-badge flex items-start gap-3 p-3 rounded-xl', className)}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: unlocked ? 1 : 0.5, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 12 }}
    >
      <div
        className={cn(
          'flex-shrink-0 rounded-xl flex items-center justify-center',
          sizes.badge,
          unlocked
            ? 'bg-accent-water/20 text-accent-water'
            : 'bg-glass-bg text-muted'
        )}
        aria-hidden="true"
      >
        <span className={sizes.icon} aria-hidden="true">{icon}</span>
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className={cn('font-semibold truncate', sizes.title, unlocked ? 'text-primary' : 'text-muted')}>
          {title}
        </h4>
        {description && (
          <p className={cn('truncate', sizes.desc, 'text-muted')}>
            {description}
          </p>
        )}
      </div>
      
      {unlocked && (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          className="flex-shrink-0 p-1 text-accent-success"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
};