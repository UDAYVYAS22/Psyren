/* ==========================================================================
   Main Entry Point
   ============================================================================ */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Create root and render
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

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

// Handle PWA install prompt
let deferredPrompt: any;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  // Show install button after user has engaged with app
  setTimeout(() => {
    if (deferredPrompt && !localStorage.getItem('pwa-install-dismissed')) {
      // Show custom install prompt
      console.log('PWA install prompt available');
    }
  }, 30000); // Show after 30 seconds
});

// Handle PWA installed
window.addEventListener('appinstalled', () => {
  console.log('PWA was installed');
  deferredPrompt = null;
  localStorage.setItem('pwa-installed', 'true');
});

// Handle online/offline status
window.addEventListener('online', () => {
  console.log('App is online');
  // Sync data if needed
});

window.addEventListener('offline', () => {
  console.log('App is offline');
  // Show offline indicator
});

// Handle visibility change for background sync
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    // App became visible, check for updates
    console.log('App visible');
  }
});

// Handle PWA update
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // New service worker activated, reload page
    window.location.reload();
  });
}

// Error boundary for unhandled errors
window.addEventListener('error', (event) => {
  console.error('Unhandled error:', event.error);
  // Could send to error tracking service
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
  // Could send to error tracking service
});

// Performance monitoring
if ('performance' in window) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      console.log('Page load time:', perfData.loadEventEnd - perfData.startTime, 'ms');
    }, 0);
  });
}// force rebuild
