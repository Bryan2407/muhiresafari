import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star } from "lucide-react";

interface DestinationCardProps {
  image: string;
  title: string;
  location: string;
  rating: number;
  price: string;
}

const DestinationCard = ({ image, title, location, rating, price }: DestinationCardProps) => {
  return (
    <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer">
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
          <Star className="h-4 w-4 fill-secondary text-secondary" />
          <span className="font-semibold text-sm">{rating}</span>
        </div>
      </div>
      <CardContent className="p-5">
        <h3 className="font-bold text-xl mb-2 text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <div className="flex items-center gap-2 text-muted-foreground mb-3">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">{location}</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-muted-foreground">A partir de</span>
            <p className="text-2xl font-bold text-primary">{price}</p>
          </div>
          <button className="px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-all font-semibold">
            Ver mais
          </button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DestinationCard;
