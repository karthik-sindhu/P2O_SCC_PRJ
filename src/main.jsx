import '@bosch-adux/adux-library-npm/styles.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import SourcingRequestsList from './components/SourcingRequestsList';
import { IS_STANDALONE } from './api/config';
import './styles.css';

const Router = IS_STANDALONE ? HashRouter : BrowserRouter;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<SourcingRequestsList />} />
        <Route path="/sr/:srId" element={<App />} />
      </Routes>
    </Router>
  </React.StrictMode>
);
