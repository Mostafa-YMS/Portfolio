import Link from "next/link";

import { TagList } from "@/components/ui/tag-list";
import { categoryLabels, type Project } from "@/content";
import { cn } from "@/lib/cn";

import { ProjectVisual } from "./project-visual";

type ProjectCardProps = {
  project: Project;
  /** Lays artwork and text side by side on large screens. */
  wide?: boolean;
};

export function ProjectCard({ project, wide = false }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "card card-interactive flex h-full flex-col overflow-hidden",
        wide && "lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-center",
      )}
    >
      <ProjectVisual
        project={project}
        sizes={wide ? "(min-width: 64rem) 55vw, 100vw" : "(min-width: 64rem) 50vw, 100vw"}
      />
      <div className={cn("flex flex-1 flex-col p-6 sm:p-8", wide && "lg:p-12")}>
        <p className="text-subtle text-sm">
          {categoryLabels[project.category]}
          {project.confidential ? ", private work" : null}
        </p>
        <h3 className={cn("mt-2 text-balance", wide ? "text-heading" : "text-title")}>
          {/* The overlay makes the whole card clickable while keeping one link. */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <p className="text-muted mt-3 text-pretty">{project.shortDescription}</p>
        <TagList items={project.stack} label="Technologies" className="mt-6" />
      </div>
    </article>
  );
}
