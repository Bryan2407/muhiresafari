import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import PackageCard from "@/components/PackageCard";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import packagesBannerImage from "@/assets/about-hiking.jpg";
import { getApiUrl, getImageUrl } from "@/lib/api-client";

interface Package {
  id: string;
  name: string;
  image: string;
  location: string;
  rating: number;
  price: string;
  duration: string;
  capacity: string;
  description?: string;
}

const AllPackages = () => {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch(getApiUrl("/packages"));
        const result = await response.json();
        setPackages(result.data || result);
      } catch (error) {
        console.error("Error fetching packages:", error);
        toast.error("Failed to load packages");
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  const navigate = useNavigate();

  const handleViewMore = (id: string) => {
    navigate(`/package-destinations/${id}`);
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
      <Banner 
        image={packagesBannerImage}
        title="All Travel Packages"
        subtitle="Explore all our amazing travel packages and find your perfect adventure"
      />
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                image={getImageUrl(pkg.image ? `packages/${pkg.image}` : '')}
                title={pkg.name}
                location={pkg.location}
                rating={pkg.rating}
                price={pkg.price}
                duration={pkg.duration}
                capacity={pkg.capacity}
                description={pkg.description}
                type="package"
                onViewMore={() => handleViewMore(pkg.id)}
              />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AllPackages;
