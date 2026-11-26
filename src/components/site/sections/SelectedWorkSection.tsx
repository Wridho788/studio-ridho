"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, type Project } from "@/content/projects";
import { Reveal } from "../motion";
import SectionHeading from "../SectionHeading";
import StatusBadge from "../StatusBadge";
import TrackedLink from "../TrackedLink";

/**
 * One project, given room to be its own piece.
 *
 * The layout alternates left and right down the section, so the eye moves
 * instead of scanning a grid of equal boxes. Every project gets the same
 * structure - meta, name, what it does, what was built, a way in - because the
 * point is that the work is genuinely different from one to the next, not that
 * the cards differ.
 */
function FeaturedProject({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const flipped = index % 2 === 1;

  return (
    <Reveal className="border-t border-line py-14 first:border-t-0 first:pt-0 lg:py-20">
      <article
        className={`grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 ${
          flipped ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="mono-label text-[10px] text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="mono-label text-[10px] text-paper-faint">
              {project.categoryLabel}
            </span>
            <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
            <span className="mono-label text-[10px] text-paper-faint">{project.year}</span>
          </div>

          <h3 className="mt-6 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-paper">
            {project.name}
          </h3>

          <p className="mt-3 mono-label text-[10px] text-paper-faint">{project.role}</p>

          <p className="prose-body mt-6 max-w-lg">{project.summary}</p>

          <ul className="mt-7 space-y-2.5">
            {project.built.slice(0, 3).map((item) => (
              <li key={item} className="flex gap-3.5 text-[14.5px] leading-6 text-paper-dim">
                <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {project.scopeNote && (
            <p className="mt-6 max-w-lg border-l border-line pl-4 text-[13px] leading-6 text-paper-faint">
              {project.scopeNote}
            </p>
          )}

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <TrackedLink
              href={`/work/${project.slug}`}
              event="project_card_click"
              location="selected_work"
              item={project.slug}
              className="btn btn-primary group"
            >
              Buka case study
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </TrackedLink>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline text-[14px]"
              >
                Kunjungi langsung
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>

        <div className="relative">
          <div className="plate brackets overflow-hidden p-2.5 shadow-plate md:p-3">
            {project.cover && (
              <>
                <div className="flex items-center justify-between border-b border-line px-2.5 pb-2.5 pt-1">
                  <span className="mono-label text-[9px] text-paper-faint">
                    {project.cover.caption}
                  </span>
                  <StatusBadge status={project.status} label={project.statusLabel} />
                </div>
                <div
                  className={`relative mt-2.5 overflow-hidden rounded-[8px] bg-white ${
                    project.cover.fit === "contain" ? "p-3" : ""
                  }`}
                >
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={1440}
                    height={900}
                    sizes="(max-width: 1024px) 92vw, 46vw"
                    className={`w-full ${
                      project.cover.fit === "contain" ? "object-contain" : "object-cover"
                    }`}
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function SelectedWorkSection() {
  return (
    <section id="work" className="section-space scroll-mt-24 border-y border-line bg-deck">
      <div className="site-container">
        <SectionHeading
          index="02"
          eyebrow="Portfolio"
          title="Karya yang dikerjakan, bukan mockup."
          description="Empat project di bawah ini boleh ditampilkan lengkap: nama, layar, dan apa yang dikerjakan. Sisanya tercatat di /work dengan status dan batas kontribusinya — ada yang masih dalam pengerjaan, ada yang menunggu izin."
          aside={
            <Link href="/work" className="link-underline text-[14px]">
              Semua project
              <ArrowUpRight size={15} />
            </Link>
          }
        />

        <div className="mt-14">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.slug} project={project} index={index} />
          ))}
        </div>

        <Reveal className="mt-2 border-t border-line pt-8">
          <p className="max-w-3xl text-[13px] leading-6 text-paper-faint">
            Sebagian project belum boleh dipublikasikan lengkap karena nama, logo, atau
            screenshot-nya masih menunggu izin. Halaman detail menjelaskan status dan
            batas kontribusinya secara terbuka.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
