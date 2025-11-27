import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

interface OnboardingPlanProps {
  nextId?: string;
}

const OnboardingPlan: React.FC<OnboardingPlanProps> = ({ nextId }) => {
  const handleScroll = () => {
    const element = document.getElementById(nextId || '');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-[#051410] py-24 border-t border-selva-moss/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-white mb-6">Plano de Batalha: Primeiros 20 Dias</h2>
          <p className="text-stone-300 max-w-3xl mx-auto">A fundação do sucesso. Veja exatamente o que acontece assim que damos o primeiro passo juntos.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="bg-selva-deep/50 p-8 rounded-2xl border border-selva-moss/30">
            <div className="mb-4"><span className="text-xs uppercase font-bold tracking-widest text-emerald-500">Fase 1</span><h3 className="text-2xl font-serif text-white mt-1">Onboarding Estratégico</h3><p className="text-sm text-stone-400">Até 10 dias úteis</p></div>
            <ul className="space-y-3 text-stone-300 text-sm list-disc list-inside"><li>Reunião de Kick-off para alinhamento profundo de metas.</li><li>Levantamento e organização de todos os acessos necessários.</li><li>Instalação e auditoria completa do Pixel e Eventos de Conversão.</li><li>Configurações técnicas iniciais no Gerenciador de Negócios.</li></ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} viewport={{ once: true }} className="bg-selva-deep/50 p-8 rounded-2xl border border-selva-moss/30">
            <div className="mb-4"><span className="text-xs uppercase font-bold tracking-widest text-selva-gold">Fase 2</span><h3 className="text-2xl font-serif text-white mt-1">Configuração e Testes</h3><p className="text-sm text-stone-400">Até 10 dias úteis</p></div>
            <ul className="space-y-3 text-stone-300 text-sm list-disc list-inside"><li>Estruturação dos conjuntos de anúncios para cada Persona.</li><li>Definição do orçamento inicial e KPIs de sucesso.</li><li>Testes de ativação e publicação dos primeiros criativos.</li><li>Validação dos fluxos de rastreamento de conversões.</li></ul>
          </motion.div>
        </div>
      </div>
      <button onClick={handleScroll} className="absolute bottom-8 z-20 text-white animate-bounce" aria-label="Rolar para a próxima seção"><ArrowDown className="w-8 h-8 opacity-50" /></button>
    </div>
  );
};

export default OnboardingPlan;