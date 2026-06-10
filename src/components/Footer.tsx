import React from 'react';
import { Instagram, Youtube, Twitter, Music2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-10 border-t border-sep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-serif text-text-main mb-4 italic">ALEKS WASILEWSKI</h3>
            <p className="text-muted/80 max-w-sm mb-6 text-sm leading-relaxed">
              Muzyka dla momentów, których nikt nie widzi. Dołącz do podróży i stań się częścią historii.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/aleks_officialmusic/" target="_blank" rel="noopener noreferrer" className="p-3 border border-sep rounded-sm text-muted/80 hover:text-[#0B0B0B] hover:bg-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://www.youtube.com/@Aleksofficial-w4b" target="_blank" rel="noopener noreferrer" className="p-3 border border-sep rounded-sm text-muted/80 hover:text-[#0B0B0B] hover:bg-white transition-all">
                <Youtube size={18} />
              </a>
              <a href="#" className="p-3 border border-sep rounded-sm text-muted/80 hover:text-[#0B0B0B] hover:bg-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-3 border border-sep rounded-sm text-muted/80 hover:text-[#0B0B0B] hover:bg-white transition-all">
                <Music2 size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold text-accent mb-6 tracking-[0.2em] uppercase">Odkrywaj</h4>
            <ul className="space-y-4 text-xs tracking-widest uppercase">
              <li><Link to="/about" className="text-muted/60 hover:text-white transition-colors">O Mnie</Link></li>
              <li><Link to="/music" className="text-muted/60 hover:text-white transition-colors">Muzyka</Link></li>
              <li><Link to="/videos" className="text-muted/60 hover:text-white transition-colors">Wideo</Link></li>
              <li><Link to="/music" className="text-muted/60 hover:text-white transition-colors">Dyskografia</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-accent mb-6 tracking-[0.2em] uppercase">Kontakt</h4>
            <ul className="space-y-4 text-xs tracking-widest uppercase">
              <li><Link to="/contact" className="text-muted/60 hover:text-white transition-colors">Ogólne Pytania</Link></li>
              <li><a href="mailto:aleksxizwspolpraca@gmail.com" className="text-muted/60 hover:text-white transition-colors">Współpraca</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-sep flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.2em] uppercase text-muted/50 font-semibold">
          <p>&copy; {new Date().getFullYear()} ALEKS WASILEWSKI • NIEZALEŻNY ARTYSTA</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Polityka Prywatności</a>
            <a href="#" className="hover:text-white transition-colors">Regulamin</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
