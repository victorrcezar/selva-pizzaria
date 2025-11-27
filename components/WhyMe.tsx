import React from 'react';
import { ShieldCheck, TrendingUp, Eye, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const WhyMe: React.FC = () => {
  
  const commitments = [
    { icon: <ShieldCheck className="w-8 h-8 text-selva-gold" />, title: 'Proteger a Marca', desc: 'Entendemos que a Selva é uma experiência premium. Nossos criativos e campanhas vão sempre elevar a percepção de valor da sua marca, nunca barateá-la com promoções vazias.' },
    { icon: <TrendingUp className="w-8 h-8 text-selva-gold" />, title: 'Foco na qualidade de entrega', desc: 'Cada centavo investido será rastreado. Nosso objetivo não é gerar curtidas, é aumentar o faturamento do seu negócio com um ROI claro e previsível.' },
    { icon: <Eye className="w-8 h-8 text-selva-gold" />, title: 'Transparência Radical', desc: 'Você terá acesso a relatórios que fazem sentido. Mostraremos o que funciona, o que não funciona e quais são os próximos passos, sem jargões complicados.' }
  ];

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-selva-deep py-24 border-t border-selva-moss/20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Nosso Compromisso com a Selva</h2>
          <p className="text-xl text-stone-300 max-w-3xl mx-auto mb-16">Não somos fornecedores. Somos parceiros de trincheira, dedicados ao seu crescimento.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {commitments.map((item, index) => (
            <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: index * 0.2 }} viewport={{ once: true }} className="bg-[#051812] p-8 rounded-2xl border border-selva-moss/20 text-left">
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-2xl font-serif text-white mb-3">{item.title}</h3>
              <p className="text-stone-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-20">
          <img src="https://static.wixstatic.com/media/1f17f3_1e2b54d2fd894dd997c6cbc18e940576~mv2.png" alt="UP! Company Logo" loading="lazy" className="mx-auto h-10 w-auto" />
        </div>
      </div>
    </div>
  );
};

export default WhyMe;