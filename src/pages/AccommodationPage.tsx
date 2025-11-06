import Header from "@/components/Header";
import Accommodations from "@/components/Accommodations";
import Footer from "@/components/Footer";

const AccommodationPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="py-12">
        <Accommodations />
      </div>
      <Footer />
    </div>
  );
};

export default AccommodationPage;
