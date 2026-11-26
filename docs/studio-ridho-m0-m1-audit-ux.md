# Studio Ridho — Hasil M0 dan M1

**Tanggal audit:** 15 November 2026  
**Ruang lingkup:** M0 — audit repository dan konten; M1 — struktur UX dan wireframe  
**Status:** Audit dan rancangan struktur selesai. Screenshot aktual desktop/mobile masih tertunda karena browser bridge tidak tersedia pada sesi ini.

## Ringkasan

Website live merespons **HTTP 200** di `https://studio-ridho.vercel.app/`. Pemilik mengonfirmasi nama identitas **Ridho Wahyu**, WhatsApp **0851 5878 1399** (`6285158781399` untuk URL WhatsApp), dan email **wridho246@gmail.com**. Website saat ini masih menampilkan identitas Ravatech di beberapa tempat, kontak yang berbeda, serta metrik/testimoni yang belum dikonfirmasi. Repository adalah satu halaman Next.js dengan komponen section terpisah; belum ada header navigasi, halaman detail portfolio, konsep UMKM, atau model konten terstruktur.

## M0 — Audit repository dan konten

### Kondisi teknis

| Area | Temuan |
|---|---|
| Framework | Next.js `16.1.1`, React `19.2.3`, TypeScript, Tailwind CSS `3.4.17`. |
| Animasi | `framer-motion` digunakan di beberapa section. Beberapa animasi berjalan terus menerus; evaluasi kembali terhadap prinsip gerak terbatas dan `prefers-reduced-motion`. |
| Struktur aplikasi | App Router. Homepage di `src/app/page.tsx`; metadata global di `src/app/layout.tsx`; komponen section di `src/components/`. |
| Halaman | Saat ini hanya route `/`. Belum ada halaman `/services`, `/work`, `/about`, `/contact`, atau `/website-concepts`. |
| Styling | Token warna lama berpusat pada ungu tua dan oranye; font Sora dan Inter. Belum mengikuti token biru/putih/oranye yang diusulkan di spesifikasi. |
| SEO | Metadata global masih memakai nama “Ridho” dan “Ravatech”. Belum ditemukan route/file sitemap atau `robots.txt`, metadata canonical, maupun Open Graph yang khusus. |
| Deployment | Request GET ke URL Vercel mengembalikan HTTP 200. Source control tidak memuat `.vercel` atau `vercel.json`; hubungan project/deployment Vercel belum dapat dikonfirmasi dari repository. |
| Screenshot | Tidak berhasil diambil. Browser bridge melaporkan browser access host tidak tersedia; inspeksi live dilakukan dengan request HTTP dan source lokal, bukan inspeksi visual. |

### Halaman dan komponen yang ada

`src/app/page.tsx` merangkai bagian dalam urutan: Hero → About → Expertise → VisualBreak/testimoni → Work → Process → CTA → Footer. Komponen yang ditemukan:

- Layout/konten: `HeroSection`, `AboutSection`, `ExpertiseSection`, `WorkSection`, `ProcessSection`, `CTASection`, `Footer`, `VisualBreak`.
- Utilitas presentasi: `Section`, `MotionWrapper`, `TextBlock`, `MediaBlock`, `ProjectShowcase`.
- Tidak ada komponen header/navigation di homepage saat ini.

### Inventaris konten dan aset

