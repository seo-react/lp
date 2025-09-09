import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Básico',
    price: 29,
    description: 'Ideal para pequenas equipes começando',
    features: [
      'Até 100 automações/mês',
      '5 integrações incluídas',
      'Suporte por email',
      'Dashboard básico',
      'Trial de 14 dias'
    ],
    recommended: false
  },
  {
    name: 'Pro',
    price: 79,
    description: 'Perfeito para equipes em crescimento',
    features: [
      'Automações ilimitadas',
      '50+ integrações incluídas',
      'Suporte prioritário',
      'Analytics avançados',
      'Sugestões com IA',
      'Webhooks personalizados',
      'Trial de 14 dias'
    ],
    recommended: true
  },
  {
    name: 'Enterprise',
    price: null,
    description: 'Soluções customizadas para grandes empresas',
    features: [
      'Tudo do Pro',
      'Integrações customizadas',
      'Suporte dedicado',
      'SLA garantido',
      'Compliance & Segurança',
      'Treinamento personalizado'
    ],
    recommended: false
  }
];

const PricingSection = () => {
  return (
    <section id="precos" className="py-20 lg:py-28 bg-gradient-subtle">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Escolha o plano{' '}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              ideal
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Todos os planos incluem trial gratuito de 14 dias, sem necessidade de cartão
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`
                card-elevated relative
                ${plan.recommended ? 'ring-2 ring-accent scale-105' : ''}
                animate-fade-in
              `}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Mais Popular
                  </span>
                </div>
              )}

              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  
                  <div className="mb-6">
                    {plan.price ? (
                      <div>
                        <span className="text-4xl font-bold">${plan.price}</span>
                        <span className="text-muted-foreground">/mês</span>
                      </div>
                    ) : (
                      <span className="text-2xl font-bold">Personalizado</span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`
                    w-full
                    ${plan.recommended ? 'btn-hero' : 'btn-outline'}
                  `}
                >
                  {plan.price ? 'Começar agora' : 'Falar com vendas'}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in">
          <p className="text-sm text-muted-foreground">
            Todos os planos incluem trial de 14 dias • Cancele a qualquer momento • Sem taxas de setup
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;