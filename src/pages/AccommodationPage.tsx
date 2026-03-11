import Header from "@/components/Header";
import Accommodations from "@/components/Accommodations";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import accommodationBannerImage from "@/assets/about-group.jpg";

const AccommodationPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner 
        image={accommodationBannerImage}
        title="Accommodations"
        subtitle="Comfortable stays for your perfect adventure"
      />
      <div className="py-12">
        <Accommodations showAll={true} />
      </div>
      <Footer />
    </div>
  );
};

export default AccommodationPage;
