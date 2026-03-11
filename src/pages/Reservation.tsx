import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { 
  User, 
  Users, 
  CreditCard, 
  Calendar, 
  Lock,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Loader2
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getApiUrl } from "@/lib/api-client";
import { useAuth } from "@/contexts/AuthContext";

const Reservation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated, isLoading: authLoading, token } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  
  const packageName = searchParams.get("package") || "";
  const packageId = searchParams.get("packageId") || "";
  const destinationName = searchParams.get("destination") || "";
  const destinationId = searchParams.get("destinationId") || "";
  const accommodationName = searchParams.get("accommodation") || "";
  const accommodationId = searchParams.get("accommodationId") || "";
  const priceParam = searchParams.get("price");
  
  // Parse price from URL or use default
  const basePrice = priceParam ? parseFloat(priceParam.replace(/[^0-9.]/g, "")) || 500 : 500;

  // Determine payment type and item_id based on what's being booked
  const getPaymentInfo = () => {
    if (packageId) return { item_id: packageId, payment_type: "package" };
    if (destinationId) return { item_id: destinationId, payment_type: "destination" };
    if (accommodationId) return { item_id: accommodationId, payment_type: "accommodation" };
    return { item_id: "", payment_type: "general" };
  };

  const { item_id, payment_type } = getPaymentInfo();
  
  const [formData, setFormData] = useState({
    fullName: "",
    numberOfPeople: 1,
  });

  // Calculate total based on number of people
  const totalAmount = basePrice * formData.numberOfPeople;

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/login", { 
        state: { from: { pathname: location.pathname, search: location.search } },
        replace: true 
      });
    }
  }, [authLoading, isAuthenticated, navigate, location]);

  // Pre-fill user name when authenticated
  useEffect(() => {
    if (user?.fullName) {
      setFormData(prev => ({ ...prev, fullName: user.fullName }));
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === "numberOfPeople") {
      const numValue = parseInt(value) || 1;
      setFormData({ ...formData, [name]: Math.max(1, Math.min(20, numValue)) });
      return;
    }
    
    setFormData({ ...formData, [name]: value });
  };

  const handlePayment = async () => {
    if (!formData.fullName.trim()) {
      toast({
        title: "Name Required",
        description: "Please enter your full name.",
        variant: "destructive",
      });
      return;
    }

    if (!item_id) {
      toast({
        title: "Error",
        description: "No item selected for booking.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(getApiUrl("/payments/create"), {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({
          amount: totalAmount,
          item_id,
          payment_type,
        }),
      });

      const data = await response.json();

      if (response.ok && data.paymentLink) {
        toast({
          title: "Redirecting to payment...",
          description: "You will be redirected to the secure payment page.",
        });
        
        // Redirect to Flutterwave payment page
        window.location.href = data.paymentLink;
      } else {
        toast({
          title: "Payment Error",
          description: data.message || "An error occurred while processing your request.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast({
        title: "Connection Error",
        description: "Unable to connect to server. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading state while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  // Don't render if not authenticated (redirect will happen)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-foreground mb-3">
            Complete Your Reservation
          </h1>
          <p className="text-muted-foreground text-lg">
            Fill in the details below to book your adventure
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Reservation Form */}
          <div className="lg:col-span-2">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Booking Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="font-medium">
                      Full Name
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="pl-10 h-12"
                        required
                      />
                    </div>
                  </div>

                  {/* Number of People */}
                  <div className="space-y-2">
                    <Label htmlFor="numberOfPeople" className="font-medium">
                      Number of People
                    </Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="numberOfPeople"
                        name="numberOfPeople"
                        type="number"
                        min="1"
                        max="20"
                        value={formData.numberOfPeople}
                        onChange={handleChange}
                        className="pl-10 h-12"
                        required
                      />
                    </div>
                  </div>

                  {/* Payment Info Box */}
                  <div className="border border-border rounded-lg p-6 bg-muted/30">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CreditCard className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Secure Payment</h3>
                        <p className="text-sm text-muted-foreground">
                          Powered by Flutterwave
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      By clicking "Pay Now", you will be redirected to the secure Flutterwave payment page 
                      where you can choose your preferred payment method.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs px-2 py-1 bg-background rounded-full border">Credit Card</span>
                      <span className="text-xs px-2 py-1 bg-background rounded-full border">Mobile Money</span>
                      <span className="text-xs px-2 py-1 bg-background rounded-full border">Bank Transfer</span>
                    </div>
                  </div>

                  <Button 
                    type="button"
                    onClick={handlePayment}
                    className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <CreditCard className="h-5 w-5 mr-2" />
                        Pay Now - ${totalAmount.toFixed(2)}
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-border/50 sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-medium text-sm">Verified Account</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                </div>

                {(packageName || destinationName) && (
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">
                      {packageName ? "Package" : "Destination"}
                    </p>
                    <p className="font-medium">{packageName || destinationName}</p>
                  </div>
                )}

                {accommodationName && (
                  <div className="p-3 bg-secondary/10 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Accommodation</p>
                    <p className="font-medium">{accommodationName}</p>
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Rwanda, Africa</span>
                </div>

                {/* Price Breakdown */}
                <div className="pt-4 border-t border-border space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per person</span>
                    <span>${basePrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">People</span>
                    <span>x{formData.numberOfPeople}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <Lock className="h-3 w-3" />
                    <span>Secure payment via Flutterwave</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Reservation;
