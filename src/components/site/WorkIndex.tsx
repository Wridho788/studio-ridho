"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects, type ProjectStatus } from "@/content/projects";
import ProjectCard from "./ProjectCard";

type FilterKey = "all" | ProjectStatus;

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "live", label: "Live" },
  { key: "delivered", label: "Selesai" },
  { key: "in-development", label: "Dalam pengerjaan" },
  { key: "prototype", label: "MVP" },
  { key: "under-review", label: "Perlu konfirmasi" },
];

export default function WorkIndex() {
  const [active, setActive] = useState<FilterKey>("all");
  const reduceMotion = useReducedMotion();

  const visible = useMemo(
    () => (active === "all" ? projects : projects.filter((project) => project.status === active)),
    [active],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-y border-line py-4">
        <span className="mono-label mr-2 text-[10px] text-paper-faint">Saring</span>
        {filters.map((filter) => {
          const count =
            filter.key === "all"
              ? projects.length
              : projects.filter((project) => project.status === filter.key).length;

          if (count === 0) return null;

          const isActive = active === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(filter.key)}
              className={`inline-flex items-center gap-2 rounded-[4px] border px-3.5 py-1.5 text-[13px] transition-colors duration-200 ${
                isActive
                  ? "border-accent bg-accent text-void"
                  : "border-line text-paper-dim hover:border-line-strong hover:text-paper"
              }`}
            >
              {filter.label}
              <span className={`mono-value text-[11px] ${isActive ? "text-void/70" : "text-paper-faint"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul
        layout={!reduceMotion}
        className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 xl:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
