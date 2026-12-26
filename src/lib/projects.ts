import { projects, type Project } from "@/content";

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getRelatedProjects(current: Project, limit = 3): Project[] {
  return projects.filter((project) => project.id !== current.id).slice(0, limit);
}

/** Confidential or unverified work stays reachable by link but out of search engines. */
export function isIndexable(project: Project): boolean {
  return !project.confidential && project.verified;
}

/** Demo and repository links, never exposed for confidential work. */
export function getPublicLinks(project: Project): Project["links"] {
  return project.confidential ? [] : project.links;
}
