import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag-list";
import { categoryLabels, type Project } from "@/content";
import { getPublicLinks, getRelatedProjects } from "@/lib/projects";

import { ProjectCard } from "./project-card";
import { ProjectVisual } from "./project-visual";

const linkLabels = { demo: "Live demo", repo: "Source code" } as const;

export function CaseStudy({ project }: { project: Project }) {
  // The first image is already used as the cover.
  const screenshots = project.media?.slice(1) ?? [];

  return (
    <article className="pt-10 pb-8 sm:pt-14">
      <Container>
        <CaseStudyHeader project={project} />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_20rem] lg:gap-20">
          <div className="flex max-w-3xl flex-col gap-12">
            <TextBlock title="Overview">{project.longDescription}</TextBlock>
            <TextBlock title="Challenge">{project.challenge}</TextBlock>
            <TextBlock title="Approach">{project.approach}</TextBlock>
            {project.highlights?.length ? (
              <section>
                <h2 className="text-title">What I contributed</h2>
                <ul className="card divide-line mt-5 divide-y">
                  {project.highlights.map(({ text }) => (
                    <li key={text} className="px-6 py-4 text-pretty">
                      {text}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <TextBlock title="What I learned">{project.learnings}</TextBlock>
          </div>

          <CaseStudyDetails project={project} />
        </div>

        {screenshots.length > 0 ? (
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {screenshots.map((media) => (
              <Image
                key={media.src}
                src={media.src}
                alt={media.alt}
                width={media.width ?? 1200}
                height={media.height ?? 800}
                sizes="(min-width: 40rem) 50vw, 100vw"
                className="card"
              />
            ))}
          </div>
        ) : null}
      </Container>
    </article>
  );
}

function CaseStudyHeader({ project }: { project: Project }) {
  return (
    <header>
      <Link href="/#projects" className="text-muted hover:text-ink text-link text-sm">
        All projects
      </Link>
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tighter text-balance sm:text-5xl xl:text-6xl">
            {project.title}
          </h1>
          <p className="text-lede text-muted mt-6 max-w-xl text-pretty">
            {project.shortDescription}
          </p>
        </div>
        <ProjectVisual
          project={project}
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="card overflow-hidden"
        />
      </div>
    </header>
  );
}

function TextBlock({ title, children }: { title: string; children: ReactNode }) {
  if (!children) return null;

  return (
    <section>
      <h2 className="text-title">{title}</h2>
      <p className="text-lede text-muted mt-4 text-pretty">{children}</p>
    </section>
  );
}

function CaseStudyDetails({ project }: { project: Project }) {
  const facts = [
    { label: "Role", value: project.role },
    { label: "Team", value: project.team },
    { label: "Year", value: project.year },
    { label: "Type", value: categoryLabels[project.category] },
    { label: "Access", value: project.confidential ? "Proprietary, not public" : undefined },
  ].filter((fact) => fact.value !== undefined);
  const links = getPublicLinks(project);

  return (
    <aside aria-label="Project details" className="card self-start p-6 lg:sticky lg:top-24">
      <dl className="text-sm">
        {facts.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-6 border-b py-3 first:pt-0">
            <dt className="text-subtle">{label}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <TagList items={project.stack} label="Technologies" className="pt-5" />
      {links.length > 0 ? (
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map(({ type, href, label }) => (
            <Button key={href} asChild size="sm">
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label ?? linkLabels[type]}
              </a>
            </Button>
          ))}
        </div>
      ) : null}
    </aside>
  );
}

export function RelatedProjects({ current }: { current: Project }) {
  const related = getRelatedProjects(current);
  if (related.length === 0) return null;

  return (
    <Section title="More projects">
      <ul className="grid gap-6 lg:grid-cols-3">
        {related.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
