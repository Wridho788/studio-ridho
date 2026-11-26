import type { WebsiteConcept } from "@/content/website-concepts";
import { ArrowUpRight } from "lucide-react";
import ConceptArtwork from "./ConceptArtwork";
import TrackedLink from "./TrackedLink";

export default function ConceptCard({ concept }: { concept: WebsiteConcept }) {
  return (
    <article className="group overflow-hidden rounded-[var(--radius-frame)] border border-line bg-surface transition-colors duration-400 ease-out hover:border-accent/50">
      <TrackedLink
        href={`/website-concepts/${concept.slug}`}
        event="concept_preview_click"
        location="website_concepts"
        item={concept.slug}
        className="block focus-visible:outline-offset-[-3px]"
      >
        <ConceptArtwork concept={concept} />
        <div className="flex items-start justify-between gap-4 border-t border-line p-5 md:p-6">
          <div>
            <span className="mono-label text-[10px] text-paper-faint">{concept.industry}</span>
            <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-paper">
              {concept.title}
            </h3>
          </div>
          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-line text-paper-dim transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-void">
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </TrackedLink>
    </article>
  );
}
