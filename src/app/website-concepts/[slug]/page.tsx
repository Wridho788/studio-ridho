import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { websiteConcepts } from "@/content/website-concepts";
import ConceptDetails from "@/components/site/ConceptDetails";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return websiteConcepts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const concept = websiteConcepts.find((item) => item.slug === slug);
  if (!concept) return {};
  return {
    title: `${concept.title} | Website Concept`,
    description: concept.summary,
    alternates: { canonical: `/website-concepts/${concept.slug}` },
    openGraph: { images: [{ url: "/og-studio-ridho.png", width: 1200, height: 630, alt: `Website concept Studio Ridho — ${concept.title}` }] },
  };
}

export default async function WebsiteConceptPage({ params }: PageProps) {
  const { slug } = await params;
  const concept = websiteConcepts.find((item) => item.slug === slug);
  if (!concept) notFound();

  return (
    <>
      <SiteHeader />
      <main><ConceptDetails concept={concept} /></main>
      <SiteFooter />
    </>
  );
}
