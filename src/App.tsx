/* ==========================================================================
   Main App Component - Minimal Test
   ============================================================================ */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import { HomeSection } from './components/sections/home/HomeSection';
import './index.css';

const App = () => {
  console.log('App rendering...');
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeSection />} />
        </Routes>
      </BrowserRouter>
    </I18nextProvider>
  );
};

export default App;
