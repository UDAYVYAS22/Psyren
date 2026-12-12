/* ==========================================================================
   Main App Component
   ============================================================================ */

import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { AnimatePresence } from 'framer-motion';
import i18n from './i18n';
import { PageLayout } from './components/layout/PageLayout';
import { HomeSection } from './components/sections/home/HomeSection';
import { FoodSection } from './components/sections/food/FoodSection';
import { WaterSection } from './components/sections/water/WaterSection';
import { WorkoutSection } from './components/sections/workout/WorkoutSection';
import { ProgressSection } from './components/sections/progress/ProgressSection';
import { SleepSection } from './components/sections/sleep/SleepSection';
import { MoodSection } from './components/sections/mood/MoodSection';
import { MedicinesSection } from './components/sections/medicines/MedicinesSection';
import { InsightsSection } from './components/sections/insights/InsightsSection';
import { SettingsSection } from './components/sections/settings/SettingsSection';
import { WellnessWalletSection } from './components/sections/wellnessWallet/WellnessWalletSection';
import { useUIStore } from './stores/useUIStore';
import { useSettingsStore } from './stores/useSettingsStore';
import { useProfileStore } from './stores/useProfileStore';
import { useFoodStore } from './stores/useFoodStore';
import { useWaterStore } from './stores/useWaterStore';
import { useWorkoutStore } from './stores/useWorkoutStore';
import { useProgressStore } from './stores/useProgressStore';
import { useSleepStore } from './stores/useSleepStore';
import { useMoodStore } from './stores/useMoodStore';
import { useMedicineStore } from './stores/useMedicineStore';
import { useWellnessWalletStore } from './stores/useWellnessWalletStore';
import { useInsightsStore } from './stores/useInsightsStore';
import { ToastContainer } from './components/ui/Toast';
import { MeshGradientBackground } from './components/ui/MeshGradientBackground';
import './index.css';

// Section component map
const sectionComponents: Record<string, React.ComponentType<any>> = {
  home: HomeSection,
  food: FoodSection,
  water: WaterSection,
  workout: WorkoutSection,
  progress: ProgressSection,
  sleep: SleepSection,
  mood: MoodSection,
  medicines: MedicinesSection,
  insights: InsightsSection,
  settings: SettingsSection,
  'wellness-wallet': WellnessWalletSection,
};

const SectionRenderer = ({ sectionId }: { sectionId: string }) => {
  const Component = sectionComponents[sectionId] || HomeSection;
  return <Component />;
};

const AppContent = () => {
  const { activeSection } = useUIStore();
  const { highContrast, theme, textSize, language, reducedMotion, simpleMode } = useSettingsStore();
  const { profile, onboardingComplete } = useProfileStore();

  // Apply theme and accessibility classes to document
  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
    document.documentElement.classList.toggle('simple-mode', simpleMode);
    document.documentElement.classList.remove('theme-aurora', 'theme-sunset', 'theme-ocean', 'theme-midnight');
    document.documentElement.classList.add(`theme-${theme}`);
    document.documentElement.style.setProperty('--text-scale', (textSize === 'normal' ? 1 : textSize === 'large' ? 1.25 : 1.5).toString());
    document.documentElement.lang = language;
    if (reducedMotion) {
      document.documentElement.setAttribute('data-reduced-motion', 'true');
    } else {
      document.documentElement.removeAttribute('data-reduced-motion');
    }
  }, [highContrast, theme, textSize, language, reducedMotion, simpleMode]);

  // Initialize stores
  useEffect(() => {
    // Initialize all stores
    useProfileStore.getState();
    useFoodStore.getState();
    useWaterStore.getState();
    useWorkoutStore.getState();
    useProgressStore.getState();
    useSleepStore.getState();
    useMoodStore.getState();
    useMedicineStore.getState();
    useWellnessWalletStore.getState();
    useInsightsStore.getState();
    useSettingsStore.getState();
    useUIStore.getState();

    // Set initial language
    i18n.changeLanguage(language);
  }, [language]);

  // Handle onboarding
  useEffect(() => {
    if (!onboardingComplete) {
      useUIStore.getState().openModal('onboarding');
    }
  }, [onboardingComplete]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + K for search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Focus search if available
      }
      // Escape to close modals
      if (e.key === 'Escape') {
        // Close any open modal
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <PageLayout>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/:sectionId" element={<SectionRenderer sectionId={useUIStore.getState().activeSection} />} />
            <Route path="/" element={<SectionRenderer sectionId="home" />} />
          </Routes>
        </AnimatePresence>
      </PageLayout>
      <MeshGradientBackground />
      <ToastContainer toasts={useUIStore.getState().toasts} onRemove={useUIStore.getState().removeToast} />
    </>
  );
};

const App = () => {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </I18nextProvider>
  );
};

export default App;