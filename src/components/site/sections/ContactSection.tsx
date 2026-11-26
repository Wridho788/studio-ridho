"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { CONTACT_EMAIL, createWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "../motion";
import TrackedLink from "../TrackedLink";

export default function ContactSection() {
  return (
    <section id="kontak" className="relative scroll-mt-24 overflow-hidden bg-accent text-void">
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-[0.16] [mask-image:radial-gradient(85%_70%_at_50%_0%,#000,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-void/25"
      />

      <div className="site-container relative py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16">
          <Reveal>
            <p className="mono-label text-[10px] text-void/70">
              <span className="text-void">08</span> &nbsp; Mulai konsultasi
            </p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.1rem,5vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-void">
              Ceritakan bisnis Anda, lalu kita tentukan bagian mana yang perlu jadi
              website dulu.
            </h2>
            <p className="mt-6 max-w-xl text-[16px] leading-7 text-void/75">
              Diskusi awal tidak dipungut biaya dan tidak mengunci Anda pada proyek apa
              pun. Scope, harga, dan jadwal baru disepakati setelah kebutuhan Anda
              benar-benar dimengerti.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-3">
            <TrackedLink
              href={createWhatsAppUrl(
                "Halo Ridho, saya ingin konsultasi mengenai solusi digital untuk bisnis saya.",
              )}
              target="_blank"
              rel="noreferrer"
              event="whatsapp_click"
              location="contact"
              className="btn group w-full !bg-void !text-paper hover:!bg-void-soft"
            >
              Konsultasi via WhatsApp
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </TrackedLink>
            <TrackedLink
              href={`mailto:${CONTACT_EMAIL}`}
              event="email_click"
              location="contact"
              className="btn w-full !border-void/30 !text-void transition-colors duration-300 hover:!border-void hover:!bg-void/10"
            >
              <Mail size={16} />
              {CONTACT_EMAIL}
            </TrackedLink>
            <p className="mono-label mt-2 text-[10px] text-void/60">
              WhatsApp 0851 5878 1399 &middot; dibalas pada jam kerja
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
