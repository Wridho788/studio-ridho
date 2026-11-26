"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/whatsapp";
import { Reveal } from "../motion";
import SectionHeading from "../SectionHeading";
import TrackedLink from "../TrackedLink";

const capabilities = [
  ["Website & katalog", "Profil bisnis, company profile, katalog produk, pemesanan WhatsApp"],
  ["Aplikasi internal", "Dashboard admin, inventory, POS, dan alur operasional"],
  ["Integrasi", "Payment gateway, API pihak ketiga, dan layanan berbagi data"],
  ["Deployment", "Domain, SSL, hosting, serta pengujian lintas perangkat"],
];

export default function AboutSection() {
  return (
    <section id="tentang" className="section-space scroll-mt-24 border-t border-line">
      <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1.32fr)] lg:gap-16">
        <Reveal>
          <figure className="plate brackets overflow-hidden p-3 shadow-plate">
            <Image
              src="/images/profile.jpeg"
              alt="Ridho Wahyu, pendiri Studio Ridho"
              width={600}
              height={750}
              sizes="(max-width: 1024px) 90vw, 30vw"
              className="aspect-[4/5] w-full rounded-[10px] bg-surface object-cover"
            />
            <figcaption className="flex items-center justify-between px-1 pt-4">
              <span className="mono-label text-[10px] text-paper">Ridho Wahyu</span>
              <span className="mono-label text-[10px] text-paper-faint">Founder &amp; developer</span>
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <SectionHeading
            index="06"
            eyebrow="Tentang"
            title="Studio kecil, dikerjakan oleh orang yang Anda hubungi."
          />

          <div className="mt-8 max-w-2xl space-y-5">
            <p className="prose-body">
              Studio Ridho dijalankan oleh Ridho Wahyu. Dari menyusun requirement sampai
              serah terima, tidak ada pekerjaan yang dialihkan ke pihak lain &mdash;
              karena tidak ada pihak lain.
            </p>
            <p className="prose-body">
              Kebanyakan klien datang dengan kebutuhan yang masih berupa checkout:
              <span className="text-paper">
                {" "}
                &ldquo;punya website yang bisa dipakai pelanggan&rdquo;
              </span>
              . Sebelum satu baris kode ditulis, kebutuhan itu diterjemahkan menjadi
              daftar halaman, fitur, dan hal-hal yang memang perlu &mdash; sekaligus
              hal-hal yang bisa ditunda tanpa menekan timeline.
            </p>
          </div>

          <Reveal className="mt-10">
            <h3 className="mono-label text-[10px] text-paper-faint">Yang bisa dikerjakan</h3>
            <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {capabilities.map(([title, description]) => (
                <div key={title} className="border-t border-line pt-4">
                  <dt className="font-display text-[15px] font-semibold tracking-tight text-paper">
                    {title}
                  </dt>
                  <dd className="mt-1.5 text-[13.5px] leading-6 text-paper-dim">{description}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <TrackedLink
            href={`mailto:${CONTACT_EMAIL}`}
            event="email_click"
            location="about"
            className="link-underline mt-10 text-[14px]"
          >
            Tanyakan langsung ke Ridho
            <ArrowUpRight size={15} />
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
