import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Search from "@/components/Search";
import About from "@/components/About";
import Packages from "@/components/Packages";
import Accommodations from "@/components/Accommodations";
import Features from "@/components/Features";
import Sponsors from "@/components/Sponsors";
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
      <div id="accommodations">
        <Accommodations />
      </div>
      <Features />
      <Sponsors />
      <div id="contact">
        <Footer />
      </div>
    </div>
  );
};

export default Index;
