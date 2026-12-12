/* ==========================================================================
   Main App Component - Simple Test
   ============================================================================ */

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import './index.css';

const TestApp = () => {
  console.log('TestApp rendering...');
  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui' }}>
      <h1>Psyren - Test Page</h1>
      <p>If you see this, React is working!</p>
      <p>Time: {new Date().toLocaleTimeString()}</p>
    </div>
  );
};

const App = () => {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter>
        <TestApp />
      </BrowserRouter>
    </I18nextProvider>
  );
};

export default App;
