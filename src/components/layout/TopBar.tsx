/* ==========================================================================
   Top Bar Component (Desktop)
   ============================================================================ */

import { useTranslation } from 'react-i18next';
import { cn } from '../../utils/cn';
import { Menu, X, Sun, Moon, Bell, Settings, User, HelpCircle, ChevronDown, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useUIStore } from '../../stores/useUIStore';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { useProfileStore } from '../../stores/useProfileStore';
import { Avatar } from '../ui/Avatar';
import { Toggle } from '../ui/Toggle';
import { Select } from '../ui/Select';
import { BigButton } from '../ui/BigButton';
import { HelpButton } from '../ui/HelpButton';
import { LANGUAGES, THEMES, TEXT_SIZES } from '../../data/constants';
import { useTranslation } from 'react-i18next';

interface TopBarProps {
  activeSection: string;
  onMenuClick: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  className?: string;
}

export const TopBar = ({
  activeSection,
  onMenuClick,
  sidebarOpen,
  onToggleSidebar,
  className,
}: TopBarProps) => {
  const { t, i18n } = useTranslation();
  const { theme, textSize, language, highContrast, setTheme, setTextSize, setLanguage, toggleHighContrast } = useSettingsStore();
  const { profile } = useProfileStore();
  const { activeModal, openModal } = useUIStore();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setShowThemeMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sectionLabels: Record<string, string> = {
    home: 'Home',
    food: 'Food',
    water: 'Water',
    workout: 'Workout',
    progress: 'Progress',
    sleep: 'Sleep',
    mood: 'Mood',
    medicines: 'Medicines',
    insights: 'Insights',
    settings: 'Settings',
    'wellness-wallet': 'Wellness Wallet',
  };

  return (
    <header
      className={cn(
        'top-bar fixed top-0 left-0 right-0 z-40 h-16',
        'bg-glass-bg border-b border-glass-border backdrop-blur-glass',
        'flex items-center justify-between px-4 md:px-6',
        className
      )}
      role="banner"
    >
      {/* Left Section - Menu & Section Title */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="icon-button p-2 rounded-xl lg:hidden"
          aria-label="Open menu"
          aria-expanded={false}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div className="hidden md:block">
          <h1 className="text-xl font-bold text-primary glass-text-wrapper">
            {t(`navigation.${activeSection}`) || activeSection}
          </h1>
        </div>
      </div>

      {/* Center - Quick Actions (Desktop) */}
      <div className="hidden lg:flex items-center gap-2">
        <HelpButton variant="icon" content="Get help with this section" />
      </div>

      {/* Right Section - User, Theme, Language, Notifications */}
      <div className="flex items-center gap-2">
        {/* Theme Selector */}
        <div ref={themeMenuRef} className="relative">
          <button
            type="button"
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            className="icon-button p-2 rounded-xl"
            aria-label="Change theme"
            aria-expanded={showThemeMenu}
            aria-haspopup="true"
          >
            <Sun className="w-5 h-5" />
          </button>

          <AnimatePresence>
            {showThemeMenu && (
              <motion.div
                ref={themeMenuRef}
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                className="absolute top-full right-0 mt-2 w-56 glass-card rounded-xl shadow-lg p-2"
                role="menu"
                aria-label="Theme selection"
              >
                <div className="px-2 py-1 text-xs font-semibold text-muted glass-text-wrapper">
                  Theme
                </div>
                {THEMES.map((themeOption) => (
                  <button
                    key={themeOption.id}
                    type="button"
                    onClick={() => { setTheme(themeOption.id); setShowThemeMenu(false); }}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left',
                      'hover:bg-glass-bg-hover transition-colors',
                      theme === themeOption.id && 'bg-accent-water/10 text-accent-water'
                    )}
                    role="menuitemradio"
                    aria-checked={theme === themeOption.id}
                  >
                    <span className="w-3 h-3 rounded-full border-2" style={{
                      background: themeOption.preview.split(' ')[1],
                      borderColor: themeOption.preview.split(' ')[3],
                    }} />
                    <span className="font-medium glass-text-wrapper">{t(`themes.${themeOption.id}`)}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Language Selector */}
        <div className="relative">
          <Select
            value={language}
            onChange={(val) => setLanguage(val as 'en' | 'hi' | 'or')}
            options={LANGUAGES.map(l => ({ value: l.code, label: `${l.flag} ${l.nativeLabel}` }))}
            placeholder={t('common.language')}
            size="sm"
            className="w-40"
          />

          {/* High Contrast Toggle */}
          <Tooltip content={t('settings.highContrast')} position="bottom">
            <Toggle
              checked={highContrast}
              onChange={toggleHighContrast}
              size="sm"
              variant="switch"
              label={t('settings.highContrast')}
            />
          </Tooltip>

          {/* Text Size Selector */}
          <Tooltip content={t('settings.textSize')} position="bottom">
            <Select
              value={textSize}
              onChange={(val) => setTextSize(val as 'normal' | 'large' | 'xl')}
              options={TEXT_SIZES.map(t => ({ value: t.id, label: t.label }))}
              placeholder={t('settings.textSize')}
              size="sm"
              className="w-36"
            />
          </Tooltip>

          {/* Notifications */}
          <button
            type="button"
            className="icon-button p-2 rounded-xl relative"
            aria-label="Notifications"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-alert text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* User Menu */}
          <div ref={userMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-glass-bg-hover transition-colors"
              aria-label="User menu"
              aria-expanded={showUserMenu}
              aria-haspopup="true"
            >
              <Avatar
                src={profile?.avatar}
                name={profile?.name}
                size="sm"
              />
              <span className="hidden md:block font-medium text-primary glass-text-wrapper">
                {profile?.name || t('common.user')}
              </span>
              <ChevronDown className="w-4 h-4 text-muted" />
            </button>

            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  ref={userMenuRef}
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="absolute top-full right-0 mt-2 w-56 glass-card rounded-xl shadow-lg"
                  role="menu"
                  aria-label="User menu"
                >
                  <div className="p-2 border-b border-glass-border">
                    <div className="px-2 py-2">
                      <p className="font-semibold text-primary glass-text-wrapper">{profile?.name || t('common.user')}</p>
                      <p className="text-sm text-muted glass-text-wrapper">{profile?.email || 'user@psyren.app'}</p>
                    </div>
                  </div>

                  <div className="py-1">
                    <button
                      type="button"
                      role="menuitem"
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left hover:bg-glass-bg-hover transition-colors"
                      onClick={() => { openModal('settings-profile'); setShowUserMenu(false); }}
                    >
                      <User className="w-5 h-5" />
                      <span className="font-medium glass-text-wrapper">{t('settings.profile')}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left hover:bg-glass-bg-hover transition-colors"
                      onClick={() => { openModal('settings'); setShowUserMenu(false); }}
                    >
                      <Settings className="w-5 h-5" />
                      <span className="font-medium glass-text-wrapper">{t('common.settings')}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left hover:bg-glass-bg-hover transition-colors text-accent-alert"
                      onClick={() => { /* logout */ }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      <span className="font-medium text-accent-alert glass-text-wrapper">{t('common.logout')}</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

TopBar.displayName = 'TopBar';