import { useState, useMemo } from "react";
import { AuthGuard } from "../components/AuthGuard";
import { HeritageBackground } from "../components/HeritageBackground";
import { SectionHeader } from "../components/SectionHeader";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Search } from "lucide-react";

// import kolam1 from "../assets/generated_images/kolam_gallery_1.png";
// import kolam2 from "../assets/generated_images/kolam_gallery_2.png";
// import kolam3 from "../assets/generated_images/kolam_gallery_3.png";
// import kolam4 from "../assets/generated_images/kolam_gallery_4.png";
// import kolam5 from "../assets/generated_images/kolam_gallery_5.png";
// import kolam6 from "../assets/generated_images/kolam_gallery_6.png";
// import kolam7 from "../assets/generated_images/kolam_gallery_7.png";
// import kolam8 from "../assets/generated_images/kolam_gallery_8.png";
// import kolam9 from "../assets/generated_images/kolam_gallery_9.png";
import kolam11 from "../assets/generated_images/tr_kolam1.jpg";
import kolam12 from "../assets/generated_images/tr_kolam2.jpg";
import kolam13 from "../assets/generated_images/tr_kolam3.jpg";
import kolam14 from "../assets/generated_images/tr_kolam4.jpg";
import kolam15 from "../assets/generated_images/tr_kolam5.jpg";
import kolam16 from "../assets/generated_images/tr_kolam6.jpg";
import kolam17 from "../assets/generated_images/tr_kolam7.jpg";
import kolam18 from "../assets/generated_images/tr_kolam8.jpg";
import kolam19 from "../assets/generated_images/tr_kolam9.jpg";
import kolam20 from "../assets/generated_images/tr_kolam10.jpg";
import kolam21 from "../assets/generated_images/fl_kolam1.jpg";
import kolam22 from "../assets/generated_images/fl_kolam2.jpg";
import kolam23 from "../assets/generated_images/fl_kolam3.jpg";
import kolam24 from "../assets/generated_images/fl_kolam4.jpg";
import kolam25 from "../assets/generated_images/fl_kolam5.jpg";
import kolam26 from "../assets/generated_images/fl_kolam6.jpg";
import kolam27 from "../assets/generated_images/fl_kolam7.jpg";
import kolam28 from "../assets/generated_images/fl_kolam8.jpg";
import kolam29 from "../assets/generated_images/fl_kolam9.jpg";
import kolam30 from "../assets/generated_images/fl_kolam10.jpg";
import kolam31 from "../assets/generated_images/ft_kolam1.jpg";
import kolam32 from "../assets/generated_images/ft_kolam2.jpg";
import kolam33 from "../assets/generated_images/ft_kolam3.jpg";
import kolam34 from "../assets/generated_images/ft_kolam4.jpg";
import kolam35 from "../assets/generated_images/ft_kolam5.jpg";
import kolam36 from "../assets/generated_images/ft_kolam6.jpg";
import kolam37 from "../assets/generated_images/ft_kolam7.jpg";
import kolam38 from "../assets/generated_images/ft_kolam8.jpg";
import kolam39 from "../assets/generated_images/ft_kolam9.jpg";
import kolam40 from "../assets/generated_images/ft_kolam10.jpg";
import kolam41 from "../assets/generated_images/bg_kolam1.jpg";
import kolam42 from "../assets/generated_images/bg_kolam2.jpg";
import kolam43 from "../assets/generated_images/bg_kolam3.jpg";
import kolam44 from "../assets/generated_images/bg_kolam4.jpg";
import kolam45 from "../assets/generated_images/bg_kolam5.jpg";
import kolam46 from "../assets/generated_images/bg_kolam6.jpg";
import kolam47 from "../assets/generated_images/bg_kolam7.jpg";
import kolam48 from "../assets/generated_images/bg_kolam8.jpg";
import kolam49 from "../assets/generated_images/bg_kolam9.jpg";
import kolam50 from "../assets/generated_images/bg_kolam10.jpg";
import kolam51 from "../assets/generated_images/an_kolam11.jpg";
import kolam52 from "../assets/generated_images/an_kolam2.jpg";
import kolam53 from "../assets/generated_images/an_kolam3.jpg";
import kolam54 from "../assets/generated_images/an_kolam4.jpg";
import kolam55 from "../assets/generated_images/an_kolam5.jpg";
import kolam56 from "../assets/generated_images/an_kolam6.jpg";
import kolam57 from "../assets/generated_images/an_kolam7.jpg";
import kolam58 from "../assets/generated_images/an_kolam8.jpg";
import kolam59 from "../assets/generated_images/an_kolam9.jpg";
import kolam60 from "../assets/generated_images/an_kolam10.jpg";





