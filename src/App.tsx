/* ==========================================================================
   Main App Component - Simple Working Version
   ============================================================================ */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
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
import './index.css';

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

const App = () => {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter>
        <Routes>
          <Route path="/:sectionId" element={<SectionRenderer sectionId="home" />} />
          <Route path="/" element={<SectionRenderer sectionId="home" />} />
        </Routes>
      </BrowserRouter>
    </I18nextProvider>
  );
};

export default App;
