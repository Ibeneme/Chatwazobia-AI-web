import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import { AppRouter } from '@/lib/router/app-router';
import { normalizePath } from '@/lib/seo/metadata';

import './styles/globals.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages arrive with their HTML and say which path they were built for. Hydrate only
// when that matches; otherwise (dev server, or 404.html serving a shared /chat/<id> link) render fresh.
const builtFor = root.dataset.path;
if (root.firstElementChild && builtFor === normalizePath(window.location.pathname)) hydrateRoot(root, app);
else {
  root.replaceChildren();
  createRoot(root).render(app);
}
