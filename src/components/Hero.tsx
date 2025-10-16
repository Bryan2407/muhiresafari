import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import heroImage from "@/assets/hero-beach.jpg";
import santoriniImage from "@/assets/destination-santorini.jpg";
import machuPicchuImage from "@/assets/destination-machu-picchu.jpg";
import baliImage from "@/assets/destination-bali.jpg";
import Autoplay from "embla-carousel-autoplay";

const banners = [
  {
    image: heroImage,
    title: "Descubra Seu Próximo",
    subtitle: "Destino de Sonho",
    description: "Experiências únicas ao redor do mundo esperando por você"
  },
  {
    image: santoriniImage,
    title: "Ilhas Gregas",
    subtitle: "Paradisíacas",
    description: "Explore as maravilhosas ilhas da Grécia"
  },
  {
    image: machuPicchuImage,
    title: "Aventuras",
    subtitle: "Inesquecíveis",
    description: "Conheça as maravilhas do mundo antigo"
  },
  {
    image: baliImage,
    title: "Cultura e",
    subtitle: "Relaxamento",
    description: "Descubra o paraíso tropical de Bali"
  }
];

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <Carousel
        opts={{ loop: true }}
        plugins={[
          Autoplay({
            delay: 5000,
          }),
        ]}
        className="w-full h-full"
      >
        <CarouselContent className="h-screen">
          {banners.map((banner, index) => (
            <CarouselItem key={index} className="h-screen">
              <div className="relative h-full w-full">
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${banner.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
                </div>
                
                <div className="relative z-10 h-full flex items-center justify-center text-center px-4 max-w-5xl mx-auto">
                  <div className="animate-fade-in">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                      {banner.title}
                      <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                        {banner.subtitle}
                      </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
                      {banner.description}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 md:left-8 bg-white/10 border-white/20 text-white hover:bg-white/20" />
        <CarouselNext className="right-4 md:right-8 bg-white/10 border-white/20 text-white hover:bg-white/20" />
      </Carousel>
    </section>
  );
};

export default Hero;
