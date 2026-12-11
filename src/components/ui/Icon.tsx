/* ==========================================================================
   Icon Component
   ============================================================================ */

import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { createElement } from 'react';

// Re-export all Lucide icons for convenience
export * from 'lucide-react';

interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  name?: keyof typeof import('lucide-react');
  size?: number | string;
  weight?: 'thin' | 'light' | 'normal' | 'medium' | 'bold';
  color?: string;
  animated?: boolean;
  animationType?: 'spin' | 'pulse' | 'bounce' | 'shake';
  className?: string;
}

// Lucide icon components cache
const iconCache = new Map<string, React.ComponentType<any>>();

function getLucideIcon(name: string): React.ComponentType<any> | null {
  if (iconCache.has(name)) return iconCache.get(name)!;
  
  try {
    const lucide = require('lucide-react');
    const IconComponent = lucide[name];
    if (IconComponent) {
      iconCache.set(name, IconComponent);
      return IconComponent;
    }
  } catch {
    // Ignore errors
  }
  return null;
}

export const Icon = forwardRef<SVGSVGElement, IconProps>(
  ({
    name,
    size = 24,
    weight = 'normal',
    color = 'currentColor',
    animated = false,
    animationType = 'spin',
    className,
    style,
    ...props
  }, ref) => {
    const IconComponent = name ? getLucideIcon(name) : null;
    
    if (!IconComponent && name) {
      console.warn(`Icon "${name}" not found in lucide-react`);
    }

    const weightMap = {
      thin: '1',
      light: '1.5',
      normal: '2',
      medium: '2.5',
      bold: '3',
    };

    const strokeWidth = weightMap[weight];

    const animationClasses = {
      spin: 'animate-spin',
      pulse: 'animate-pulse',
      bounce: 'animate-bounce',
      shake: 'animate-shake',
    };

    return (
      <IconComponent
        ref={ref}
        width={size}
        height={size}
        strokeWidth={strokeWidth}
        stroke={color}
        className={cn(
          animated && animationClasses[animationType],
          className
        )}
        style={{ color, ...style }}
        {...props}
      />
    );
  }
);

Icon.displayName = 'Icon';

/* ==========================================================================
   IconButton (button with icon)
   ============================================================================ */

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  label: string; // Required for accessibility
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const iconButtonSizeClasses = {
  sm: 'p-2 min-w-[40px] min-h-[40px]',
  md: 'p-3 min-w-[48px] min-h-[48px]',
  lg: 'p-4 min-w-[56px] min-h-[56px]',
};

const iconButtonVariantClasses = {
  primary: 'bg-accent-water text-white hover:bg-teal-700 shadow-lg shadow-teal-500/30',
  secondary: 'bg-glass-bg border border-glass-border text-primary hover:bg-glass-bg-hover',
  ghost: 'bg-transparent text-primary hover:bg-glass-bg',
  danger: 'bg-accent-alert text-white hover:bg-rose-600 shadow-lg shadow-rose-500/30',
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({
    icon,
    label,
    variant = 'secondary',
    size = 'md',
    loading = false,
    className,
    disabled,
    children,
    ...props
  }, ref) => {
    return (
      <motion.button
        ref={ref}
        className={cn(
          'icon-button inline-flex items-center justify-center rounded-xl transition-all duration-150',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.95]',
          iconButtonSizeClasses[size],
          iconButtonVariantClasses[variant],
          className
        )}
        disabled={disabled || loading}
        aria-label={label}
        aria-busy={loading}
        whileTap={{ scale: 0.95 }}
        {...props}
      >
        {loading ? (
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : (
          <span aria-hidden="true">{icon}</span>
        )}
        <span className="sr-only">{label}</span>
        {children}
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
  className?: string;
}

const fabPositionClasses = {
  'bottom-right': 'fixed bottom-6 right-6',
  'bottom-left': 'fixed bottom-6 left-6',
  'top-right': 'fixed top-6 right-6',
  'top-left': 'fixed top-6 left-6',
};

const fabSizeClasses = {
  md: 'p-3 min-w-[56px] min-h-[56px]',
  lg: 'p-4 min-w-[64px] min-h-[64px]',
};

const fabVariantClasses = {
  primary: 'bg-accent-water text-white hover:bg-teal-700 shadow-xl shadow-teal-500/40',
  secondary: 'bg-glass-bg border border-glass-border text-primary hover:bg-glass-bg-hover shadow-xl',
  danger: 'bg-accent-alert text-white hover:bg-rose-600 shadow-xl shadow-rose-500/40',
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
    return (
      <motion.button
        ref={ref}
        className={cn(
          'fab inline-flex items-center justify-center rounded-2xl transition-all duration-200 z-50',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'hover:scale-105 active:scale-95',
          fabSizeClasses[size],
          fabVariantClasses[variant],
          fabPositionClasses[position],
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
   IconWrapper (for consistent icon sizing)
   ============================================================================ */

interface IconWrapperProps {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

const wrapperSizes = {
  xs: 'w-4 h-4',
  sm: 'w-5 h-5',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-10 h-10',
  '2xl': 'w-12 h-12',
};

export const IconWrapper = ({ children, size = 'md', className }: IconWrapperProps) => {
  return (
    <span className={cn('inline-flex items-center justify-center flex-shrink-0', wrapperSizes[size], className)} aria-hidden="true">
      {children}
    </span>
  );
};

/* ==========================================================================
   AnimatedIcon (for loading states)
   ============================================================================ */

interface AnimatedIconProps extends Omit<IconProps, 'animated' | 'animationType'> {
  animation?: 'spin' | 'pulse' | 'bounce' | 'shake' | 'none';
  speed?: 'slow' | 'normal' | 'fast';
}

export const AnimatedIcon = ({
  name,
  animation = 'spin',
  speed = 'normal',
  className,
  ...props
}: AnimatedIconProps) => {
  const speedClasses = {
    slow: 'animate-spin-slow',
    normal: 'animate-spin',
    fast: 'animate-spin-fast',
  };

  const animationMap = {
    spin: 'animate-spin',
    pulse: 'animate-pulse',
    bounce: 'animate-bounce',
    shake: 'animate-shake',
    none: '',
  };

  return (
    <Icon
      name={name}
      animated={animation !== 'none'}
      animationType={animation}
      className={cn(animationMap[animation], speedClasses[speed], className)}
      {...props}
    />
  );
};