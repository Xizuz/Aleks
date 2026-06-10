import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PlayCircle, X, Music } from 'lucide-react';

export function FloatingPlayerCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA when scrolled past the hero section (approx 400px)
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
          <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-4 bg-[#0B0B0B]/90 backdrop-blur-md p-3 pl-5 pr-4 rounded-sm border border-sep shadow-2xl"
        >
          <div className="flex flex-col">
            <span className="text-[9px] text-accent tracking-[0.2em] uppercase font-bold">Wkrótce Dostępny</span>
            <span className="text-lg font-serif italic text-text-main -mt-1 leading-tight">Cień</span>
          </div>
          
          <button className="bg-white/50 text-primary p-2 rounded-sm cursor-not-allowed">
            <PlayCircle size={20} />
          </button>
          
          <button onClick={() => setIsVisible(false)} className="text-muted/60 hover:text-white p-1 ml-2">
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
