import Image from "next/image";
import { ViewTransition } from "react";

import type { Project } from "@/content";
import { cn } from "@/lib/cn";

import { ProjectArt } from "./project-art";

type ProjectVisualProps = {
  project: Project;
  sizes: string;
  className?: string;
};

/** Shared by the home card and the case study, so one morphs into the other. */
export function ProjectVisual({ project, sizes, className }: ProjectVisualProps) {
  const cover = project.media?.[0];

  return (
    <ViewTransition name={`project-${project.slug}`} share="project-art" default="none">
      {cover ? (
        <div className={cn("relative aspect-video overflow-hidden", className)}>
          <Image src={cover.src} alt={cover.alt} fill sizes={sizes} className="object-cover" />
        </div>
      ) : (
        <ProjectArt category={project.category} className={className} />
      )}
    </ViewTransition>
  );
}
