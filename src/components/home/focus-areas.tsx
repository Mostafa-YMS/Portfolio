import { Section } from "@/components/ui/section";
import { profile } from "@/content";

export function FocusAreas() {
  return (
    <Section title="What I build" description={profile.summary} band>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {profile.focusAreas.map((area) => (
          <li
            key={area}
            className="card flex items-center gap-4 p-5 leading-snug font-medium text-pretty"
          >
            <span aria-hidden="true" className="bg-accent h-8 w-1 shrink-0 rounded-full" />
            {area}
          </li>
        ))}
      </ul>
    </Section>
  );
}
