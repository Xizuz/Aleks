import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export function Videos() {
  const videos = [
    { title: "Cień (Próba akustyczna)", category: "Live Session", thumb: "https://images.unsplash.com/photo-1598368195835-91e67f80c9d7?q=80&w=800&auto=format&fit=crop" },
    { title: "Wizyta w Majart Studio", category: "Kulisy nagrań", thumb: "https://images.unsplash.com/photo-1485030056468-3820ff9e6e90?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <div className="pt-24 bg-primary min-h-screen">
      {/* Hero Video */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
           <div className="w-full h-full relative rounded-sm overflow-hidden border border-sep group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1619983081563-430f63602796?q=80&w=2070&auto=format&fit=crop" 
                alt="Latest Video" 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors"></div>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <button className="bg-white text-primary w-20 h-20 rounded-sm flex items-center justify-center mb-6 hover:scale-110 hover:bg-accent transition-all shadow-xl">
                  <Play size={32} className="ml-2" />
                </button>
                <h2 className="text-[10px] tracking-[0.3em] font-semibold text-accent uppercase mb-2">Wyróżnione Wideo</h2>
                <h1 className="text-5xl md:text-7xl font-serif italic text-white">Cień: Wersja Akustyczna</h1>
              </div>
           </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex justify-between items-end mb-12 border-b border-sep pb-6">
            <h2 className="text-4xl font-serif italic">Biblioteka Wideo</h2>
            <div className="hidden md:flex gap-6 text-[10px] font-bold tracking-[0.2em] uppercase">
               <button className="text-accent border-b border-accent pb-1">Wszystkie</button>
               <button className="text-muted/60 hover:text-text-main transition-colors">Na Żywo</button>
               <button className="text-muted/60 hover:text-text-main transition-colors">Kulisy</button>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((vid, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className="group cursor-pointer"
               >
                  <div className="relative aspect-video overflow-hidden rounded-sm mb-4 border border-sep">
                     <img src={vid.thumb} alt={vid.title} className="w-full h-full object-cover grayscale transform group-hover:scale-105 transition-all duration-700 opacity-80 group-hover:grayscale-0 group-hover:opacity-100" />
                     <div className="absolute inset-0 bg-primary/30 group-hover:bg-transparent transition-colors"></div>
                     <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-white/90 backdrop-blur-sm text-primary p-4 rounded-sm">
                           <Play size={24} className="ml-1" />
                        </div>
                     </div>
                  </div>
                  <h3 className="font-serif text-2xl italic mb-2 group-hover:text-accent transition-colors">{vid.title}</h3>
                  <p className="text-[10px] font-semibold text-muted/70 tracking-[0.2em] uppercase">{vid.category}</p>
               </motion.div>
            ))}
         </div>
      </section>
    </div>
  );
}
