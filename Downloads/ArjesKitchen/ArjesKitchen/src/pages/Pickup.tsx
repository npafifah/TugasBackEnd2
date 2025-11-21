import { useState } from "react";
import { ShoppingBag, Minus, Plus, Trash2, Tag } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MenuCard } from "@/components/ui/menu-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import menuFeatured from "@/assets/menu-featured.jpg";
import { toast } from "sonner";

interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

const Pickup = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [pickupType, setPickupType] = useState("take_away");
  const [voucherCode, setVoucherCode] = useState("");

  const menuItems = [
    {
      id: 1,
      title: "Signature Latte",
      description: "Espresso premium dengan susu pilihan dan latte art indah",
      price: 45000,
      image: menuFeatured,
      category: "Beverages",
    },
    {
      id: 2,
      title: "Croissant Butter",
      description: "Croissant renyah dengan butter asli Prancis",
      price: 35000,
      image: menuFeatured,
      category: "Food",
    },
    {
      id: 3,
      title: "Caramel Macchiato",
      description: "Espresso dengan caramel dan foam susu lembut",
      price: 48000,
      image: menuFeatured,
      category: "Beverages",
    },
    {
      id: 4,
      title: "Club Sandwich",
      description: "Sandwich dengan ayam, telur, sayuran dan mayo",
      price: 55000,
      image: menuFeatured,
      category: "Food",
    },
  ];

  const addToCart = (item: typeof menuItems[0]) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);
    
    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    
    toast.success(`${item.title} ditambahkan ke keranjang`);
  };

  const updateQuantity = (id: number, change: number) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
    toast.success("Item dihapus dari keranjang");
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 0;
  const total = subtotal - discount;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Order Pickup
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Pesan menu favorit Anda dan ambil di café atau makan di tempat
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu Selection */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Pilih Menu
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {menuItems.map((item) => (
                  <MenuCard
                    key={item.id}
                    {...item}
                    onAddToCart={() => addToCart(item)}
                  />
                ))}
              </div>
            </Card>

            {/* Pickup Type */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Tipe Pengambilan
              </h2>

              <div className="space-y-2">
                <Label htmlFor="pickup-type">Pilih Tipe</Label>
                <Select value={pickupType} onValueChange={setPickupType}>
                  <SelectTrigger id="pickup-type">
                    <SelectValue placeholder="Pilih tipe pengambilan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dine_in">Dine In (Makan di Tempat)</SelectItem>
                    <SelectItem value="take_away">Take Away (Bawa Pulang)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>
          </div>

          {/* Cart & Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingBag className="w-5 h-5 text-accent" />
                <h2 className="text-xl font-semibold text-foreground">
                  Keranjang ({cart.length})
                </h2>
              </div>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-80 overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    Keranjang Anda masih kosong
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3 pb-4 border-b border-border last:border-0"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 rounded object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm truncate">{item.title}</h3>
                        <p className="text-sm text-accent font-semibold">
                          Rp {item.price.toLocaleString("id-ID")}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 w-7 p-0"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="text-sm font-medium w-8 text-center">
                            {item.quantity}
                          </span>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 w-7 p-0"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 w-7 p-0 ml-auto text-destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <>
                  {/* Voucher Input */}
                  <div className="space-y-2 mb-4">
                    <Label htmlFor="voucher">Kode Voucher</Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <Input
                          id="voucher"
                          type="text"
                          placeholder="Masukkan kode"
                          value={voucherCode}
                          onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
                          className="pl-9"
                        />
                      </div>
                      <Button variant="outline">Terapkan</Button>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="border-t border-border pt-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">Rp {subtotal.toLocaleString("id-ID")}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Diskon</span>
                        <span className="font-medium text-green-600">
                          - Rp {discount.toLocaleString("id-ID")}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                      <span>Total</span>
                      <span className="text-accent">Rp {total.toLocaleString("id-ID")}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full mt-6 bg-gradient-accent hover:opacity-90"
                    size="lg"
                  >
                    Lanjut ke Pembayaran
                  </Button>
                </>
              )}
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Pickup;
