import Header from "@/components/Header";
import Packages from "@/components/Packages";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import packageBannerImage from "@/assets/about-hiking.jpg";

const DestinationPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner 
        image={packageBannerImage}
        title="Travel Packages"
        subtitle="Explore our curated collection of amazing travel experiences"
      />
      <div className="py-12">
        <Packages />
      </div>
      <Footer />
    </div>
  );
};

export default DestinationPage;
