export type WebsiteConcept = {
  slug: string;
  title: string;
  industry: string;
  label: "Concept" | "Demo";
  summary: string;
  businessObjective: string;
  features: string[];
  inquiryText: string;
  accent: "ember" | "signal" | "ink";
};

export const websiteConcepts: WebsiteConcept[] = [
  {
    slug: "restaurant-cafe",
    title: "Website Restoran & Kafe",
    industry: "Food & Beverage",
    label: "Concept",
    summary: "Contoh website untuk menampilkan menu, lokasi, dan cara pelanggan memesan atau bertanya.",
    businessObjective: "Membantu pengunjung melihat menu dan informasi kunjungan sebelum datang atau menghubungi bisnis.",
    features: ["Menu dan harga", "Galeri suasana", "Lokasi dan jam operasional", "WhatsApp untuk reservasi atau pesanan"],
    inquiryText: "Halo Studio Ridho, saya ingin konsultasi website untuk restoran atau kafe.",
    accent: "ember",
  },
  {
    slug: "beauty-personal-care",
    title: "Website Beauty & Personal Care",
    industry: "Beauty & Personal Care",
    label: "Concept",
    summary: "Contoh struktur website untuk memperkenalkan treatment, harga, dan alur booking.",
    businessObjective: "Memudahkan pelanggan memahami pilihan layanan dan mengajukan jadwal konsultasi atau booking.",
    features: ["Daftar treatment", "Daftar harga", "Galeri", "Booking inquiry melalui WhatsApp"],
    inquiryText: "Halo Studio Ridho, saya ingin konsultasi website untuk bisnis beauty atau personal care.",
    accent: "signal",
  },
  {
    slug: "automotive-services",
    title: "Website Layanan Otomotif",
    industry: "Automotive Services",
    label: "Concept",
    summary: "Contoh website untuk bengkel dan penyedia layanan otomotif lokal.",
    businessObjective: "Membantu pelanggan memahami layanan, menemukan lokasi, dan menghubungi bengkel.",
    features: ["Daftar layanan", "Penjelasan dan harga indikatif", "Lokasi dan jam buka", "Konsultasi melalui WhatsApp"],
    inquiryText: "Halo Studio Ridho, saya ingin konsultasi website untuk bisnis otomotif.",
    accent: "ink",
  },
];
