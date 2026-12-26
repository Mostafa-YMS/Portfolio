import type { Skill, SkillGroup } from "./types";

export const skills: Skill[] = [
  { name: "TypeScript", category: "languages", proficiency: "proficient", featured: true },
  { name: "JavaScript", category: "languages", proficiency: "proficient", featured: true },
  { name: "SQL", category: "backend-api", proficiency: "familiar", featured: true },
  { name: "React", category: "frameworks", proficiency: "proficient", featured: true },
  { name: "Next.js", category: "frameworks", proficiency: "proficient", featured: true },
  { name: "Node.js", category: "backend-api", proficiency: "familiar", featured: true },
  { name: "NestJS", category: "backend-api", proficiency: "familiar", featured: true },
  { name: "PostgreSQL", category: "backend-api", proficiency: "familiar", featured: false },
  {
    name: "Backend Fundamentals",
    category: "backend-api",
    proficiency: "familiar",
    featured: true,
  },
  { name: "REST API Design", category: "backend-api", proficiency: "familiar", featured: true },
  { name: "HTML/CSS", category: "ui", proficiency: "proficient", featured: true },
  { name: "Material UI (MUI)", category: "ui", proficiency: "proficient", featured: true },
  { name: "Tailwind CSS", category: "ui", proficiency: "proficient", featured: true },
  { name: "HeroUI", category: "ui", proficiency: "familiar", featured: false },
  { name: "Reusable Component Systems", category: "ui", proficiency: "proficient", featured: true },
  { name: "React Query", category: "state-data", proficiency: "proficient", featured: true },
  { name: "Zustand", category: "state-data", proficiency: "proficient", featured: true },
  {
    name: "Application State Management",
    category: "state-data",
    proficiency: "proficient",
    featured: true,
  },
  {
    name: "REST API Integration",
    category: "state-data",
    proficiency: "proficient",
    featured: true,
  },
  {
    name: "Authentication Flows",
    category: "auth-i18n",
    proficiency: "proficient",
    featured: true,
  },
  { name: "next-intl", category: "auth-i18n", proficiency: "proficient", featured: true },
  { name: "RTL/LTR Layouts", category: "auth-i18n", proficiency: "proficient", featured: true },
  { name: "AI Product Interfaces", category: "ai", proficiency: "proficient", featured: true },
  { name: "Streaming Chat Interfaces", category: "ai", proficiency: "proficient", featured: true },
  {
    name: "React Hook Form",
    category: "forms-interactions",
    proficiency: "proficient",
    featured: true,
  },
  {
    name: "Yup Validation",
    category: "forms-interactions",
    proficiency: "proficient",
    featured: true,
  },
  {
    name: "Dynamic Forms and Fields",
    category: "forms-interactions",
    proficiency: "proficient",
    featured: true,
  },
  {
    name: "Drag-and-Drop Interfaces",
    category: "forms-interactions",
    proficiency: "proficient",
    featured: true,
  },
  {
    name: "Interactive Editor Workflows",
    category: "forms-interactions",
    proficiency: "proficient",
    featured: true,
  },
  { name: "Stencil", category: "tooling", proficiency: "familiar", featured: false },
  { name: "Lerna", category: "tooling", proficiency: "familiar", featured: false },
  { name: "Git", category: "tooling", proficiency: "proficient", featured: false },
];

/** Display order and copy for the skills section. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Languages and frameworks",
    description: "Languages and production frameworks I rely on daily.",
    categories: ["languages", "frameworks"],
  },
  {
    title: "UI engineering and design systems",
    description: "Reusable components, styling, and design system patterns.",
    categories: ["ui"],
  },
  {
    title: "State management and data fetching",
    description: "Client-side state, server data, and API consumption in frontend applications.",
    categories: ["state-data"],
  },
  {
    title: "Backend and API fundamentals",
    description:
      "Practical full-stack experience with backend maintenance, Node.js, and data fundamentals.",
    categories: ["backend-api"],
  },
  {
    title: "Forms and interactions",
    description: "Complex forms, dynamic fields, and interactive workflows.",
    categories: ["forms-interactions"],
  },
  {
    title: "AI product interfaces",
    description: "Pragmatic features for AI-powered products.",
    categories: ["ai"],
  },
  {
    title: "Authentication and localization",
    description: "Sign-in flows, multilingual interfaces, and RTL layouts.",
    categories: ["auth-i18n"],
  },
  {
    title: "Development tools",
    description: "Everyday tooling that supports reliable delivery.",
    categories: ["tooling"],
  },
];
