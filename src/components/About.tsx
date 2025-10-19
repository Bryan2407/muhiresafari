import { Card } from "@/components/ui/card";
import { Users, Award, Globe, Heart } from "lucide-react";

const About = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Sobre Nós
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transformamos sonhos em realidade há mais de 15 anos, oferecendo experiências únicas de viagem
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="relative h-[400px] flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              {[1, 2, 3, 4].map((index) => (
                <div
                  key={index}
                  className="absolute w-48 h-64 rounded-lg bg-muted border-4 border-background shadow-lg transition-all duration-300 hover:scale-110 hover:z-50 hover:rotate-0 cursor-pointer"
                  style={{
                    transform: `translateX(${(index - 2.5) * 30}px) rotate(${(index - 2.5) * 5}deg)`,
                    zIndex: index,
                  }}
                >
                  <div className="w-full h-full rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <p className="text-muted-foreground text-sm text-center px-4">
                      Foto {index}<br />
                      <span className="text-xs">Faça upload da sua imagem</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-8 hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Nossa História</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Fundada em 2009, nossa agência nasceu da paixão por conectar pessoas a destinos incríveis ao redor do mundo. 
              Começamos como uma pequena operadora e hoje somos referência em turismo de qualidade.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Com uma equipe dedicada de especialistas em viagens, trabalhamos incansavelmente para criar experiências 
              memoráveis que superam as expectativas dos nossos clientes.
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Users, number: "50.000+", label: "Clientes Satisfeitos" },
            { icon: Globe, number: "150+", label: "Destinos" },
            { icon: Award, number: "15+", label: "Anos de Experiência" },
            { icon: Heart, number: "98%", label: "Taxa de Satisfação" }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent mb-3">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary mb-1">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
