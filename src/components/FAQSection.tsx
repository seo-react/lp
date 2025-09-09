import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'Posso cancelar a qualquer momento?',
    answer: 'Sim, você pode cancelar sua assinatura a qualquer momento sem taxas ou penalidades. Seus dados ficam seguros por 30 dias após o cancelamento.'
  },
  {
    question: 'Como funciona o período de trial?',
    answer: 'Você tem 14 dias completos para testar todas as funcionalidades sem precisar inserir cartão de crédito. Após o período, escolha o plano que melhor se adapta às suas necessidades.'
  },
  {
    question: 'Quais integrações estão disponíveis?',
    answer: 'Oferecemos mais de 50 integrações com ferramentas populares como Slack, Google Workspace, HubSpot, Zapier, Trello, Asana, Salesforce e muitas outras. A lista está sempre crescendo!'
  },
  {
    question: 'Meus dados estão seguros?',
    answer: 'Absolutamente. Usamos criptografia de ponta, certificações SOC2 e GDPR compliance. Seus dados são armazenados em servidores seguros e nunca compartilhados com terceiros.'
  },
  {
    question: 'Preciso de conhecimento técnico para usar?',
    answer: 'Não! O NexaFlow foi projetado para ser intuitivo. Nossa interface drag-and-drop permite criar automações complexas sem conhecimento de programação. Oferecemos tutoriais e suporte completo.'
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Perguntas{' '}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              frequentes
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Esclareça suas dúvidas sobre o NexaFlow
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="card-elevated animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                className="w-full text-left p-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="font-semibold text-lg pr-4">{faq.question}</h3>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;