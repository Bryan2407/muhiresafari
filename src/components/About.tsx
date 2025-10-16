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

          <Card className="p-8 hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Nossa Missão</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Proporcionar experiências de viagem autênticas e inesquecíveis, com atendimento personalizado e os 
              melhores preços do mercado.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Acreditamos que viajar não é apenas visitar lugares, mas criar memórias que duram para sempre. 
              Por isso, cada detalhe é pensado com carinho para tornar sua viagem única.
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

        <div className="mt-12 text-center">
          <p className="text-muted-foreground italic max-w-2xl mx-auto">
            "Faça upload de suas fotos da equipe ou do escritório para personalizar esta seção"
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
