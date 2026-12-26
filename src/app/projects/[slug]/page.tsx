import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudy, RelatedProjects } from "@/components/projects/case-study";
import { projects } from "@/content";
import { getProjectBySlug, isIndexable } from "@/lib/projects";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

/** Unknown slugs return a real 404 instead of rendering on demand. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const project = getProjectBySlug((await params).slug);
  if (!project) return {};

  const { title, shortDescription: description, slug } = project;
  const url = `/projects/${slug}`;
  const indexable = isIndexable(project);

  return {
    title,
    description,
    alternates: { canonical: url },
    // Setting openGraph replaces the parent's, including its generated image.
    openGraph: { type: "article", title, description, url, images: "/opengraph-image" },
    robots: { index: indexable, follow: indexable },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();

  return (
    <>
      <CaseStudy project={project} />
      <RelatedProjects current={project} />
    </>
  );
}
