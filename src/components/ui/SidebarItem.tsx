/* ==========================================================================
   SidebarItem Component
   ============================================================================ */

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  labelHi?: string;
  labelOr?: string;
  active?: boolean;
  onClick?: () => void;
  badge?: string | number;
  badgeColor?: 'water' | 'calories' | 'workout' | 'success' | 'alert';
  disabled?: boolean;
  className?: string;
}

export const SidebarItem = forwardRef<HTMLButtonElement, SidebarItemProps>(
  ({
    icon,
    label,
    labelHi,
    labelOr,
    active = false,
    onClick,
    badge,
    badgeColor = 'water',
    disabled = false,
    className,
  }, ref) => {
    const handleClick = () => {
      if (!disabled && onClick) {
        onClick();
      }
    };

    const badgeColorMap = {
      water: 'bg-accent-water',
      calories: 'bg-accent-calories',
      workout: 'bg-accent-workout',
      success: 'bg-accent-success',
      alert: 'bg-accent-alert',
    };

    return (
      <motion.button
        ref={ref}
        type="button"
        className={cn(
          'sidebar-item flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-150',
          'min-h-[56px] min-w-0',
          'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          active
            ? 'bg-accent-water/15 text-accent-water border-r-3 border-accent-water'
            : 'text-secondary hover:bg-glass-bg-hover hover:text-primary',
          className
        )}
        disabled={disabled}
        onClick={handleClick}
        whileTap={{ scale: 0.98 }}
        aria-current={active ? 'page' : undefined}
        aria-disabled={disabled}
      >
        <span className="flex-shrink-0" aria-hidden="true">
          {icon}
        </span>
        
        <span className="flex-1 truncate font-medium text-base glass-text-wrapper">
          {label}
        </span>
        
        {badge && (
          <span
            className={cn(
              'flex-shrink-0 px-2.5 py-0.5 text-xs font-semibold rounded-full',
              badgeColorMap[badgeColor],
              'text-white'
            )}
            aria-label={`${badge} notifications`}
          >
            {badge}
          </span>
        )}
      </motion.button>
    );
  }
);

SidebarItem.displayName = 'SidebarItem';

/* ==========================================================================
   CollapsedSidebarItem (for collapsed sidebar)
   ============================================================================ */

interface CollapsedSidebarItemProps {
  icon: React.ReactNode;
  label: string;
  labelHi?: string;
  labelOr?: string;
  active?: boolean;
  onClick?: () => void;
  badge?: string | number;
  badgeColor?: 'water' | 'calories' | 'workout' | 'success' | 'alert';
  disabled?: boolean;
  tooltipPosition?: 'right' | 'left';
  className?: string;
}

export const CollapsedSidebarItem = ({
  icon,
  label,
  labelHi,
  labelOr,
  active = false,
  onClick,
  badge,
  badgeColor = 'water',
  disabled = false,
  tooltipPosition = 'right',
  className,
}: CollapsedSidebarItemProps) => {
  const badgeColorMap = {
    water: 'bg-accent-water',
    calories: 'bg-accent-calories',
    workout: 'bg-accent-workout',
    success: 'bg-accent-success',
    alert: 'bg-accent-alert',
  };

  return (
    <button
      type="button"
      className={cn(
        'collapsed-sidebar-item relative flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl transition-all duration-150',
        'min-h-[56px] min-w-[56px]',
        'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        active
          ? 'bg-accent-water/15 text-accent-water'
          : 'text-secondary hover:bg-glass-bg-hover hover:text-primary',
        className
      )}
      disabled={disabled}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      aria-disabled={disabled}
      aria-label={label}
    >
      <span className="relative flex-shrink-0" aria-hidden="true">
        {icon}
        {badge && (
          <span
            className={cn(
              'absolute -top-1 -right-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full',
              badgeColorMap[badgeColor],
              'text-white'
            )}
            aria-label={`${badge} notifications`}
          >
            {badge > 9 ? '9+' : badge}
          </span>
        )}
      </span>
      
      <span className="text-xs font-medium text-center truncate w-full glass-text-wrapper">
        {label}
      </span>
    </button>
  );
};

/* ==========================================================================
   BottomTabItem (for mobile bottom navigation)
   ============================================================================ */

interface BottomTabItemProps {
  icon: React.ReactNode;
  activeIcon?: React.ReactNode;
  label: string;
  labelHi?: string;
  labelOr?: string;
  active?: boolean;
  onClick?: () => void;
  badge?: string | number;
  badgeColor?: 'water' | 'calories' | 'workout' | 'success' | 'alert';
  disabled?: boolean;
  className?: string;
}

export const BottomTabItem = ({
  icon,
  activeIcon,
  label,
  labelHi,
  labelOr,
  active = false,
  onClick,
  badge,
  badgeColor = 'water',
  disabled = false,
  className,
}: BottomTabItemProps) => {
  const badgeColorMap = {
    water: 'bg-accent-water',
    calories: 'bg-accent-calories',
    workout: 'bg-accent-workout',
    success: 'bg-accent-success',
    alert: 'bg-accent-alert',
  };

  return (
    <button
      type="button"
      className={cn(
        'bottom-tab-item flex flex-col items-center gap-1.5 px-3 py-2.5 rounded-xl transition-all duration-150',
        'min-h-[56px] min-w-[56px] flex-1',
        'focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-accent-water',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        active
          ? 'text-accent-water'
          : 'text-muted',
        className
      )}
      disabled={disabled}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      aria-disabled={disabled}
      aria-label={label}
    >
      <span className="relative" aria-hidden="true">
        {active && activeIcon ? activeIcon : icon}
        {badge && (
          <span
            className={cn(
              'absolute -top-1 -right-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full',
              badgeColorMap[badgeColor],
              'text-white'
            )}
            aria-label={`${badge} notifications`}
          >
            {badge > 9 ? '9+' : badge}
          </span>
        )}
      </span>
      
      <span className="text-xs font-medium text-center truncate glass-text-wrapper">
        {label}
      </span>
    </button>
  );
};

/* ==========================================================================
   Section Header with Navigation
   ============================================================================ */

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  backAction?: () => void;
  showBack?: boolean;
}

export const SectionHeader = ({
  title,
  subtitle,
  action,
  backAction,
  showBack = false,
}: SectionHeaderProps) => {
  return (
    <div className="flex items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        {showBack && backAction && (
          <button
            type="button"
            className="icon-button p-2 rounded-xl bg-glass-bg border border-glass-border text-secondary hover:bg-glass-bg-hover hover:text-primary"
            onClick={backAction}
            aria-label="Go back"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
        )}
        <div>
          <h1 className="text-2xl font-bold text-primary glass-text-wrapper">{title}</h1>
          {subtitle && <p className="text-sm text-muted glass-text-wrapper">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
};