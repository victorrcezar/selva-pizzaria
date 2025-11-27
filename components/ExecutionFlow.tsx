import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Settings, Users, TrendingUp, BarChart, ArrowDown } from 'lucide-react';

interface ExecutionFlowProps {
  nextId?: string;
}

const ExecutionFlow: React.FC<ExecutionFlowProps> = ({ nextId }) => {
  const handleScroll = () => {
    const element = document.getElementById(nextId || '');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const steps = [
    { icon: <ClipboardList />, title: 'Diagnóstico e Alinhamento' },
    { icon: <Settings />, title: 'Estruturação de Campanhas' },
    { icon: <Users />, title: 'Segmentação Profunda' },
    { icon: <TrendingUp />, title: 'Otimização Contínua' },
    { icon: <BarChart />, title: 'Relatórios Estratégicos' },
  ];

  const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.2 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-selva-deep py-24 border-t border-selva-moss/20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl text-white mb-6">Nosso Mapa de Execução</h2>
        <p className="text-stone-300 max-w-2xl mx-auto mb-16">Um processo cíclico e transparente para garantir que cada centavo investido trabalhe para o seu crescimento.</p>
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="flex flex-col md:flex-row items-center justify-center gap-y-8 md:gap-x-4">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <motion.div variants={itemVariants} className="flex flex-col items-center w-full md:w-1/5">
                <div className="w-20 h-20 mb-4 flex items-center justify-center rounded-full border-2 border-selva-moss/50 bg-selva-dark text-selva-gold shadow-lg">{React.cloneElement(step.icon, { className: 'w-10 h-10' })}</div>
                <h3 className="font-semibold text-white text-center">{step.title}</h3>
              </motion.div>
              {index < steps.length - 1 && (<motion.div variants={itemVariants} className="w-16 h-1 hidden md:block border-t-2 border-dashed border-selva-moss/40"></motion.div>)}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
      <button onClick={handleScroll} className="absolute bottom-8 z-20 text-white animate-bounce" aria-label="Rolar para a próxima seção"><ArrowDown className="w-8 h-8 opacity-50" /></button>
    </div>
  );
};

export default ExecutionFlow;