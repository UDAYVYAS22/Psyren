/* ==========================================================================
   Bottom Tab Bar Component (Mobile)
   ============================================================================ */

import { useTranslation } from 'react-i18next';
import { cn } from '../../utils/cn';
import { BottomTabItem } from '../ui/SidebarItem';
import { SECTIONS } from '../../data/constants';
import { useUIStore } from '../../stores/useUIStore';

interface BottomTabBarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  className?: string;
}

export const BottomTabBar = ({ activeSection, onNavigate, className }: BottomTabBarProps) => {
  const { t } = useTranslation();

  // Mobile sections (exclude settings from bottom bar, keep in drawer)
  const mobileSections = SECTIONS.filter(s => s.id !== 'settings' && s.id !== 'wellness-wallet');

  return (
    <nav
      className={cn(
        'bottom-tab-bar fixed bottom-0 left-0 right-0 z-50',
        'bg-glass-bg border-t border-glass-border backdrop-blur-glass',
        'md:hidden',
        className
      )}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex h-16">
        {mobileSections.map((section) => (
          <BottomTabItem
            key={section.id}
            icon={sectionIcons[section.id]}
            label={t(`navigation.${section.id}`)}
            labelHi={section.labelHi}
            labelOr={section.labelOr}
            active={activeSection === section.id}
            onClick={() => onNavigate(section.id)}
          />
        ))}
      </div>
    </nav>
  );
};

// Section icons for bottom tab bar
const sectionIcons: Record<string, React.ReactNode> = {
  home: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  food: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h4Z"/></svg>,
  water: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>,
  workout: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9h6v6"/><path d="M22 12l-3-9h6v6"/><path d="M14 12l-3-9h6v6"/><path d="M14 12h-4l-3 9h6v6"/></svg>,
  progress: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  sleep: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>,
  mood: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>,
  medicines: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
  insights: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>,
};