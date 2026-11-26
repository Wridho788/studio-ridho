import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  className?: string;
};

/**
 * Section header used across the site.
 *
 * A left rail carries the index and the section name in mono, joined by a
 * hairline, so the page reads as one continuous document with numbered
 * sections rather than a stack of unrelated blocks. The rail is decorative
 * markup only - it carries no information the heading does not.
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  aside,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div className="grid gap-7 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10 lg:gap-14">
        <div className="flex items-center gap-4 md:block">
          <span className="mono-label text-[10px] text-accent">{index}</span>
          <span
            aria-hidden="true"
            className="hidden h-px w-8 bg-line-strong md:mt-3 md:block"
          />
          <span className="mono-label text-[10px] text-paper-faint md:mt-3 md:block">
            {eyebrow}
          </span>
        </div>

        <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
          <div className="max-w-2xl">
            <h2 className="text-display-sm">{title}</h2>
            {description && (
              <p className="prose-body mt-5 max-w-prose">{description}</p>
            )}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
      </div>

      <div aria-hidden="true" className="ticks mt-10" />
    </div>
  );
}
