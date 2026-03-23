import { Volume2 } from "lucide-react";

const Footer = () => (
  <footer className="py-12 border-t border-border bg-secondary/20">
    <div className="container mx-auto px-4 text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Volume2 className="w-6 h-6 text-primary" />
        <span className="font-heading text-lg font-bold uppercase tracking-widest text-primary">Guido Bueno Produções</span>
      </div>
      <p className="font-body text-muted-foreground text-sm mb-2">
        Locação de equipamentos de som e iluminação profissional
      </p>
      <p className="font-body text-muted-foreground text-xs">
        © {new Date().getFullYear()} Guido Bueno Produções. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
