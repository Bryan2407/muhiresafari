import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { getApiUrl, getImageUrl } from "@/lib/api-client";
import { useAuth } from "@/contexts/AuthContext";
import { MapPin, Clock, Calendar, DollarSign, ChevronLeft, Star } from "lucide-react";

interface Destination {
  _id: string;
  name: string;
  description: string;
  image: string;
  location?: string;
  rating?: number;
  days?: number;
  price?: number;
  schedule?: string;
  package?: {
    _id: string;
    name: string;
  };
}

const DestinationDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const response = await fetch(getApiUrl(`/destinations/${id}`));
        const result = await response.json();
        setDestination(result.data || result);
      } catch (error) {
        console.error("Error fetching destination:", error);
        toast.error("Error loading destination details");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDestination();
    }
  }, [id]);

  const handleBookNow = () => {
    if (isAuthenticated) {
      navigate(`/reservation?destination=${encodeURIComponent(destination?.name || "")}&destinationId=${destination?._id || ""}&price=${destination?.price || 0}`);
    } else {
      // Save current URL to redirect after login
      navigate("/login", { state: { from: location } });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-[400px] w-full rounded-xl mb-8" />
          <Skeleton className="h-12 w-1/2 mb-4" />
          <Skeleton className="h-6 w-full mb-2" />
          <Skeleton className="h-6 w-3/4" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Destination not found</h2>
          <Button onClick={() => navigate("/packages")}>
            Back to Packages
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  // Use centralized helper for image URL
  const imageUrl = getImageUrl(destination.image || '');

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="mb-6 hover:bg-primary/10"
        >
          <ChevronLeft className="h-5 w-5 mr-2" />
          Back
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={imageUrl}
                alt={destination.name}
                className="w-full h-[400px] lg:h-[500px] object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800';
                }}
              />
            </div>
            {destination.rating && (
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                <Star className="h-5 w-5 fill-secondary text-secondary" />
                <span className="font-bold">{destination.rating}</span>
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                {destination.name}
              </h1>
              {destination.location && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="text-lg">{destination.location}</span>
                </div>
              )}
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed">
              {destination.description}
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              {destination.days && (
                <div className="bg-card rounded-xl p-4 shadow-md border border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-bold text-foreground">{destination.days} Days</p>
                    </div>
                  </div>
                </div>
              )}
              {destination.price && (
                <div className="bg-card rounded-xl p-4 shadow-md border border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="bg-secondary/10 p-3 rounded-full">
                      <DollarSign className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Price</p>
                      <p className="font-bold text-foreground">${destination.price}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Schedule */}
            {destination.schedule && (
              <div className="bg-card rounded-xl p-6 shadow-md border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="h-6 w-6 text-primary" />
                  <h3 className="font-bold text-lg">Schedule</h3>
                </div>
                <div className="whitespace-pre-line text-muted-foreground">
                  {destination.schedule}
                </div>
              </div>
            )}

            {/* Book Now Button */}
            <Button 
              size="lg" 
              className="w-full text-lg py-6 bg-primary hover:bg-primary/90"
              onClick={handleBookNow}
            >
              Book Now
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DestinationDetails;
