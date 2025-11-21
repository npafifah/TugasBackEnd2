import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { VoucherCard } from "@/components/ui/voucher-card";
import { Gift } from "lucide-react";

const Promo = () => {
  const vouchers = [
    {
      code: "WELCOME20",
      description: "Diskon 20% untuk pemesanan pertama Anda",
      discountPercent: 20,
      minTransaction: 100000,
      validUntil: "2024-12-31",
    },
    {
      code: "SWEET2X",
      description: "Gratis dessert setiap pembelian 2 minuman",
      discountPercent: 15,
      minTransaction: 150000,
      validUntil: "2024-12-31",
    },
    {
      code: "WEEKEND30",
      description: "Diskon 30% khusus weekend (Sabtu-Minggu)",
      discountPercent: 30,
      minTransaction: 200000,
      validUntil: "2024-12-31",
    },
    {
      code: "BIRTHDAY50",
      description: "Diskon spesial 50% di bulan ulang tahun Anda",
      discountPercent: 50,
      minTransaction: 100000,
      validUntil: "2024-12-31",
    },
    {
      code: "LOYALTY25",
      description: "Voucher loyalitas untuk member setia kami",
      discountPercent: 25,
      minTransaction: 150000,
      validUntil: "2024-12-31",
    },
    {
      code: "STUDENT15",
      description: "Diskon pelajar dengan menunjukkan kartu pelajar",
      discountPercent: 15,
      minTransaction: 50000,
      validUntil: "2024-12-31",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-accent rounded-full mb-4">
            <Gift className="w-8 h-8 text-accent-foreground" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Promo & Voucher
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Dapatkan berbagai penawaran menarik dan voucher diskon untuk pengalaman café yang lebih hemat
          </p>
        </div>

        {/* Voucher Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {vouchers.map((voucher, index) => (
            <VoucherCard key={index} {...voucher} />
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-card rounded-lg border border-border p-8 shadow-soft">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Cara Menggunakan Voucher
            </h2>
            <ol className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                  1
                </span>
                <span>Pilih voucher yang ingin Anda gunakan</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                  2
                </span>
                <span>
                  Salin kode voucher atau klik tombol "Gunakan"
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                  3
                </span>
                <span>
                  Masukkan kode voucher saat melakukan booking atau order
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                  4
                </span>
                <span>
                  Diskon akan otomatis diterapkan sesuai ketentuan voucher
                </span>
              </li>
            </ol>

            <div className="mt-6 pt-6 border-t border-border">
              <h3 className="font-semibold text-foreground mb-2">Syarat & Ketentuan:</h3>
              <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                <li>Setiap voucher memiliki minimal transaksi yang berbeda</li>
                <li>Voucher berlaku sesuai periode yang tertera</li>
                <li>Satu voucher hanya dapat digunakan sekali per transaksi</li>
                <li>Voucher tidak dapat digabungkan dengan promo lain</li>
                <li>Voucher tidak dapat diuangkan</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Promo;
