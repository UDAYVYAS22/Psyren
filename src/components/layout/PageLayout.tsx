/* ==========================================================================
   Page Layout Component
   ============================================================================ */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import { Sidebar } from './Sidebar';
import { BottomTabBar } from './BottomTabBar';
import { TopBar } from './TopBar';
import { SECTIONS } from '../../data/constants';
import { useUIStore } from '../../stores/useUIStore';
import { useSettingsStore } from '../../stores/useSettingsStore';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { MeshGradientBackground } from '../ui/MeshGradientBackground';
import { useTranslation } from 'react-i18next';

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export const PageLayout = ({ children, className }: PageLayoutProps) => {
  const {
    activeSection,
    sidebarOpen,
    sidebarCollapsed,
    setSidebarOpen,
    setSidebarCollapsed,
    onNavigate,
  } = useUIStore();
  const { highContrast } = useSettingsStore();
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId);
    if (window.innerWidth < 1024) {
      // Close mobile drawer
    }
  };

  const handleToggleSidebar = () => {
    if (window.innerWidth >= 1024) {
      // Toggle collapsed state on desktop
    } else {
      // Toggle mobile drawer
    }
  };

  const section = SECTIONS.find(s => s.id === activeSection);

  return (
    <div className={cn('page-container min-h-screen', highContrast && 'high-contrast', className)}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Mesh Gradient Background */}
      <MeshGradientBackground />

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {false && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {}}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      {!isMobile && (
        <Sidebar
          isOpen={true}
          onClose={() => {}}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => {}}
          activeSection={useUIStore.getState().activeSection}
          onNavigate={handleNavigate}
        />
      )}

      {/* Mobile Bottom Tab Bar */}
      <BottomTabBar
        activeSection={useUIStore.getState().activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main
        id="main-content"
        className={cn(
          'main-content flex-1 flex flex-col min-w-0',
          !isMobile && 'lg:ml-0',
          !isMobile && 'md:ml-64',
          'transition-all duration-300'
        )}
        role="main"
      >
        {/* Top Bar */}
        <TopBar
          activeSection={useUIStore.getState().activeSection}
          onMenuClick={() => {}}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => {}}
        />

        {/* Page Content */}
        <div className={cn('page-content flex-1 overflow-y-auto', 'pt-16 lg:pt-20')}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
              className="w-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

/* ==========================================================================
   Section Layout Wrapper
   ============================================================================ */

interface SectionLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const SectionLayout = ({ title, subtitle, children, action, className }: SectionLayoutProps) => {
  const { t } = useTranslation();

  return (
    <div className={cn('section-layout', className)}>
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-primary glass-text-wrapper">{title}</h1>
          {subtitle && <p className="text-sm text-muted glass-text-wrapper">{subtitle}</p>}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
      <div className="animate-fade-in">{children}</div>
    </div>
  );
};

/* ==========================================================================
   Card Grid Layout
   ============================================================================ */

interface CardGridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  gap?: number;
  className?: string;
}

export const CardGrid = ({
  children,
  columns = 3,
  gap = 6,
  className,
}: CardGridProps) => {
  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  const gapClasses = {
    2: 'gap-2',
    3: 'gap-3',
    4: 'gap-4',
    6: 'gap-6',
    8: 'gap-8',
  };

  return (
    <div
      className={cn(
        'grid',
        columnClasses[columns],
        gapClasses[gap as keyof typeof gapClasses],
        className
      )}
    >
      {children}
    </div>
  );
};

/* ==========================================================================
   Bento Grid (Dashboard style)
   ============================================================================ */

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export const BentoGrid = ({ children, className }: BentoGridProps) => {
  return (
    <div className={cn(
      'bento-grid grid gap-6',
      'grid-cols-1',
      'md:grid-cols-2',
      'lg:grid-cols-3',
      className
    )}>
      {children}
    </div>
  );
};

/* ==========================================================================
   Page Header with Breadcrumb
   ============================================================================ */

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: Array<{ label: string; href?: string }>;
  action?: React.ReactNode;
  className?: string;
}

export const PageHeader = ({
  title,
  subtitle,
  breadcrumb,
  action,
  className,
}: PageHeaderProps) => {
  return (
    <header className={cn('page-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6', className)}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted glass-text-wrapper">
        {breadcrumb?.map((item, index) => (
          <span key={index} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <a href={item.href} className="hover:text-primary transition-colors">
                {item.label}
              </a>
            ) : (
              <span className="text-primary font-medium">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-2">
        <div>
          <h1 className="text-2xl font-bold text-primary glass-text-wrapper">{title}</h1>
          {subtitle && <p className="text-sm text-muted glass-text-wrapper mt-1">{subtitle}</p>}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
    </header>
  );
};