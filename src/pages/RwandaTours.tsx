import Header from "@/components/Header";
import Packages from "@/components/Packages";
import Footer from "@/components/Footer";

const RwandaTours = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="py-12">
        <Packages />
      </div>
      <Footer />
    </div>
  );
};

export default RwandaTours;
