import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import ServicePage from './components/ServicePage';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <main className="w-full bg-opm-red min-h-screen text-opm-white overflow-hidden relative selection:bg-opm-white selection:text-opm-red font-sans">
        {/* Global Noise Overlay */}
        <div className="noise-bg" />
        
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/:slug" element={<ServicePage />} />
        </Routes>
      </main>
    </HashRouter>
  );
};

export default App;