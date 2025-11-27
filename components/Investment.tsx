import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const Investment: React.FC = () => {
  const plans = [
    {
      name: 'EDGE',
      price: '1097,00',
      features: [
        'Gestão de tráfego pago até R$ 5.000/mês',
        'Criação e estruturação de campanhas no Google Ads e Meta Ads',
        'Monitoramento e ajustes nas campanhas',
        'Relatório mensal com análise dos resultados',
        'Suporte via WhatsApp e e-mail em horário comercial'
      ],
      recommended: true,
    },
    {
      name: 'SCALE',
      price: '1597,00',
      features: [
        'Gestão de tráfego pago até R$ 8.000/mês',
        'Criação e estruturação de campanhas no Google Ads e Meta Ads',
        'Monitoramento e ajustes nas campanhas',
        'Relatórios quinzenais com dados e insights práticos',
        'Reuniões quinzenais de acompanhamento e alinhamento estratégico',
        'Suporte via WhatsApp e e-mail em horário comercial',
        '1x Consultoria mensal de posicionamento',
        'Orientação Estratégica de atendimentos no WhatsApp'
      ],
      recommended: false,
    }
  ];

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center bg-selva-dark py-24 border-t border-selva-moss/20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Investimento Inteligente</h2>
          <p className="text-xl text-stone-300 max-w-3xl mx-auto mb-16">O próximo passo para transformar a estratégia em faturamento real.</p>
        </motion.div>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative w-full max-w-md p-8 rounded-2xl border transition-all duration-300 flex flex-col h-full ${
                plan.recommended ? 'bg-selva-deep border-selva-gold shadow-2xl shadow-selva-gold/10 scale-105' : 'bg-selva-deep/50 border-selva-moss/30'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-selva-gold text-selva-black text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full flex items-center gap-1">
                  <Star size={12} />
                  Mais Escolhido
                </div>
              )}
              <div className="text-left flex-grow">
                <h3 className={`text-sm uppercase font-bold tracking-widest ${plan.recommended ? 'text-selva-gold' : 'text-emerald-400'}`}>Plano {plan.name}</h3>
                <div className="my-6">
                  <span className="text-5xl font-bold text-white">R${plan.price}</span>
                  <span className="text-stone-400">/mês</span>
                </div>
                <h4 className="text-white font-semibold mb-4">O que está incluso?</h4>
                <ul className="space-y-3 text-stone-300 text-sm">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${plan.recommended ? 'bg-selva-gold' : 'bg-emerald-500'}`}></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} viewport={{ once: true }} className="mt-16 text-center">
            <p className="text-selva-gold text-lg font-semibold">Contrato mínimo de 3 meses</p>
            <p className="text-white text-xl font-bold">Contrato de 6 meses = 10% de desconto</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Investment;