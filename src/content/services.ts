export type Service = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  price: string;
  priceNote: string;
  features: string[];
  note?: string;
};

export const services: Service[] = [
  {
    slug: "business-website",
    number: "01",
    title: "Business Website",
    summary: "Website profesional untuk mengenalkan bisnis, layanan, dan cara pelanggan menghubungi Anda.",
    price: "Mulai Rp1.250.000",
    priceNote: "Starter · Business Profile Rp2.500.000",
    features: ["Starter: 1 halaman, maksimal 6 section", "Business Profile: hingga 5 halaman", "Responsive, WhatsApp, Google Maps, basic SEO", "2 kali revisi, deployment dan testing"],
    note: "Harga pengenalan untuk tiga klien pertama. Konten/foto disediakan klien; backend custom dan biaya pihak ketiga tidak termasuk.",
  },
  {
    slug: "business-catalog",
    number: "02",
    title: "Business Catalog",
    summary: "Katalog digital agar pelanggan dapat menjelajahi produk dan mengirim pesanan melalui WhatsApp.",
    price: "Rp3.500.000",
    priceNote: "3 klien pertama",
    features: ["Katalog, kategori, dan detail produk", "Hingga 30 produk awal", "WhatsApp ordering", "Responsive, basic SEO, 2 kali revisi"],
    note: "Harga pengenalan. Konten dan foto produk disediakan klien; pembayaran atau checkout online tidak termasuk.",
  },
  {
    slug: "maintenance-improvement",
    number: "03",
    title: "Maintenance & Improvement",
    summary: "Bantuan merawat website yang sudah ada, memperbaiki tampilan, atau mengerjakan perubahan kecil.",
    price: "Rp100.000–250.000",
    priceNote: "Per request · paket bulanan tersedia",
    features: ["Perbaikan tampilan dan responsive", "Update konten atau perubahan kecil", "Pemeriksaan teknis berkala", "Fitur baru ditawarkan terpisah"],
    note: "Hosting dan domain tidak termasuk. Paket Basic Rp150.000/bulan; Standard Rp300.000/bulan sesuai batas pekerjaan yang disepakati.",
  },
  {
    slug: "custom-application",
    number: "04",
    title: "Custom Application",
    summary: "Aplikasi dan workflow khusus untuk kebutuhan operasional yang tidak terjawab oleh website biasa.",
    price: "Mulai Rp5.000.000",
    priceNote: "Estimasi setelah discovery",
    features: ["Admin dashboard dan manajemen data", "Inventory, POS, atau workflow khusus", "Integrasi API sesuai kebutuhan", "Scope, timeline, dan biaya disepakati di proposal"],
    note: "Harga indikatif. Kompleksitas fitur, user/role, integrasi, testing, dan deployment memengaruhi estimasi.",
  },
];
