import PackageCard from "./PackageCard";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import santoriniImage from "@/assets/destination-santorini.jpg";
import machuPicchuImage from "@/assets/destination-machu-picchu.jpg";
import baliImage from "@/assets/destination-bali.jpg";
import dubaiImage from "@/assets/destination-dubai.jpg";

const accommodations = [
  {
    image: santoriniImage,
    title: "Villa Vista Mar Santorini",
    location: "Oia, Santorini",
    rating: 4.9,
    price: "R$ 899",
    duration: "Por noite",
    capacity: "2-4 pessoas",
    type: "accommodation" as const
  },
  {
    image: machuPicchuImage,
    title: "Hotel Boutique Cusco",
    location: "Centro Histórico, Cusco",
    rating: 4.7,
    price: "R$ 450",
    duration: "Por noite",
    capacity: "2 pessoas",
    type: "accommodation" as const
  },
  {
    image: baliImage,
    title: "Resort & Spa Bali",
    location: "Seminyak, Bali",
    rating: 4.8,
    price: "R$ 650",
    duration: "Por noite",
    capacity: "2-3 pessoas",
    type: "accommodation" as const
  },
  {
    image: dubaiImage,
    title: "Luxury Hotel Dubai",
    location: "Downtown Dubai",
    rating: 5.0,
    price: "R$ 1.299",
    duration: "Por noite",
    capacity: "2-6 pessoas",
    type: "accommodation" as const
  }
];

const Accommodations = () => {
  const handleViewMore = (accommodationTitle: string) => {
    console.log(`Ver mais sobre: ${accommodationTitle}`);
    // Aqui você pode adicionar navegação para página de detalhes
  };

  const handleViewAllAccommodations = () => {
    console.log("Ver todas as acomodações");
    // Navegar para página com todas as acomodações
  };

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Acomodações
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Hospedagens selecionadas com conforto e qualidade garantidos
            </p>
          </div>
          <Button 
            variant="outline" 
            size="lg"
            onClick={handleViewAllAccommodations}
            className="hidden md:flex items-center gap-2 group"
          >
            Ver Todas
            <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {accommodations.map((accommodation, index) => (
            <PackageCard 
              key={index} 
              {...accommodation}
              onViewMore={() => handleViewMore(accommodation.title)}
            />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button 
            variant="outline" 
            size="lg"
            onClick={handleViewAllAccommodations}
            className="w-full sm:w-auto"
          >
            Ver Todas as Acomodações
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Accommodations;
