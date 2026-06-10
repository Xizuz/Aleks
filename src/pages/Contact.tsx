import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, Youtube, Twitter, Music2, Mail, Users } from 'lucide-react';

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="pt-32 min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <h1 className="text-6xl md:text-8xl font-serif mb-6 text-center italic">Kontakt</h1>
        <p className="text-center text-muted/80 max-w-2xl mx-auto mb-20 text-sm leading-relaxed">
          Niezależnie od tego, czy chcesz podzielić się tym, jak utwór na Ciebie wpłynął, zaprosić na koncert, czy po prostu się przywitać. Jestem tu.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-secondary p-8 md:p-12 rounded-sm border border-sep"
          >
            <h2 className="text-3xl font-serif mb-8 italic">Wyślij Wiadomość</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-[10px] font-bold text-muted tracking-[0.2em] uppercase mb-2 hidden">Imię</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="TWOJE IMIĘ"
                  required
                  className="w-full bg-primary border border-sep text-text-main rounded-sm px-4 py-4 focus:outline-none focus:border-accent transition-colors placeholder:text-muted/40 text-[10px] tracking-widest uppercase"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[10px] font-bold text-muted tracking-[0.2em] uppercase mb-2 hidden">E-mail</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="TWÓJ E-MAIL"
                  required
                  className="w-full bg-primary border border-sep text-text-main rounded-sm px-4 py-4 focus:outline-none focus:border-accent transition-colors placeholder:text-muted/40 text-[10px] tracking-widest uppercase"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-[10px] font-bold text-muted tracking-[0.2em] uppercase mb-2 hidden">Wiadomość</label>
                <textarea 
                  id="message" 
                  rows={6}
                  placeholder="TWOJA WIADOMOŚĆ"
                  required
                  className="w-full bg-primary border border-sep text-text-main rounded-sm px-4 py-4 focus:outline-none focus:border-accent transition-colors resize-none placeholder:text-muted/40 text-[10px] tracking-widest uppercase"
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={status !== 'idle'}
                className="w-full bg-white text-primary py-4 rounded-sm text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-accent transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'idle' && 'Wyślij Wiadomość'}
                {status === 'submitting' && 'Wysyłanie...'}
                {status === 'success' && 'Wiadomość Wysłana!'}
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Socials */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center space-y-12"
          >
            <div>
               <h3 className="text-[10px] font-bold tracking-[0.3em] text-accent uppercase mb-6 flex items-center gap-3">
                  <Mail size={16} /> BEZPOŚREDNIE ZAPYTANIA
               </h3>
               <div className="space-y-4">
                  <div>
                     <p className="text-muted/60 text-[10px] tracking-[0.2em] uppercase mb-2 font-bold">Współpraca i Kontakt</p>
                     <a href="mailto:aleksxizwspolpraca@gmail.com" className="text-xl font-serif italic hover:text-accent transition-colors block">aleksxizwspolpraca@gmail.com</a>
                  </div>
               </div>
            </div>

            <div className="pt-8 border-t border-sep">
               <h3 className="text-[10px] font-bold tracking-[0.3em] text-accent uppercase mb-6 flex items-center gap-3">
                  <Users size={16} /> SOCIAL MEDIA I STREAMING
               </h3>
               <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <a href="https://www.instagram.com/aleks_officialmusic/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-6 bg-secondary rounded-sm hover:bg-primary border border-sep hover:border-accent overflow-hidden transition-all group">
                     <Instagram size={24} className="text-muted/60 group-hover:text-accent mb-3" />
                     <span className="text-[10px] tracking-[0.1em] uppercase">Instagram</span>
                  </a>
                  <a href="https://www.youtube.com/@Aleksofficial-w4b" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-6 bg-secondary rounded-sm hover:bg-primary border border-sep hover:border-accent overflow-hidden transition-all group">
                     <Youtube size={24} className="text-muted/60 group-hover:text-accent mb-3" />
                     <span className="text-[10px] tracking-[0.1em] uppercase">YouTube</span>
                  </a>
                  <a href="#" className="flex flex-col items-center justify-center p-6 bg-secondary rounded-sm hover:bg-primary border border-sep hover:border-accent overflow-hidden transition-all group">
                     <Twitter size={24} className="text-muted/60 group-hover:text-accent mb-3" />
                     <span className="text-[10px] tracking-[0.1em] uppercase">Twitter</span>
                  </a>
                  <a href="#" className="flex flex-col items-center justify-center p-6 bg-secondary rounded-sm hover:bg-primary border border-sep hover:border-accent overflow-hidden transition-all group">
                     <Music2 size={24} className="text-muted/60 group-hover:text-accent mb-3" />
                     <span className="text-[10px] tracking-[0.1em] uppercase">Spotify</span>
                  </a>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
