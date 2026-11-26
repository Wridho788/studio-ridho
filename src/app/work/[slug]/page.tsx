import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import ProjectDetails from "@/components/site/ProjectDetails";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} | Portfolio`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    robots: { index: project.published, follow: true },
    openGraph: {
      images: [
        {
          url: "/og-studio-ridho.png",
          width: 1200,
          height: 630,
          alt: `Portfolio Studio Ridho — ${project.name}`,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <SiteHeader />
      <main>
        <ProjectDetails project={project} next={next} />
      </main>
      <SiteFooter />
    </>
  );
}
