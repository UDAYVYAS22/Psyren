/* ==========================================================================
   GlassCard Component
   ============================================================================ */

import { ReactNode, forwardRef, HTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

interface GlassCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  children: ReactNode;
  variant?: 'default' | 'water' | 'calories' | 'workout' | 'success' | 'hover' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hover?: boolean;
  interactive?: boolean;
  className?: string;
}

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
  xl: 'p-8',
};

const variantClasses = {
  default: '',
  water: 'glass-water',
  calories: 'glass-calories',
  workout: 'glass-workout',
  success: 'glass-success',
  hover: 'glass-hover',
  interactive: 'glass-interactive',
};

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, variant = 'default', padding = 'md', hover = false, interactive = false, className, ...props }, ref) => {
    const combinedVariant = [
      variant,
      hover && 'hover',
      interactive && 'interactive',
    ].filter(Boolean).join(' ');

    return (
      <motion.div
        ref={ref}
        className={cn(
          'glass-card',
          paddingClasses[padding],
          variantClasses[variant as keyof typeof variantClasses],
          hover && 'glass-hover',
          interactive && 'glass-interactive',
          className
        )}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        whileHover={hover ? { y: -2, boxShadow: 'var(--shadow-glass-hover)' } : undefined}
        whileTap={interactive ? { scale: 0.98 } : undefined}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlassCard.displayName = 'GlassCard';

/* ==========================================================================
   GlassCard Sub-components
   ============================================================================ */

interface GlassCardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export const GlassCardHeader = forwardRef<HTMLDivElement, GlassCardHeaderProps>(
  ({ title, subtitle, action, icon, className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('flex items-start justify-between gap-4 mb-4', className)} {...props}>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            {icon && <span className="text-2xl" aria-hidden="true">{icon}</span>}
            <div>
              <h3 className="text-xl font-semibold text-primary glass-text-wrapper">{title}</h3>
              {subtitle && <p className="text-sm text-muted glass-text-wrapper">{subtitle}</p>}
            </div>
          </div>
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
        {children}
      </div>
    );
  }
);

GlassCardHeader.displayName = 'GlassCardHeader';

interface GlassCardContentProps extends HTMLAttributes<HTMLDivElement> {}

export const GlassCardContent = forwardRef<HTMLDivElement, GlassCardContentProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('', className)} {...props}>
        {children}
      </div>
    );
  }
);

GlassCardContent.displayName = 'GlassCardContent';

interface GlassCardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export const GlassCardFooter = forwardRef<HTMLDivElement, GlassCardFooterProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('flex items-center justify-between gap-4 mt-4 pt-4 border-t border-glass-border', className)} {...props}>
        {children}
      </div>
    );
  }
);

GlassCardFooter.displayName = 'GlassCardFooter';

/* ==========================================================================
   GlassPanel (lighter weight)
   ============================================================================ */

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ children, padding = 'md', className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'glass-panel',
          paddingClasses[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassPanel.displayName = 'GlassPanel';

/* ==========================================================================
   GlassModal (for modals)
   ============================================================================ */

interface GlassModalProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
}

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-4xl',
};

export const GlassModal = forwardRef<HTMLDivElement, GlassModalProps>(
  ({ children, size = 'md', closeOnOverlayClick = true, className, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          'glass-modal-content',
          sizeClasses[size],
          className
        )}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlassModal.displayName = 'GlassModal';