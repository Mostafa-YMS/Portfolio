import type { Metadata } from "next";

import { ProjectArt } from "@/components/projects/project-art";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag-list";
import { categoryLabels, type ProjectCategory } from "@/content";

export const metadata: Metadata = {
  title: "Design system",
  description: "Component and token showcase for the portfolio design system.",
  alternates: { canonical: "/design-system" },
  robots: { index: false, follow: false },
};

const palette = [
  "canvas",
  "canvas-subtle",
  "surface",
  "surface-raised",
  "ink",
  "muted",
  "subtle",
  "line",
  "line-strong",
  "accent",
  "accent-soft",
  "accent-deep",
  "accent-ink",
];

const typeScale = [
  { name: "text-display", className: "text-display" },
  { name: "text-heading", className: "text-heading" },
  { name: "text-title", className: "text-title" },
  { name: "text-lede", className: "text-lede" },
  { name: "text-base", className: "text-base" },
  { name: "text-sm", className: "text-sm" },
];

const artCategories: ProjectCategory[] = ["editor", "ai", "web-app", "internal"];

export default function DesignSystemPage() {
  return (
    <>
      <Container className="pt-16 sm:pt-24">
        <h1 className="text-display">Design system</h1>
        <p className="text-lede text-muted mt-6 max-w-2xl">
          The tokens and primitives this site is built from.
        </p>
      </Container>

      <Section title="Color">
        <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {palette.map((name) => (
            <li key={name} className="card overflow-hidden">
              <div className="h-20" style={{ backgroundColor: `var(--${name})` }} />
              <p className="border-t px-4 py-3 text-sm">{name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Type">
        <ul>
          {typeScale.map(({ name, className }) => (
            <li key={name} className="grid gap-2 border-t py-6 sm:grid-cols-[10rem_1fr]">
              <span className="text-subtle text-sm">{name}</span>
              <span className={className}>Build with intent</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Components">
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button>Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="sm">Small</Button>
          <Button disabled>Disabled</Button>
        </div>
        <TagList items={["React", "Next.js", "TypeScript"]} label="Example tags" className="mt-8" />
      </Section>

      <Section title="Project artwork">
        <ul className="grid gap-6 sm:grid-cols-2">
          {artCategories.map((category) => (
            <li key={category}>
              <ProjectArt category={category} className="card" />
              <p className="text-muted mt-3 text-sm">{categoryLabels[category]}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
