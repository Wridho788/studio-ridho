import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { websiteConcepts } from "@/content/website-concepts";
import { SITE_URL } from "@/lib/site";

const lastModified = new Date("2026-11-15T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/work`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    ...projects.filter(({ published }) => published).map(({ slug }) => ({ url: `${SITE_URL}/work/${slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...websiteConcepts.map(({ slug }) => ({ url: `${SITE_URL}/website-concepts/${slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
