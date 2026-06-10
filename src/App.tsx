/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { FloatingPlayerCTA } from './components/FloatingPlayerCTA';

// Placeholder Pages (will be created soon)
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Music } from './pages/Music';
import { Videos } from './pages/Videos';
import { News } from './pages/News';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen relative selection:bg-accent selection:text-primary">
        <div className="absolute inset-0 bg-grain pointer-events-none z-0 fixed"></div>
        <Navigation />
        <main className="flex-grow z-10 relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/music" element={<Music />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <FloatingPlayerCTA />
        <Footer />
      </div>
    </Router>
  );
}
