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
  { 
    name: "Rwanda Tourism Board", 
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#00A3E0" stroke="#00A3E0" strokeWidth="2"/>
        <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="#00A3E0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  { 
    name: "African Safari Tours", 
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#F4A430" opacity="0.2"/>
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="#F4A430" strokeWidth="2"/>
        <path d="M8 10C8 8.9 8.9 8 10 8C11.1 8 12 8.9 12 10M16 10C16 8.9 15.1 8 14 8C12.9 8 12 8.9 12 10M8 15C8 13.34 9.79 12 12 12C14.21 12 16 13.34 16 15" stroke="#F4A430" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  { 
    name: "Wildlife Conservation", 
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C11 2 10 3 9 4C8 3 7 2 6 2C4 2 2 4 2 7C2 11 6 15 12 22C18 15 22 11 22 7C22 4 20 2 18 2C17 2 16 3 15 4C14 3 13 2 12 2Z" fill="#2E7D32" opacity="0.2" stroke="#2E7D32" strokeWidth="2"/>
        <path d="M12 8V14M9 11H15" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  { 
    name: "Eco Tourism Alliance", 
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#4CAF50" opacity="0.2"/>
        <path d="M12 2V22M2 12H22" stroke="#4CAF50" strokeWidth="2"/>
        <path d="M18 8L12 12L6 8M18 16L12 12L6 16" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  { 
    name: "Adventure Travel Network", 
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 18L7 14L11 18L15 14L21 20" stroke="#FF6B6B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 18V20H21V18L15 12L11 16L7 12L3 18Z" fill="#FF6B6B" opacity="0.2"/>
        <circle cx="17" cy="7" r="3" stroke="#FF6B6B" strokeWidth="2"/>
      </svg>
    )
  },
  { 
    name: "Safari Lodge Association", 
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 21L12 3L21 21H3Z" fill="#8B4513" opacity="0.2" stroke="#8B4513" strokeWidth="2"/>
        <rect x="10" y="14" width="4" height="7" fill="#8B4513"/>
        <rect x="9" y="9" width="6" height="3" stroke="#8B4513" strokeWidth="2"/>
      </svg>
    )
  },
  { 
    name: "Mountain Gorilla Fund", 
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="#333333" opacity="0.2"/>
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="#333333" strokeWidth="2"/>
        <circle cx="9" cy="10" r="1.5" fill="#333333"/>
        <circle cx="15" cy="10" r="1.5" fill="#333333"/>
        <path d="M8 15C8.5 16 10 17 12 17C14 17 15.5 16 16 15" stroke="#333333" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  { 
    name: "Travel Africa Association", 
    logo: (
      <svg viewBox="0 0 24 24" fill="none" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 16V8C21 6.9 20.1 6 19 6H5C3.9 6 3 6.9 3 8V16C3 17.1 3.9 18 5 18H19C20.1 18 21 17.1 21 16Z" fill="#2196F3" opacity="0.2" stroke="#2196F3" strokeWidth="2"/>
        <path d="M12 6L9 9L12 12L15 9L12 6Z" fill="#2196F3"/>
        <circle cx="6" cy="12" r="1" fill="#2196F3"/>
        <circle cx="18" cy="12" r="1" fill="#2196F3"/>
      </svg>
    )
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
              <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/4">
                <Card className="p-8 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col items-center justify-center gap-4">
                    <div className="flex items-center justify-center">{sponsor.logo}</div>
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
