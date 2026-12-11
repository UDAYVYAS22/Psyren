/* ==========================================================================
   Sidebar Component
   ============================================================================ */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { ChevronLeft, ChevronRight, Menu, X, Sun, Moon, Settings, User, HelpCircle, Home, Utensils, Droplets, Dumbbell, BarChart3, Moon as MoonIcon, Smile, Pill, Lightbulb, Cog } from 'lucide-react';
import { useUIStore } from '../../stores/useUIStore';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { useProfileStore } from '../../stores/useProfileStore';
import { SECTIONS } from '../../data/constants';
import { BigButton } from '../ui/BigButton';
import { Toggle } from '../ui/Toggle';
import { GlassCard } from '../ui/GlassCard';
import { useTranslation } from 'react-i18next';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
  className?: string;
}

const sectionIcons = {
  home: Home,
  food: Utensils,
  water: Droplets,
  workout: Dumbbell,
  progress: BarChart3,
  sleep: MoonIcon,
  mood: Smile,
  medicines: Pill,
  insights: Lightbulb,
  settings: Cog,
};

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

const SidebarItem = ({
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
}: SidebarItemProps) => {
  const { t } = useTranslation();
  const badgeColorMap = {
    water: 'bg-accent-water',
    calories: 'bg-accent-calories',
    workout: 'bg-accent-workout',
    success: 'bg-accent-success',
    alert: 'bg-accent-alert',
  };

  return (
    <motion.button
      type="button"
      className={cn(
        'sidebar-item relative flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-150',
        'min-h-[56px]',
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
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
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
      
      <span className="text-base font-medium text-center truncate flex-1 glass-text-wrapper">
        {label}
      </span>
      
      {labelHi && (
        <span className="text-xs text-muted hidden md:inline glass-text-wrapper">
          ({labelHi})
        </span>
      )}
      
      {labelOr && (
        <span className="text-xs text-muted hidden lg:inline glass-text-wrapper">
          / {labelOr}
        </span>
      )}
    </motion.button>
  );
};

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

CollapsedSidebarItem.displayName = 'CollapsedSidebarItem';

/* ==========================================================================
   Main Sidebar Component
   ============================================================================ */

export const Sidebar = ({
  isOpen,
  onClose,
  isCollapsed,
  onToggleCollapse,
  activeSection,
  onNavigate,
  className,
}: SidebarProps) => {
  const { t } = useTranslation();
  const { theme, highContrast, simpleMode, reducedMotion, toggleHighContrast, toggleSimpleMode, toggleReducedMotion } = useSettingsStore();
  const { profile } = useProfileStore();
  const { sidebarWidth, sidebarCollapsedWidth } = useUIStore();
  const [isHovered, setIsHovered] = useState(false);

  const currentWidth = isCollapsed ? sidebarCollapsedWidth : sidebarWidth;

  const sidebarItems = [
    { id: 'home', label: t('nav.home'), labelHi: t('nav.homeHi'), labelOr: t('nav.homeOr'), icon: <sectionIcons.home className="w-6 h-6" /> },
    { id: 'food', label: t('nav.food'), labelHi: t('nav.foodHi'), labelOr: t('nav.foodOr'), icon: <sectionIcons.food className="w-6 h-6" /> },
    { id: 'water', label: t('nav.water'), labelHi: t('nav.waterHi'), labelOr: t('nav.waterOr'), icon: <sectionIcons.water className="w-6 h-6" /> },
    { id: 'workout', label: t('nav.workout'), labelHi: t('nav.workoutHi'), labelOr: t('nav.workoutOr'), icon: <sectionIcons.workout className="w-6 h-6" /> },
    { id: 'progress', label: t('nav.progress'), labelHi: t('nav.progressHi'), labelOr: t('nav.progressOr'), icon: <sectionIcons.progress className="w-6 h-6" /> },
    { id: 'sleep', label: t('nav.sleep'), labelHi: t('nav.sleepHi'), labelOr: t('nav.sleepOr'), icon: <sectionIcons.sleep className="w-6 h-6" /> },
    { id: 'mood', label: t('nav.mood'), labelHi: t('nav.moodHi'), labelOr: t('nav.moodOr'), icon: <sectionIcons.mood className="w-6 h-6" /> },
    { id: 'medicines', label: t('nav.medicines'), labelHi: t('nav.medicinesHi'), labelOr: t('nav.medicinesOr'), icon: <sectionIcons.medicines className="w-6 h-6" /> },
    { id: 'insights', label: t('nav.insights'), labelHi: t('nav.insightsHi'), labelOr: t('nav.insightsOr'), icon: <sectionIcons.insights className="w-6 h-6" /> },
    { id: 'settings', label: t('nav.settings'), labelHi: t('nav.settingsHi'), labelOr: t('nav.settingsOr'), icon: <sectionIcons.settings className="w-6 h-6" /> },
  ];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.aside
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className={cn(
            'sidebar fixed inset-y-0 left-0 z-50 flex flex-col glass-card border-r border-glass-border overflow-y-auto',
            'transition-all duration-300 ease-in-out',
            isCollapsed ? `w-[${sidebarCollapsedWidth}px]` : `w-[${sidebarWidth}px]`,
            className
          )}
          style={{ width: currentWidth }}
          role="navigation"
          aria-label="Main navigation"
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[-1] bg-black/50 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-glass-border">
            {!isCollapsed && (
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-accent-water/20 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-accent-water" />
                </div>
                <div className="min-w-0">
                  <h1 className="text-xl font-bold text-primary glass-text-wrapper truncate">Psyren</h1>
                  <p className="text-xs text-muted glass-text-wrapper truncate">Health & Wellness</p>
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={onToggleCollapse}
              className={cn(
                'p-2 rounded-lg transition-all duration-200 flex-shrink-0',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-water focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
                isCollapsed
                  ? 'text-primary hover:bg-glass-bg-hover'
                  : 'text-secondary hover:bg-glass-bg-hover hover:text-primary'
              )}
              aria-label={isCollapsed ? t('sidebar.expand') : t('sidebar.collapse')}
              aria-expanded={!isCollapsed}
            >
              {isCollapsed ? (
                <ChevronRight className="w-6 h-6" />
              ) : (
                <ChevronLeft className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* User Profile */}
          {!isCollapsed && (
            <GlassCard className="m-4 p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-accent-water/20 flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-accent-water" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-primary glass-text-wrapper truncate">
                    {profile?.name || t('profile.guest')}
                  </p>
                  <p className="text-sm text-muted glass-text-wrapper truncate">
                    {profile?.goal ? t(`goals.${profile.goal}`) : t('profile.setup')}
                  </p>
                </div>
              </div>
            </GlassCard>
          )}

          {/* Navigation */}
          <nav className="flex-1 px-3 py-2 space-y-1" aria-label="Main sections">
            {sidebarItems.map((item) => (
              <SidebarItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                labelHi={item.labelHi}
                labelOr={item.labelOr}
                active={activeSection === item.id}
                onClick={() => {
                  onNavigate(item.id);
                  if (window.innerWidth < 1024) {
                    onClose();
                  }
                }}
              />
            ))}
          </nav>

          {/* Footer - Quick Actions */}
          {!isCollapsed && (
            <div className="p-4 border-t border-glass-border space-y-3">
              <GlassCard className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-primary glass-text-wrapper">Quick Actions</h3>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <BigButton
                    variant="secondary"
                    size="sm"
                    icon={<Plus className="w-4 h-4" />}
                    onClick={() => onNavigate('food')}
                    className="min-h-[56px]"
                  >
                    {t('quick.addMeal')}
                  </BigButton>
                  <BigButton
                    variant="secondary"
                    size="sm"
                    icon={<Droplets className="w-4 h-4" />}
                    onClick={() => onNavigate('water')}
                    className="min-h-[56px]"
                  >
                    {t('quick.addWater')}
                  </BigButton>
                  <BigButton
                    variant="secondary"
                    size="sm"
                    icon={<Dumbbell className="w-4 h-4" />}
                    onClick={() => onNavigate('workout')}
                    className="min-h-[56px]"
                  >
                    {t('quick.startWorkout')}
                  </BigButton>
                  <BigButton
                    variant="secondary"
                    size="sm"
                    icon={<Pill className="w-4 h-4" />}
                    onClick={() => onNavigate('medicines')}
                    className="min-h-[56px]"
                  >
                    {t('quick.logMeds')}
                  </BigButton>
                </div>
              </GlassCard>

              {/* Theme Toggle */}
              <div className="flex items-center gap-3 p-3 rounded-xl glass-card">
                <Sun className="w-5 h-5 text-secondary flex-shrink-0" aria-hidden="true" />
                <div className="flex-1">
                  <p className="font-medium text-primary glass-text-wrapper">Theme</p>
                  <p className="text-xs text-muted glass-text-wrapper">{theme}</p>
                </div>
                <Toggle
                  checked={theme === 'dark'}
                  onChange={() => {
                    // Theme toggle handled by settings
                  }}
                  disabled
                  size="sm"
                />
              </div>

              {/* Accessibility Toggles */}
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-3 rounded-xl glass-card cursor-pointer hover:bg-glass-bg-hover transition-colors">
                  <Shield className="w-5 h-5 text-secondary flex-shrink-0" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-primary glass-text-wrapper">High Contrast</p>
                    <p className="text-xs text-muted glass-text-wrapper">Better readability</p>
                  </div>
                  <Toggle
                    checked={highContrast}
                    onChange={toggleHighContrast}
                    size="sm"
                    aria-label="High contrast mode"
                  />
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl glass-card cursor-pointer hover:bg-glass-bg-hover transition-colors">
                  <Zap className="w-5 h-5 text-secondary flex-shrink-0" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-primary glass-text-wrapper">Reduced Motion</p>
                    <p className="text-xs text-muted glass-text-wrapper">Minimize animations</p>
                  </div>
                  <Toggle
                    checked={reducedMotion}
                    onChange={toggleReducedMotion}
                    size="sm"
                    aria-label="Reduced motion"
                  />
                </label>
              </div>

              {/* App Version */}
              <div className="text-center text-xs text-muted glass-text-wrapper pt-2">
                Psyren v1.0.0
              </div>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;