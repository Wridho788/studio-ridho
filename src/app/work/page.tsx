import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import WorkIndex from "@/components/site/WorkIndex";
import { Reveal } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Pilihan pengalaman produk digital Studio Ridho: website institusi, aplikasi bisnis, marketplace, dan aplikasi mobile, lengkap dengan status dan batas kontribusi.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-line">
          <div className="site-container py-16 md:py-24">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-display text-[13px] font-medium text-paper-dim transition-colors duration-200 hover:text-paper"
            >
              <ArrowLeft
                size={15}
                className="transition-transform duration-300 ease-out group-hover:-translate-x-1"
              />
              Beranda
            </Link>

            <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
              <h1 className="text-display">
                Project yang dikerjakan,
                <br />
                <span className="text-accent">beserta statusnya.</span>
              </h1>
              <p className="prose-body max-w-prose lg:pb-3">
                Halaman ini sengaja memisahkan pekerjaan yang sudah berjalan dari yang
                masih dalam pengerjaan atau masih menunggu izin publikasi. Nama, logo,
                dan screenshot yang belum disetujui tidak ditampilkan sebelum izinnya
                ada.
              </p>
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-container">
            <WorkIndex />
            <Reveal className="mt-12">
              <p className="max-w-3xl border-l-2 border-accent pl-5 text-[13px] leading-6 text-paper-faint">
                Setiap halaman project memuat tujuan, cakupan yang diketahui, serta
                catatan kontribusi dan izin publikasi. Bagian yang belum terverifikasi
                ditandai secara eksplisit, bukan diisi dengan perkiraan.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
