import { Shield, Globe, HeadphonesIcon, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Pagamento Seguro",
    description: "Suas transações 100% protegidas"
  },
  {
    icon: Globe,
    title: "Destinos Globais",
    description: "Mais de 150 países disponíveis"
  },
  {
    icon: HeadphonesIcon,
    title: "Suporte 24/7",
    description: "Atendimento sempre que precisar"
  },
  {
    icon: Award,
    title: "Melhor Preço",
    description: "Garantia do menor preço do mercado"
  }
];

const Features = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="text-center p-6 rounded-2xl hover:bg-muted/50 transition-all group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
