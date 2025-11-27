import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const TheTruth: React.FC = () => {

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-selva-dark border-t border-selva-moss/20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1 }}
        >
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="w-10 h-px bg-selva-gold/50"></div>
            <Zap className="w-6 h-6 text-selva-gold" />
            <div className="w-10 h-px bg-selva-gold/50"></div>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl text-white leading-snug mb-8">
            O Ponto de Inflexão da Selva
          </h2>
          
          <div className="space-y-6 text-lg md:text-xl font-light text-stone-300">
            <p>
              Vocês construíram um produto <span className="text-white font-medium">extraordinário</span>. Uma estética <span className="text-white font-medium">inesquecível</span>.
            </p>
            <p>
              Uma marca com o potencial de <span className="text-emerald-500 font-medium">dominar a Grande Vitória</span>.
            </p>
            <p className="pt-6">
              Hoje, a Selva está exatamente aqui: no ponto onde a força do seu produto está prestes a encontrar a estratégia de marketing que ele merece.
            </p>
          </div>

          <div className="mt-12 p-6 bg-selva-deep rounded-lg text-left max-w-3xl mx-auto">
            <p className="text-white text-lg">
              A questão não é o que está errado. A questão é o tamanho da <span className="text-selva-gold font-semibold">oportunidade que está na mesa</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TheTruth;