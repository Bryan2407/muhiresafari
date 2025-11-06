import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PackageCard from "./PackageCard";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";

const API_BASE = "http://localhost:5000/api";
const IMAGE_BASE = "http://localhost:5000/uploads/packages";

interface Package {
  name: string;
  image: string;
  location: string;
  rating: number;
  price: string;
  duration: string;
  people: string;
  description?: string;
}

const Packages = () => {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadPackages = async () => {
      try {
        const res = await fetch(`${API_BASE}/packages`);
        const data: Package[] = await res.json();
        setPackages(data);
      } catch (err) {
        console.error("Error loading packages:", err);
        toast.error("Could not load packages");
      } finally {
        setLoading(false);
      }
    };

    loadPackages();
  }, []);

  const handleViewMore = (packageTitle: string) => {
    toast.info(`View more about: ${packageTitle}`);
  };

  const handleViewAllPackages = () => {
    navigate("/all-packages");
  };

  if (loading) {
    return (
      <section className="py-20 px-4 bg-background">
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
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Travel Packages
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Complete all-inclusive experiences for you to relax
            </p>
          </div>
          <Button 
            variant="outline" 
            size="lg"
            onClick={handleViewAllPackages}
            className="hidden md:flex items-center gap-2 group"
          >
            View All
            <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.slice(0, 4).map((pkg, index) => (
            <PackageCard 
              key={index}
              image={`${IMAGE_BASE}/${pkg.image}`}
              title={pkg.name}
              location={pkg.location || "Destination"}
              rating={pkg.rating || 4.5}
              description={pkg.description}
              price={`$ ${pkg.price}`}
              duration={pkg.duration || "0 days"}
              capacity={pkg.people || "2-4 people"}
              type="package"
              onViewMore={() => handleViewMore(pkg.name)}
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
            View All Packages
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Packages;
