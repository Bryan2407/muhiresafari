import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import PackageCard from "@/components/PackageCard";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import accommodationsBannerImage from "@/assets/about-group.jpg";
import { getApiUrl, getImageUrl } from "@/lib/api-client";

interface Accommodation {
  _id: string;
  name: string;
  images: string[];
  location?: string;
  description?: string;
  package?: {
    _id: string;
    name: string;
  };
}

interface AcomodPackage {
  _id: string;
  name: string;
  description?: string;
  image?: string;
}

const AllAccommodations = () => {
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [packages, setPackages] = useState<AcomodPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const filterPackageId = searchParams.get("package");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [accommodationsRes, packagesRes] = await Promise.all([
          fetch(getApiUrl("/acomodations")),
          fetch(getApiUrl("/acomod-package"))
        ]);
        
        const accommodationsResult = await accommodationsRes.json();
        const packagesResult = await packagesRes.json();
        
        setAccommodations(accommodationsResult.data || accommodationsResult || []);
        setPackages(packagesResult.data || packagesResult || []);
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load accommodations");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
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

  // Filter accommodations based on package filter
  const filteredAccommodations = filterPackageId
    ? accommodations.filter(acc => acc.package?._id === filterPackageId)
    : accommodations;

  // Group accommodations by package
  const groupedAccommodations = packages.map(pkg => ({
    package: pkg,
    accommodations: filteredAccommodations.filter(acc => acc.package?._id === pkg._id)
  })).filter(group => group.accommodations.length > 0);

  return (
    <div className="min-h-screen">
      <Header />
      <Banner 
        image={accommodationsBannerImage}
        title="All Accommodations"
        subtitle="Discover all our comfortable accommodations for your perfect stay"
      />
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-16">
          {groupedAccommodations.map((group) => (
            <div key={group.package._id}>
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">
                  {group.package.name}
                </h2>
                {group.package.description && (
                  <p className="text-lg text-muted-foreground">
                    {group.package.description}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.accommodations.map((accommodation) => (
                  <PackageCard
                    key={accommodation._id}
                    image={getImageUrl(accommodation.images?.[0] ? `acomodations/${accommodation.images[0]}` : '')}
                    title={accommodation.name}
                    location={accommodation.location || group.package.name}
                    rating={4.5}
                    description={accommodation.description}
                    type="accommodation"
                    onViewMore={() => handleViewMore(accommodation._id)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AllAccommodations;
