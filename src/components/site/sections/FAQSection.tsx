"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "../motion";
import SectionHeading from "../SectionHeading";

const faqs = [
  [
    "Berapa biaya pembuatan website?",
    "Paket Business Website dimulai dari Rp1.250.000 untuk tiga klien pertama, dan Business Profile di Rp2.500.000. Business Catalog Rp3.500.000, sedangkan aplikasi dengan workflow khusus diestimasi setelah diskusi kebutuhan. Estimasi final mengikuti scope, materi, dan integrasi yang dibutuhkan.",
  ],
  [
    "Berapa lama pengerjaannya?",
    "Timeline ditentukan setelah scope, konten, dan feedback disepakati, lalu ditulis di proposal. Pengiriman bertahap, seperti pratinjau per halaman, membuat revisi lebih mudah masuk tanpa menggeser jadwal.",
  ],
  [
    "Apakah tampilan di HP sudah termasuk?",
    "Ya. Semua paket mencakup layout responsive untuk desktop dan ponsel, termasuk pesan WhatsApp dan peta lokasi. Pengujian dilakukan pada ukuran layar yang paling sering dipakai pengguna.",
  ],
  [
    "Apakah saya bisa mengubah konten sendiri?",
    "Bisa, jika struktur website disusun dengan CMS sederhana. Kebutuhan edit mandiri dibahas saat scope ditentukan karena memengaruhi waktu pengerjaan dan biaya.",
  ],
  [
    "Apakah domain dan hosting sudah termasuk?",
    "Tidak. Domain dan hosting dibayar langsung oleh klien agar kepemilikan dan akses tetap berada pada bisnis Anda. Studio Ridho membantu pengaturan dan deployment.",
  ],
  [
    "Apakah tersedia maintenance setelah website online?",
    "Tersedia sebagai paket bulanan Basic Rp150.000 atau Standard Rp300.000, atau per request seharga Rp100.000&ndash;250.000. Cakupan pekerjaan dan batas waktu dicantumkan di dalam perjanjian.",
  ],
  [
    "Bagaimana cara memulai proyek?",
    "Kirim kebutuhan awal lewat WhatsApp. Setelah diskusi singkat, scope, harga, dan jadwal disiapkan dalam proposal. Pengerjaan baru dimulai setelah scope disepakati dan DP dibayar.",
  ],
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section id="faq" className="section-space scroll-mt-24 border-t border-line bg-deck">
      <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-20">
        <SectionHeading
          index="07"
          eyebrow="FAQ"
          title="Pertanyaan yang biasanya muncul sebelum mulai."
          description="Harga dan alur kerja ditulis terbuka supaya tidak ada kejutan di tengah proyek. Detail spesifik tetap disepakati di proposal."
        />

        <Reveal>
          <div className="border-t border-line">
            {faqs.map(([question, answer], index) => {
              const isOpen = openIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <div key={question} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span className="flex gap-4">
                        <span className="mono-label pt-1.5 text-[10px] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[17px] font-medium leading-7 tracking-tight text-paper transition-colors duration-200 group-hover:text-accent">
                          {question}
                        </span>
                      </span>
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border border-line text-paper transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-void">
                        {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={answerId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="prose-body max-w-prose pb-6 pl-9">{answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
