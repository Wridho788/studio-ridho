import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { CONTACT_EMAIL } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Privasi",
  description: "Informasi penggunaan data pada website Studio Ridho.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    title: "Analytics",
    body: [
      "Jika Vercel Web Analytics diaktifkan untuk deployment ini, statistik halaman dan event konversi anonim dapat dikirim ke Vercel. Event yang dirancang situs ini hanya mencatat jenis aksi, lokasi tombol pada halaman, dan kategori atau slug layanan/proyek. Nama, nomor telepon, alamat email, isi pesan, dan data formulir tidak dikirim melalui event.",
      "Dokumentasi Vercel menyatakan Web Analytics menggunakan data anonim dan tidak memakai cookie. Jika Vercel Speed Insights diaktifkan, metrik performa web dapat dikumpulkan untuk membantu evaluasi Core Web Vitals. Kedua fitur dinonaktifkan secara default sampai konfigurasi deployment diaktifkan.",
    ],
  },
  {
    title: "WhatsApp dan email",
    body: [
      "Saat Anda memilih tombol WhatsApp atau email, browser membuka layanan pihak ketiga. Isi pesan hanya terkirim jika Anda sendiri mengirimkannya melalui layanan tersebut.",
    ],
  },
  {
    title: "Penyimpanan data",
    body: [
      "Website ini tidak menyimpan data formulir, akun pengguna, atau riwayat transaksi. Materi proyek klien disimpan pada ruang kerja proyek yang disepakati dan diserahkan ke klien setelah proyek selesai.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="section-space">
        <div className="site-container grid gap-10 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:gap-20">
          <div>
            <p className="mono-label text-[10px] text-accent">Privasi</p>
            <h1 className="mt-6 font-display text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-paper">
              Bagaimana website ini menangani data.
            </h1>
          </div>

          <article>
            <p className="prose-body max-w-prose text-[17px]">
              Website ini menggunakan data minimum untuk menyediakan halaman, memahami
              performa situs, dan mengetahui interaksi umum pada layanan.
            </p>

            <div className="mt-12 border-t border-line">
              {sections.map((section) => (
                <section key={section.title} className="border-b border-line py-8">
                  <h2 className="font-display text-[22px] font-semibold tracking-tight text-paper">
                    {section.title}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="prose-body mt-4 max-w-prose">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <section className="py-8">
              <h2 className="font-display text-[22px] font-semibold tracking-tight text-paper">
                Pertanyaan
              </h2>
              <p className="prose-body mt-4 max-w-prose">
                Untuk pertanyaan terkait privasi website, hubungi{" "}
                <a className="link-underline" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
