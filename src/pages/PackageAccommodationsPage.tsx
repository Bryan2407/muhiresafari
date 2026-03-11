import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { getApiUrl, getImageUrl } from "@/lib/api-client";

interface Package {
  _id: string;
  name: string;
  description: string;
  image: string;
}

interface Accommodation {
  _id: string;
  name: string;
  description: string;
  images?: string[];
  image?: string;
  location?: string;
  rating?: number;
  price?: number;
  package?: string | { _id: string; name: string };
}

const PackageAccommodationsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [packageData, setPackageData] = useState<Package | null>(null);
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch package details
        const packageResponse = await fetch(getApiUrl(`/acomod-package/${id}`));
        const packageResult = await packageResponse.json();
        setPackageData(packageResult.data || packageResult);

        // Fetch accommodations for this package
        const accommodationsResponse = await fetch(getApiUrl("/acomodations"));
        const accommodationsResult = await accommodationsResponse.json();
        const allAccommodations = accommodationsResult.data || accommodationsResult;
        
        // Filter accommodations by package - handle both populated and non-populated cases
        const filtered = allAccommodations.filter((acc: Accommodation) => {
          const packageId = typeof acc.package === 'object' ? acc.package?._id : acc.package;
          return packageId === id;
        });
        setAccommodations(filtered);
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Error loading package data");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <Skeleton className="h-[400px] w-full" />
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-[400px]" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!packageData) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Package not found</h2>
          <Button onClick={() => navigate("/all-packages")}>
            Back to Packages
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const bannerImage = getImageUrl(packageData.image ? `acomodations/${packageData.image.replace(/\\/g, '/')}` : '');

  return (
    <div className="min-h-screen">
      <Header />
      <Banner
        image={bannerImage}
        title={packageData.name}
        subtitle={packageData.description}
      />
      
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Available Accommodations
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover all the comfortable accommodations available in this package
            </p>
          </div>

          {accommodations.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No accommodations available for this package at the moment.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accommodations.map((accommodation) => {
                const imgSrc = accommodation.images?.[0] || accommodation.image || '';
                const imageUrl = getImageUrl(imgSrc ? `acomodations/${imgSrc}` : '');

                return (
                  <Card
                    key={accommodation._id}
                    className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                    onClick={() => navigate(`/accommodation/${accommodation._id}`)}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={imageUrl}
                        alt={accommodation.name}
                        className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500';
                        }}
                      />
                      {accommodation.rating && (
                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                          <Star className="h-4 w-4 fill-secondary text-secondary" />
                          <span className="font-semibold text-sm">{accommodation.rating}</span>
                        </div>
                      )}
                      <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        <span className="text-white text-xs font-semibold uppercase">
                          Accommodation
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-bold text-xl mb-2 text-foreground group-hover:text-primary transition-colors">
                        {accommodation.name}
                      </h3>
                      {accommodation.location && (
                        <div className="flex items-center gap-2 text-muted-foreground mb-3">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{accommodation.location}</span>
                        </div>
                      )}
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {accommodation.description}
                      </p>
                      <div className="flex justify-end">
                        <Button
                          size="icon"
                          variant="outline"
                          className="rounded-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/accommodation/${accommodation._id}`);
                          }}
                        >
                          <Plus className="h-5 w-5" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PackageAccommodationsPage;
