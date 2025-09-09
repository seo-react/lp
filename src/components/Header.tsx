import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-hero flex items-center justify-center">
            <span className="text-white font-bold text-lg">N</span>
          </div>
          <span className="text-xl font-bold text-foreground">Meu APP</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#inicio" className="btn-ghost">Início</a>
          <a href="#recursos" className="btn-ghost">Recursos</a>
          <a href="#depoimentos" className="btn-ghost">Depoimentos</a>
          <a href="#precos" className="btn-ghost">Preços</a>
          <a href="#contato" className="btn-ghost">Contato</a>
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost" className="btn-ghost">
            Entrar
          </Button>
          <Button className="btn-hero">
            Começar grátis
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur">
          <nav className="container py-4 space-y-4">
            <a href="#inicio" className="block py-2 btn-ghost">Início</a>
            <a href="#recursos" className="block py-2 btn-ghost">Recursos</a>
            <a href="#depoimentos" className="block py-2 btn-ghost">Depoimentos</a>
            <a href="#precos" className="block py-2 btn-ghost">Preços</a>
            <a href="#contato" className="block py-2 btn-ghost">Contato</a>
            <div className="pt-4 space-y-2">
              <Button variant="ghost" className="w-full btn-ghost">
                Entrar
              </Button>
              <Button className="w-full btn-hero">
                Começar grátis
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;