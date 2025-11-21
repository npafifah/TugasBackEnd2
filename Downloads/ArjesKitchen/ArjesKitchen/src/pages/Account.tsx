import { useState } from "react";
import { User, Calendar, ShoppingBag, Ticket, Bell, ChevronRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

const Account = () => {
  const [activeTab, setActiveTab] = useState("bookings");

  const bookings = [
    {
      id: "BK001",
      date: "2024-06-15",
      time: "14:00",
      table: "Meja 4 - VIP",
      status: "dikonfirmasi",
      amount: 50000,
    },
    {
      id: "BK002",
      date: "2024-06-10",
      time: "18:00",
      table: "Meja 2 - Regular",
      status: "selesai",
      amount: 50000,
    },
  ];

  const orders = [
    {
      id: "OR001",
      date: "2024-06-12",
      items: ["Signature Latte", "Croissant Butter"],
      type: "take_away",
      status: "selesai",
      total: 80000,
    },
    {
      id: "OR002",
      date: "2024-06-08",
      items: ["Caramel Macchiato", "Club Sandwich"],
      type: "dine_in",
      status: "selesai",
      total: 103000,
    },
  ];

  const vouchers = [
    {
      code: "WELCOME20",
      description: "Diskon 20% untuk pemesanan pertama",
      discount: 20,
      validUntil: "2024-12-31",
      status: "active",
    },
    {
      code: "WEEKEND30",
      description: "Diskon 30% khusus weekend",
      discount: 30,
      validUntil: "2024-12-31",
      status: "active",
    },
  ];

  const notifications = [
    {
      id: 1,
      title: "Booking Dikonfirmasi",
      message: "Booking Anda untuk tanggal 15 Juni telah dikonfirmasi",
      time: "2 jam yang lalu",
      read: false,
    },
    {
      id: 2,
      title: "Voucher Baru Tersedia",
      message: "Dapatkan diskon 30% khusus weekend!",
      time: "1 hari yang lalu",
      read: true,
    },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      pending: "secondary",
      dikonfirmasi: "default",
      selesai: "secondary",
      ditolak: "destructive",
    };
    return (
      <Badge variant={variants[status] || "default"} className="capitalize">
        {status}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-gradient-accent rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Akun Saya</h1>
              <p className="text-muted-foreground">customer@email.com</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto">
            <TabsTrigger value="bookings" className="gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Booking</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Order</span>
            </TabsTrigger>
            <TabsTrigger value="vouchers" className="gap-2">
              <Ticket className="w-4 h-4" />
              <span className="hidden sm:inline">Voucher</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Notifikasi</span>
            </TabsTrigger>
          </TabsList>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Riwayat Booking</h2>
            {bookings.map((booking) => (
              <Card key={booking.id} className="p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-lg">#{booking.id}</span>
                      {getStatusBadge(booking.status)}
                    </div>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>
                        <Calendar className="w-4 h-4 inline mr-2" />
                        {new Date(booking.date).toLocaleDateString("id-ID", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}{" "}
                        - {booking.time}
                      </p>
                      <p>{booking.table}</p>
                    </div>
                    <p className="font-semibold text-accent">
                      Rp {booking.amount.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <Button variant="outline">
                    Lihat Detail
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Riwayat Order</h2>
            {orders.map((order) => (
              <Card key={order.id} className="p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-lg">#{order.id}</span>
                      {getStatusBadge(order.status)}
                      <Badge variant="outline" className="capitalize">
                        {order.type === "dine_in" ? "Dine In" : "Take Away"}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>
                        {new Date(order.date).toLocaleDateString("id-ID", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="mt-1">{order.items.join(", ")}</p>
                    </div>
                    <p className="font-semibold text-accent">
                      Rp {order.total.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <Button variant="outline">
                    Lihat Detail
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Vouchers Tab */}
          <TabsContent value="vouchers" className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Voucher Saya</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vouchers.map((voucher) => (
                <Card key={voucher.code} className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <code className="px-3 py-1 bg-accent/10 text-accent rounded font-mono font-bold">
                        {voucher.code}
                      </code>
                      <div className="text-2xl font-bold text-accent">
                        {voucher.discount}%
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {voucher.description}
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <span className="text-xs text-muted-foreground">
                        Berlaku s/d{" "}
                        {new Date(voucher.validUntil).toLocaleDateString("id-ID")}
                      </span>
                      <Button size="sm" variant="outline">
                        Gunakan
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">Notifikasi</h2>
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`p-6 ${!notification.read ? "bg-accent/5" : ""}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bell className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {notification.message}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {notification.time}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default Account;
