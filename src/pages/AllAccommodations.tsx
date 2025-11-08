import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import PackageCard from "@/components/PackageCard";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import accommodationsBannerImage from "@/assets/about-group.jpg";

interface Accommodation {
  _id: string;
  name: string;
  images: string[];
  location?: string;
  description?: string;
  package?: {
    name: string;
  };
}

const AllAccommodations = () => {
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAccommodations = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/acomodations");
        const result = await response.json();
        setAccommodations(result.data || []);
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
    navigate(`/accommodation/${id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <Banner 
          image={accommodationsBannerImage}
          title="All Accommodations"
          subtitle="Discover all our comfortable accommodations for your perfect stay"
        />
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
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
      <Banner 
        image={accommodationsBannerImage}
        title="All Accommodations"
        subtitle="Discover all our comfortable accommodations for your perfect stay"
      />
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accommodations.map((accommodation) => (
              <PackageCard
                key={accommodation._id}
                image={`http://localhost:5000/uploads/acomodations/${accommodation.images[0]}`}
                title={accommodation.name}
                location={accommodation.location || accommodation.package?.name || "Destination"}
                rating={4.5}
                description={accommodation.description}
                type="accommodation"
                onViewMore={() => handleViewMore(accommodation._id)}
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
