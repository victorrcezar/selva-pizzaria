import React, { useRef, useState } from 'react';
import { Trees, Sun, Droplets, Mountain, Leaf } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Identity: React.FC = () => {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const foliageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const points = [
    { icon: <Trees strokeWidth={1.5} />, title: "Narrativa Própria", desc: "Uma história contada em cada detalhe. Guardiões, lendas e rituais que transformam clientes comuns em fãs leais." },
    { icon: <Sun strokeWidth={1.5} />, title: "Cardápio Cinematográfico", desc: "Pratos visuais, iluminados e pensados para o 'foodporn'. Feitos para serem desejados e fotografados." },
    { icon: <Droplets strokeWidth={1.5} />, title: "Drinks Autorais", desc: "Mixologia temática que eleva o ticket médio e reforça o posicionamento de restaurante completo." },
    { icon: <Mountain strokeWidth={1.5} />, title: "Ambiente Único", desc: "Uma atmosfera que transporta. O cliente sai da cidade e entra na Selva. A decoração vende a experiência." },
    { icon: <Leaf strokeWidth={1.5} />, title: "Potência Estética", desc: "Identidade visual proprietária. O verde profundo e o dourado criam um branding inconfundível." }
  ];

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } };
  const itemVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

  return (
    <div ref={containerRef} className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0A2E24] py-24 px-4">
      
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#134E3A] via-[#0A2E24] to-[#051812]"></div>
      </motion.div>
      
      <motion.div 
        style={{ y: foliageY }}
        className="absolute inset-0 z-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/leaves.png')] animate-pan-slow mix-blend-overlay"
      ></motion.div>
      
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-selva-gold/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      <div className="w-full max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
            <motion.span initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-selva-gold font-bold tracking-[0.25em] uppercase text-xs md:text-sm mb-4 block">Posicionamento Real</motion.span>
            <motion.h2 initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="font-serif text-4xl md:text-6xl text-white mb-6 leading-tight drop-shadow-xl">O Que a Selva <br className="hidden md:block"/><span className="text-transparent bg-clip-text bg-gradient-to-r from-selva-gold via-yellow-200 to-selva-gold">Realmente É</span></motion.h2>
            <motion.div initial={{ opacity: 0, scaleX: 0 }} whileInView={{ opacity: 1, scaleX: 1 }} transition={{ duration: 1, delay: 0.2 }} className="flex items-center justify-center gap-4 mb-12">
              <div className="h-[2px] w-12 md:w-32 bg-gradient-to-r from-transparent via-[#134E3A] to-[#5C3B2E] rounded-full"></div>
              <div className="flex items-center gap-2 relative">
                 <Leaf className="w-4 h-4 text-[#5C3B2E] rotate-[-90deg] opacity-60" />
                 <Leaf className="w-6 h-6 text-[#C9A86A] fill-[#134E3A]/30 rotate-[-45deg]" />
                 <div className="w-2.5 h-2.5 rounded-full bg-[#C9A86A] shadow-[0_0_10px_rgba(201,168,106,1)]"></div>
                 <Leaf className="w-6 h-6 text-[#C9A86A] fill-[#134E3A]/30 rotate-[45deg]" />
                 <Leaf className="w-4 h-4 text-[#5C3B2E] rotate-[90deg] opacity-60" />
              </div>
              <div className="h-[2px] w-12 md:w-32 bg-gradient-to-l from-transparent via-[#134E3A] to-[#5C3B2E] rounded-full"></div>
            </motion.div>
        </div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="flex flex-wrap justify-center gap-6 md:gap-8">
          {points.map((item, index) => {
            const isActive = activeIdx === index;
            const isInactive = activeIdx !== null && activeIdx !== index;
            return (
              <motion.div key={index} variants={itemVariants} onClick={() => setActiveIdx(isActive ? null : index)} className={`w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] group relative cursor-pointer transition-all duration-500 ${isInactive ? 'opacity-50 scale-95 blur-[1px]' : 'opacity-100 scale-100'}`}>
                <div className={`h-full p-8 rounded-3xl border transition-all duration-500 overflow-hidden relative ${isActive ? 'bg-[#0A2E24] border-selva-gold shadow-[0_0_30px_rgba(201,168,106,0.25)] translate-y-[-8px]' : 'bg-[#0A2E24]/60 border-selva-moss/30 hover:bg-[#0f382c] hover:border-selva-gold/50 hover:-translate-y-2 shadow-lg' }`}>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-selva-gold uppercase tracking-widest font-bold">{item.title}</div>
                  {isActive && (<div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-selva-gold/10 via-transparent to-transparent pointer-events-none animate-pulse"></div>)}
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 relative z-10 ${isActive ? 'bg-selva-gold shadow-[0_0_20px_rgba(201,168,106,0.4)] border-transparent' : 'bg-[#0A2E24] border border-selva-moss/50 group-hover:border-selva-gold/60 shadow-inner' }`}>
                     <div className={`transition-transform duration-500 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>{React.cloneElement(item.icon as React.ReactElement, { className: `w-8 h-8 transition-all duration-500 ${isActive ? 'text-selva-black' : 'text-selva-gold/70 group-hover:text-selva-gold group-hover:drop-shadow-[0_0_12px_rgba(201,168,106,0.6)]'}` })}</div>
                  </div>
                  <h3 className={`text-2xl font-serif mb-3 transition-colors duration-300 relative z-10 ${isActive ? 'text-selva-gold' : 'text-white group-hover:text-selva-gold'}`}>{item.title}</h3>
                  <p className={`text-sm leading-relaxed font-light border-t pt-4 mt-4 transition-colors duration-500 relative z-10 ${isActive ? 'text-white border-selva-gold/40' : 'text-stone-300 border-white/5 group-hover:border-selva-gold/30'}`}>{item.desc}</p>
                  {!isActive && (<span className="absolute bottom-4 right-4 text-[10px] uppercase tracking-widest text-selva-gold/40 opacity-0 group-hover:opacity-100 transition-opacity">Clique</span>)}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Identity;
