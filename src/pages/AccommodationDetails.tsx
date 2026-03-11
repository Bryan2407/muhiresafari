import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Calendar, DollarSign, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { getApiUrl, getImageUrl } from "@/lib/api-client";
import { useAuth } from "@/contexts/AuthContext";

interface AccommodationDetails {
  _id: string;
  name: string;
  images: string[];
  location?: string;
  description?: string;
  price?: number;
  days?: number;
  schedule?: string;
  package?: {
    _id: string;
    name: string;
    description?: string;
  };
}

const AccommodationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [accommodation, setAccommodation] = useState<AccommodationDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchAccommodationDetails = async () => {
      try {
        const response = await fetch(getApiUrl(`/acomodations/${id}`));
        const result = await response.json();
        if (result.success) {
          setAccommodation(result.data);
        } else {
          toast.error("Accommodation not found");
          navigate("/all-accommodations");
        }
      } catch (error) {
        console.error("Error fetching accommodation details:", error);
        toast.error("Failed to load accommodation details");
        navigate("/all-accommodations");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchAccommodationDetails();
    }
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Skeleton className="h-12 w-32 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="h-[500px] w-full rounded-lg" />
            <div className="space-y-6">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!accommodation) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-12">
        <Button
          variant="outline"
          onClick={() => navigate(-1)}
          className="mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-lg shadow-xl h-[500px]">
              <img
                src={getImageUrl(accommodation.images[selectedImage] ? `acomodations/${accommodation.images[selectedImage]}` : '')}
                alt={accommodation.name}
                className="w-full h-full object-cover"
              />
            </div>
            {accommodation.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {accommodation.images.map((image, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative overflow-hidden rounded-lg cursor-pointer transition-all ${
                      selectedImage === index
                        ? "ring-2 ring-primary scale-105"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={getImageUrl(image ? `acomodations/${image}` : '')}
                      alt={`${accommodation.name} ${index + 1}`}
                      className="w-full h-24 object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                {accommodation.name}
              </h1>
              {accommodation.location && (
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="h-5 w-5" />
                  <span className="text-lg">{accommodation.location}</span>
                </div>
              )}
            </div>

            {accommodation.package && (
              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">Package</h3>
                <p className="text-foreground font-medium">{accommodation.package.name}</p>
                {accommodation.package.description && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {accommodation.package.description}
                  </p>
                )}
              </div>
            )}

            {accommodation.description && (
              <div>
                <h3 className="font-semibold text-lg mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {accommodation.description}
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {accommodation.days && (
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <Calendar className="h-5 w-5" />
                    <span className="text-sm font-medium">Duration</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{accommodation.days} days</p>
                </div>
              )}
              {accommodation.price && (
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <DollarSign className="h-5 w-5" />
                    <span className="text-sm font-medium">Price</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">${accommodation.price}</p>
                </div>
              )}
            </div>

            {accommodation.schedule && (
              <div>
                <h3 className="font-semibold text-lg mb-2">Schedule</h3>
                <p className="text-muted-foreground">{accommodation.schedule}</p>
              </div>
            )}

            <Button 
              size="lg" 
              className="w-full text-lg py-6"
              onClick={() => {
                if (isAuthenticated) {
                  navigate(`/reservation?accommodation=${encodeURIComponent(accommodation.name)}&accommodationId=${accommodation._id}&price=${accommodation.price || 0}`);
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
      <Footer />
    </div>
  );
};

export default AccommodationDetails;
