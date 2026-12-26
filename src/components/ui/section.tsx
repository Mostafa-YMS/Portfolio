import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Container } from "./container";

type SectionProps = {
  id?: string;
  title: string;
  description?: ReactNode;
  /** Lighter full-width background, used on alternate sections to separate them. */
  band?: boolean;
  children: ReactNode;
};

/** A titled page section: the one place that sets section rhythm and heading style. */
export function Section({ id, title, description, band = false, children }: SectionProps) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", band && "bg-canvas-subtle border-y")}>
      <Container>
        <header className="mb-10 sm:mb-12">
          <h2 className="text-heading text-balance">{title}</h2>
          {description ? (
            <p className="text-lede text-muted mt-4 max-w-3xl text-pretty">{description}</p>
          ) : null}
        </header>
        {children}
      </Container>
    </section>
  );
}
