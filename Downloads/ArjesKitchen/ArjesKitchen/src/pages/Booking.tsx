import { useState } from "react";
import { Calendar, Clock, Users } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { TableCard } from "@/components/ui/table-card";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Booking = () => {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [duration, setDuration] = useState("2");

  const tables = [
    { id: "1", number: "1", capacity: 2, type: "Regular", available: true },
    { id: "2", number: "2", capacity: 4, type: "Regular", available: true },
    { id: "3", number: "3", capacity: 4, type: "Window", available: false },
    { id: "4", number: "4", capacity: 6, type: "VIP", available: true },
    { id: "5", number: "5", capacity: 2, type: "Bar", available: true },
    { id: "6", number: "6", capacity: 8, type: "VIP", available: false },
  ];

  const selectedTableData = tables.find((t) => t.id === selectedTable);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Booking Meja
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Pilih tanggal, waktu, dan meja yang Anda inginkan untuk pengalaman café yang sempurna
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Date & Time Selection */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" />
                Pilih Tanggal & Waktu
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Tanggal</Label>
                  <Input
                    id="date"
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">Jam Mulai</Label>
                  <Input
                    id="time"
                    type="time"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Durasi</Label>
                  <Select value={duration} onValueChange={setDuration}>
                    <SelectTrigger id="duration">
                      <SelectValue placeholder="Pilih durasi" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Jam</SelectItem>
                      <SelectItem value="2">2 Jam</SelectItem>
                      <SelectItem value="3">3 Jam</SelectItem>
                      <SelectItem value="4">4 Jam</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Table Selection */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-accent" />
                Pilih Meja
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {tables.map((table) => (
                  <TableCard
                    key={table.id}
                    tableNumber={table.number}
                    capacity={table.capacity}
                    tableType={table.type}
                    isAvailable={table.available}
                    isSelected={selectedTable === table.id}
                    onSelect={() => table.available && setSelectedTable(table.id)}
                  />
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-green-500/20 border-2 border-green-500" />
                  <span className="text-muted-foreground">Tersedia</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-red-500/20 border-2 border-red-500" />
                  <span className="text-muted-foreground">Terisi</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-accent/20 border-2 border-accent" />
                  <span className="text-muted-foreground">Dipilih</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Ringkasan Booking
              </h2>

              <div className="space-y-4">
                {bookingDate && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-accent mt-0.5" />
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground">Tanggal</div>
                      <div className="font-medium">
                        {new Date(bookingDate).toLocaleDateString("id-ID", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {bookingTime && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent mt-0.5" />
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground">Waktu & Durasi</div>
                      <div className="font-medium">
                        {bookingTime} ({duration} jam)
                      </div>
                    </div>
                  </div>
                )}

                {selectedTableData && (
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-accent mt-0.5" />
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground">Meja</div>
                      <div className="font-medium">
                        Meja {selectedTableData.number} - {selectedTableData.type}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Kapasitas: {selectedTableData.capacity} orang
                      </div>
                    </div>
                  </div>
                )}

                {!bookingDate && !bookingTime && !selectedTable && (
                  <div className="text-center py-8 text-muted-foreground">
                    Silakan pilih tanggal, waktu, dan meja untuk melanjutkan booking
                  </div>
                )}
              </div>

              {bookingDate && bookingTime && selectedTable && (
                <>
                  <div className="border-t border-border my-4" />

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Biaya Booking</span>
                      <span className="font-medium">Rp 50.000</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-accent">Rp 50.000</span>
                    </div>
                  </div>

                  <Button className="w-full mt-6 bg-gradient-accent hover:opacity-90" size="lg">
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

export default Booking;
