import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PackageCard from "./PackageCard";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { getApiUrl, getImageUrl } from "@/lib/api-client";

interface Accommodation {
  _id: string;
  name: string;
  image: string;
  location?: string;
  rating?: number;
  description?: string;
}

interface AccommodationsProps {
  showAll?: boolean;
}

const Accommodations = ({ showAll = false }: AccommodationsProps) => {
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadAccommodations = async () => {
      try {
        const res = await fetch(getApiUrl("/acomod-package"));
        const result = await res.json();
        setAccommodations(result.data || result);
      } catch (err) {
        console.error("Error loading accommodations:", err);
        toast.error("Could not load accommodations");
      } finally {
        setLoading(false);
      }
    };

    loadAccommodations();
  }, []);

  const handleViewAllCategories = () => {
    navigate("/accommodation");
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
              Accommodations
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Selected accommodations with guaranteed comfort and quality
            </p>
          </div>
          {!showAll && (
            <Button 
              variant="outline" 
              size="lg"
              onClick={handleViewAllCategories}
              className="hidden md:flex items-center gap-2 group"
            >
              View All
              <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(showAll ? accommodations : accommodations.slice(0, 4)).map((accommodation) => (
            <PackageCard 
              key={accommodation._id}
              image={getImageUrl(accommodation.image)}
              title={accommodation.name}
              location={accommodation.location || "Location"}
              rating={accommodation.rating || 4.5}
              description={accommodation.description}
              type="accommodation"
              onViewMore={() => navigate(`/package-accommodations/${accommodation._id}`)}
            />
          ))}
        </div>

        {!showAll && (
          <div className="mt-8 text-center md:hidden">
            <Button 
              variant="outline" 
              size="lg"
              onClick={handleViewAllCategories}
              className="w-full sm:w-auto"
            >
              View All Categories
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Accommodations;
