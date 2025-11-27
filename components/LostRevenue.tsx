import React from 'react';
import { TrendingDown, AlertTriangle, ArrowDown } from 'lucide-react';

interface LostRevenueProps {
  nextId?: string;
}

const LostRevenue: React.FC<LostRevenueProps> = ({ nextId }) => {
  const handleScroll = () => {
    const element = document.getElementById(nextId || '');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-[#051410] py-20 border-y border-selva-moss/20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-red-900/20 text-red-400 px-4 py-2 rounded-full mb-8 border border-red-900/30">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-semibold uppercase text-sm tracking-wider">Onde está o dinheiro perdido</span>
        </div>

        <h2 className="font-serif text-4xl md:text-6xl text-white mb-10 leading-tight">
          Vocês têm público. <br/>
          <span className="text-stone-500">O que falta é o funil certo.</span>
        </h2>

        <div className="bg-[#0A2E24] p-8 rounded-2xl border border-selva-moss/30 shadow-2xl max-w-3xl mx-auto">
            <h3 className="text-xl text-stone-300 mb-6 text-left">O ciclo vicioso atual:</h3>
            <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-[#051812] rounded-lg opacity-50 border border-selva-moss/10"><div className="w-10 h-10 rounded-full bg-selva-moss/20 flex items-center justify-center text-stone-500 font-bold">1</div><p className="text-stone-400">Cliente vê o anúncio estático</p></div>
                <div className="flex items-center justify-center"><TrendingDown className="text-stone-700 w-6 h-6" /></div>
                <div className="flex items-center gap-4 p-4 bg-[#051812] rounded-lg opacity-70 border border-selva-moss/10"><div className="w-10 h-10 rounded-full bg-selva-moss/20 flex items-center justify-center text-stone-500 font-bold">2</div><p className="text-stone-300">Entra no perfil, acha bonito, mas não sente "fome"</p></div>
                 <div className="flex items-center justify-center"><TrendingDown className="text-stone-700 w-6 h-6" /></div>
                <div className="flex items-center gap-4 p-4 bg-red-900/10 border border-red-900/40 rounded-lg"><div className="w-10 h-10 rounded-full bg-red-900/20 flex items-center justify-center text-red-300 font-bold">3</div><p className="text-red-300 font-medium">Sai sem comprar e nunca mais é impactado (Sem Remarketing)</p></div>
            </div>
        </div>
      </div>
      <button onClick={handleScroll} className="absolute bottom-8 z-20 text-white animate-bounce" aria-label="Rolar para a próxima seção"><ArrowDown className="w-8 h-8 opacity-50" /></button>
    </div>
  );
};

export default LostRevenue;