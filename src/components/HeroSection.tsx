import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroDashboard from '@/assets/hero-dashboard.png';

const HeroSection = () => {
  return (
    <section id="inicio" className="py-20 lg:py-28 bg-gradient-subtle">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Automatize seu fluxo de trabalho em{' '}
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  minutos
                </span>, não em dias.
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                NexaFlow conecta suas ferramentas e executa tarefas automaticamente — 
                com inteligência artificial integrada.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="btn-hero text-lg px-8 py-4">
                Teste grátis por 14 dias
              </Button>
              <Button variant="outline" className="btn-outline text-lg px-8 py-4">
                <Play className="mr-2 h-5 w-5" />
                Ver demo (1 min)
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="pt-8">
              <p className="text-sm text-muted-foreground mb-4">
                Mais de 1.200 equipes já usam
              </p>
              <div className="flex items-center space-x-8 opacity-60">
                <div className="text-lg font-semibold">Stripe</div>
                <div className="text-lg font-semibold">Notion</div>
                <div className="text-lg font-semibold">Shopify</div>
                <div className="text-lg font-semibold">Slack</div>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Image */}
          <div className="relative animate-slide-up">
            <div className="relative">
              <img
                src={heroDashboard}
                alt="NexaFlow Dashboard Interface"
                className="w-full h-auto rounded-2xl shadow-2xl"
                loading="eager"
              />
              {/* Floating elements for visual interest */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary/20 rounded-full blur-xl animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;