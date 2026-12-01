import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/fonts';
import '@/styles/reset.css';
import '@/styles/tokens.css';
import '@/styles/global.css';
import '@/locales';
import { applyTextOverrides } from './services/texts';
import { App } from './App';

// Textes surchargés dans l'admin (site_texts) — fusionnés dans i18n avant le rendu.
void applyTextOverrides();

const root = document.getElementById('root');
if (!root) throw new Error('#root introuvable');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
