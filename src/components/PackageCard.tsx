import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star, Calendar, Users, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PackageCardProps {
  image: string;
  title: string;
  location: string;
  rating: number;
  description?: string;
  price?: string;
  duration?: string;
  capacity?: string;
  type: "package" | "accommodation";
  onViewMore?: () => void;
}

const PackageCard = ({ 
  image, 
  title, 
  location, 
  rating, 
  description,
  price, 
  duration, 
  capacity, 
  type,
  onViewMore 
}: PackageCardProps) => {
  return (
    <Card 
      className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
      onClick={onViewMore}
    >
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
        <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-white text-xs font-semibold uppercase">
            {type === "package" ? "Pacote" : "Acomodação"}
          </span>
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
        
        {description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {description}
          </p>
        )}
        
        {duration && capacity && (
          <div className="flex gap-4 mb-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{capacity}</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          {price && (
            <div>
              <span className="text-sm text-muted-foreground">A partir de</span>
              <p className="text-2xl font-bold text-primary">{price}</p>
            </div>
          )}
          <Button 
            size="icon"
            variant="outline"
            className="rounded-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all ml-auto"
            onClick={(e) => {
              e.stopPropagation();
              onViewMore?.();
            }}
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PackageCard;
