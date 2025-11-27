import React from 'react';

const Footer: React.FC = () => {
  const whatsappLink = "https://wa.me/552721801710?text=Ol%C3%A1!%20Vi%20a%20proposta%20estrat%C3%A9gica%20para%20a%20Selva%20e%20gostaria%20de%20conversar%20sobre%20os%20pr%C3%B3ximos%20passos.";

  return (
    <footer className="bg-[#020B09] py-20 border-t border-selva-moss/20 pb-32 md:pb-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-serif text-4xl md:text-6xl text-white mb-8">
            Vamos escrever o próximo capítulo da <span className="text-emerald-500">Selva</span>?
        </h2>
        
        <p className="text-stone-400 mb-12 text-lg">
            A estratégia está desenhada. O potencial está aí. Só falta o 'sim'.
        </p>

        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-gradient-to-r from-selva-gold to-yellow-600 hover:from-yellow-500 hover:to-yellow-600 text-stone-950 font-bold text-xl px-12 py-5 rounded-sm shadow-[0_0_30px_rgba(245,158,11,0.4)] transform hover:scale-105 transition-all duration-300">
            QUERO CRESCER AGORA
        </a>

        <div className="mt-20">
            <img 
              src="https://static.wixstatic.com/media/1f17f3_1e2b54d2fd894dd997c6cbc18e940576~mv2.png" 
              alt="UP! Company Logo" 
              className="mx-auto h-12 w-auto" 
            />
        </div>
      </div>
    </footer>
  );
};

export default Footer;