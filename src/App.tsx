import { motion } from 'motion/react';
import { MapPin, Clock, Star, Instagram, Utensils, ArrowUpRight } from 'lucide-react';

const menuItems = [
  { name: 'French Toast', category: 'Food' },
  { name: 'Shakshuka', category: 'Food' },
  { name: 'Turkish Eggs', category: 'Food' },
  { name: 'Full English Breakfast', category: 'Food' },
  { name: 'Desi Breakfast', category: 'Food' },
  { name: 'Avocado Toast', category: 'Food' },
  { name: 'Latte', category: 'Coffee' },
  { name: 'Pistachio Cake', category: 'Dessert' },
];

const letterVariants = {
  hidden: { y: 100, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] } 
  }
};

const wordVariants = {
  hidden: {},
  visible: { 
    transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-cafe-olive text-cafe-pink font-sans selection:bg-cafe-pink selection:text-cafe-olive overflow-x-hidden">
      
      {/* HEADER */}
      <header className="p-6 md:p-10 flex justify-between items-center z-50 relative pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="pointer-events-auto"
        >
          <img 
            src="https://i.ibb.co/23mnf32B/Chat-GPT-Image-Apr-28-2026-05-03-41-PM.png" 
            alt="Cafe Coffea Logo" 
            className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-full border-2 border-cafe-pink/50 shadow-lg"
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex gap-4 pointer-events-auto"
        >
          <a href="https://maps.app.goo.gl/wMGT7JSAsaUgsWH5A" target="_blank" rel="noreferrer" className="bg-cafe-pink/10 p-3 rounded-full hover:bg-cafe-pink hover:text-cafe-olive transition-colors backdrop-blur-sm">
            <span className="sr-only">Map</span>
            <MapPin size={20} />
          </a>
          <a href="https://www.instagram.com/cafecoffea.uk" target="_blank" rel="noreferrer" className="bg-cafe-pink/10 p-3 rounded-full hover:bg-cafe-pink hover:text-cafe-olive transition-colors backdrop-blur-sm">
            <span className="sr-only">Instagram</span>
            <Instagram size={20} />
          </a>
        </motion.div>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-[75vh] flex flex-col items-center justify-center p-6 text-center select-none -mt-16 sm:-mt-24">
        
        {/* Outlined decorative text */}
        <div className="absolute inset-0 flex items-center justify-center -z-10 overflow-hidden pointer-events-none opacity-30">
           <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
             className="w-[150vw] h-[150vw] md:w-[80vw] md:h-[80vw] border border-cafe-pink/30 rounded-full flex items-center justify-center"
           >
              <div className="absolute top-0 -translate-y-1/2 text-5xl md:text-8xl font-serif text-outline tracking-widest uppercase">
                 Birmingham •
              </div>
              <div className="absolute bottom-0 translate-y-1/2 text-5xl md:text-8xl font-serif text-outline tracking-widest uppercase rotate-180">
                 United Kingdom •
              </div>
           </motion.div>
        </div>

        <div className="flex flex-col items-center z-10 w-full">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 1, duration: 1 }}
            className="tracking-[0.4em] text-xs md:text-sm uppercase mb-4 md:mb-6"
          >
            Independent Coffee Shop
          </motion.p>
          
          <motion.div variants={wordVariants} initial="hidden" animate="visible" className="flex flex-col items-center overflow-hidden w-full px-4">
            <div className="flex overflow-hidden">
              {"CAFE".split('').map((char, i) => (
                <motion.span key={`c1-${i}`} variants={letterVariants} className="inline-block text-7xl sm:text-9xl md:text-[12rem] font-serif leading-[0.85] tracking-tighter">
                  {char}
                </motion.span>
              ))}
            </div>
            <div className="flex overflow-hidden mt-2 md:mt-4">
              {"COFFEA".split('').map((char, i) => (
                <motion.span key={`c2-${i}`} variants={letterVariants} className="inline-block text-7xl sm:text-9xl md:text-[12rem] font-serif leading-[0.85] tracking-tighter">
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16 flex flex-col items-center gap-3 backdrop-blur-md bg-cafe-olive/50 px-6 py-4 rounded-full border border-cafe-pink/10"
          >
            <div className="flex text-cafe-pink">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill={i < 4 ? "currentColor" : i === 4 ? "url(#half)" : "none"} className={i === 4 ? "opacity-80" : ""} />
              ))}
              <svg width="0" height="0">
                <defs>
                  <linearGradient id="half">
                    <stop offset="50%" stopColor="currentColor" />
                    <stop offset="50%" stopColor="transparent" stopOpacity="1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <p className="text-xs md:text-sm tracking-widest uppercase font-medium">4.2 / 5 (392 Reviews)</p>
          </motion.div>
        </div>
      </section>

      {/* INFO STRIP */}
      <div className="border-t border-b border-cafe-pink/20 py-4 md:py-5 overflow-hidden bg-cafe-olive/80 backdrop-blur-md relative z-20">
        <motion.div 
          animate={{ x: [0, -1500] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="flex whitespace-nowrap gap-16 text-xs md:text-sm uppercase tracking-widest items-center"
        >
          {/* Repeating elements for marquee */}
          {[...Array(12)].map((_, i) => (
            <div key={i} className="flex items-center gap-16">
              <span className="flex items-center gap-2"><Clock size={16}/> Open • Closes at 4:00 PM</span>
              <span className="opacity-50">•</span>
              <span className="flex items-center gap-2"><MapPin size={16}/> 8 Burney Lane, B8 2AH</span>
              <span className="opacity-50">•</span>
              <span className="flex items-center gap-2 text-cafe-pink/80">£10–20 PP</span>
              <span className="opacity-50">•</span>
              <span className="flex items-center gap-2"><Utensils size={16}/> Dine-in & Takeaway</span>
              <span className="opacity-50">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* MENU AND DISHES */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative">
        <div className="lg:col-span-5 order-2 lg:order-1">
           <div className="sticky top-24">
              <div className="flex items-baseline gap-4 mb-16">
                <h2 className="text-5xl md:text-7xl font-serif">Menu</h2>
                <span className="w-16 md:w-24 border-b border-cafe-pink/30 self-center"></span>
              </div>
              <div className="flex flex-col gap-8">
                {menuItems.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="group"
                  >
                    <div className="flex justify-between items-end pb-3 border-b border-cafe-pink/20 hover:border-cafe-pink transition-colors relative">
                      <span className="text-xl md:text-3xl font-serif tracking-wide group-hover:pl-2 transition-all duration-300">{item.name}</span>
                      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] opacity-50 flex-shrink-0 group-hover:opacity-100 transition-opacity">{item.category}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-16 p-8 border border-cafe-pink/10 bg-cafe-pink/5 rounded-2xl flex flex-col items-center text-center"
              >
                <Clock className="mb-4 opacity-50" size={24} />
                <p className="font-serif text-2xl mb-2">Opening Hours</p>
                <p className="text-sm tracking-widest uppercase opacity-70 mb-1">Mon - Sun</p>
                <p className="text-sm tracking-widest uppercase mb-4 text-white">9:00 AM - 4:00 PM</p>
                <a href="https://maps.app.goo.gl/wMGT7JSAsaUgsWH5A" target="_blank" rel="noreferrer" className="mt-4 flex items-center gap-2 text-xs uppercase tracking-widest border-b border-cafe-pink pb-1 hover:text-white hover:border-white transition-colors">
                  Get Directions <ArrowUpRight size={14} />
                </a>
              </motion.div>
           </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-16 md:gap-24 order-1 lg:order-2">
          {/* User provided real images */}
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-[4/5] md:aspect-[3/4] relative overflow-hidden group rounded-2xl"
          >
            <img 
              src="https://i.ibb.co/JwX1XJnV/Screenshot-2026-04-28-155519.png" 
              alt="Delicious fresh food" 
              className="object-cover w-full h-full transition-transform duration-[2000ms] group-hover:scale-110 filter saturate-110 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cafe-olive/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
              <span className="font-serif text-3xl text-white">Fresh Daily</span>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-square relative overflow-hidden group rounded-2xl md:mt-24"
            >
              <img 
                src="https://i.ibb.co/XxWjXP3W/Screenshot-2026-04-28-155441.png" 
                alt="Cafe Interior / Cups" 
                className="object-cover w-full h-full transition-transform duration-[2000ms] group-hover:scale-110 filter saturate-110 contrast-110"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="aspect-square relative overflow-hidden group rounded-2xl"
            >
              <img 
                src="https://i.ibb.co/3gwf0br/Screenshot-2026-04-28-155538.png" 
                alt="Pastry and Coffee" 
                className="object-cover w-full h-full transition-transform duration-[2000ms] group-hover:scale-110 filter saturate-110 contrast-110"
              />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-video lg:aspect-[16/10] relative overflow-hidden group rounded-2xl shadow-2xl shadow-cafe-pink/5"
          >
            <img 
              src="https://i.ibb.co/tpC3Zpq3/Screenshot-2026-04-28-155613.png" 
              alt="Healthy selection" 
              className="object-cover w-full h-full transition-transform duration-[2000ms] group-hover:scale-110 filter saturate-110 contrast-110"
            />
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-24 px-6 border-t border-cafe-pink/10 bg-black/10 text-center flex flex-col items-center relative overflow-hidden">
        {/* Subtle background text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-serif uppercase text-cafe-pink/5 whitespace-nowrap pointer-events-none select-none">
          Cafe Coffea
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 flex flex-col items-center"
        >
          <img 
            src="https://i.ibb.co/23mnf32B/Chat-GPT-Image-Apr-28-2026-05-03-41-PM.png" 
            alt="Cafe Coffea Logo" 
            className="w-20 h-20 object-cover rounded-full border border-cafe-pink/30 mb-8"
          />
          <h2 className="text-4xl md:text-6xl font-serif mb-6 text-white">Come visit us</h2>
          <p className="tracking-widest uppercase text-sm mb-2 text-cafe-pink/80">8 Burney Lane, B8 2AH</p>
          <p className="tracking-widest uppercase text-sm opacity-50 mb-12">Birmingham, UK</p>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <a href="https://maps.app.goo.gl/wMGT7JSAsaUgsWH5A" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-xs hover:bg-cafe-pink hover:text-cafe-olive transition-all duration-300 border border-cafe-pink/30 py-4 px-8 rounded-full bg-cafe-olive/50 backdrop-blur-sm">
              <MapPin size={16} /> Open Maps
            </a>
            <a href="https://www.instagram.com/cafecoffea.uk" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-xs hover:bg-cafe-pink hover:text-cafe-olive transition-all duration-300 border border-cafe-pink/30 py-4 px-8 rounded-full bg-cafe-olive/50 backdrop-blur-sm">
              <Instagram size={16} /> Instagram
            </a>
          </div>
          
          <p className="mt-24 text-[10px] uppercase tracking-widest opacity-40">
            © {new Date().getFullYear()} Cafe Coffea. All rights reserved.
          </p>
        </motion.div>
      </footer>
    </div>
  );
}
