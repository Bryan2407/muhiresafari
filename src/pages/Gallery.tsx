import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getApiUrl, getImageUrl } from "@/lib/api-client";
import { Skeleton } from "@/components/ui/skeleton";
import { X, Menu, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryItem {
  _id: string;
  images: string[];
  createdAt: string;
}

const fetchGallery = async (): Promise<GalleryItem[]> => {
  const response = await fetch(getApiUrl("/gallery"));
  if (!response.ok) throw new Error("Failed to fetch gallery");
  return response.json();
};

const Gallery = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { data: galleries, isLoading, error } = useQuery({
    queryKey: ["gallery"],
    queryFn: fetchGallery,
  });

  // Flatten all images from all gallery items
  const allImages = galleries?.flatMap((g) =>
    g.images.map((img) => getImageUrl(`gallery/${img}`))
  ) || [];

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  // Masonry column heights calculator
  const getMasonryColumns = (images: string[], columns: number) => {
    const cols: string[][] = Array.from({ length: columns }, () => []);
    const heights: number[] = Array(columns).fill(0);

    images.forEach((img, idx) => {
      // Alternate heights for visual variety
      const estimatedHeight = (idx % 3 === 0) ? 300 : (idx % 3 === 1) ? 200 : 250;
      const shortestCol = heights.indexOf(Math.min(...heights));
      cols[shortestCol].push(img);
      heights[shortestCol] += estimatedHeight;
    });

    return cols;
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about-us", label: "About" },
    { to: "/packages", label: "Packages" },
    { to: "/accommodation", label: "Accommodation" },
    { to: "/blog", label: "Blog" },
    { to: "/gallery", label: "Gallery" },
    { to: "/contact-us", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Slim Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-12 flex items-center justify-between">
          <Link to="/" className="text-lg font-bold text-primary">
            muhirasafari
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  link.to === "/gallery" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden bg-background border-b border-border py-4 px-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium py-2 transition-colors hover:text-primary ${
                    link.to === "/gallery" ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Gallery Content */}
      <main className="pt-12">
        {isLoading ? (
          <div className="p-4 columns-2 md:columns-3 lg:columns-4 gap-4">
            {[...Array(12)].map((_, i) => (
              <Skeleton
                key={i}
                className="mb-4 rounded-lg"
                style={{ height: `${150 + Math.random() * 150}px` }}
              />
            ))}
          </div>
        ) : error ? (
          <div className="flex items-center justify-center min-h-[50vh]">
            <p className="text-destructive">
              Failed to load gallery. Make sure your backend is running.
            </p>
          </div>
        ) : allImages.length > 0 ? (
          <div className="p-2 sm:p-4">
            {/* Masonry Grid using CSS columns */}
            <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-2 sm:gap-3">
              {allImages.map((img, idx) => (
                <div
                  key={idx}
                  className="mb-2 sm:mb-3 break-inside-avoid group cursor-pointer"
                  onClick={() => openLightbox(idx)}
                >
                  <div className="relative overflow-hidden rounded-lg bg-muted">
                    <img
                      src={img}
                      alt={`Gallery image ${idx + 1}`}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                      style={{
                        // Vary heights organically
                        aspectRatio: idx % 5 === 0 ? "3/4" : idx % 5 === 1 ? "1/1" : idx % 5 === 2 ? "4/5" : idx % 5 === 3 ? "3/2" : "2/3",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-[50vh]">
            <p className="text-muted-foreground">
              No images in the gallery yet.
            </p>
          </div>
        )}
      </main>

      {/* Lightbox */}
      {lightboxOpen && allImages.length > 0 && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 p-3 text-white/80 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 p-3 text-white/80 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image */}
          <img
            src={allImages[currentImageIndex]}
            alt={`Gallery image ${currentImageIndex + 1}`}
            className="max-w-[90vw] max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
            {currentImageIndex + 1} / {allImages.length}
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
