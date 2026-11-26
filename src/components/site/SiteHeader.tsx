"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { ScrollProgress } from "./motion";
import Mark from "./Mark";
import TrackedLink from "./TrackedLink";

const consultationHref = createWhatsAppUrl(
  "Halo Ridho, saya ingin konsultasi mengenai solusi digital untuk bisnis saya.",
);

export default function SiteHeader() {
  // The menu is keyed to the route it was opened on, so navigating away
  // closes it without an effect that writes state back during render.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isOpen = openAt === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isOpen) {
        setOpenAt(null);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) firstLinkRef.current?.focus();
  }, [isOpen]);

  function closeMenu() {
    setOpenAt(null);
    menuButtonRef.current?.focus();
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isScrolled || isOpen
          ? "border-b border-line bg-void/85 backdrop-blur-xl"
          : "border-b border-transparent bg-void"
      }`}
    >
      <div className="site-container flex h-[var(--header-height)] items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3" aria-label="Studio Ridho — Beranda">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-surface text-paper transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
            <Mark size={20} className="transition-transform duration-500 ease-out group-hover:-rotate-12" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[16px] font-semibold tracking-tight text-paper">
              Studio Ridho
            </span>
            <span className="mono-label mt-1.5 text-[9px] text-paper-faint">Ridho Wahyu</span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {navigation.map((link) => {
            const isActive = link.href === "/work" && pathname.startsWith("/work");
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className="mono-label group relative py-2 text-[10px] text-paper-dim transition-colors duration-200 hover:text-paper"
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300 ease-out ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
          <TrackedLink
            href={consultationHref}
            target="_blank"
            rel="noreferrer"
            event="whatsapp_click"
            location="header"
            className="btn btn-primary !min-h-10 !px-5 !text-[13px]"
          >
            Konsultasi
          </TrackedLink>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <TrackedLink
            href={consultationHref}
            target="_blank"
            rel="noreferrer"
            event="whatsapp_click"
            location="header_mobile"
            className="btn btn-primary !min-h-10 !px-4 !text-[13px]"
          >
            Konsultasi
          </TrackedLink>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setOpenAt(isOpen ? null : pathname)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-line-strong text-paper transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navigasi mobile"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-void lg:hidden"
          >
            <div className="site-container flex flex-col py-3">
              {navigation.map((link, index) => (
                <Link
                  key={link.href}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex items-baseline gap-4 border-b border-line py-4 font-display text-[15px] font-medium tracking-tight text-paper"
                >
                  <span className="mono-label text-[10px] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </Link>
              ))}
              <TrackedLink
                href={consultationHref}
                target="_blank"
                rel="noreferrer"
                event="whatsapp_click"
                location="mobile_menu"
                onClick={closeMenu}
                className="btn btn-primary mt-4 w-full"
              >
                Konsultasi via WhatsApp
              </TrackedLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <ScrollProgress className="h-[2px]" />
    </header>
  );
}
