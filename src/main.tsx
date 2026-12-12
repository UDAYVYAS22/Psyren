/* ==========================================================================
   Main Entry Point
   ============================================================================ */

// Immediate console log to verify execution
console.log('🚀 main.tsx START - TOP LEVEL');

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Debug: Log that main.tsx is executing
console.log('🚀 main.tsx executing...');
console.log('React:', React.version);
console.log('ReactDOM:', typeof ReactDOM.createRoot);

// Create root and render
const rootElement = document.getElementById('root');
console.log('Root element:', rootElement);

if (!rootElement) {
  console.error('❌ Root element not found!');
} else {
  console.log('✅ Root element found, creating React root...');
  const root = ReactDOM.createRoot(rootElement);
  console.log('✅ React root created, rendering App...');
  
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log('✅ App rendered!');
}

// Service Worker Registration for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(
      (registration) => {
        console.log('SW registered: ', registration);
      },
      (registrationError) => {
        console.log('SW registration failed: ', registrationError);
      }
    );
  });
}

console.log('🏁 main.tsx finished');
