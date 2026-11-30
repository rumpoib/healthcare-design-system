import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import { TokensPage } from './preview/TokensPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TokensPage />
  </StrictMode>,
);
