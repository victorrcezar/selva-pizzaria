import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {

  const handleScroll = () => {
    const element = document.getElementById('inflection-point');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-selva-deep">
      
      {/* Background Image Placeholder with Deep Green Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://static.wixstatic.com/media/1f17f3_2b0116fb1e614fd59e8cd2d143ae190c~mv2.jpg" 
          alt="Ambiente Selva" 
          className="w-full h-full object-cover opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-selva-dark/80 via-selva-deep/60 to-selva-dark"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 border border-selva-gold/50 rounded-full text-selva-gold text-xs md:text-sm uppercase tracking-[0.2em] mb-6 backdrop-blur-sm">
            Proposta Estratégica 2025/2026
          </span>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6 drop-shadow-2xl text-glow">
            Plano de Crescimento <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">Selva Pizzaria</span>
          </h1>

          <p className="font-light text-stone-200 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed mb-10">
            Marketing de Performance, Experiência Gastronômica e <span className="text-selva-gold font-normal">Domínio Regional na Grande Vitória</span>.
          </p>

           <button 
              onClick={handleScroll}
              className="inline-block bg-selva-deep/50 border border-selva-gold/50 text-selva-gold font-semibold py-3 px-8 rounded-full hover:bg-selva-gold hover:text-selva-deep transition-all duration-300 backdrop-blur-md"
            >
              VER O PLANO COMPLETO
            </button>
        </motion.div>
      </div>
      
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-selva-dark to-transparent pointer-events-none"></div>
    </div>
  );
};

export default Hero;