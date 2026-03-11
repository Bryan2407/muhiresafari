import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import ErrorBoundary from "@/components/ErrorBoundary";
import Index from "./pages/Index";
import AboutUs from "./pages/AboutUs";
import DestinationPage from "./pages/DestinationPage";
import AccommodationPage from "./pages/AccommodationPage";
import ContactUs from "./pages/ContactUs";
import AllPackages from "./pages/AllPackages";
import PackageDetails from "./pages/PackageDetails";
import PackageAccommodationsPage from "./pages/PackageAccommodationsPage";
import PackageDestinationsPage from "./pages/PackageDestinationsPage";
import DestinationDetails from "./pages/DestinationDetails";
import AllAccommodations from "./pages/AllAccommodations";
import AccommodationDetails from "./pages/AccommodationDetails";
import Blog from "./pages/Blog";
import Gallery from "./pages/Gallery";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Reservation from "./pages/Reservation";
import VerifyEmail from "./pages/VerifyEmail";
import PaymentSuccess from "./pages/PaymentSuccess";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/packages" element={<DestinationPage />} />
              <Route path="/accommodation" element={<AccommodationPage />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/all-packages" element={<AllPackages />} />
              <Route path="/package/:id" element={<PackageDetails />} />
              <Route path="/package-destinations/:id" element={<PackageDestinationsPage />} />
              <Route path="/destination/:id" element={<DestinationDetails />} />
              <Route path="/package-accommodations/:id" element={<PackageAccommodationsPage />} />
              <Route path="/all-accommodations" element={<AllAccommodations />} />
              <Route path="/accommodation/:id" element={<AccommodationDetails />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route path="/reservation" element={<Reservation />} />
              <Route path="/verify-email" element={<VerifyEmail />} />
              <Route path="/payment-success" element={<PaymentSuccess />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
