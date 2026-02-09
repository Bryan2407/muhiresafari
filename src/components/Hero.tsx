import { useState, useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import heroImage from "@/assets/hero-beach.jpg";
import santoriniImage from "@/assets/destination-santorini.jpg";
import machuPicchuImage from "@/assets/destination-machu-picchu.jpg";
import baliImage from "@/assets/destination-bali.jpg";
import Autoplay from "embla-carousel-autoplay";

const API_BASE = "http://localhost:5000/api";

interface Banner {
  image: string;
  text: string;
  slogan: string;
}

const fallbackBanners = [
  {
    image: heroImage,
    text: "Discover Your Next Dream Destination",
    slogan: "Unique experiences around the world waiting for you"
  },
  {
    image: santoriniImage,
    text: "Paradisiac Greek Islands",
    slogan: "Explore the wonderful islands of Greece"
  },
  {
    image: machuPicchuImage,
    text: "Unforgettable Adventures",
    slogan: "Discover the wonders of the ancient world"
  },
  {
    image: baliImage,
    text: "Culture and Relaxation",
    slogan: "Discover the tropical paradise of Bali"
  }
];

const Hero = () => {
  const [banners, setBanners] = useState(fallbackBanners);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBanners = async () => {
      try {
        const res = await fetch(`${API_BASE}/banners`);
        const data: Banner[] = await res.json();
        
        if (data && data.length > 0) {
          const formattedBanners = data.map((b) => ({
            image: `${API_BASE.replace("/api", "")}/${b.image.replace(/\\/g, '/')}`,
            text: b.text || "",
            slogan: b.slogan || ""
          }));
          setBanners(formattedBanners);
        }
      } catch (err) {
        console.error("Error loading banners from API:", err);
      } finally {
        setLoading(false);
      }
    };

    loadBanners();
  }, []);

  if (loading) {
    return (
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-muted">
        <div className="animate-pulse text-center">
          <div className="h-12 w-64 bg-muted-foreground/20 rounded-lg mx-auto mb-4"></div>
          <div className="h-6 w-96 bg-muted-foreground/20 rounded-lg mx-auto"></div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <Carousel
        opts={{ loop: true }}
        plugins={[
          Autoplay({
            delay: 8000,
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
                      {banner.text.split(" ").slice(0, -2).join(" ")}
                      <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mt-2">
                        {banner.text.split(" ").slice(-2).join(" ")}
                      </span>
                    </h1>
                    <p className="text-lg md:text-xl lg:text-2xl text-white mb-8 font-light leading-relaxed max-w-3xl mx-auto drop-shadow-lg backdrop-blur-sm bg-black/10 px-6 py-4 rounded-lg border border-white/10">
                      {banner.slogan}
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
