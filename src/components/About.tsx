import { Shield, Clock, Headphones } from "lucide-react";

const features = [
  { icon: Shield, title: "Confiabilidade", desc: "Equipamentos revisados e testados antes de cada evento." },
  { icon: Clock, title: "Pontualidade", desc: "Entrega e montagem no horário combinado, sem atrasos." },
  { icon: Headphones, title: "Suporte Técnico", desc: "Equipe técnica disponível durante todo o seu evento." },
];

const About = () => (
  <section className="py-24 bg-secondary/30">
    <div className="container mx-auto px-4">
      <h2 className="font-heading text-4xl md:text-5xl font-black uppercase text-center mb-4">
        Sobre <span className="text-gradient">Nós</span>
      </h2>
      <p className="font-body text-center text-muted-foreground max-w-3xl mx-auto mb-16 text-lg leading-relaxed">
        Com mais de 10 anos de experiência no mercado de sonorização, a Guido Bueno Produções nasceu da paixão pela música e pelo compromisso de entregar a melhor experiência sonora para nossos clientes. Atendemos desde pequenas festas até grandes eventos corporativos e shows ao vivo, sempre com equipamentos de primeira linha e atendimento humanizado.
      </p>
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-card border border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors duration-300 group"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
              <f.icon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-3">{f.title}</h3>
            <p className="font-body text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
