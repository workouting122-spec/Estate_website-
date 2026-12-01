import {StrictMode, Suspense, lazy} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Loaded on demand so the Temple Night scene (and its pinned Three.js r149) stays out of the main bundle.
const TemplePage = lazy(() => import('./TemplePage.tsx'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {window.location.pathname.replace(/\/+$/, '') === '/temple' ? (
      <Suspense fallback={<div className="temple-page" />}>
        <TemplePage />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
