import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag-list";
import { experiences, locationTypeLabels, type Experience } from "@/content";
import { formatDateRange } from "@/lib/format";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      band
      title="Professional experience"
      description="Production engineering work focused on modernizing applications, building reusable systems, and delivering complex, accessible interfaces."
    >
      <div className="relative pl-7 sm:pl-10">
        <div aria-hidden="true" className="bg-line absolute inset-y-2 left-[5px] w-0.5">
          <div className="timeline-progress bg-accent h-full" />
        </div>
        <ol className="flex flex-col gap-16">
          {experiences.map((experience) => (
            <ExperienceItem key={experience.id} experience={experience} />
          ))}
        </ol>
      </div>
    </Section>
  );
}

function ExperienceItem({ experience }: { experience: Experience }) {
  const { role, company, summary, highlights, technologies, location, locationType } = experience;
  const place = [locationType && locationTypeLabels[locationType], location]
    .filter(Boolean)
    .join(", ");

  return (
    <li className="relative grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <span
        aria-hidden="true"
        className="border-accent bg-canvas-subtle absolute top-2 -left-7 size-3 rounded-full border-2 sm:-left-10"
      />
      <div>
        <h3 className="text-title">{role}</h3>
        <p className="text-accent-soft mt-1 text-lg">{company}</p>
        <p className="mt-3 text-sm font-medium">{formatDateRange(experience)}</p>
        {place ? <p className="text-subtle mt-1 text-sm">{place}</p> : null}
      </div>
      <div className="card p-6 sm:p-8">
        {summary ? <p className="text-lede text-pretty">{summary}</p> : null}
        <ul className="text-muted marker:text-accent mt-5 list-disc space-y-3 pl-5">
          {highlights.map(({ text }) => (
            <li key={text} className="text-pretty">
              {text}
            </li>
          ))}
        </ul>
        {technologies?.length ? (
          <TagList items={technologies} label="Technologies" className="mt-6" />
        ) : null}
      </div>
    </li>
  );
}
