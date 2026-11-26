"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { studioFacts } from "@/content/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { LineReveal, Parallax, ScrambleText } from "../motion";
import TrackedLink from "../TrackedLink";
import PhoneFrame from "../PhoneFrame";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_left,#000_0%,rgba(0,0,0,0.4)_48%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[560px] w-[560px] rounded-full bg-accent/[0.07] blur-[130px]"
      />

      <div className="site-container relative grid gap-16 pb-16 pt-14 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
        <motion.div style={reduceMotion ? undefined : { y: copyY, opacity: fade }}>
          <p className="mono-label flex items-center gap-3 text-[10px] text-paper-faint">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            <ScrambleText text="Studio digital — dikerjakan satu orang" delay={0.15} />
          </p>

          <h1 className="mt-7 text-display-xl">
            <LineReveal
              lines={[
                <>Website dan aplikasi</>,
                <>yang benar-benar jalan</>,
                <span key="third" className="text-accent">
                  di tangan bisnis Anda.
                </span>,
              ]}
            />
          </h1>

          <motion.p
            className="prose-body mt-7 max-w-xl"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Untuk bisnis yang butuh presence digital, bukan brosur. Scope ditulis
            sebelum kode pertama, harga terbuka, dan hasilnya diserahkan utuh:
            domain, hosting, source code, dokumentasi.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <TrackedLink
              href={createWhatsAppUrl(
                "Halo Ridho, saya ingin konsultasi mengenai solusi digital untuk bisnis saya.",
              )}
              target="_blank"
              rel="noreferrer"
              event="whatsapp_click"
              location="hero"
              className="btn btn-primary group"
            >
              Konsultasi via WhatsApp
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </TrackedLink>
            <Link href="/work" className="btn btn-ghost group">
              Lihat portfolio
              <ArrowRight
                size={16}
                className="transition-transform duration-300 ease-out group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          <motion.dl
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line sm:grid-cols-4"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.62 }}
          >
            {studioFacts.map((fact) => (
              <div key={fact.label} className="bg-void p-4">
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="block font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-paper">
                    {fact.value}
                  </span>
                  <span className="mono-label mt-3 block text-[9px] text-accent">
                    {fact.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <div className="relative">
          <Parallax speed={0.05} className="relative">
            <div className="plate brackets relative overflow-hidden p-2.5 shadow-plate md:p-3">
              <div className="flex items-center justify-between border-b border-line px-2.5 pb-2.5 pt-1">
                <span className="mono-label text-[9px] text-paper-faint">
                  payung-negeri.vercel.app
                </span>
                <span className="mono-label text-[9px] text-accent">Live</span>
              </div>
              <div className="relative mt-2.5 overflow-hidden rounded-[8px] bg-white">
                <Image
                  src="/images/payung-negeri/home-hero.jpg"
                  alt="Halaman utama website Institut Kesehatan Payung Negeri Pekanbaru"
                  width={1440}
                  height={900}
                  priority
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="w-full"
                />
              </div>
            </div>
          </Parallax>

          <Parallax speed={0.12} className="pointer-events-none absolute -bottom-10 -left-6 z-10 hidden sm:block lg:-left-10">
            <PhoneFrame
              src="/images/lapakbenz.jpg"
              alt="Tampilan aplikasi LapakBenz di layar ponsel"
              caption="LapakBenz — marketplace"
            />
          </Parallax>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4 sm:hidden">
            <span className="mono-label text-[9px] text-paper-faint">Marketplace</span>
            <TrackedLink
              href="/work/lapakbenz"
              event="project_card_click"
              location="hero_plate"
              item="lapakbenz"
              className="link-underline text-[13px]"
            >
              Case study
              <ArrowUpRight size={14} />
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
