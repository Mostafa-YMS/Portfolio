import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag-list";
import { skillGroups, skills } from "@/content";

export function SkillsSection() {
  return (
    <Section
      id="skills"
      title="Technical skills"
      description="Focused on frontend engineering for production web applications, with practical full-stack experience in backend maintenance and API-connected SaaS products."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map(({ title, description, categories }) => {
          const names = skills
            .filter((skill) => categories.includes(skill.category))
            .map((skill) => skill.name);

          return (
            <div key={title} className="card p-6 sm:p-8">
              <h3 className="text-title">{title}</h3>
              <p className="text-muted mt-1.5 text-pretty">{description}</p>
              <TagList items={names} label={title} className="mt-5" />
            </div>
          );
        })}
      </div>
    </Section>
  );
}
