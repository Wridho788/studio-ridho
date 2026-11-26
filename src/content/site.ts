/**
 * Studio facts.
 *
 * Every number here is countable by the visitor: they can open /work and count
 * the projects themselves, read the price list on /#services, and see that
 * there is exactly one name on this site. Nothing in this file is a claim that
 * needs to be believed.
 */
export const studioFacts = [
  {
    value: "09",
    label: "Project",
    note: "Tercatat lengkap di /work, termasuk yang belum boleh dipublikasikan.",
  },
  {
    value: "04",
    label: "Bisa Ditampilkan",
    note: "Empat project yang nama dan layanannya sudah mendapat izin tampil.",
  },
  {
    value: "01",
    label: "Orang",
    note: "Tidak ada tim, account manager, atau-middle yang meneruskan permintaan.",
  },
  {
    value: "125RB",
    label: "Mulai",
    note: "Harga terendah di daftar layanan. Scope dan batasnya tertulis.",
  },
] as const;

/**
 * Words that run through the marquee strip. These are the disciplines, not
 * adjectives: every one of them is something that has actually been built.
 */
export const marqueeItems = [
  "Website Institusi",
  "Katalog Produk",
  "Marketplace",
  "Point of Sale",
  "Inventory",
  "Aplikasi Mobile",
  "Autentikasi",
  "Dashboard Admin",
  "Deployment",
  "Dokumentasi",
] as const;

export const navigation = [
  { href: "/#layanan", label: "Layanan" },
  { href: "/work", label: "Portfolio" },
  { href: "/#konsep", label: "Konsep UMKM" },
  { href: "/#proses", label: "Proses" },
  { href: "/#tentang", label: "Tentang" },
] as const;
