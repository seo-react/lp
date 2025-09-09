import automationImage from '@/assets/automation-3d.png';

const DemoSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-subtle">
      <div className="container">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Veja como é simples{' '}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              configurar
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Em apenas alguns cliques, você pode automatizar processos complexos
          </p>
        </div>

        <div className="max-w-4xl mx-auto animate-slide-up">
          <div className="relative">
            {/* Video/Demo placeholder */}
            <div className="relative bg-card rounded-2xl p-8 shadow-2xl border border-border">
              <div className="aspect-video bg-gradient-hero rounded-xl flex items-center justify-center relative overflow-hidden">
                <img
                  src={automationImage}
                  alt="Demonstração da automação de fluxo de trabalho"
                  className="w-full h-full object-cover"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <button className="w-20 h-20 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-2xl">
                    <div className="w-0 h-0 border-l-[16px] border-l-primary border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1"></div>
                  </button>
                </div>
              </div>
              
              {/* Demo Steps */}
              <div className="mt-8 grid md:grid-cols-3 gap-6 text-center">
                <div className="space-y-2">
                  <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto font-semibold">
                    1
                  </div>
                  <h4 className="font-semibold">Conecte suas ferramentas</h4>
                  <p className="text-sm text-muted-foreground">Integração com 1 clique</p>
                </div>
                
                <div className="space-y-2">
                  <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto font-semibold">
                    2
                  </div>
                  <h4 className="font-semibold">Configure o fluxo</h4>
                  <p className="text-sm text-muted-foreground">Arraste e solte elementos</p>
                </div>
                
                <div className="space-y-2">
                  <div className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto font-semibold">
                    3
                  </div>
                  <h4 className="font-semibold">Automatize tudo</h4>
                  <p className="text-sm text-muted-foreground">Funciona 24/7 sem intervenção</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;