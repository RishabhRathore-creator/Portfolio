import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Theme } from '@astryxdesign/core/theme';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import App from './App.jsx';
import { portfolioTheme } from './themes/portfolioTheme.js';
import './styles/tokens.css';
import './styles/global.css';
import './styles/app.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Theme theme={portfolioTheme} mode="dark">
      <App />
    </Theme>
  </StrictMode>
);
