import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TheTruth from './components/TheTruth';
import Identity from './components/Identity';
import ConsumerAnalysis from './components/ConsumerAnalysis';
import Diagnosis from './components/Diagnosis';
import LostRevenue from './components/LostRevenue';
import Strategy from './components/Strategy';
import Method from './components/Method';
import ExecutionFlow from './components/ExecutionFlow';
import OnboardingPlan from './components/OnboardingPlan';
import WhyMe from './components/WhyMe';
import Investment from './components/Investment';
import Footer from './components/Footer';

const sections = [
  { id: 'hero', Component: Hero },
  { id: 'inflection-point', Component: TheTruth },
  { id: 'identity', Component: Identity },
  { id: 'consumer-analysis', Component: ConsumerAnalysis },
  { id: 'diagnosis', Component: Diagnosis },
  { id: 'lost-revenue', Component: LostRevenue },
  { id: 'strategy', Component: Strategy },
  { id: 'method', Component: Method },
  { id: 'execution-flow', Component: ExecutionFlow },
  { id: 'onboarding-plan', Component: OnboardingPlan },
  { id: 'commitment', Component: WhyMe },
  { id: 'investment', Component: Investment },
];

const App: React.FC = () => {
  const whatsappLink = "https://wa.me/552721801710?text=Ol%C3%A1!%20Vi%20a%20proposta%20estrat%C3%A9gica%20para%20a%20Selva%20e%20gostaria%20de%20conversar%20sobre%20os%20pr%C3%B3ximos%20passos.";
  
  return (
    <main className="w-full overflow-x-hidden bg-selva-deep font-sans selection:bg-selva-gold selection:text-selva-deep">
      <Header />
      
      {sections.map(({ id, Component }) => (
        <section key={id} id={id} className="relative">
          <Component />
        </section>
      ))}

      <section id="contact">
        <Footer />
      </section>
      
      {/* Sticky Mobile CTA */}
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-0 left-0 right-0 p-4 bg-selva-dark/80 backdrop-blur-md border-t border-white/10 z-50 md:hidden block text-center bg-selva-gold hover:bg-yellow-500 text-selva-black font-bold py-3 rounded text-lg uppercase tracking-wide transition-all shadow-[0_0_15px_rgba(201,168,106,0.3)]">
        Quero Crescer Agora
      </a>
    </main>
  );
};

export default App;