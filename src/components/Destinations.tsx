import DestinationCard from "./DestinationCard";
import santoriniImage from "@/assets/destination-santorini.jpg";
import machuPicchuImage from "@/assets/destination-machu-picchu.jpg";
import baliImage from "@/assets/destination-bali.jpg";
import dubaiImage from "@/assets/destination-dubai.jpg";

const destinations = [
  {
    image: santoriniImage,
    title: "Santorini",
    location: "Grécia",
    rating: 4.9,
    price: "R$ 3.299"
  },
  {
    image: machuPicchuImage,
    title: "Machu Picchu",
    location: "Peru",
    rating: 4.8,
    price: "R$ 2.899"
  },
  {
    image: baliImage,
    title: "Bali",
    location: "Indonésia",
    rating: 4.9,
    price: "R$ 2.499"
  },
  {
    image: dubaiImage,
    title: "Dubai",
    location: "Emirados Árabes",
    rating: 4.7,
    price: "R$ 4.199"
  }
];

const Destinations = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Destinos Populares
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore os lugares mais incríveis e experiências inesquecíveis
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
