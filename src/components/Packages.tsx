import PackageCard from "./PackageCard";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import santoriniImage from "@/assets/destination-santorini.jpg";
import machuPicchuImage from "@/assets/destination-machu-picchu.jpg";
import baliImage from "@/assets/destination-bali.jpg";
import dubaiImage from "@/assets/destination-dubai.jpg";

const packages = [
  {
    image: santoriniImage,
    title: "Pacote Grécia Completo",
    location: "Santorini, Grécia",
    rating: 4.9,
    price: "R$ 3.299",
    duration: "7 dias",
    capacity: "2-4 pessoas",
    type: "package" as const
  },
  {
    image: machuPicchuImage,
    title: "Aventura Inca",
    location: "Cusco, Peru",
    rating: 4.8,
    price: "R$ 2.899",
    duration: "5 dias",
    capacity: "2-6 pessoas",
    type: "package" as const
  },
  {
    image: baliImage,
    title: "Pacote Bali Relaxante",
    location: "Ubud, Bali",
    rating: 4.9,
    price: "R$ 2.499",
    duration: "10 dias",
    capacity: "2 pessoas",
    type: "package" as const
  },
  {
    image: dubaiImage,
    title: "Luxo em Dubai",
    location: "Dubai, UAE",
    rating: 4.7,
    price: "R$ 4.199",
    duration: "6 dias",
    capacity: "2-4 pessoas",
    type: "package" as const
  }
];

const Packages = () => {
  const handleViewMore = (packageTitle: string) => {
    console.log(`Ver mais sobre: ${packageTitle}`);
    // Aqui você pode adicionar navegação para página de detalhes
  };

  const handleViewAllPackages = () => {
    console.log("Ver todos os pacotes");
    // Navegar para página com todos os pacotes
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Pacotes de Viagem
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Experiências completas com tudo incluído para você relaxar
            </p>
          </div>
          <Button 
            variant="outline" 
            size="lg"
            onClick={handleViewAllPackages}
            className="hidden md:flex items-center gap-2 group"
          >
            Ver Todos
            <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, index) => (
            <PackageCard 
              key={index} 
              {...pkg}
              onViewMore={() => handleViewMore(pkg.title)}
            />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button 
            variant="outline" 
            size="lg"
            onClick={handleViewAllPackages}
            className="w-full sm:w-auto"
          >
            Ver Todos os Pacotes
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Packages;
