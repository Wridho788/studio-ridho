import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import StatusBadge from "./StatusBadge";
import TrackedLink from "./TrackedLink";

/**
 * A project in the index.
 *
 * Published work shows the real screen. Work that is not cleared for
 * publication shows a typographic plate that says so, rather than a grey
 * placeholder pretending to be a screenshot.
 */
export default function ProjectCard({ project }: { project: Project }) {
  const hasImage = Boolean(project.cover) && project.published;

  return (
    <article className="group">
      <TrackedLink
        href={`/work/${project.slug}`}
        event="project_card_click"
        location="portfolio"
        item={project.slug}
        className="block focus-visible:outline-offset-[6px]"
      >
        <div
          className={`relative overflow-hidden rounded-[var(--radius-frame)] border border-line transition-colors duration-500 group-hover:border-accent/50 ${
            hasImage ? "bg-white" : "bg-surface"
          }`}
        >
          {hasImage && project.cover ? (
            <div className="relative aspect-[16/10]">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className={`object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] ${
                  project.cover.fit === "contain" ? "object-contain p-3" : ""
                }`}
              />
            </div>
          ) : (
            <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden p-5">
              <div
                aria-hidden="true"
                className="grid-lines-fine pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(70%_60%_at_30%_20%,#000,transparent_78%)]"
              />
              <div className="relative flex items-center justify-between gap-3">
                <span className="mono-label text-[10px] text-paper-faint">
                  {project.categoryLabel}
                </span>
                <StatusBadge status={project.status} label={project.statusLabel} />
              </div>
              <div className="relative">
                <p className="font-display text-[clamp(1.5rem,4vw,2.25rem)] font-semibold leading-none tracking-tight text-paper">
                  {project.name}
                </p>
                <p className="mono-label mt-3 text-[10px] text-paper-faint">
                  Tampilan belum tersedia untuk dipublikasikan
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="mono-label text-[10px] text-paper-faint">{project.year}</span>
            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-paper transition-colors duration-200 group-hover:text-accent">
              {project.name}
            </h3>
          </div>
          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-line text-paper-dim transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-void">
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>

        <p className="mt-3 max-w-md text-[14.5px] leading-6 text-paper-dim">{project.summary}</p>
      </TrackedLink>
    </article>
  );
}
