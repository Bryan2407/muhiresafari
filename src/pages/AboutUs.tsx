import Header from "@/components/Header";
import About from "@/components/About";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import aboutBannerImage from "@/assets/about-safari.jpg";

const AboutUs = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Banner 
        image={aboutBannerImage}
        title="About Us"
        subtitle="Discover our passion for creating unforgettable travel experiences"
      />
      <About />
      <Footer />
    </div>
  );
};

export default AboutUs;
