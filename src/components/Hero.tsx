import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import heroImage from "@/assets/hero-beach.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Descubra Seu Próximo
          <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Destino de Sonho
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
          Experiências únicas ao redor do mundo esperando por você
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-2xl mx-auto mb-8">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <input
              type="text"
              placeholder="Para onde você quer ir?"
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/95 backdrop-blur-sm border-0 focus:ring-2 focus:ring-primary outline-none text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all">
            Buscar Destinos
          </Button>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          {["Praias", "Montanhas", "Cidades", "Aventura"].map((tag) => (
            <button
              key={tag}
              className="px-6 py-2 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white rounded-full border border-white/30 transition-all hover:scale-105"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