export default function Explore() {
  const kolamGallery = [
    { id: 1, image: kolam51, name: "Animal", category: "Animal" },
    { id: 2, image: kolam52, name: "Animal", category: "Animal" },
    { id: 3, image: kolam53, name: "Animal", category: "Animal" },
    { id: 4, image: kolam54, name: "Animal", category: "Animal" },
    { id: 5, image: kolam55, name: "Animal", category: "Animal" },
    { id: 6, image: kolam56, name: "Animal", category: "Animal" },
    { id: 7, image: kolam57, name: "Animal", category: "Animal" },
    { id: 8, image: kolam58, name: "Animal", category: "Animal" },
    { id: 9, image: kolam59, name: "Animal", category: "Animal" },
    { id: 10, image: kolam60, name: "Animal ", category: "Animal" },
    
    { id: 11, image: kolam11, name: "Traditional", category: "Traditional" },
    { id: 12, image: kolam12, name: "Traditional", category: "Traditional" },
    { id: 13, image: kolam13, name: "Traditional", category: "Traditional" },
    { id: 14, image: kolam14, name: "Traditional", category: "Traditional" },
    { id: 15, image: kolam15, name: "Traditional", category: "Traditional" },
    { id: 16, image: kolam16, name: "Traditional", category: "Traditional" },
    { id: 17, image: kolam17, name: "Traditional", category: "Traditional" },
    { id: 18, image: kolam18, name: "Traditional", category: "Traditional" },
    { id: 19, image: kolam19, name: "Traditional", category: "Traditional" },
    { id: 20, image: kolam20, name: "Traditional", category: "Traditional" },
    { id: 21, image: kolam21, name: "Floral", category: "Floral" },
    { id: 22, image: kolam22, name: "Floral", category: "Floral" },
    { id: 23, image: kolam23, name: "Floral", category: "Floral" },
    { id: 24, image: kolam24, name: "Floral", category: "Floral" },
    { id: 25, image: kolam25, name: "Floral", category: "Floral" },
    { id: 26, image: kolam26, name: "Floral", category: "Floral" },
    { id: 27, image: kolam27, name: "Floral", category: "Floral" },
    { id: 28, image: kolam28, name: "Floral", category: "Floral" },
    { id: 29, image: kolam29, name: "Floral", category: "Floral" },
    { id: 30, image: kolam30, name: "Floral", category: "Floral" },
    { id: 31, image: kolam31, name: "Festival", category: "Festival" },
    { id: 32, image: kolam32, name: "Festival", category: "Festival" },
    { id: 33, image: kolam33, name: "Festival", category: "Festival" },
    { id: 34, image: kolam34, name: "Festival", category: "Festival" },
    { id: 35, image: kolam35, name: "Festival", category: "Festival" },
    { id: 36, image: kolam36, name: "Festival", category: "Festival" },
    { id: 37, image: kolam37, name: "Festival", category: "Festival" },
    { id: 38, image: kolam38, name: "Festival", category: "Festival" },
    { id: 39, image: kolam39, name: "Festival", category: "Festival" },
    { id: 40, image: kolam40, name: "Festival", category: "Festival" },
    { id: 41, image: kolam41, name: "Beginner", category: "Beginner" },
    { id: 42, image: kolam42, name: "Beginner", category: "Beginner" },
    { id: 43, image: kolam43, name: "Beginner", category: "Beginner" },
    { id: 44, image: kolam44, name: "Beginner", category: "Beginner" },
    { id: 45, image: kolam45, name: "Beginner", category: "Beginner" },
    { id: 46, image: kolam46, name: "Beginner", category: "Beginner" },
    { id: 47, image: kolam47, name: "Beginner", category: "Beginner" },
    { id: 48, image: kolam48, name: "Beginner", category: "Beginner" },
    { id: 49, image: kolam49, name: "Beginner", category: "Beginner" },
    { id: 50, image: kolam50, name: "Beginner", category: "Beginner" },

  ];

  const categories = ["All", "Traditional", "Animal", "Floral", "Festival", "Beginner"];

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

 
  const filteredKolams = useMemo(() => {
    return kolamGallery.filter((k) => {
      const matchCategory = activeCategory === "All" || k.category === activeCategory;
      const matchSearch = k.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <AuthGuard>
      <HeritageBackground className="min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4">

          <SectionHeader
            title="Explore Kolam Gallery"
            subtitle="Discover stunning designs from our community of heritage artists"
            centered
          />

        
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for Kolam designs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 border-2 border-kolam-gold/50"
              />
            </div>

           
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className={
                    activeCategory === category
                      ? "bg-kolam-maroon text-kolam-ivory"
                      : "border-kolam-gold/50"
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredKolams.length > 0 ? (
              filteredKolams.map((kolam) => (
                <div key={kolam.id} className="group cursor-pointer">
                  <div className="border-2 border-kolam-gold/50 rounded-xl overflow-hidden">
                    <img src={kolam.image} alt={kolam.name} className="object-cover w-full h-64" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-kolam-maroon">{kolam.name}</h3>
                </div>
              ))
            ) : (
              <p className="text-center col-span-full text-muted-foreground">
                No designs found.
              </p>
            )}
          </div>
        </div>
      </HeritageBackground>
    </AuthGuard>
  );
}
