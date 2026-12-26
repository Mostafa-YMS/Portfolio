import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag-list";
import { engineeringHighlights, type EngineeringHighlight } from "@/content";

export function HighlightsSection() {
  return (
    <Section
      id="highlights"
      title="Technical judgment in practice"
      description="Concrete examples of approaching complex problems with clear trade-offs."
      band
    >
      <div className="grid gap-6">
        {engineeringHighlights.map((highlight) => (
          <Highlight key={highlight.id} highlight={highlight} />
        ))}
      </div>
    </Section>
  );
}

function Highlight({ highlight }: { highlight: EngineeringHighlight }) {
  const { title, problem, approach, constraints, tradeoffs, outcome, technologies } = highlight;

  return (
    <article className="card overflow-hidden lg:grid lg:grid-cols-[1fr_2fr]">
      <header className="bg-surface-raised p-6 max-lg:border-b sm:p-8 lg:border-r">
        <h3 className="text-title text-balance">{title}</h3>
        <TagList items={technologies} label="Technologies" className="mt-5" />
      </header>
      <div className="p-6 sm:p-8">
        {/* The story reads first; the finer points sit below it as lists. */}
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          <Story term="Problem">{problem}</Story>
          <Story term="Approach">{approach}</Story>
          {outcome ? <Story term="Outcome">{outcome}</Story> : null}
        </dl>
        <div className="mt-7 grid gap-x-10 gap-y-6 border-t pt-6 text-sm sm:grid-cols-2">
          <Points title="Constraints" items={constraints} />
          <Points title="Trade-offs" items={tradeoffs} />
        </div>
      </div>
    </article>
  );
}

function Story({ term, children }: { term: string; children: string }) {
  return (
    <div>
      <dt className="text-accent-soft font-semibold">{term}</dt>
      <dd className="mt-2 text-pretty">{children}</dd>
    </div>
  );
}

function Points({ title, items }: { title: string; items: string[] | undefined }) {
  if (!items?.length) return null;

  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <ul className="text-muted marker:text-accent mt-2 list-disc space-y-2 pl-4">
        {items.map((item) => (
          <li key={item} className="text-pretty">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
