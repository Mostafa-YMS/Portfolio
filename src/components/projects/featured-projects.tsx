import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";
import { getFeaturedProjects } from "@/lib/projects";

import { ProjectCard } from "./project-card";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();
  // Leading with one wide card also keeps an odd number of projects balanced.
  const hasLead = projects.length % 2 === 1;

  return (
    <Section
      id="projects"
      title="Featured work"
      description="Selected engineering work focused on production interfaces, complex workflows, and pragmatic AI integrations."
    >
      <ul className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => {
          const isLead = hasLead && index === 0;
          return (
            <li key={project.id} className={cn("reveal", isLead && "lg:col-span-2")}>
              <ProjectCard project={project} wide={isLead} />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
