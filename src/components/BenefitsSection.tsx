import { Clock, Zap, Brain } from 'lucide-react';

const benefits = [
  {
    icon: Clock,
    title: 'Economia de tempo',
    description: 'Reduza tarefas manuais em até 70%',
    detail: 'Automatize emails, relatórios e sincronização de dados entre ferramentas.'
  },
  {
    icon: Zap,
    title: 'Integrações inteligentes', 
    description: 'Conecte +50 ferramentas com 1 clique',
    detail: 'Slack, Google Workspace, HubSpot, Zapier e muito mais.'
  },
  {
    icon: Brain,
    title: 'Sugestões com IA',
    description: 'Aprende com você e propõe melhorias automáticas',
    detail: 'Nossa IA analisa seus fluxos e sugere otimizações inteligentes.'
  }
];

const BenefitsSection = () => {
  return (
    <section id="recursos" className="py-20 lg:py-28">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Como o NexaFlow transforma seu{' '}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              dia a dia
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Descubra como nossa plataforma pode revolucionar sua produtividade
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="card-feature animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto bg-gradient-hero rounded-2xl flex items-center justify-center mb-4">
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-lg font-medium text-accent mb-2">{benefit.description}</p>
                <p className="text-muted-foreground">{benefit.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;