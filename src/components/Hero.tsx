import heroBg from "@/assets/hero-bg.jpg";
import { Volume2 } from "lucide-react";

const Hero = () => {
  const scrollToMarketplace = () => {
    document.getElementById("marketplace")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-6 animate-fade-in-up">
          <Volume2 className="w-10 h-10 text-primary" />
          <span className="font-heading text-lg font-bold uppercase tracking-[0.3em] text-primary">
            Guido Bueno Produções
          </span>
        </div>

        <h1
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-none mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.15s" }}
        >
          <span className="text-foreground">O Som que</span>
          <br />
          <span className="text-gradient">Faz a Diferença</span>
        </h1>

        <p
          className="font-body text-lg md:text-xl max-w-2xl mx-auto mb-10 text-muted-foreground animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          Equipamentos profissionais de áudio para eventos, festas e shows.
          Qualidade garantida, preços acessíveis e suporte técnico completo.
        </p>

        <button
          onClick={scrollToMarketplace}
          className="font-heading font-bold text-lg uppercase tracking-wider px-10 py-4 rounded-lg bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300 glow-orange animate-pulse-glow animate-fade-in-up"
          style={{ animationDelay: "0.45s" }}
        >
          Ver Equipamentos e Kits
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
