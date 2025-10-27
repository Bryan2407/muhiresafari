import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Implement search in site content
      console.log("Searching for:", searchQuery);
      // Here you can add logic to filter packages, accommodations, etc.
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="py-12 px-4 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">
            Find Your Perfect Destination
          </h2>
          <p className="text-muted-foreground">
            Search for destinations, packages and accommodations
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder="Enter destination, type of travel or activity..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pl-12 h-12 text-base"
            />
          </div>
          <Button 
            onClick={handleSearch}
            size="lg" 
            className="h-12 px-8"
          >
            <SearchIcon className="h-5 w-5 mr-2" />
            Search
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 mt-6 justify-center">
          {[
            { label: "Home", target: "top" },
            { label: "About Us", target: "about" },
            { label: "Rwanda Tours", target: "packages" },
            { label: "Destination", target: "destinations" },
            { label: "Acomodation", target: "accommodations" },
            { label: "Contact Us", target: "contact" }
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => {
                if (item.target === "top") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  const element = document.getElementById(item.target);
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }
              }}
              className="px-4 py-2 bg-background hover:bg-primary hover:text-primary-foreground rounded-full border border-border transition-all text-sm font-medium"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Search;
