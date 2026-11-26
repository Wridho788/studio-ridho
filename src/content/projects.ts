export type ProjectStatus =
  | "live"
  | "delivered"
  | "in-development"
  | "prototype"
  | "under-review";

export type ProjectCategory =
  | "institutional-website"
  | "web-application"
  | "e-commerce"
  | "mobile-application"
  | "business-application"
  | "own-product";

export type ProjectShot = {
  src: string;
  alt: string;
  caption: string;
  /** `cover` fills the frame, `contain` keeps the whole screenshot visible. */
  fit?: "cover" | "contain";
};

export type Project = {
  slug: string;
  name: string;
  /** Short owner line shown under the title. */
  client: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: ProjectStatus;
  statusLabel: string;
  year: string;
  role: string;
  summary: string;
  objective: string;
  /** What was actually built, in plain language. */
  built: string[];
  cover?: ProjectShot;
  shots: ProjectShot[];
  liveUrl?: string;
  /** Whether the work may be shown publicly under its own name. */
  published: boolean;
  featured: boolean;
  /** Set when only part of the product can be shown. */
  scopeNote?: string;
};

export const projects: Project[] = [
  {
    slug: "payung-negeri",
    name: "Institut Kesehatan Payung Negeri Pekanbaru",
    client: "Institut Kesehatan Payung Negeri Pekanbaru",
    category: "institutional-website",
    categoryLabel: "Website Institusi",
    status: "live",
    statusLabel: "Live",
    year: "2025",
    role: "Desain, build, dan deployment",
    summary:
      "Website institusi untuk Institut Kesehatan Payung Negeri Pekanbaru: profil, fakultas, layanan, dan berita dalam satu struktur.",
    objective:
      "Calon mahasiswa, orang tua, dan mitra membutuhkan satu tempat yang jelas untuk mencari informasi akademik dan layanan — tanpa harus menelepon lebih dulu.",
    built: [
      "Bilah kontak sticky di paling atas: nomor telepon dan email institusi",
      "Navigasi per entitas: Profil, Fakultas, Layanan, Lembaga",
      "Daftar program studi dan fakultas sebagai halaman terpisah",
      "Daftar berita dan pengumuman-PSB",
      "Tombol 'PMB Online' sebagai jalur admissions utama",
    ],
    cover: {
      src: "/images/payung-negeri/home-hero.jpg",
      alt: "Halaman utama website Institut Kesehatan Payung Negeri Pekanbaru",
      caption: "Halaman utama, desktop",
      fit: "cover",
    },
    shots: [
      {
        src: "/images/payung-negeri/home-hero.jpg",
        alt: "Halaman utama website Institut Kesehatan Payung Negeri Pekanbaru",
        caption: "Halaman utama, desktop",
        fit: "cover",
      },
      {
        src: "/images/payung-negeri/fakultas.jpg",
        alt: "Daftar fakultas di website Institut Kesehatan Payung Negeri Pekanbaru",
        caption: "Daftar fakultas",
        fit: "cover",
      },
      {
        src: "/images/payung-negeri/berita.jpg",
        alt: "Daftar berita di website Institut Kesehatan Payung Negeri Pekanbaru",
        caption: "Berita dan pengumuman",
        fit: "cover",
      },
      {
        src: "/images/payung-negeri/mobile-home.jpg",
        alt: "Tampilan ponsel website Institut Kesehatan Payung Negeri Pekanbaru",
        caption: "Tampilan ponsel",
        fit: "cover",
      },
    ],
    liveUrl: "https://payung-negeri.vercel.app/",
    published: true,
    featured: true,
  },
  {
    slug: "lapakbenz",
    name: "LapakBenz",
    client: "LapakBenz",
    category: "e-commerce",
    categoryLabel: "Marketplace",
    status: "delivered",
    statusLabel: "Selesai",
    year: "2025",
    role: "Frontend aplikasi dan panel merchant",
    summary:
      "Aplikasi marketplace produk dan event: katalog, keranjang, checkout, riwayat transaksi, dan panel admin merchant.",
    objective:
      "Menyatukan katalog produk, listing event, dan proses transaksi dalam satu aplikasi, dengan panel merchant untuk mengelola produk dan stok.",
    built: [
      "Beranda dengan keranjang, notifikasi, dan ringkasan poin pengguna",
      "Katalog produk dengan carousel partnering dan kategori",
      "Listing event dan program dengan penanda waktu",
      "Profil pengguna: riwayat event, transaksi, dan poin",
      "Panel merchant: login, manajemen inventaris real-time, dan dashboard analitik",
    ],
    cover: {
      src: "/images/lapakbenz.jpg",
      alt: "Tampilan aplikasi LapakBenz di layar ponsel",
      caption: "Beranda aplikasi",
      fit: "contain",
    },
    shots: [
      {
        src: "/images/lapakbenz.jpg",
        alt: "Tampilan aplikasi LapakBenz di layar ponsel",
        caption: "Beranda aplikasi",
        fit: "contain",
      },
      {
        src: "/images/adminpanel-lapakbenz.jpg",
        alt: "Panel admin merchant LapakBenz",
        caption: "Panel admin merchant",
        fit: "cover",
      },
    ],
    published: true,
    featured: true,
  },
  {
    slug: "siapluncur",
    name: "SiapLuncur",
    client: "Produk milik Studio Ridho",
    category: "own-product",
    categoryLabel: "Produk Sendiri",
    status: "delivered",
    statusLabel: "Selesai",
    year: "2025",
    role: "Pemilik produk, desain, dan build",
    summary:
      "Produk milik Studio Ridho: halaman promosi untuk usaha kecil, dibuat supaya presence digital tidak harus dimulai dari Rp1 juta.",
    objective:
      "Banyak usaha kecil di Indonesia butuh tautan yang bisa dibagikan hari ini, bukan proyek website yang memakan berminggu-minggu. SiapLuncur menutup jarak antara 'punya ide' dan 'sudah bisa dibagikan'.",
    built: [
      "Halaman promosi instan dengan satu alur pengisian",
      "Hasil siap dipakai dan dibagikan lewat WhatsApp",
      "Bawaan gratis, tanpa periode berbayar",
      "Tampilan mobile-first untuk dibagikan di grup chat",
    ],
    cover: {
      src: "/images/siapluncur.jpg",
      alt: "Halaman promosi SiapLuncur",
      caption: "Halaman promosi",
      fit: "cover",
    },
    shots: [
      {
        src: "/images/siapluncur.jpg",
        alt: "Halaman promosi SiapLuncur",
        caption: "Halaman promosi",
        fit: "cover",
      },
    ],
    published: true,
    featured: true,
  },
  {
    slug: "lpj-utarukim-siantar",
    name: "LPJ Utarukim Siantar",
    client: "LPJ Utarukim Siantar",
    category: "web-application",
    categoryLabel: "Aplikasi Internal",
    status: "delivered",
    statusLabel: "Selesai",
    year: "2025",
    role: "Antarmuka dan autentikasi",
    summary:
      "Portal internal untuk LPJ Utarukim Siantar dengan autentikasi berbasis akun.",
    objective:
      "Portal internal perlu memisahkan data yang boleh diakses setiap pengguna. Autentikasi adalah lapisan pertama sebelum modul-modul akademik ditambahkan.",
    built: [
      "Layar login dengan identitas lembaga",
      "Kontrol tampil/sembunyikan kata sandi",
      "Fondasi hak akses berbasis peran",
    ],
    cover: {
      src: "/images/lpjutarukim-siantar.jpg",
      alt: "Layar login LPJ Utarukim Siantar",
      caption: "Layar login portal",
      fit: "contain",
    },
    shots: [
      {
        src: "/images/lpjutarukim-siantar.jpg",
        alt: "Layar login LPJ Utarukim Siantar",
        caption: "Layar login portal",
        fit: "contain",
      },
    ],
    published: true,
    featured: true,
    scopeNote:
      "Yang dapat ditampilkan baru layar login. Modul di dalam portal belum dipublikasikan.",
  },

  /* Below this line: real work that is not yet cleared for public display.
     These entries stay on the record so the count on the site stays honest. */
  {
    slug: "gudangin",
    name: "Gudangin",
    client: "Menunggu persetujuan klien",
    category: "business-application",
    categoryLabel: "Aplikasi Bisnis",
    status: "in-development",
    statusLabel: "Dalam Pengerjaan",
    year: "2026",
    role: "Desain dan build",
    summary:
      "Aplikasi operasional untuk alur inventory, gudang, distribusi stok, toko, dan POS.",
    objective:
      "Satu tempat untuk melihat dan mengelola pergerakan stok di beberapa titik bisnis sekaligus.",
    built: ["Alur inventory dan distribusi stok", "Operasional gudang", "Alur store dan kasir"],
    shots: [],
    published: false,
    featured: false,
    scopeNote:
      "Nama, logo, dan screenshot belum mendapat izin publikasi. Rincian kontribusi juga masih dicatat di proposal.",
  },
  {
    slug: "hayya",
    name: "Hayya",
    client: "Menunggu persetujuan klien",
    category: "mobile-application",
    categoryLabel: "Aplikasi Mobile",
    status: "in-development",
    statusLabel: "Dalam Pengerjaan",
    year: "2026",
    role: "Desain dan build",
    summary:
      "Aplikasi mobile untuk jadwal salat, alarm, dan arah kiblat berbasis lokasi.",
    objective:
      "Menyatkakan kebutuhan ibadah harian dalam satu aplikasi yang tetap akurat saat perangkat berpindah lokasi.",
    built: ["Jadwal salat berbasis lokasi", "Alarm", "Arah kiblat"],
    shots: [],
    published: false,
    featured: false,
    scopeNote:
      "Platform, cakupan implementasi, dan bagian yang dikerjakan belum dikonfirmasi dan belum dipublikasikan.",
  },
  {
    slug: "arus",
    name: "Arus",
    client: "Menunggu persetujuan klien",
    category: "web-application",
    categoryLabel: "Aplikasi Web",
    status: "under-review",
    statusLabel: "Perlu Konfirmasi",
    year: "2025",
    role: "Desain dan build",
    summary:
      "Aplikasi keuangan pribadi.",
    objective:
      "Membantu pengguna menyimpan dan membaca kembali informasi keuangan pribadinya.",
    built: [],
    shots: [],
    published: false,
    featured: false,
    scopeNote:
      "Peran, fitur yang sudah tersedia, dan status proyek belum dikonfirmasi. Belum ada cuplikan layar yang boleh dipublikasikan.",
  },
  {
    slug: "ravapos",
    name: "RavaPOS",
    client: "Menunggu persetujuan klien",
    category: "business-application",
    categoryLabel: "Aplikasi Bisnis",
    status: "prototype",
    statusLabel: "MVP",
    year: "2026",
    role: "Desain dan build",
    summary:
      "Produk point-of-sale untuk operasional retail.",
    objective:
      "Mempercepat pencatatan transaksi kasir dan menghasilkan laporan penjualan harian.",
    built: ["Pencatatan dan alur kasir", "Laporan penjualan harian"],
    shots: [],
    published: false,
    featured: false,
    scopeNote:
      "Hanya fitur MVP yang dimuat di sini. Rencana pengembangan sengaja tidak dicampur dengan bagian yang sudah jadi.",
  },
  {
    slug: "ravacollect",
    name: "RavaCollect",
    client: "Menunggu persetujuan klien",
    category: "mobile-application",
    categoryLabel: "Aplikasi Mobile",
    status: "under-review",
    statusLabel: "Perlu Konfirmasi",
    year: "2025",
    role: "Eksperimen",
    summary: "Eksperimen produk mobile.",
    objective: "Ruang lingkup dan tujuan produk belum terdokumentasi.",
    built: [],
    shots: [],
    published: false,
    featured: false,
    scopeNote:
      "Status dan batas kontribusi belum jelas, jadi proyek ini masih dicatat sebagai eksperimen.",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const publishedProjects = projects.filter((project) => project.published);
