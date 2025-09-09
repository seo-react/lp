import { Twitter, Linkedin, Github, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-hero flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-bold">NexaFlow</span>
            </div>
            <p className="text-muted-foreground max-w-xs">
              Automatize seus fluxos de trabalho com inteligência artificial integrada.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold mb-4">Produto</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#recursos" className="hover:text-accent transition-colors">Recursos</a></li>
              <li><a href="#precos" className="hover:text-accent transition-colors">Preços</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Integrações</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">API</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Atualizações</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-accent transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Documentação</a></li>
              <li><a href="#contato" className="hover:text-accent transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Comunidade</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-accent transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Cookies</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">LGPD</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Segurança</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 mt-12 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2024 NexaFlow. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-accent text-sm transition-colors">
              Política de Cookies
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent text-sm transition-colors">
              LGPD
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;