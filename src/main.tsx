// free signals: https://194-242-56-10.sslip.io/m/gh
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/index.css';
import App from '@/app/App';
import { migrateStorageKeys } from '@/lib/storage';

migrateStorageKeys();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