| Item | Terlihat di source | Aset lokal | Status publikasi |
|---|---|---|---|
| Institut Kesehatan Payung Negeri Pekanbaru | Kandidat portfolio prioritas; website institusi pendidikan/kesehatan dengan informasi akademik dan PMB | Belum ditemukan di asset lokal; pemilik memberikan live URL `payung-negeri.vercel.app` | Perlu konfirmasi izin nama/logo/screenshot, cakupan kerja, kontribusi Ridho, teknologi, dan status hubungan proyek sebelum publikasi. |
| Arus | Kandidat featured; personal finance web application | Belum ditemukan pada inventaris `public/images` | Status, fitur yang benar-benar ada, kontribusi, aset, izin, dan URL perlu dikonfirmasi. |
| LapakBenz | Kandidat featured; marketplace/e-commerce otomotif | `lapakbenz.png`, `lapakbenz.svg` | Gabungkan pengalaman LapakBenz Merchant ke dalam satu case study; validasi izin dan batas kontribusi yang bisa diungkap. |
| Gudangin | Kandidat featured; inventory/business application, disebut in development | Belum ditemukan pada inventaris `public/images` | Validasi status terkini, fitur yang sudah berjalan, kontribusi, screenshot aman, dan izin. |
| Hayya | Kandidat secondary; mobile application, disebut in development | Belum ditemukan pada inventaris `public/images` | Verifikasi platform, status, fitur implementasi, kontribusi, dan izin. |
| RavaPOS | Kandidat secondary; MVP POS | Belum ditemukan pada inventaris `public/images` | Tampilkan hanya fitur yang sudah dibangun; pisahkan rencana dari kemampuan MVP saat ini. |
| RavaCollect | Opsional; mobile/experiments | Belum ditemukan pada inventaris `public/images` | Sertakan hanya jika ada materi dan cerita kontribusi yang relevan. |
| SiapLuncur | Ada di portfolio saat ini; pemilik merekomendasikan tidak menjadi featured karena status paused | `siapluncur.png`, `siapluncur.svg` | Keluarkan dari featured; putuskan apakah perlu tetap ada sebagai arsip dengan status yang jelas. |
| Internal Admin System | Kartu saat ini; pemilik merekomendasikan penghapusan jika hanya placeholder | `adminpanel-lapakbenz.png`, `admin-system.svg` | Jangan tampilkan terpisah kecuali merupakan hasil nyata dengan kontribusi jelas dan screenshot aman. |
| LPJ Utaru Kim Siantar | Tidak ditemukan pada kartu homepage saat ini | `lpjutarukim-siantar.png` | Tujuan, kepemilikan, izin, dan relevansi perlu ditinjau. |
| Foto Ridho | Digunakan di About | `profile.jpeg` | Aset tersedia; file ini sudah memiliki perubahan lokal sebelum audit dan tidak diubah. |
| LPJ Utaru Kim Siantar | Tidak ditemukan pada kartu homepage saat ini | `lpjutarukim-siantar.png` | Bisa ditambahkan setelah scope dan kontribusi diverifikasi. |
| Konsep UMKM | Belum ada koleksi konsep restoran, kecantikan, atau otomotif | Belum ada aset khusus konsep | Dibuat setelah homepage dan jalur kontak siap. |

### Kontak dan klaim

- **Kontak resmi dikonfirmasi pemilik:** WhatsApp `0851 5878 1399` (`6285158781399` untuk link); email `wridho246@gmail.com`. Source lama menggunakan nomor lain di Hero/Footer dan email `contact@ravatech.id` di Footer.
- **Identitas:** nama identitas adalah **Ridho Wahyu**; label publik yang direncanakan tetap **Studio Ridho**. Source lama masih memuat “Ravatech” di metadata/footer.
- **Metrik:** hapus sementara “10+ Projek Selesai”, “100% Client Puas”, “24 Jam” respons/revisi, dan “100%” proyek tepat waktu. Pertahankan “5+ Tahun Pengalaman” hanya setelah riwayat kerja mendukungnya; rumusan yang diusulkan: “5+ tahun pengalaman di web & mobile development”.
- **Testimoni belum terverifikasi:** `VisualBreak.tsx` berisi nama, jabatan, perusahaan, dan kutipan testimoni. Pastikan semuanya nyata, disetujui, serta boleh dipublikasikan.
- **Social proof yang disarankan:** tampilkan pengalaman/proyek bernama yang diizinkan, bukan klaim “dipercaya berbagai bisnis”.
- **Tautan sosial terlihat generik:** LinkedIn `linkedin.com/in/ridho` dan GitHub `github.com/ridho` perlu dicek kepemilikan dan tujuan aktual.
- **Footer memiliki tautan placeholder:** “Privacy Policy” dan “Terms of Service” mengarah ke `#`.
- **Testimoni:** gunakan hanya testimoni asli yang sudah dikonfirmasi dan diizinkan; hapus testimoni source lama jika tidak dapat dibuktikan.
- **Tidak ditemukan FAQ atau konten harga saat ini.** Paket/harga di bawah adalah rekomendasi pemilik untuk introductory pricing tiga klien pertama; validasi biaya, jam kerja, dan batas scope sebelum dipublikasikan.

### Risiko dan dependensi

