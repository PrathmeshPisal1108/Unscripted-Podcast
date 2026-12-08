import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import ScrollToTop from './components/common/ScrollToTop';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import EpisodesPage from './pages/EpisodesPage';
import GuestsPage from './pages/GuestsPage';
import SponsorsPage from './pages/SponsorsPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Main Routed WebApp Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/episodes" element={<EpisodesPage />} />
          <Route path="/guests" element={<GuestsPage />} />
          <Route path="/sponsors" element={<SponsorsPage />} />
          <Route path="/collaborations" element={<SponsorsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Catch-all fallback redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
