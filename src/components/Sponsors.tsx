import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

// Import partner logos
import chamberTourismLogo from "@/assets/partners/chamber-tourism-rwanda.png";
import rttaLogo from "@/assets/partners/rtta.png";
import rwandaConventionLogo from "@/assets/partners/rwanda-convention-bureau.png";
import rdbLogo from "@/assets/partners/rdb.png";
import visitRwandaLogo from "@/assets/partners/visit-rwanda.jpg";

const sponsors = [
  { 
    name: "Chamber of Tourism Rwanda", 
    logo: chamberTourismLogo
  },
  { 
    name: "Rwanda Tours and Travel Association", 
    logo: rttaLogo
  },
  { 
    name: "Rwanda Convention Bureau", 
    logo: rwandaConventionLogo
  },
  { 
    name: "Rwanda Development Board", 
    logo: rdbLogo
  },
  { 
    name: "Visit Rwanda", 
    logo: visitRwandaLogo
  },
];

const Sponsors = () => {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Our Partners
          </h2>
          <p className="text-lg text-muted-foreground">
            Working with the best in the industry
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 2000,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {sponsors.map((sponsor, index) => (
              <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/5">
                <Card className="p-6 hover:shadow-lg transition-shadow bg-background">
                  <div className="flex flex-col items-center justify-center gap-4">
                    <div className="flex items-center justify-center h-24 w-full">
                      <img 
                        src={sponsor.logo} 
                        alt={sponsor.name}
                        className="max-h-20 max-w-full object-contain"
                      />
                    </div>
                    <p className="text-center font-medium text-sm text-muted-foreground">
                      {sponsor.name}
                    </p>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default Sponsors;
