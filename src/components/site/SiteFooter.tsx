import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/content/site";
import { CONTACT_EMAIL, createWhatsAppUrl } from "@/lib/whatsapp";
import Mark from "./Mark";
import TrackedLink from "./TrackedLink";

export default function SiteFooter() {
  return (
    <footer className="grain relative overflow-hidden border-t border-line bg-void text-paper">
      <div
        aria-hidden="true"
        className="grid-lines pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
      />

      <div className="site-container relative z-10">
        <div className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:gap-16 md:py-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-surface">
                <Mark size={20} />
              </span>
              <span className="font-display text-[17px] font-semibold tracking-tight">
                Studio Ridho
              </span>
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-paper-dim">
              Studio digital kecil yang membangun website dan aplikasi dari kebutuhan
              bisnis, dikerjakan langsung oleh Ridho Wahyu.
            </p>
            <p className="mono-label mt-6 text-[10px] text-paper-faint">
              Satu orang &middot; Indonesia &middot; sejak 2025
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className="mono-label text-paper-faint">Navigasi</h2>
            <ul className="mt-6 space-y-3.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-display text-[14px] font-medium text-paper-dim transition-colors duration-200 hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="font-display text-[14px] font-medium text-paper-dim transition-colors duration-200 hover:text-paper"
                >
                  Privasi
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="mono-label text-paper-faint">Hubungi</h2>
            <ul className="mt-6 space-y-3.5">
              <li>
                <TrackedLink
                  href={createWhatsAppUrl(
                    "Halo Ridho, saya ingin konsultasi mengenai solusi digital untuk bisnis saya.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  event="whatsapp_click"
                  location="footer"
                  className="group inline-flex items-center gap-1.5 font-display text-[14px] font-medium text-paper-dim transition-colors duration-200 hover:text-paper"
                >
                  WhatsApp 0851 5878 1399
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href={`mailto:${CONTACT_EMAIL}`}
                  event="email_click"
                  location="footer"
                  className="font-display text-[14px] font-medium text-paper-dim transition-colors duration-200 hover:text-paper"
                >
                  {CONTACT_EMAIL}
                </TrackedLink>
              </li>
            </ul>
            <p className="mt-8 max-w-[28ch] text-[13px] leading-6 text-paper-faint">
              Balasan diberikan pada jam kerja, senin&ndash;jumat.
            </p>
          </div>
        </div>

        <div className="rule" />
        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label text-[10px] text-paper-faint">
            &copy; {new Date().getFullYear()} Studio Ridho &middot; Ridho Wahyu
          </p>
          <p className="mono-label text-[10px] text-paper-faint">
            Website &amp; aplikasi untuk bisnis
          </p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap px-4 pb-8 text-center font-display text-[clamp(3.5rem,15vw,13rem)] font-semibold leading-none tracking-[-0.05em] text-paper/[0.05] md:px-8"
      >
        Studio Ridho
      </p>
    </footer>
  );
}
