import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowDown } from 'lucide-react';

const Diagnosis: React.FC = () => {

  const diagnosisPoints = [
    { title: '01. Instagram e Marca', color: 'emerald', image: 'https://static.wixstatic.com/media/1f17f3_030af5f17fab4f8c9c0722eb60f52a4c~mv2.jpg', alt: 'Ambiente interno da Selva Pizzaria', strengths: ['Identidade visual verde/selva muito consistente e proprietária.', 'Fotos de produto com excelente qualidade técnica.'], weaknesses: ['Falta apelo sensorial (vídeos, motion, fumaça, queijo puxando).', 'Excesso de texto estático nas artes, diminuindo a percepção premium.'] },
    { title: '02. Produto e Cardápio', color: 'gold', image: 'https://static.wixstatic.com/media/1f17f3_11070c43754a4430ac4773bb76795844~mv2.jpg', alt: 'Prato Ancho da Floresta', strengths: ['Preços bem posicionados: Pizza R$94-104 (Ticket Alto).', 'Mix inteligente: Executivos de entrada (R$30) vs Pratos Elite (R$170).', 'Nomes fortes e temáticos ("Guardiões", "Rituais").'], weaknesses: ['Falta destacar os "Pratos Heróis" em campanhas específicas.'] },
    { title: '03. Funil e Tráfego', color: 'blue', image: null, strengths: [], weaknesses: ['Público frio (Topo de Funil) mal aquecido.', 'Falta de Criativo Campeão (comprovado por testes).', 'Ausência de remarketing agressivo para "martelar" a marca.', 'Google Performance Max subutilizado para busca de intenção.'] }
  ];

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-selva-deep py-24 border-y border-selva-moss/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Diagnóstico Estratégico</h2>
          <p className="text-xl text-stone-300 max-w-3xl">Baseado na análise profunda do mercado.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {diagnosisPoints.map((point, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="bg-selva-dark rounded-xl overflow-hidden border border-selva-moss/20 flex flex-col">
              {point.image && (<img src={point.image} alt={point.alt} loading="lazy" className="w-full h-48 object-cover" />)}
              <div className="p-6 space-y-6 flex-grow">
                <h3 className={`text-2xl font-serif text-selva-gold`}>{point.title}</h3>
                <div className="space-y-4">
                  {point.strengths.map((text, i) => (<div key={i} className="flex gap-3 items-start"><CheckCircle2 className={`w-5 h-5 text-emerald-500 mt-1 shrink-0`} /><p className="text-stone-300 text-sm">{text}</p></div>))}
                  {point.weaknesses.map((text, i) => (<div key={i} className="flex gap-3 items-start"><XCircle className="w-5 h-5 text-red-500 mt-1 shrink-0" /><p className="text-stone-400 text-sm">{text}</p></div>))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Diagnosis;