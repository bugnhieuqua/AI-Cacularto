import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';

// Workaround for React 19 trying to patch fetch in environments where it's getter-only
try {
  const originalFetch = window.fetch;
  Object.defineProperty(window, 'fetch', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: originalFetch,
  });
} catch (e) {
  console.warn('Could not make fetch writable:', e);
}

import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
