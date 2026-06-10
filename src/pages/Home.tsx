import React from 'react';
import { motion } from 'motion/react';
import { PlayCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop")',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/80 to-primary"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-text-main leading-[0.9] italic mb-6"
          >
            Niektóre historie łatwiej<br className="hidden md:block" /> zaśpiewać niż opowiedzieć.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xs tracking-[0.4em] uppercase text-accent mb-10 max-w-2xl mx-auto font-semibold"
          >
            Muzyka dla momentów, których nikt nie widzi.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <button className="flex items-center gap-3 bg-accent text-primary px-8 py-4 rounded-sm text-xs tracking-widest uppercase font-bold hover:bg-white transition-colors duration-300 w-full sm:w-auto justify-center">
              <PlayCircle size={20} />
              <span>Muzyka</span>
            </button>
            <Link to="/about" className="flex items-center gap-2 text-text-main border border-sep px-8 py-4 rounded-sm text-xs tracking-widest uppercase font-bold hover:border-white hover:bg-white/5 transition-all duration-300 w-full sm:w-auto justify-center">
              <span>Dołącz do Podróży</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Music Section */}
      <section className="py-32 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-[10px] tracking-[0.3em] text-accent uppercase font-semibold mb-4">Najnowsze Wydanie</h2>
            <h3 className="text-4xl md:text-5xl font-serif italic">Wyróżniona Muzyka</h3>
          </div>

          <div className="flex justify-center max-w-sm mx-auto">
            {[
              { title: "Cień", type: "Debiutancki Singiel • Wkrótce Dostępny", cover: "https://images.unsplash.com/photo-1590074062325-1e427edb49e4?q=80&w=800&auto=format&fit=crop", desc: "Mój debiutancki utwór nagrany w profesjonalnym Majart Studio." }
            ].map((track, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="group relative"
              >
                <div className="overflow-hidden rounded-sm aspect-square mb-6 relative">
                  <div className="absolute inset-0 bg-primary/40 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                  <img src={track.cover} alt={track.title} className="w-full h-full object-cover transform grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-primary/80 backdrop-blur-sm text-text-main p-4 rounded-sm hover:text-accent hover:scale-110 transition-all">
                      <PlayCircle size={32} />
                    </button>
                  </div>
                </div>
                <p className="text-accent text-[10px] tracking-[0.2em] font-medium uppercase mb-2">{track.type}</p>
                <h4 className="text-2xl font-serif italic mb-3">{track.title}</h4>
                <p className="text-muted text-xs leading-relaxed">{track.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link to="/music" className="inline-flex items-center gap-2 text-text-main border-b border-sep pb-1 text-[10px] tracking-[0.2em] uppercase font-bold hover:border-accent hover:text-accent transition-colors">
              <span>Zobacz Pełną Dyskografię</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Story Snippet */}
      <section className="py-32 bg-secondary/50 border-y border-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
                <img src="https://images.unsplash.com/photo-1520638069399-52822232de9c?q=80&w=800&auto=format&fit=crop" alt="Artist in studio" className="w-full h-full object-cover grayscale opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-60"></div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2"
            >
              <h2 className="text-[10px] tracking-[0.3em] font-semibold text-accent uppercase mb-6">Historia</h2>
              <p className="text-3xl md:text-5xl font-serif leading-[1.1] mb-8 text-text-main italic">
                "Zacząłem pisać, ponieważ nie wiedziałem, jak inaczej wytłumaczyć hałas w mojej głowie. Każda piosenka to spowiedź."
              </p>
              <p className="text-muted/80 mb-10 leading-relaxed text-sm">
                Zrodzona z wrażliwości i późnonocnych przemyśleń, muzyka tworzy most dla tych, którzy zmagają się z własnymi, cichymi trudnościami. Nie chodzi tylko o dźwięki; chodzi o to, by nikt nie czuł, że idzie w ciemności sam.
              </p>
              <Link to="/about" className="inline-block border border-sep rounded-sm text-[10px] tracking-[0.2em] uppercase font-bold px-8 py-4 hover:bg-white hover:text-primary transition-colors">
                Przeczytaj Pełną Historię
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 relative overflow-hidden bg-secondary border-t border-sep">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-6 italic">Bądź pierwszym, który to usłyszy.</h2>
          <p className="text-muted/80 mb-10 text-sm leading-relaxed">Dołącz do, by zyskać wczesny dostęp do muzyki, historii zza kulis i ekskluzywnych aktualizacji.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="TWÓJ ADRES EMAIL" 
              className="flex-grow bg-[#0B0B0B] border border-sep p-4 rounded-sm focus:outline-none focus:border-accent text-[10px] tracking-[0.2em] uppercase text-text-main placeholder-muted/50 transition-colors"
              required
            />
            <button type="submit" className="bg-white text-primary px-8 py-4 rounded-sm text-[10px] tracking-[0.2em] font-bold uppercase hover:bg-accent transition-colors">
              Zapisz się
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
