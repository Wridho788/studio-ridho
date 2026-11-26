"use client";

import { Stagger, StaggerItem } from "../motion";
import SectionHeading from "../SectionHeading";

const differentiators = [
  {
    number: "01",
    title: "Anda bicara dengan orang yang mengerjakan.",
    description:
      "Tidak ada akun manager yang meneruskan permintaan. Pertanyaan, revisi, dan handover langsung ditangani Ridho Wahyu dari awal sampai website berjalan.",
    note: "Satu orang, satu kontak",
  },
  {
    number: "02",
    title: "Scope tertulis sebelum kode pertama ditulis.",
    description:
      "Proposal memuat daftar halaman, fitur yang termasuk, batas revisi, jadwal, tahap pembayaran, dan hal-hal yang ditagih terpisah.",
    note: "Proposal sebelum mulai",
  },
  {
    number: "03",
    title: "Dibangun untuk HP, bukan desktop yang dikecilkan.",
    description:
      "Sebagian besar pengunjung datang dari ponsel. Layout, navigasi, dan kecepatan load diuji pada layar kecil sebelum dikirim.",
    note: "Mobile first",
  },
  {
    number: "04",
    title: "Kode dan akses diserahkan utuh.",
    description:
      "Setelah launch, source code, akses domain dan hosting, serta dokumentasi diserahkan ke klien. Tidak ada ketergantungan pada Studio Ridho.",
    note: "Tanpa lock-in",
  },
];

export default function WhySection() {
  return (
    <section className="section-space border-y border-line bg-deck">
      <div className="site-container">
        <SectionHeading
          index="04"
          eyebrow="Cara kerja"
          title="Kenapa studio kecil bisa lebih mudah dipercaya."
          description="Bukan karena ukurannya, tapi karena apa yang bisa dibuktikan: siapa yang mengerjakan, apa yang tertulis di scope, dan apa yang Anda terima saat proyek selesai."
        />

        <Stagger className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {differentiators.map((item) => (
            <StaggerItem key={item.number} className="flex flex-col border-t border-line pt-6">
              <span className="mono-label text-[10px] text-accent">{item.number}</span>
              <h3 className="mt-4 max-w-[18ch] font-display text-[19px] font-semibold leading-snug tracking-tight text-paper">
                {item.title}
              </h3>
              <p className="mt-3 max-w-md text-[14.5px] leading-6 text-paper-dim">
                {item.description}
              </p>
              <span className="mono-label mt-6 text-[10px] text-paper-faint">{item.note}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
