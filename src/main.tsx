import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import PortfolioContainer from './containers/PortfolioContainer';
import './styles/global.css';
import './styles/portfolio.css';

const rootElement = document.getElementById('root')!;
const application = (
  <React.StrictMode>
    <PortfolioContainer />
  </React.StrictMode>
);

if (rootElement.dataset.prerendered === 'case-study') {
  hydrateRoot(rootElement, application);
} else {
  createRoot(rootElement).render(application);
}
