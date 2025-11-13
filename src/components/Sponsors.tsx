import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const sponsors = [
  { name: "Rwanda Tourism Board", logo: "🇷🇼" },
  { name: "African Safari Tours", logo: "🦁" },
  { name: "Wildlife Conservation", logo: "🌿" },
  { name: "Eco Tourism Alliance", logo: "🌍" },
  { name: "Adventure Travel Network", logo: "⛰️" },
  { name: "Safari Lodge Association", logo: "🏕️" },
  { name: "Mountain Gorilla Fund", logo: "🦍" },
  { name: "Travel Africa Association", logo: "✈️" },
];

const Sponsors = () => {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Nossos Parceiros
          </h2>
          <p className="text-lg text-muted-foreground">
            Trabalhamos com os melhores do setor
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
              <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/4">
                <Card className="p-8 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col items-center justify-center gap-4">
                    <div className="text-6xl">{sponsor.logo}</div>
                    <p className="text-center font-semibold text-foreground">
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
