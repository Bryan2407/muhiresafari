import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Search from "@/components/Search";
import CategoryFilters from "@/components/CategoryFilters";
import About from "@/components/About";
import Packages from "@/components/Packages";
import Accommodations from "@/components/Accommodations";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <CategoryFilters />
      <Search />
      <About />
      <Packages />
      <Accommodations />
      <Features />
      <Footer />
    </div>
  );
};

export default Index;
