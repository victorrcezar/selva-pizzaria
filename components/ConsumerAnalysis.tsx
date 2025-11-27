import React from 'react';
import { motion } from 'framer-motion';
import { Users, Map, Filter, Search, Eye, ShoppingBag, Heart, ChefHat, Pizza, Wine, Briefcase, ArrowDown } from 'lucide-react';

interface ConsumerAnalysisProps {
  nextId?: string;
}

const ConsumerAnalysis: React.FC<ConsumerAnalysisProps> = ({ nextId }) => {
  const handleScroll = () => {
    const element = document.getElementById(nextId || '');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const personas = [
    { icon: <ChefHat size={20}/>, iconBg: 'bg-emerald-900/50', iconColor: 'text-emerald-400', tag: 'Ticket Alto', tagColor: 'text-selva-gold', title: 'O Explorador Premium', desc: '27-43 anos. Busca status e experiência. Paga mais, mas exige perfeição.', conversion: 'Vídeo sensorial, narrativa temática, drinks cinematográficos.', conversionColor: 'text-emerald-400', image: 'https://static.wixstatic.com/media/1f17f3_5d121c8995574f9fabaddcd2504eeb83~mv2.jpg' },
    { icon: <Pizza size={20}/>, iconBg: 'bg-orange-900/30', iconColor: 'text-orange-400', tag: 'Viraliza', tagColor: 'text-orange-400', title: 'O Pizza Lover', desc: '19-32 anos. Ama sabores exóticos e "foodporn". Influencia o grupo.', conversion: 'Queijo puxando, borda recheada, comparações antes/depois.', conversionColor: 'text-orange-400', image: 'https://static.wixstatic.com/media/1f17f3_de01511bfcf24c97afbaa823ff181ee3~mv2.jpg' },
    { icon: <Wine size={20}/>, iconBg: 'bg-purple-900/30', iconColor: 'text-purple-400', tag: 'Social', tagColor: 'text-purple-400', title: 'Fã de Drinks', desc: 'Jovem/Adulto. Vai pelo visual do copo e pela novidade.', conversion: 'Fumaça, cores vibrantes, narração sensual do bartender.', conversionColor: 'text-purple-400', image: 'https://static.wixstatic.com/media/1f17f3_547b3bf5e960415390dbe936e874bbec~mv2.jpg' },
    { icon: <Briefcase size={20}/>, iconBg: 'bg-blue-900/30', iconColor: 'text-blue-400', tag: 'Recorrência', tagColor: 'text-blue-400', title: 'O Executivo', desc: '24-55 anos. Almoço rápido e de qualidade. Não quer perder tempo.', conversion: 'Foto clara do prato, preço justo, velocidade.', conversionColor: 'text-blue-400', image: 'https://static.wixstatic.com/media/1f17f3_5ab5a7fe1f9f48c8b3bc80e54a1850d8~mv2.jpg' }
  ];

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-[#08221B] py-24 overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-selva-deep to-[#08221B] z-10"></div>

       <div className="max-w-7xl mx-auto px-6 relative z-20">
         <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">A Mente do Seu Consumidor</h2>
            <p className="text-xl text-stone-300 max-w-3xl mx-auto">Eu não trago "palpites". Trago uma análise comportamental baseada em quem realmente deixa dinheiro no caixa.</p>
         </div>

         <div className="mb-24">
            <div className="flex items-center gap-4 mb-8"><div className="p-3 bg-selva-moss/20 rounded-lg border border-selva-moss/50"><Users className="w-8 h-8 text-selva-gold" /></div><h3 className="text-3xl font-serif text-white">4 Personas Reais da Selva</h3></div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {personas.map((persona, i) => (
                  <div key={i} className="relative bg-selva-deep/60 border border-selva-moss/30 rounded-xl hover:border-selva-gold/50 transition-colors group overflow-hidden flex flex-col">
                      {persona.image && (<div className="absolute inset-0 z-0"><img src={persona.image} alt={persona.title} loading="lazy" className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300 scale-110 group-hover:scale-100"/><div className="absolute inset-0 bg-gradient-to-t from-selva-deep via-selva-deep/70 to-transparent"></div></div>)}
                      <div className="relative z-10 p-6 flex flex-col flex-grow">
                        <div className="flex justify-between items-start mb-4"><div className={`p-2 ${persona.iconBg} rounded ${persona.iconColor}`}>{persona.icon}</div><span className={`text-xs font-bold uppercase tracking-wider ${persona.tagColor}`}>{persona.tag}</span></div>
                        <h4 className="text-xl font-bold text-white mb-2">{persona.title}</h4>
                        <p className="text-sm text-stone-300 mb-4 h-10 flex-grow">{persona.desc}</p>
                        <div className="text-xs text-stone-400 bg-selva-black p-3 rounded border border-selva-moss/20 mt-auto"><strong className={`${persona.conversionColor} block mb-1`}>O que converte:</strong>{persona.conversion}</div>
                      </div>
                  </div>
                ))}
            </div>
         </div>

         <div className="mb-24">
             <div className="flex items-center gap-4 mb-8"><div className="p-3 bg-selva-moss/20 rounded-lg border border-selva-moss/50"><Map className="w-8 h-8 text-selva-gold" /></div><h3 className="text-3xl font-serif text-white">A Jornada de Compra (Onde o Cliente se Perde)</h3></div>
            <div className="relative border-l-2 border-selva-moss/30 ml-4 md:ml-10 space-y-12">
                {[{ icon: Search, title: "Descoberta", desc: "Vê um Reels de queijo puxando. 'Onde é isso?'", status: "ok" },{ icon: Eye, title: "Interesse (O Gargalo)", desc: "Entra no perfil. Avalia fotos, vibe e preço. Se não encantar aqui, adeus.", status: "danger" },{ icon: Map, title: "Intenção", desc: "Vai pro Google Maps/Cardápio ver avaliações e localização.", status: "ok" },{ icon: ShoppingBag, title: "Ação", desc: "Decisão final: fome + facilidade. Aqui entra o Remarketing.", status: "ok" },{ icon: Heart, title: "Experiência e Recorrência", desc: "Onde o dinheiro está. Lista VIP, Lançamentos e Rituais.", status: "ok" }].map((step, idx) => (
                    <div key={idx} className="relative pl-8 md:pl-12">
                        <div className={`absolute -left-[9px] md:-left-[11px] top-0 w-5 h-5 md:w-6 md:h-6 rounded-full border-4 border-[#08221B] ${step.status === 'danger' ? 'bg-red-500 animate-pulse' : 'bg-selva-gold'}`}></div>
                        <div>
                            <h4 className={`text-xl font-bold mb-1 ${step.status === 'danger' ? 'text-red-400' : 'text-white'}`}>{step.title}</h4>
                            <p className="text-stone-300 text-sm md:text-base">{step.desc}</p>
                            {step.status === 'danger' && <p className="text-red-500/80 text-xs mt-2 uppercase font-bold tracking-wider">⚠ Possivel lugar de falhas</p>}
                        </div>
                    </div>
                ))}
            </div>
         </div>

         <div>
            <div className="flex items-center gap-4 mb-8"><div className="p-3 bg-selva-moss/20 rounded-lg border border-selva-moss/50"><Filter className="w-8 h-8 text-selva-gold" /></div><h3 className="text-3xl font-serif text-white">O Funil</h3></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="bg-gradient-to-b from-emerald-900/40 to-selva-deep/40 p-8 rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none border border-selva-moss/30"><h4 className="text-emerald-400 font-bold text-lg mb-2">TOPO (Atração)</h4><p className="text-white font-serif text-2xl mb-4">Vídeos Sensoriais</p><p className="text-stone-300 text-sm">Objetivo: Desejo Incontrolável.</p><ul className="text-xs text-stone-400 mt-4 space-y-1"><li>• Vapor subindo</li><li>• Bartender em ação</li><li>• Crispy quebrando</li></ul></div>
                <div className="bg-gradient-to-b from-selva-gold/20 to-selva-deep/40 p-8 border-x border-selva-moss/30 relative z-10 scale-105 shadow-2xl backdrop-blur-sm"><h4 className="text-selva-gold font-bold text-lg mb-2">MEIO (Engajamento)</h4><p className="text-white font-serif text-2xl mb-4">Histórias da Selva</p><p className="text-stone-300 text-sm">Objetivo: Confiança e Proximidade.</p><ul className="text-xs text-stone-400 mt-4 space-y-1"><li>• Bastidores da cozinha</li><li>• Origem dos pratos</li><li>• Curiosidades temáticas</li></ul></div>
                <div className="bg-gradient-to-b from-blue-900/40 to-selva-deep/40 p-8 rounded-b-2xl md:rounded-r-2xl md:rounded-bl-none border border-selva-moss/30"><h4 className="text-blue-400 font-bold text-lg mb-2">FUNDO (Venda)</h4><p className="text-white font-serif text-2xl mb-4">Oferta Direta</p><p className="text-stone-300 text-sm">Objetivo: Pedido ou Reserva.</p><ul className="text-xs text-stone-400 mt-4 space-y-1"><li>• Pizzas específicas</li><li>• Pratos executivos</li><li>• Combos de fim de semana</li></ul></div>
            </div>
         </div>
       </div>
    </div>
  );
};

export default ConsumerAnalysis;