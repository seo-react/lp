import testimonial1 from '@/assets/testimonial-1.png';
import testimonial2 from '@/assets/testimonial-2.png';
import testimonial3 from '@/assets/testimonial-3.png';

const testimonials = [
  {
    name: 'Camila Silva',
    role: 'Head de Marketing',
    company: 'GrowthLab',
    image: testimonial1,
    quote: 'Poupamos 15h semanais em tarefas administrativas. O NexaFlow transformou nossa produtividade completamente.'
  },
  {
    name: 'Roberto Santos',
    role: 'CEO',
    company: 'TechStart',
    image: testimonial2,
    quote: 'A integração com nossas ferramentas foi perfeita. Em uma semana já estávamos automatizando processos críticos.'
  },
  {
    name: 'Ana Costa',
    role: 'Gerente de Vendas',
    company: 'SalesForce Pro',
    image: testimonial3,
    quote: 'As sugestões da IA são incríveis. Descobrimos oportunidades de otimização que nunca imaginamos.'
  }
];

const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="py-20 lg:py-28">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            O que nossos{' '}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              clientes dizem
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Mais de 1.200 equipes já transformaram seus fluxos de trabalho
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card-elevated animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={`Foto de ${testimonial.name}`}
                    className="w-16 h-16 rounded-full object-cover border-2 border-border"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role} @ {testimonial.company}
                    </p>
                  </div>
                </div>
                
                <blockquote className="text-foreground leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                
                {/* Star Rating */}
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-4 h-4 text-accent">
                      ★
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;