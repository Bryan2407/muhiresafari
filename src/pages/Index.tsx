import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Search from "@/components/Search";
import About from "@/components/About";
import Packages from "@/components/Packages";
import Destinations from "@/components/Destinations";
import Accommodations from "@/components/Accommodations";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Search />
      <div id="about">
        <About />
      </div>
      <div id="packages">
        <Packages />
      </div>
      <div id="destinations">
        <Destinations />
      </div>
      <div id="accommodations">
        <Accommodations />
      </div>
      <Features />
      <div id="contact">
        <Footer />
      </div>
    </div>
  );
};

export default Index;
