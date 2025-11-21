import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Coffee, Clock, Star, Calendar, ShoppingBag, Gift } from "lucide-react";
import Navbar from "@/components/layout/Navbar.tsx";
import Footer from "@/components/layout/Footer.tsx";
import { MenuCard } from "@/components/ui/menu-card";
// TEMPORARY PLACEHOLDER SEMENTARA
const heroImage = "https://via.placeholder.com/1200x600";
const menuFeatured = "https://via.placeholder.com/400x400";

const Home = () => {
  const features = [
    {
      icon: Coffee,
      title: "Kualitas Premium",
      description: "Kopi dan menu terbaik dari biji pilihan",
    },
    {
      icon: Clock,
      title: "Buka 24/7",
      description: "Layanan sepanjang waktu untuk Anda",
    },
    {
      icon: Star,
      title: "Suasana Nyaman",
      description: "Interior modern dengan fasilitas lengkap",
    },
  ];

  const featuredMenus = [
    {
      title: "Signature Latte",
      description: "Espresso premium dengan susu pilihan dan latte art yang indah",
      price: 45000,
      image: menuFeatured,
      category: "Beverages",
    },
    {
      title: "Croissant Butter",
      description: "Croissant renyah dengan butter asli Prancis",
      price: 35000,
      image: menuFeatured,
      category: "Pastries",
    },
    {
      title: "Caramel Macchiato",
      description: "Espresso dengan caramel dan foam susu yang lembut",
      price: 48000,
      image: menuFeatured,
      category: "Beverages",
    },
  ];

  const promos = [
    {
      title: "Diskon 20%",
      description: "Untuk pemesanan pertama Anda",
      code: "WELCOME20",
    },
    {
      title: "Gratis Dessert",
      description: "Setiap pembelian 2 minuman",
      code: "SWEET2X",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Café Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-2xl text-primary-foreground space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Nikmati Pengalaman Café Premium
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Tempat sempurna untuk bekerja, bersantai, dan menikmati kopi berkualitas tinggi
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                asChild
                className="bg-gradient-accent hover:opacity-90 text-lg h-14 px-8"
              >
                <Link to="/booking">
                  <Calendar className="w-5 h-5 mr-2" />
                  Booking Sekarang
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-background/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-background/20 text-lg h-14 px-8"
              >
                <Link to="/menu">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Lihat Menu
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Kenapa Memilih Café Premium?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Kami berkomitmen memberikan pengalaman terbaik untuk setiap kunjungan Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-lg p-8 text-center shadow-soft hover:shadow-medium transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Menu Favorit
            </h2>
            <p className="text-muted-foreground text-lg">
              Pilihan terbaik dari menu kami yang paling disukai
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {featuredMenus.map((menu, index) => (
              <MenuCard key={index} {...menu} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" asChild>
              <Link to="/menu">Lihat Semua Menu</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Promo Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Gift className="w-12 h-12 mx-auto mb-4 text-accent" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Promo Spesial</h2>
            <p className="text-primary-foreground/90 text-lg">
              Dapatkan penawaran terbaik untuk pengalaman café yang lebih hemat
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
            {promos.map((promo, index) => (
              <div
                key={index}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20"
              >
                <h3 className="text-2xl font-bold mb-2">{promo.title}</h3>
                <p className="text-primary-foreground/80 mb-4">{promo.description}</p>
                <div className="flex items-center justify-between">
                  <code className="px-4 py-2 bg-accent text-accent-foreground rounded font-mono font-bold">
                    {promo.code}
                  </code>
                  <Button
                    variant="outline"
                    className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    Gunakan
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link to="/promo">Lihat Semua Promo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-card rounded-2xl shadow-large overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-12 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Siap untuk Pengalaman Café yang Tak Terlupakan?
                </h2>
                <p className="text-muted-foreground text-lg mb-6">
                  Booking meja Anda sekarang atau pesan menu favorit untuk pickup
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="bg-gradient-accent hover:opacity-90">
                    <Link to="/booking">
                      <Calendar className="w-5 h-5 mr-2" />
                      Booking Meja
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link to="/pickup">
                      <ShoppingBag className="w-5 h-5 mr-2" />
                      Order Pickup
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative h-64 md:h-auto">
                <img
                  src={heroImage}
                  alt="Café"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
