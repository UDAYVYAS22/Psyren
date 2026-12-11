/* ==========================================================================
   BigButton Component
   ============================================================================ */

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

interface BigButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'water' | 'calories' | 'workout' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
}

const sizeClasses = {
  sm: 'px-4 py-3 text-sm min-h-[44px]',
  md: 'px-6 py-4 text-base min-h-[56px]',
  lg: 'px-8 py-5 text-lg min-h-[64px]',
  xl: 'px-10 py-6 text-xl min-h-[72px]',
};

const variantClasses = {
  primary: 'bg-accent-water text-white hover:bg-teal-700 shadow-lg shadow-teal-500/30',
  secondary: 'bg-glass-bg border border-glass-border text-primary hover:bg-glass-bg-hover backdrop-blur-glass',
  ghost: 'bg-transparent text-primary hover:bg-glass-bg',
  danger: 'bg-accent-alert text-white hover:bg-rose-600 shadow-lg shadow-rose-500/30',
  water: 'bg-accent-water text-white hover:bg-teal-700 shadow-lg shadow-teal-500/30',
  calories: 'bg-accent-calories text-white hover:bg-orange-600 shadow-lg shadow-orange-500/30',
  workout: 'bg-accent-workout text-white hover:bg-violet-600 shadow-lg shadow-violet-500/30',
  success: 'bg-accent-success text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/30',
};

export const BigButton = forwardRef<HTMLButtonElement, BigButtonProps>(
  ({
    variant = 'primary',
    size = 'lg',
    fullWidth = false,
    loading = false,
    loadingText = 'Loading...',
    icon,
    iconPosition = 'left',
    children,
    disabled,
    className,
    ...props
  }, ref) => {
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        className={cn(
          'big-button inline-flex items-center justify-center gap-3 font-semibold rounded-xl transition-all duration-150',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.97]',
          sizeClasses[size],
          variantClasses[variant],
          fullWidth && 'w-full',
          className
        )}
        disabled={isDisabled}
        whileTap={{ scale: 0.97 }}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!loading && icon && iconPosition === 'left' && <span aria-hidden="true">{icon}</span>}
        <span>{loading ? loadingText : children}</span>
        {!loading && icon && iconPosition === 'right' && <span aria-hidden="true">{icon}</span>}
      </motion.button>
    );
  }
);

BigButton.displayName = 'BigButton';

/* ==========================================================================
   IconButton (for icon-only buttons with accessibility)
   ============================================================================ */

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  label: string; // Required for accessibility
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, label, variant = 'secondary', size = 'md', className, children, ...props }, ref) => {
    const sizeMap = {
      sm: 'p-2 min-w-[40px] min-h-[40px]',
      md: 'p-3 min-w-[48px] min-h-[48px]',
      lg: 'p-4 min-w-[56px] min-h-[56px]',
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          'icon-button inline-flex items-center justify-center rounded-xl transition-all duration-150',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.95]',
          sizeMap[size],
          variant === 'primary' && 'bg-accent-water text-white hover:bg-teal-700',
          variant === 'secondary' && 'bg-glass-bg border border-glass-border text-primary hover:bg-glass-bg-hover',
          variant === 'ghost' && 'bg-transparent text-primary hover:bg-glass-bg',
          variant === 'danger' && 'bg-accent-alert text-white hover:bg-rose-600',
          className
        )}
        aria-label={label}
        {...props}
      >
        <span aria-hidden="true">{icon}</span>
        {children}
        <span className="sr-only">{label}</span>
      </motion.button>
    );
  }
);

IconButton.displayName = 'IconButton';

/* ==========================================================================
   FloatingActionButton (FAB)
   ============================================================================ */

interface FloatingActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  label: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'md' | 'lg';
  tooltip?: string;
}

const positionClasses = {
  'bottom-right': 'fixed bottom-6 right-6',
  'bottom-left': 'fixed bottom-6 left-6',
  'top-right': 'fixed top-6 right-6',
  'top-left': 'fixed top-6 left-6',
};

export const FloatingActionButton = forwardRef<HTMLButtonElement, FloatingActionButtonProps>(
  ({
    icon,
    label,
    position = 'bottom-right',
    variant = 'primary',
    size = 'lg',
    tooltip,
    className,
    children,
    ...props
  }, ref) => {
    const sizeMap = {
      md: 'p-3 min-w-[56px] min-h-[56px]',
      lg: 'p-4 min-w-[64px] min-h-[64px]',
    };

    const variantMap = {
      primary: 'bg-accent-water text-white hover:bg-teal-700 shadow-xl shadow-teal-500/40',
      secondary: 'bg-glass-bg border border-glass-border text-primary hover:bg-glass-bg-hover shadow-xl',
      danger: 'bg-accent-alert text-white hover:bg-rose-600 shadow-xl shadow-rose-500/40',
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          'fab inline-flex items-center justify-center rounded-2xl transition-all duration-200 z-50',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'hover:scale-105 active:scale-95',
          sizeMap[size],
          variantMap[variant],
          positionClasses[position],
          className
        )}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={label}
        {...props}
      >
        <span aria-hidden="true">{icon}</span>
        {children}
        {tooltip && (
          <span className="absolute bottom-full right-0 mb-2 px-3 py-1.5 text-sm bg-glass-bg border border-glass-border rounded-lg text-primary glass-tooltip whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            {tooltip}
          </span>
        )}
      </motion.button>
    );
  }
);

FloatingActionButton.displayName = 'FloatingActionButton';

/* ==========================================================================
   ToggleButton (for on/off states)
   ============================================================================ */

interface ToggleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  pressed: boolean;
  onIcon?: React.ReactNode;
  offIcon?: React.ReactNode;
  onText?: string;
  offText?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(
  ({
    pressed,
    onIcon,
    offIcon,
    onText,
    offText,
    variant = 'primary',
    size = 'md',
    className,
    children,
    ...props
  }, ref) => {
    const sizeMap = {
      sm: 'px-3 py-2 text-sm min-h-[40px]',
      md: 'px-4 py-2.5 text-base min-h-[48px]',
      lg: 'px-6 py-3 text-lg min-h-[56px]',
    };

    const variantMap = {
      primary: 'bg-accent-water text-white hover:bg-teal-700',
      secondary: 'bg-glass-bg border border-glass-border text-primary hover:bg-glass-bg-hover',
      ghost: 'bg-transparent text-primary hover:bg-glass-bg',
    };

    const pressedStyles = pressed
      ? 'ring-2 ring-offset-2 ring-accent-water'
      : '';

    return (
      <motion.button
        ref={ref}
        className={cn(
          'toggle-button inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-150',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.97]',
          sizeMap[size],
          variantMap[variant],
          pressedStyles,
          className
        )}
        aria-pressed={pressed}
        {...props}
      >
        {pressed && onIcon ? <span aria-hidden="true">{onIcon}</span> : offIcon ? <span aria-hidden="true">{offIcon}</span> : null}
        <span>{pressed && onText ? onText : offText ? offText : children}</span>
      </motion.button>
    );
  }
);

ToggleButton.displayName = 'ToggleButton';