import type { ProjectStatus } from "@/content/projects";

/**
 * Status readout.
 *
 * The square is the signal, the word is the backup. A filled square means the
 * thing is running in production; a hollow one means it is not. That mapping
 * is repeated everywhere a status appears, so it is learnable in one look.
 */
const shapes: Record<ProjectStatus, string> = {
  live: "bg-accent",
  delivered: "bg-accent/25 ring-1 ring-inset ring-accent/70",
  "in-development": "bg-accent/25",
  prototype: "bg-transparent ring-1 ring-inset ring-accent/40",
  "under-review": "bg-transparent ring-1 ring-inset ring-line-strong",
};

const tones: Record<ProjectStatus, string> = {
  live: "text-accent",
  delivered: "text-accent/90",
  "in-development": "text-paper-dim",
  prototype: "text-paper-dim",
  "under-review": "text-paper-faint",
};

export default function StatusBadge({
  status,
  label,
  className = "",
}: {
  status: ProjectStatus;
  label: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${tones[status]} ${className}`}>
      <span aria-hidden="true" className={`status-dot ${shapes[status]}`} />
      <span className="mono-label text-[10px]">{label}</span>
    </span>
  );
}
