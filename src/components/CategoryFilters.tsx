import { useState } from "react";
import { Button } from "@/components/ui/button";

const categories = [
  "Pacotes Completos",
  "Acomodações",
  "Praias",
  "Montanhas",
  "Aventura",
  "Família",
];

const CategoryFilters = () => {
  const [activeCategory, setActiveCategory] = useState("Pacotes Completos");

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    // Aqui você pode adicionar lógica de filtro
  };

  return (
    <section className="py-8 px-4 bg-background border-b">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => handleCategoryClick(category)}
              className="rounded-full transition-all"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryFilters;
