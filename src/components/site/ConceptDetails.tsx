import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { WebsiteConcept } from "@/content/website-concepts";
import { websiteConcepts } from "@/content/website-concepts";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import ConceptArtwork from "./ConceptArtwork";
import ConceptCard from "./ConceptCard";
import { Reveal } from "./motion";
import TrackedLink from "./TrackedLink";

export default function ConceptDetails({ concept }: { concept: WebsiteConcept }) {
  const relatedConcepts = websiteConcepts.filter((item) => item.slug !== concept.slug);

  return (
    <>
      <section className="border-b border-line">
        <div className="site-container py-14 md:py-20">
          <Link
            href="/#konsep"
            className="group inline-flex items-center gap-2 font-display text-[13px] font-medium text-paper-dim transition-colors duration-200 hover:text-paper"
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 ease-out group-hover:-translate-x-1"
            />
            Kembali ke website UMKM
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div>
              <p className="mono-label text-[10px] text-accent">
                {concept.label} &nbsp;/&nbsp; {concept.industry}
              </p>
              <h1 className="mt-6 font-display text-[clamp(2.1rem,5vw,3.6rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-paper">
                {concept.title}
              </h1>
              <p className="prose-body mt-6 max-w-xl text-[17px]">{concept.summary}</p>
              <p className="prose-body mt-4 max-w-xl">{concept.businessObjective}</p>
              <TrackedLink
                href={createWhatsAppUrl(concept.inquiryText)}
                target="_blank"
                rel="noreferrer"
                event="whatsapp_click"
                location="concept_detail"
                item={concept.slug}
                className="btn btn-primary group mt-9"
              >
                Konsultasi untuk bisnis saya
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </TrackedLink>
            </div>

            <div className="plate brackets overflow-hidden p-2.5 shadow-plate md:p-3">
              <ConceptArtwork concept={concept} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <Reveal>
            <h2 className="mono-label text-[10px] text-accent">Tujuan bisnis</h2>
            <p className="mt-5 font-display text-[19px] leading-8 tracking-tight text-paper">
              Informasi yang membantu pelanggan mengambil langkah berikutnya, tanpa perlu
              menghubungi nomor yang salah.
            </p>
            <p className="prose-body mt-5 max-w-prose">
              Struktur di bawah adalah contoh awal. Konten, foto, harga, identitas, dan
              kebutuhan operasional harus disesuaikan dengan bisnis pemiliknya sebelum
              development dimulai.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ol className="border-t border-line">
              {concept.features.map((feature, index) => (
                <li
                  key={feature}
                  className="flex items-baseline gap-5 border-b border-line py-5"
                >
                  <span className="mono-label text-[10px] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[16px] font-medium leading-6 tracking-tight text-paper">
                    {feature}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="site-container mt-12">
          <p className="max-w-3xl border-l-2 border-accent pl-5 text-[14px] leading-7 text-paper-faint">
            Ini adalah konsep independen untuk menunjukkan kemungkinan struktur website,
            bukan website milik atau rekomendasi dari bisnis tertentu. Tidak ada nama,
            logo, foto, harga, atau informasi bisnis nyata yang digunakan.
          </p>
        </Reveal>
      </section>

      <section className="border-t border-line bg-deck">
        <div className="site-container py-16 md:py-20">
          <h2 className="text-display-sm">Konsep industri lain</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {relatedConcepts.map((item) => (
              <ConceptCard key={item.slug} concept={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
