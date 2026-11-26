import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "./motion";
import StatusBadge from "./StatusBadge";
import TrackedLink from "./TrackedLink";

/**
 * A single case study.
 *
 * The shape is deliberately the same for every project - meta, problem, what
 * was built, screens, what is still hidden - so that the differences between
 * the projects carry the weight, not the layout.
 */
export default function ProjectDetails({
  project,
  next,
}: {
  project: Project;
  next?: Project;
}) {
  return (
    <>
      <section className="border-b border-line">
        <div className="site-container py-14 md:py-20">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-display text-[13px] font-medium text-paper-dim transition-colors duration-200 hover:text-paper"
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 ease-out group-hover:-translate-x-1"
            />
            Portfolio
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
            <div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="mono-label text-[10px] text-accent">
                  {project.categoryLabel}
                </span>
                <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
                <span className="mono-label text-[10px] text-paper-faint">{project.year}</span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.2rem,5vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-paper">
                {project.name}
              </h1>

              <p className="prose-body mt-6 max-w-xl">{project.summary}</p>
            </div>

            <div>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-line bg-line">
                {[
                  ["Klien", project.client],
                  ["Peran", project.role],
                  ["Tahun", project.year],
                  ["Status", project.statusLabel],
                ].map(([label, value]) => (
                  <div key={label} className="bg-void p-4">
                    <dt className="mono-label text-[9px] text-paper-faint">{label}</dt>
                    <dd className="mt-2.5 font-display text-[14px] font-medium leading-snug tracking-tight text-paper">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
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
                <TrackedLink
                  href={createWhatsAppUrl(
                    `Halo Ridho, saya ingin mendiskusikan proyek seperti ${project.name}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  event="whatsapp_click"
                  location="project_detail"
                  item={project.slug}
                  className="link-underline text-[14px]"
                >
                  Diskusikan proyek serupa
                  <ArrowUpRight size={15} />
                </TrackedLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {project.cover && (
        <section className="border-b border-line bg-deck">
          <div className="site-container py-10 md:py-14">
            <div className="plate brackets overflow-hidden p-2.5 shadow-plate md:p-3">
              <div className="flex items-center justify-between border-b border-line px-2.5 pb-2.5 pt-1">
                <span className="mono-label text-[9px] text-paper-faint">
                  {project.cover.caption}
                </span>
                <StatusBadge status={project.status} label={project.statusLabel} />
              </div>
              <div
                className={`relative mt-2.5 overflow-hidden rounded-[8px] bg-white ${
                  project.cover.fit === "contain" ? "p-4" : ""
                }`}
              >
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  width={1440}
                  height={900}
                  priority
                  sizes="(max-width: 1280px) 94vw, 1240px"
                  className={`w-full ${
                    project.cover.fit === "contain" ? "object-contain" : "object-cover"
                  }`}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section-space">
        <div className="site-container grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <Reveal>
            <h2 className="mono-label text-[10px] text-accent">Tujuan</h2>
            <p className="mt-5 font-display text-[19px] leading-8 tracking-tight text-paper">
              {project.objective}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mono-label text-[10px] text-accent">Yang dibangun</h2>
            <ol className="mt-5 border-t border-line">
              {project.built.map((item, index) => (
                <li
                  key={item}
                  className="flex gap-5 border-b border-line py-5 text-[15px] leading-7 text-paper-dim"
                >
                  <span className="mono-label shrink-0 pt-1.5 text-[10px] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {project.shots.length > 1 && (
          <div className="site-container mt-4">
            <div className="grid gap-8 lg:grid-cols-2">
              {project.shots.slice(1).map((shot, index) => (
                <Reveal key={shot.src} delay={index * 0.08}>
                  <figure className="plate overflow-hidden p-2.5">
                    <div
                      className={`relative overflow-hidden rounded-[8px] bg-white ${
                        shot.fit === "contain" ? "p-4" : ""
                      }`}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={1440}
                        height={900}
                        sizes="(max-width: 1024px) 92vw, 46vw"
                        className={`w-full ${
                          shot.fit === "contain" ? "object-contain" : "object-cover"
                        }`}
                      />
                    </div>
                    <figcaption className="mono-label px-1.5 pt-3.5 text-[9px] text-paper-faint">
                      {shot.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {project.scopeNote && (
          <Reveal className="site-container mt-14">
            <p className="max-w-3xl border-l-2 border-accent pl-5 text-[13.5px] leading-7 text-paper-faint">
              {project.scopeNote}
            </p>
          </Reveal>
        )}
      </section>

      {next && (
        <section className="border-t border-line bg-deck">
          <div className="site-container py-14 md:py-16">
            <Link href={`/work/${next.slug}`} className="group block">
              <span className="mono-label text-[10px] text-paper-faint">Project berikutnya</span>
              <span className="mt-4 flex items-center justify-between gap-6">
                <span className="font-display text-[clamp(1.6rem,4vw,2.6rem)] font-semibold leading-none tracking-[-0.035em] text-paper transition-colors duration-300 group-hover:text-accent">
                  {next.name}
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-line text-paper-dim transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-void">
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </span>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