| Prioritas | Risiko/dependensi | Tindakan sebelum publikasi |
|---|---|---|
| P0 | Klaim pengalaman 5+ tahun dan testimoni | Verifikasi riwayat dan testimonial; keluarkan klaim yang tidak terbukti. |
| P0 | Portfolio Payung Negeri, LapakBenz, dan proyek lain | Konfirmasi scope, kontribusi, izin nama/logo/screenshot, dan status aktual per proyek. |
| P1 | Identitas Ridho Wahyu / Studio Ridho / Ravatech | Gunakan Ridho Wahyu sebagai identitas; putuskan apakah Ravatech masih perlu disebut untuk konteks legal/operasional. |
| P1 | Harga introductory dan biaya kerja | Hitung biaya operasional dan jam kerja; batas deliverables/revisi; hosting/domain dibayar langsung oleh klien. |
| P1 | Screenshot dan izin portfolio belum lengkap | Pilih proyek yang aman dipublikasikan, ambil screenshot terbaru, dan hilangkan data privat. |
| P1 | Live production belum ditinjau secara visual | Ambil screenshot pada desktop dan mobile setelah browser tersedia; verifikasi domain production dan canonical URL. |
| P2 | Rute dan konten SEO belum ada | Buat halaman detail hanya saat memiliki konten unik yang cukup; siapkan sitemap/robots di milestone implementasi. |
| P2 | Provider analytics belum dipilih | Putuskan apakah pengukuran diperlukan dan tinjau kebutuhan disclosure/consent sebelum integrasi. |

## M1 — Struktur UX dan wireframe

### Sitemap yang diusulkan untuk rilis awal

```text
/
├── #services                 Bagian layanan pada homepage
├── #work                     Pilihan portfolio
├── /work                     Daftar proyek (jika lebih dari pilihan homepage)
│   └── /work/[project-slug]  Studi kasus proyek terverifikasi
├── #website-concepts         Bagian konsep; tampil ketika konsep siap
├── #about                    Tentang Studio Ridho
├── #faq                      Pertanyaan umum
└── #contact                  CTA/kontak pada homepage
```

**Tunda sampai kontennya siap:** `/services` dan subhalaman layanan, `/about`, `/contact`, serta `/website-concepts/[concept-slug]`. Buat halaman terpisah ketika ada materi unik yang memberi nilai navigasi, SEO, atau konversi; jangan meluncurkan halaman tipis tanpa konten. Tiga konsep industri tetap dapat dimulai setelah homepage dan jalur kontak terverifikasi.

### Navigasi

- Desktop: wordmark **Studio Ridho**; tautan `Layanan`, `Portfolio`, `Website UMKM`, `Tentang`; tombol utama `Konsultasi Proyek`.
- Mobile: wordmark, tombol menu yang memiliki label aksesibel dan state terbuka/tertutup, tautan menu yang sama, serta CTA konsultasi yang mudah dijangkau.
- Tautan menuju bagian satu halaman menggunakan anchor yang konsisten: `#services`, `#work`, `#website-concepts`, `#about`, `#faq`, `#contact`.
- Fokus keyboard terlihat; saat menu mobile ditutup, fokus kembali ke tombol menu. Header tidak menutupi konten saat sticky.

