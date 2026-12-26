import type { MetadataRoute } from "next";

import { projects } from "@/content";
import { isIndexable } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl.origin, changeFrequency: "monthly", priority: 1 },
    ...projects.filter(isIndexable).map((project) => ({
      url: `${siteUrl.origin}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
