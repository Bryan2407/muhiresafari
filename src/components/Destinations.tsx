import DestinationCard from "./DestinationCard";
import santoriniImage from "@/assets/destination-santorini.jpg";
import machuPicchuImage from "@/assets/destination-machu-picchu.jpg";
import baliImage from "@/assets/destination-bali.jpg";
import dubaiImage from "@/assets/destination-dubai.jpg";

const destinations = [
  {
    image: santoriniImage,
    title: "Santorini",
    location: "Greece",
    rating: 4.9,
    price: "$3,299"
  },
  {
    image: machuPicchuImage,
    title: "Machu Picchu",
    location: "Peru",
    rating: 4.8,
    price: "$2,899"
  },
  {
    image: baliImage,
    title: "Bali",
    location: "Indonesia",
    rating: 4.9,
    price: "$2,499"
  },
  {
    image: dubaiImage,
    title: "Dubai",
    location: "United Arab Emirates",
    rating: 4.7,
    price: "$4,199"
  }
];

const Destinations = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Popular Destinations
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore the most incredible places and unforgettable experiences
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <DestinationCard key={index} {...destination} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