### Wireframe desktop (low fidelity)

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ Studio Ridho   Layanan  Portfolio  Website UMKM  Tentang   [Konsultasi]    │
├────────────────────────────────────────────────────────────────────────────┤
│ HERO                                                                       │
│ [Konteks layanan + headline + deskripsi + CTA]      [Visual karya nyata /  │
│  Bantu bisnis Anda berkembang di dunia digital.      konsep berlabel]      │
│  [Konsultasi Proyek] [Lihat Portfolio]                                   │
├────────────────────────────────────────────────────────────────────────────┤
│ LAYANAN                                                                     │
│ [Business Website] [Business Catalog] [Maintenance] [Custom Application]    │
├────────────────────────────────────────────────────────────────────────────┤
│ SELECTED WORKS — hanya proyek terverifikasi                                 │
│ [Kartu proyek + status]      [Kartu proyek + status]       [Lihat semua]    │
├────────────────────────────────────────────────────────────────────────────┤
│ WEBSITE SOLUTIONS UNTUK UMKM — setiap kartu berlabel Concept/Demo           │
│ [Restoran & Kafe]            [Kecantikan]              [Otomotif]            │
├────────────────────────────────────────────────────────────────────────────┤
│ WHY STUDIO RIDHO — 3–4 alasan konkret dan dapat dibuktikan                   │
├────────────────────────────────────────────────────────────────────────────┤
│ PROSES — Diskusi → Perencanaan → Design & Development → Launch & Handover   │
├────────────────────────────────────────────────────────────────────────────┤
│ ABOUT — foto profesional (jika disetujui) + perkenalan jujur sebagai studio │
├────────────────────────────────────────────────────────────────────────────┤
│ FAQ — biaya, durasi, mobile, edit konten, domain/hosting, maintenance        │
├────────────────────────────────────────────────────────────────────────────┤
│ CONTACT CTA — ajakan konsultasi + [Konsultasi via WhatsApp]                 │
├────────────────────────────────────────────────────────────────────────────┤
│ FOOTER — ringkasan, navigasi, layanan, kontak resmi, sosial, tahun          │
└────────────────────────────────────────────────────────────────────────────┘
```

### Wireframe mobile (low fidelity)

```text
┌─────────────────────────┐
│ Studio Ridho       [≡]  │
├─────────────────────────┤
│ HERO                    │
│ Label layanan           │
│ Headline                │
│ Deskripsi               │
│ [Konsultasi Proyek]     │
│ [Lihat Portfolio]       │
│ Visual karya            │
├─────────────────────────┤
│ LAYANAN                 │
│ [Business Website]      │
│ [Business Catalog]      │
│ [Maintenance & Improve] │
│ [Custom Application]    │
├─────────────────────────┤
│ SELECTED WORKS          │
│ [Gambar + nama + status]│
│ [Ringkasan + detail]    │
│ [Kartu proyek berikut]  │
├─────────────────────────┤
│ WEBSITE UMKM            │
│ [Restoran & Kafe]       │
│ [Kecantikan]            │
│ [Otomotif]              │
├─────────────────────────┤
│ WHY STUDIO RIDHO        │
│ [Alasan 1] [Alasan 2]   │
│ [Alasan 3]              │
├─────────────────────────┤
│ PROSES                  │
│ 1 Diskusi kebutuhan     │
│ 2 Perencanaan           │
│ 3 Design & Development  │
│ 4 Launch & Handover     │
├─────────────────────────┤
│ ABOUT                   │
│ [Foto opsional]         │
│ [Perkenalan singkat]    │
├─────────────────────────┤
│ FAQ (accordion)         │
├─────────────────────────┤
│ CONTACT CTA             │
│ [Konsultasi WhatsApp]   │
├─────────────────────────┤
│ FOOTER                  │
└─────────────────────────┘
```

### Outline konten per bagian

| Urutan | Bagian | Tujuan dan konten |
|---|---|---|
| 1 | Header | Identitas, navigasi anchor, CTA konsultasi yang konsisten. |
| 2 | Hero | Menjelaskan untuk siapa layanan ini, apa yang dibuat, dan manfaat bisnis; visual karya aktual atau konsep yang diberi label. |
| 3 | Services | Business Website, Business Catalog, Maintenance & Improvement, dan Custom Application. Jelaskan kebutuhan bisnis, deliverables, batas scope, serta apa yang ditagih terpisah. |
| 4 | Selected Works | Featured: Payung Negeri, Arus, LapakBenz, Gudangin. All Projects: Hayya, RavaPOS, RavaCollect bila status, izin, dan kontribusi sudah terverifikasi. |
| 5 | Website Solutions | Tiga konsep awal (restoran/kafe, beauty/personal care, otomotif); setiap contoh menyebut tujuan bisnis dan label Concept/Demo. |
| 6 | Why Studio Ridho | Pembeda konkret yang bisa dibuktikan; hindari superlatif dan metrik tanpa bukti. |
| 7 | Work Process | Diskusi kebutuhan → perencanaan scope → design & development → launch & handover; jelaskan bahwa durasi tergantung scope dan kesiapan konten. |
| 8 | About | Perkenalan studio kecil yang dipimpin praktisinya; pengalaman dan kapabilitas yang telah dikonfirmasi. |
| 9 | FAQ | Biaya, durasi, tampilan mobile, edit konten, domain/hosting, maintenance, cara memulai. Estimasi mengikuti scope sampai model harga disetujui. |
| 10 | Contact CTA | Ajakan mengirim kebutuhan bisnis melalui WhatsApp dengan pesan awal yang telah diisi. |
| 11 | Footer | Identitas, tautan, layanan, WhatsApp/email terverifikasi, sosial yang benar, tahun otomatis. |

### Alur CTA

```text
Header / Hero / Layanan / Konsep / Contact CTA / Footer
                         │
                         ▼
            WhatsApp resmi + pesan kontekstual
                         │
                         ▼
            Pengunjung meninjau dan mengirim pesan

