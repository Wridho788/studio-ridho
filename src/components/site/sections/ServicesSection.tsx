"use client";

import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal, Stagger, StaggerItem } from "../motion";
import SectionHeading from "../SectionHeading";
import TrackedLink from "../TrackedLink";

export default function ServicesSection() {
  return (
    <section id="layanan" className="section-space scroll-mt-24">
      <div className="site-container">
        <SectionHeading
          index="01"
          eyebrow="Layanan"
          title="Empat jalur, satu cara kerja: mulai dari yang paling Anda butuhkan."
          description="Setiap paket punya batas pekerjaan yang jelas. Yang tidak termasuk di dalam scope — domain, hosting, pembayaran online, backend khusus — ditulis terbuka agar tidak menjadi biaya tersembunyi di tengah pengerjaan."
        />

        <Stagger as="ul" className="mt-14 border-b border-line">
          {services.map((service) => (
            <StaggerItem
              as="li"
              key={service.slug}
              className="group border-t border-line transition-colors duration-300 hover:bg-surface/60"
            >
              <div className="grid gap-6 px-1 py-9 md:grid-cols-[5rem_minmax(0,1.15fr)_minmax(0,1fr)_10.5rem] md:items-start md:gap-10 md:py-11">
                <span className="mono-label pt-1.5 text-[11px] text-accent">{service.number}</span>

                <div>
                  <h3 className="font-display text-[22px] font-semibold tracking-tight text-paper">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-7 text-paper-dim">
                    {service.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[12.5px] leading-none text-paper-dim"
                      >
                        <span aria-hidden="true" className="h-1 w-1 rounded-[1px] bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-display text-[21px] font-semibold tracking-tight text-paper">
                    {service.price}
                  </p>
                  <p className="mono-label mt-2.5 text-[10px] text-accent">{service.priceNote}</p>
                  {service.note && (
                    <p className="mt-4 max-w-sm border-l border-line pl-4 text-[13px] leading-6 text-paper-faint">
                      {service.note}
                    </p>
                  )}
                </div>

                <TrackedLink
                  href={createWhatsAppUrl(
                    `Halo Ridho, saya ingin konsultasi tentang layanan ${service.title}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  event="service_detail_click"
                  location="services"
                  item={service.slug}
                  className="link-underline justify-self-start text-[14px] md:justify-self-end"
                >
                  Tanyakan
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </TrackedLink>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8 flex flex-col gap-2 text-[13px] leading-6 text-paper-faint md:flex-row md:items-start md:gap-4">
          <span className="mono-label shrink-0 pt-1 text-[10px] text-paper">Catatan</span>
          <p>
            Harga pengenalan berlaku untuk tiga klien pertama pada paket website. Domain,
            hosting, email bisnis, dan layanan berbayar pihak ketiga dibayar klien
            langsung. Scope final mengikuti proposal yang disepakati tertulis.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
