import React from 'react';
import { motion } from 'motion/react';
import { PlayCircle, Music as MusicIcon, Headphones } from 'lucide-react';

export function Music() {
  const releases = [
    { title: "Cień", year: "2026", type: "Debiutancki Singiel", cover: "https://images.unsplash.com/photo-1590074062325-1e427edb49e4?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <div className="pt-32 min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Featured Release */}
        <section className="mb-32">
          <h2 className="text-[10px] tracking-[0.3em] font-semibold text-accent uppercase mb-12 text-center md:text-left">Najnowsze Wydanie</h2>
          <div className="flex flex-col md:flex-row gap-12 items-center bg-secondary p-8 md:p-12 rounded-sm border border-sep shadow-2xl">
            <div className="w-full md:w-1/2 relative group">
              <img 
                src="https://images.unsplash.com/photo-1590074062325-1e427edb49e4?q=80&w=800&auto=format&fit=crop" 
                alt="Latest release cover" 
                className="w-full aspect-square object-cover rounded-sm border border-sep grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-[#0B0B0B]/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-sm flex items-center justify-center backdrop-blur-sm">
                <button className="bg-white/90 text-[#0B0B0B] p-4 rounded-sm hover:bg-accent transition-colors">
                   <PlayCircle size={40} />
                </button>
              </div>
            </div>
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h1 className="text-5xl md:text-7xl font-serif mb-4 italic">Cień</h1>
              <p className="text-accent tracking-[0.2em] font-bold uppercase text-[10px] mb-6">Debiutancki Singiel • Wkrótce Dostępny</p>
              <p className="text-muted/80 leading-relaxed mb-10 text-sm">
                Mój debiutancki utwór nagrany w profesjonalnym Majart Studio. Stanowi kamień milowy w mojej drodze i dowód na to, że muzyczne marzenia nabierają realnych kształtów.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <p className="text-xs tracking-[0.2em] uppercase font-bold text-muted/60 border border-sep px-6 py-3 rounded-sm">
                  Dostępne wkrótce na platformach streamingowych
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Discography Grid */}
        <section className="mb-32">
          <h2 className="text-4xl font-serif mb-12 italic">Dyskografia</h2>
          <div className="flex gap-6 md:gap-8 max-w-sm">
             {releases.map((release, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden rounded-sm mb-4 border border-sep">
                     <img src={release.cover} alt={release.title} className="w-full h-full object-cover grayscale transform group-hover:scale-105 transition-all duration-700 opacity-80 group-hover:grayscale-0 group-hover:opacity-100" />
                  </div>
                  <h3 className="font-serif text-lg group-hover:text-accent transition-colors italic">{release.title}</h3>
                  <p className="text-muted/70 text-[10px] tracking-widest uppercase font-semibold mt-1">{release.type} • {release.year}</p>
                </motion.div>
             ))}
          </div>
        </section>

        {/* Lyrics Snippet */}
        <section className="mb-32 py-32 bg-[url('https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center relative rounded-sm overflow-hidden border border-sep">
           <div className="absolute inset-0 bg-[#0B0B0B]/90"></div>
           <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
              <h2 className="text-[10px] tracking-[0.3em] font-semibold text-accent uppercase mb-10">Słowa</h2>
              <p className="text-3xl md:text-5xl font-serif text-text-main italic leading-[1.4] mb-12">
                "Wszystko zaczęło się w domu,<br/>
                 Zrozumiałem, że ja też chcę<br/>
                 stworzyć coś swojego...<br/>
                 Własny ślad w świecie dźwięków."
              </p>
              <p className="text-muted/50 tracking-[0.2em] font-bold uppercase text-[10px]">— Refleksje własne</p>
           </div>
        </section>

      </div>
    </div>
  );
}
