import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PackageCard from "@/components/PackageCard";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

interface Accommodation {
  id: string;
  name: string;
  image: string;
  location: string;
  rating: number;
  price: string;
  people: string;
  description?: string;
}

const AllAccommodations = () => {
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAccommodations = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/acomod-package");
        const data = await response.json();
        setAccommodations(data);
      } catch (error) {
        console.error("Error fetching accommodations:", error);
        toast.error("Failed to load accommodations");
      } finally {
        setLoading(false);
      }
    };

    fetchAccommodations();
  }, []);

  const handleViewMore = (id: string) => {
    toast.info(`Viewing details for accommodation ${id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <Skeleton className="h-12 w-64 mx-auto mb-4" />
              <Skeleton className="h-6 w-96 mx-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-96 w-full" />
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              All Accommodations
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover all our comfortable accommodations for your perfect stay
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accommodations.map((accommodation) => (
              <PackageCard
                key={accommodation.id}
                image={accommodation.image}
                title={accommodation.name}
                location={accommodation.location}
                rating={accommodation.rating}
                description={accommodation.description}
                type="accommodation"
                onViewMore={() => handleViewMore(accommodation.id)}
              />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AllAccommodations;
