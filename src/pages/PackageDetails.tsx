import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { MapPin, Star, Calendar, Users, ArrowLeft } from "lucide-react";
import { getApiUrl, getImageUrl } from "@/lib/api-client";
import { useAuth } from "@/contexts/AuthContext";

interface Package {
  _id: string;
  name: string;
  image: string;
  location?: string;
  rating?: number;
  price?: string;
  duration?: string;
  capacity?: string;
  description?: string;
}

const PackageDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [packageData, setPackageData] = useState<Package | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const response = await fetch(getApiUrl(`/packages/${id}`));
        const result = await response.json();
        setPackageData(result.data || result);
      } catch (error) {
        console.error("Error fetching package:", error);
        toast.error("Failed to load package details");
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <Skeleton className="h-96 w-full mb-8" />
            <Skeleton className="h-12 w-3/4 mb-4" />
            <Skeleton className="h-6 w-full mb-2" />
            <Skeleton className="h-6 w-full" />
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  if (!packageData) {
    return (
      <div className="min-h-screen">
        <Header />
        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Package not found</h2>
            <Button onClick={() => navigate("/all-packages")}>
              Back to Packages
            </Button>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate("/all-packages")}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Packages
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <img
                src={getImageUrl(packageData.image ? `packages/${packageData.image}` : '')}
                alt={packageData.name}
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary/10 px-3 py-1 rounded-full">
                  <span className="text-primary font-semibold">Package</span>
                </div>
                {packageData.rating && (
                  <div className="flex items-center gap-1 bg-muted px-3 py-1 rounded-full">
                    <Star className="h-4 w-4 fill-secondary text-secondary" />
                    <span className="font-semibold">{packageData.rating}</span>
                  </div>
                )}
              </div>

              <h1 className="text-4xl font-bold mb-4 text-foreground">
                {packageData.name}
              </h1>

              {packageData.location && (
                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <MapPin className="h-5 w-5" />
                  <span className="text-lg">{packageData.location}</span>
                </div>
              )}

              {packageData.description && (
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {packageData.description}
                </p>
              )}

              <div className="grid grid-cols-2 gap-4 mb-6">
                {packageData.duration && (
                  <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Duration</p>
                        <p className="font-semibold">{packageData.duration}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
                {packageData.capacity && (
                  <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                      <Users className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Capacity</p>
                        <p className="font-semibold">{packageData.capacity}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {packageData.price && (
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-1">Starting from</p>
                  <p className="text-4xl font-bold text-primary">{packageData.price}</p>
                </div>
              )}

              <Button 
                size="lg" 
                className="w-full"
                onClick={() => {
                  if (isAuthenticated) {
                    const priceValue = packageData.price ? parseFloat(packageData.price.replace(/[^0-9.]/g, "")) || 0 : 0;
                    navigate(`/reservation?package=${encodeURIComponent(packageData.name)}&packageId=${packageData._id}&price=${priceValue}`);
                  } else {
                    navigate("/login", { state: { from: location } });
                  }
                }}
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default PackageDetails;
