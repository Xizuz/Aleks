import React from 'react';
import { motion } from 'motion/react';

export function About() {
  return (
    <div className="pt-24 min-h-screen bg-primary">
      {/* Intro Section - Large Portrait */}
      <section className="relative h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="w-full h-full relative border border-sep rounded-sm overflow-hidden">
             <img 
                src="https://images.unsplash.com/photo-1549834125-82d3c48159a3?q=80&w=2070&auto=format&fit=crop" 
                alt="Aleks Wasilewski portrait" 
                className="w-full h-full object-cover grayscale opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent"></div>
           </div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-serif mb-6 italic"
          >
            Moja Historia
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold"
          >
            Od rockowych klasyków do własnego brzmienia
          </motion.p>
        </div>
      </section>

      {/* Full Story Grid */}
      <section className="py-24 max-w-3xl mx-auto px-4">
        <div className="space-y-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="border-l border-sep pl-8 relative"
          >
            <div className="absolute w-2 h-2 bg-accent rounded-sm -left-[4.5px] top-2"></div>
            <h3 className="text-[10px] tracking-[0.3em] font-semibold text-accent uppercase mb-4">Początki</h3>
            <p className="text-3xl font-serif text-text-main mb-6 italic leading-snug">Iskra, która zmieniła wszystko</p>
            <p className="text-muted/80 leading-relaxed text-sm">
              Wszystko zaczęło się w domu, od muzyki, która miała w sobie prawdziwy ogień. Pamiętam moment, gdy tata po raz pierwszy puścił mi legendarne utwory Metalliki i Europy. To brzmienie całkowicie mnie pochłonęło. Jednak prawdziwy przełom nastąpił chwilę później, kiedy tata pokazał mi swoje własne kompozycje. To był ten błysk – poczułem, że nie chcę być tylko słuchaczem. Zrozumiałem, że ja też chcę stworzyć coś swojego, własny ślad w świecie dźwięków.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="border-l border-sep pl-8 relative"
          >
            <div className="absolute w-2 h-2 bg-accent rounded-sm -left-[4.5px] top-2"></div>
            <h3 className="text-[10px] tracking-[0.3em] font-semibold text-accent uppercase mb-4">Rozwój</h3>
            <p className="text-3xl font-serif text-text-main mb-6 italic leading-snug">Droga samouka</p>
            <p className="text-muted/80 leading-relaxed text-sm">
              Moja edukacja muzyczna nie miała nic wspólnego ze sztywnymi ramami szkół czy lekcji śpiewu. Prawda jest taka, że nigdy nie było mnie stać na nauczyciela. Brak funduszy sprawił, że zostałem samoukiem z konieczności. Od samego początku postawiłem na intuicję, naturalność i setki godzin spędzonych na samodzielnym szlifowaniu głosu. To doświadczenie pozwoliło mi odnaleźć własną, autentyczną barwę.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="border-l border-sep pl-8 relative"
          >
            <div className="absolute w-2 h-2 bg-accent rounded-sm -left-[4.5px] top-2"></div>
            <h3 className="text-[10px] tracking-[0.3em] font-semibold text-accent uppercase mb-4">Przełom</h3>
            <p className="text-3xl font-serif text-text-main mb-6 italic leading-snug">Pierwszy krok w dorosłość: "Cień"</p>
            <p className="text-muted/80 leading-relaxed text-sm">
              Kamieniem milowym na mojej drodze stała się wizyta w profesjonalnym Majart Studio. To tam, wśród profesjonalnego sprzętu, moje muzyczne marzenie nabrało realnych kształtów. Efektem tej pracy jest mój debiutancki utwór pt. "Cień". Nagranie piosenki w prawdziwym studiu było niesamowitym doświadczeniem, które tylko utwierdziło mnie w przekonaniu, że to jest właśnie to, co chcę robić w życiu.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="border-l border-sep pl-8 relative"
          >
            <div className="absolute w-2 h-2 bg-accent rounded-sm -left-[4.5px] top-2"></div>
            <h3 className="text-[10px] tracking-[0.3em] font-semibold text-accent uppercase mb-4">Przyszłość</h3>
            <p className="text-3xl font-serif text-text-main mb-6 italic leading-snug">Co przyniesie jutro?</p>
            <p className="text-muted/80 leading-relaxed text-sm">
              Obecnie cały swój czas i energię skupiam na premierze "Cienia" i wypuszczeniu go w świat. To dla mnie wyjątkowy moment, ale na tym nie koniec. Głowę mam już pełną nowych pomysłów i energii do działania, dlatego intensywnie planuję powrót do studia, by nagrać kolejne utwory. Moja muzyczna podróż dopiero się zaczyna – i cieszę się, że jesteś tu ze mną.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-secondary border-t border-sep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
             <h2 className="text-[10px] tracking-[0.3em] text-accent font-semibold uppercase mb-4">Główne Wartości</h2>
             <h3 className="text-5xl font-serif italic">Co napędza brzmienie</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Szczerość", desc: "Bez owijania w bawełnę. Sama prawda." },
              { title: "Wrażliwość", desc: "Siła odnaleziona w gotowości do odkrycia emocji." },
              { title: "Wolność", desc: "Tworzenie poza schematami i sztywnymi ramami." },
              { title: "Więź", desc: "Tworzenie przestrzeni do wspólnego odczuwania." }
            ].map((val, idx) => (
               <div key={idx} className="bg-primary p-8 rounded-sm border border-sep hover:border-accent/40 transition-colors shadow-2xl">
                  <h4 className="text-2xl font-serif italic text-accent mb-4">{val.title}</h4>
                  <p className="text-muted/80 text-sm leading-relaxed">{val.desc}</p>
               </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
