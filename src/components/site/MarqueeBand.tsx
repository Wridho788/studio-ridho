"use client";

import { marqueeItems } from "@/content/site";
import { Marquee } from "./motion";

/**
 * A full-bleed strip of the disciplines, running between sections.
 *
 * It exists to break the rhythm of stacked sections and to state plainly what
 * the studio has actually built. The words are disciplines, not adjectives.
 */
export default function MarqueeBand() {
  return (
    <div className="border-y border-line bg-deck py-4">
      <Marquee items={marqueeItems} />
    </div>
  );
}
