import React from 'react';

const Method: React.FC = () => {

  const steps = [
    { num: '01', title: 'Diagnóstico', text: 'Entender os números atuais e gargalos.' },
    { num: '02', title: 'Planejamento', text: 'Definição de verba e canais.' },
    { num: '03', title: 'Testes', text: 'Validação de criativos e públicos.' },
    { num: '04', title: 'Otimização', text: 'Cortar o que é ruim, escalar o bom.' },
    { num: '05', title: 'Escala', text: 'Aumentar investimento com ROI saudável.' },
    { num: '06', title: 'Acompanhamento', text: 'Relatórios semanais de verdade.' },
  ];

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-gradient-to-b from-selva-deep to-[#051812] text-center border-t border-selva-moss/20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-16">
            Metodo UP!
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {steps.map((step, idx) => (
                <div key={idx} className="relative group">
                    <div className="p-6 h-full border border-selva-moss/20 rounded bg-[#0A2E24] hover:border-selva-gold/50 transition-colors">
                        <span className="block text-4xl font-black text-selva-moss/40 group-hover:text-selva-gold/20 transition-colors mb-2">{step.num}</span>
                        <h4 className="text-white font-bold mb-2">{step.title}</h4>
                        <p className="text-xs text-stone-500">{step.text}</p>
                    </div>
                </div>
            ))}
        </div>
        
        <div className="mt-16">
          <img 
            src="https://static.wixstatic.com/media/1f17f3_1e2b54d2fd894dd997c6cbc18e940576~mv2.png" 
            alt="UP! Company Logo" 
            loading="lazy"
            className="mx-auto h-10 w-auto" 
          />
        </div>
      </div>
    </div>
  );
};

export default Method;