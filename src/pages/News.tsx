import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function News() {
  const posts = [
    {
      title: "Starcie ze stresem i przełomowy 'Cień'",
      category: "Dziennik ze Studia",
      date: "Listopad 12, 2026",
      excerpt: "Kiedy nadszedł czas, by zrealizować marzenie i wejść do profesjonalnego Majart Studio, obok ekscytacji pojawił się potężny stres. Wizja nagrywania własnej, autorskiej piosenki przed realizatorem, w otoczeniu profesjonalnego sprzętu, była paraliżująca. Przecież do tej pory śpiewałem tylko dla siebie, jako samouk. Stanąć przed mikrofonem z utworem pt. \"Cień\" wymagało ode mnie przełamania ogromnej wewnętrznej bariery. Jednak w momencie, gdy popłynęły pierwsze dźwięki, stres zaczął opadać, ustępując miejsca czystej pasji. To była najtrudniejsza, ale i najbardziej satysfakcjonująca lekcja – udowodniłem sobie, że strach można przekuć w siłę. Nagranie tej piosenki w prawdziwym studiu utwierdziło mnie w przekonaniu, że to jest właśnie moje miejsce na ziemi.",
      img: "https://images.unsplash.com/photo-1598463870347-1af6bf6a9cee?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Dlaczego zostałem samoukiem?",
      category: "Osobiste Przemyślenia",
      date: "Październik 28, 2026",
      excerpt: "Nigdy nie było mnie stać na profesjonalnego nauczyciela czy lekcje śpiewu. Brak funduszy sprawił, że zostałem samoukiem z konieczności.",
      img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Iskra od taty",
      category: "Wspomnienia",
      date: "Wrzesień 15, 2026",
      excerpt: "Pamiętam ten dzień, kiedy puścił mi utwory Metalliki. Ale ten największy przełom nadszedł, gdy usłyszałem jego własne kompozycje.",
      img: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="pt-32 min-h-screen bg-primary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
         <h1 className="text-6xl md:text-8xl font-serif mb-16 text-center italic">Dziennik</h1>

         <div className="space-y-16 lg:space-y-24 mb-32">
            {posts.map((post, idx) => (
               <motion.article 
                 key={idx}
                 initial={{ opacity: 0, y: 40 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-12 items-center pb-16 lg:pb-24 border-b border-sep last:border-0"
               >
                  <div className={`overflow-hidden rounded-sm border border-sep ${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                     <img src={post.img} alt={post.title} className="w-full aspect-[4/3] object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                  </div>
                  
                  <div className={`flex flex-col justify-center ${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                     <div className="flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] text-muted/60 uppercase mb-6">
                        <span className="text-accent">{post.category}</span>
                        <span>•</span>
                        <span>{post.date}</span>
                     </div>
                     <h2 className="text-4xl font-serif mb-6 italic leading-snug group-hover:text-accent transition-colors">{post.title}</h2>
                     <p className="text-muted/80 leading-relaxed text-sm mb-8">{post.excerpt}</p>
                     
                     <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase border-b border-transparent group-hover:border-accent group-hover:text-accent w-fit transition-all pb-1">
                        Czytaj Historię <ArrowRight size={14} />
                     </div>
                  </div>
               </motion.article>
            ))}
         </div>
      </div>
    </div>
  );
}
