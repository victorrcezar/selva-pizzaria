import React from 'react';
import { Video, Target, Layers, Trophy, Repeat, Globe, ArrowDown } from 'lucide-react';

interface StrategyProps {
  nextId?: string;
}

const Strategy: React.FC<StrategyProps> = ({ nextId }) => {
  const handleScroll = () => {
    const element = document.getElementById(nextId || '');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const tactics = [
    { icon: <Video className="w-6 h-6" />, title: "Criativos Sensoriais", desc: "Close-up, ASMR, fumaça, queijo. Vídeos estilo TikTok Foodporn que geram desejo incontrolável." },
    { icon: <Target className="w-6 h-6" />, title: "Campanhas Categorizadas", desc: "Anúncios diferentes para Executivos (Almoço), Pizzas (Noite) e Pratos Premium (Fim de semana)." },
    { icon: <Layers className="w-6 h-6" />, title: "Funil Completo", desc: "Topo (Vídeo View) -> Meio (Engajamento/Direct) -> Fundo (Conversão/Cardápio)." },
    { icon: <Trophy className="w-6 h-6" />, title: "O Criativo Campeão", desc: "Metodologia de testes semanais para encontrar a imagem/vídeo que traz o menor custo por pedido." },
    { icon: <Repeat className="w-6 h-6" />, title: "Alta Frequência", desc: "Quem vê, vê mais vezes. Dominar o raio de entrega para virar a opção #1 na mente." },
    { icon: <Globe className="w-6 h-6" />, title: "Google Performance Max", desc: "Capturar quem já está procurando 'pizzaria perto de mim' ou 'restaurante temático'." }
  ];

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-selva-deep py-24 border-t border-selva-moss/20">
      <div className="absolute inset-0 z-0"><img src="https://static.wixstatic.com/media/1f17f3_f4351df98cd24506971966fca44b6961~mv2.jpg" alt="Garçom servindo na Selva" className="w-full h-full object-cover opacity-10"/><div className="absolute inset-0 bg-selva-deep/90"></div></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-left md:text-center mb-16"><h2 className="font-serif text-4xl md:text-5xl text-white mb-4">A Estratégia Que a Selva Precisa</h2><div className="h-1 w-24 bg-selva-gold md:mx-auto"></div></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tactics.map((tactic, i) => (
                <div key={i} className="bg-selva-dark/80 border border-selva-moss/20 p-8 rounded-xl hover:bg-selva-moss/10 hover:border-selva-gold/30 transition-all duration-300 group backdrop-blur-sm hover:-translate-y-2">
                    <div className="w-12 h-12 bg-emerald-900/20 rounded-lg flex items-center justify-center text-emerald-400 mb-6 group-hover:text-selva-gold transition-colors">{tactic.icon}</div>
                    <h3 className="text-xl font-serif text-white mb-3">{tactic.title}</h3>
                    <p className="text-stone-400 text-sm leading-relaxed">{tactic.desc}</p>
                </div>
            ))}
        </div>
      </div>
      <button onClick={handleScroll} className="absolute bottom-8 z-20 text-white animate-bounce" aria-label="Rolar para a próxima seção"><ArrowDown className="w-8 h-8 opacity-50" /></button>
    </div>
  );
};

export default Strategy;
