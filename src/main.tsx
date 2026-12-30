import React from 'react';
import ReactDOM from 'react-dom/client';
import PortfolioContainer from './containers/PortfolioContainer';
import './styles/global.css';
import './styles/portfolio.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PortfolioContainer />
  </React.StrictMode>,
);
