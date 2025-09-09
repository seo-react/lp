import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CTASection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-hero">
      <div className="container">
        <div className="text-center animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Pronto para automatizar seu trabalho?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Comece seu trial gratuito de 14 dias. Sem cartão necessário.
          </p>
          
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-4 font-semibold shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Começar agora
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          
          <p className="text-sm text-white/60 mt-6">
            Join 1,200+ teams • 14-day free trial • No credit card required
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;