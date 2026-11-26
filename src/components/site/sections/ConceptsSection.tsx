"use client";

import { websiteConcepts } from "@/content/website-concepts";
import { Reveal, Stagger, StaggerItem } from "../motion";
import SectionHeading from "../SectionHeading";
import ConceptCard from "../ConceptCard";

export default function ConceptsSection() {
  return (
    <section id="konsep" className="section-space scroll-mt-24 border-b border-line">
      <div className="site-container">
        <SectionHeading
          index="03"
          eyebrow="Website UMKM"
          title="Contoh struktur untuk tiga jenis usaha."
          description="Konsep independen untuk menunjukkan bagaimana sebuah website dapat disusun agar pelanggan mudah menemukan informasi dan mengambil langkah berikutnya. Bukan website milik bisnis tertentu, dan tidak memakai nama, logo, atau harga bisnis nyata."
        />

        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {websiteConcepts.map((concept) => (
            <StaggerItem key={concept.slug}>
              <ConceptCard concept={concept} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10">
          <p className="max-w-3xl border-l-2 border-accent pl-4 text-[13px] leading-6 text-paper-faint">
            Struktur di atas adalah titik awal. Nama, foto, harga, jam buka, dan alur
            pemesanan selalu disesuaikan dengan data bisnis sebenarnya sebelum
            development dimulai.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
