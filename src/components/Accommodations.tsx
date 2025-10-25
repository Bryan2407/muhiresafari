import { useState, useEffect } from "react";
import PackageCard from "./PackageCard";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";

const API_BASE = "http://localhost:5000/api";

interface Accommodation {
  name: string;
  image: string;
  location: string;
  rating: number;
  price: string;
  people: string;
}

const Accommodations = () => {
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAccommodations = async () => {
      try {
        const res = await fetch(`${API_BASE}/acomod-package`);
        const data: Accommodation[] = await res.json();
        setAccommodations(data);
      } catch (err) {
        console.error("Erro ao carregar acomodações:", err);
        toast.error("Não foi possível carregar as acomodações");
      } finally {
        setLoading(false);
      }
    };

    loadAccommodations();
  }, []);

  const handleViewMore = (accommodationTitle: string) => {
    toast.info(`Ver mais sobre: ${accommodationTitle}`);
  };

  const handleViewAllAccommodations = () => {
    toast.info("Ver todas as acomodações");
  };

  if (loading) {
    return (
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-4">
              <div className="h-12 w-64 bg-muted animate-pulse rounded-lg"></div>
              <div className="h-6 w-96 bg-muted animate-pulse rounded-lg"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-96 bg-muted animate-pulse rounded-lg"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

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
          {accommodations.slice(0, 4).map((accommodation, index) => (
            <PackageCard 
              key={index}
              image={`${API_BASE.replace("/api", "")}/${accommodation.image}`}
              title={accommodation.name}
              location={accommodation.location || "Localização"}
              rating={accommodation.rating || 4.5}
              price={`R$ ${accommodation.price}`}
              duration="Por noite"
              capacity={accommodation.people || "2-4 pessoas"}
              type="accommodation"
              onViewMore={() => handleViewMore(accommodation.name)}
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
