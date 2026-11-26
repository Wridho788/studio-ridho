"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import SectionHeading from "../SectionHeading";

const steps = [
  {
    number: "01",
    title: "Diskusi kebutuhan",
    description:
      "Pahami bisnis, pelanggan, dan masalah yang ingin diselesaikan. Semua pertanyaan penting ditanyakan di tahap ini, termasuk yang sering dilewati: siapa yang mengisi konten, dan siapa yang menyetujui.",
    output: "Ringkasan kebutuhan & tujuan",
  },
  {
    number: "02",
    title: "Scope & perencanaan",
    description:
      "Sepakati struktur halaman, fitur yang termasuk, materi dari klien, biaya, dan batas revisi. Yang tidak termasuk juga ditulis, supaya tidak muncul sebagai permintaan di tengah jalan.",
    output: "Proposal, harga, jadwal",
  },
  {
    number: "03",
    title: "Design & development",
    description:
      "Bangun solusinya dan kirim tautan pratinjau pada tahap yang disepakati, agar revisi bisa masuk lebih awal dan tidak menggeser jadwal.",
    output: "Tautan pratinjau untuk review",
  },
  {
    number: "04",
    title: "Launch & handover",
    description:
      "Uji di perangkat target, luncurkan, lalu serahkan akses, source code, dan dokumentasi. Setelah itu, Anda tidak perlu Studio Ridho lagi untuk menjalankan website tersebut.",
    output: "Domain, akses, dokumentasi",
  },
];

export default function ProcessSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 78%", "end 62%"],
  });

  return (
    <section id="proses" className="section-space scroll-mt-24">
      <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            index="05"
            eyebrow="Proses"
            title="Empat tahap, dengan hasil yang jelas di setiap tahap."
            description="Durasi mengikuti scope, kesiapan konten, kecepatan feedback, dan integrasi yang dibutuhkan. Tidak ada tenggat yang dijanjikan sebelum scope diketahui."
          />
          <p className="mono-label mt-8 text-[10px] text-paper-faint">
            Setiap tahap berhenti sampai tahap sebelumnya disepakati.
          </p>
        </div>

        <ol ref={listRef} className="relative">
          <div aria-hidden="true" className="absolute bottom-6 left-[7px] top-2 w-px bg-line" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-6 left-[7px] top-2 w-px origin-top bg-accent"
            style={reduceMotion ? { scaleY: 1 } : { scaleY: scrollYProgress }}
          />

          {steps.map((step, index) => (
            <motion.li
              key={step.number}
              className="relative pb-12 pl-10 last:pb-0"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px 0px -60px 0px" }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-[2px] bg-void ring-1 ring-accent"
              >
                <span className="h-1.5 w-1.5 rounded-[1px] bg-accent" />
              </span>
              <span className="mono-label text-[10px] text-accent">{step.number}</span>
              <h3 className="mt-3 font-display text-[20px] font-semibold tracking-tight text-paper">
                {step.title}
              </h3>
              <p className="mt-3 max-w-lg text-[14.5px] leading-7 text-paper-dim">
                {step.description}
              </p>
              <p className="mono-label mt-5 inline-flex items-center gap-2.5 text-[10px] text-paper">
                <span aria-hidden="true" className="h-px w-4 bg-accent" />
                {step.output}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
