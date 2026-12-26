import type { Experience, Profile, ProjectCategory } from "./types";

export const categoryLabels: Record<ProjectCategory, string> = {
  "web-app": "Web app",
  ai: "AI product",
  editor: "Editor",
  "design-system": "Design system",
  internal: "Internal tool",
  other: "Project",
};

export const availabilityLabels: Record<NonNullable<Profile["availability"]>, string | null> = {
  open: "Open to opportunities",
  "full-time": "Available full-time",
  contract: "Available for contract",
  freelance: "Available for freelance",
  unavailable: null,
};

export const locationTypeLabels: Record<NonNullable<Experience["locationType"]>, string> = {
  remote: "Remote",
  hybrid: "Hybrid",
  onsite: "On-site",
};