Hero — “Lihat Portfolio” ──► #work ──► kartu proyek ──► studi kasus / live URL
Konsep UMKM ───────────────► detail/demo yang sudah siap ──► WhatsApp dengan konteks industri
```

Gunakan WhatsApp resmi `6285158781399` di semua CTA dan email `wridho246@gmail.com`. Pesan awal: “Halo Studio Ridho, saya ingin konsultasi mengenai solusi digital untuk bisnis saya.” CTA kategori dapat menambahkan jenis layanan yang dipilih. Klik WhatsApp hanya mengukur niat membuka percakapan, bukan bukti pesan terkirim atau lead berhasil.

### Penawaran dan model harga yang diusulkan

Harga berikut merupakan introductory pricing untuk tiga klien pertama yang disampaikan pemilik. Sebelum harga dipublikasikan, hitung biaya operasional dan waktu pengerjaan supaya nilai proyek tidak berada di bawah biaya. Batas revisi, materi yang wajib disediakan klien, scope, timeline, dan pekerjaan tambahan harus tertulis.

| Layanan | Harga pengenalan yang diusulkan | Scope awal |
|---|---:|---|
| Starter Website | Rp1.250.000 / 3 klien pertama | 1 landing page, maksimal 6 section, responsive, CTA WhatsApp, Google Maps, basic SEO, 2 kali revisi, deployment/testing. Konten/foto disediakan klien; tidak termasuk backend custom. |
| Business Profile | Rp2.500.000 / 3 klien pertama | Maksimal 5 halaman (Home, About, Services, Gallery, Contact), responsive, WhatsApp, Google Maps, basic SEO, 2 kali revisi, deployment/testing. |
| Business Catalog | Rp3.500.000 / 3 klien pertama | Katalog/kategori/detail produk, maksimal 30 produk awal, WhatsApp ordering, responsive, basic SEO, 2 kali revisi, deployment/testing. |
| Custom Application | Mulai Rp5.000.000, indikatif | Setelah discovery; harga mengikuti kompleksitas fitur, role, database/API, integrasi, testing, dan deployment. Discovery dapat menjadi pekerjaan berbayar dan dikreditkan bila proyek berlanjut. |
| Maintenance | Basic Rp150.000/bulan; Standard Rp300.000/bulan; on-demand Rp100.000–250.000/request | Opsional; hosting/domain tidak termasuk. Batas jam/pekerjaan mengikuti perjanjian, fitur baru dihitung terpisah, jam tidak diakumulasikan. |

Domain, hosting/server, email bisnis, dan plugin/API premium dibayar klien sesuai kebutuhan. Domain sebaiknya terdaftar atas nama klien. Hosting dipilih sesuai kebutuhan dan ketentuan komersial provider; jangan mengasumsikan paket gratis personal dapat digunakan untuk website klien berbayar. Alur pembayaran yang diusulkan: DP 50% setelah scope disepakati, 30% setelah desain/implementasi utama ditinjau, 20% sebelum production launch dan handover. Ketentuan bug warranty, hak source code, pekerjaan tambahan, dan penggunaan sebagai portfolio masuk ke perjanjian.

## Keputusan yang direkomendasikan sebelum M2

1. Sahkan wordmark/nama publik **Studio Ridho** dan pastikan apakah “Ravatech” tetap menjadi identitas legal/operasional yang perlu disebut.
2. Sahkan nomor WhatsApp, email, tautan sosial, dan domain production yang resmi.
3. Pilih proyek yang boleh dipublikasikan beserta status, kontribusi, screenshot, URL, serta izin klien.
4. Hapus atau berikan bukti untuk metrik dan testimoni sebelum konten baru dipublikasikan.
5. Validasi harga introductory terhadap biaya operasional dan estimasi waktu; tetapkan scope, ketentuan revisi, dan biaya pihak ketiga.
6. Konfirmasi cakupan kerja Ridho pada Payung Negeri serta izin untuk menampilkan institusi, logo, screenshot, dan case study.
7. Ambil screenshot baseline desktop/mobile ketika akses browser tersedia.

## Batas audit

Audit ini berdasarkan source lokal dan request HTTP ke homepage live. Inspeksi visual browser, pemeriksaan seluruh tautan eksternal, autentikasi/configuration Vercel, status izin proyek, serta validitas faktual kontak dan klaim belum dapat dipastikan dari bukti yang tersedia.
