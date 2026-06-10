import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Główna', path: '/' },
  { name: 'O Mnie', path: '/about' },
  { name: 'Muzyka', path: '/music' },
  { name: 'Wideo', path: '/videos' },
  { name: 'Dziennik', path: '/news' },
  { name: 'Kontakt', path: '/contact' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
          isScrolled || isOpen
            ? 'bg-primary/80 backdrop-blur-md border-sep py-4'
            : 'bg-transparent border-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <NavLink to="/" className="text-2xl font-bold tracking-tighter serif flex items-center gap-1">
              ALEKS WASILEWSKI
            </NavLink>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-10">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-[11px] tracking-[0.2em] font-medium uppercase transition-colors duration-300 ${
                      isActive ? 'text-accent' : 'text-muted hover:text-accent'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Mobile Nav Toggle */}
            <div className="flex items-center gap-4">
              <button className="hidden md:block px-6 py-2 border border-sep rounded-sm text-[10px] tracking-widest uppercase hover:bg-text-main hover:text-primary transition-colors">
                Dołącz do Społeczności
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-text-main p-2 focus:outline-none"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-primary/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-3xl font-serif italic tracking-wide transition-colors ${
                    isActive ? 'text-accent' : 'text-text-main hover:text-accent'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="mt-8 flex gap-6">
               <Music className="text-muted hover:text-accent cursor-pointer" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
