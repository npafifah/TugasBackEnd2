import { useState } from "react";
import { Search } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { MenuCard } from "@/components/ui/menu-card";
import { Button } from "@/components/ui/button";
import menuFeatured from "@/assets/menu-featured.jpg";

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", name: "Semua" },
    { id: "coffee", name: "Kopi" },
    { id: "non-coffee", name: "Non-Kopi" },
    { id: "food", name: "Makanan" },
    { id: "dessert", name: "Dessert" },
  ];

  const menuItems = [
    {
      id: 1,
      title: "Espresso",
      description: "Single shot espresso dengan biji kopi pilihan premium",
      price: 30000,
      image: menuFeatured,
      category: "coffee",
    },
    {
      id: 2,
      title: "Cappuccino",
      description: "Espresso dengan susu foam yang lembut dan creamy",
      price: 42000,
      image: menuFeatured,
      category: "coffee",
    },
    {
      id: 3,
      title: "Signature Latte",
      description: "Espresso premium dengan susu pilihan dan latte art indah",
      price: 45000,
      image: menuFeatured,
      category: "coffee",
    },
    {
      id: 4,
      title: "Caramel Macchiato",
      description: "Espresso dengan caramel dan foam susu yang lembut",
      price: 48000,
      image: menuFeatured,
      category: "coffee",
    },
    {
      id: 5,
      title: "Matcha Latte",
      description: "Matcha premium Jepang dengan susu yang creamy",
      price: 45000,
      image: menuFeatured,
      category: "non-coffee",
    },
    {
      id: 6,
      title: "Chocolate Delight",
      description: "Cokelat premium dengan whipped cream",
      price: 40000,
      image: menuFeatured,
      category: "non-coffee",
    },
    {
      id: 7,
      title: "Croissant Butter",
      description: "Croissant renyah dengan butter asli Prancis",
      price: 35000,
      image: menuFeatured,
      category: "food",
    },
    {
      id: 8,
      title: "Club Sandwich",
      description: "Sandwich dengan ayam, telur, sayuran segar dan mayo",
      price: 55000,
      image: menuFeatured,
      category: "food",
    },
    {
      id: 9,
      title: "Tiramisu",
      description: "Dessert Italia klasik dengan mascarpone dan kopi",
      price: 48000,
      image: menuFeatured,
      category: "dessert",
    },
    {
      id: 10,
      title: "Cheesecake",
      description: "Kue keju lembut dengan strawberry sauce",
      price: 42000,
      image: menuFeatured,
      category: "dessert",
    },
  ];

  const filteredMenus = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Menu Kami
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Jelajahi berbagai pilihan kopi, minuman, dan makanan premium kami
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Cari menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={
                  selectedCategory === category.id
                    ? "bg-gradient-accent hover:opacity-90"
                    : ""
                }
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredMenus.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMenus.map((menu) => (
              <MenuCard
                key={menu.id}
                title={menu.title}
                description={menu.description}
                price={menu.price}
                image={menu.image}
                category={categories.find((c) => c.id === menu.category)?.name}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              Tidak ada menu yang ditemukan
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Menu;
