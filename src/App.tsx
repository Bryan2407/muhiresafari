import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AboutUs from "./pages/AboutUs";
import DestinationPage from "./pages/DestinationPage";
import AccommodationPage from "./pages/AccommodationPage";
import ContactUs from "./pages/ContactUs";
import AllPackages from "./pages/AllPackages";
import PackageDetails from "./pages/PackageDetails";
import PackageAccommodationsPage from "./pages/PackageAccommodationsPage";
import AllAccommodations from "./pages/AllAccommodations";
import AccommodationDetails from "./pages/AccommodationDetails";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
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
          <Route path="/package-accommodations/:id" element={<PackageAccommodationsPage />} />
          <Route path="/all-accommodations" element={<AllAccommodations />} />
          <Route path="/accommodation/:id" element={<AccommodationDetails />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
