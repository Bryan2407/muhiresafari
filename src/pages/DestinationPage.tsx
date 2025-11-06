import Header from "@/components/Header";
import Destinations from "@/components/Destinations";
import Footer from "@/components/Footer";

const DestinationPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="py-12">
        <Destinations />
      </div>
      <Footer />
    </div>
  );
};

export default DestinationPage;
