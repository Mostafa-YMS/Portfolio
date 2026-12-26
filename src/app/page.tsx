import { ContactSection } from "@/components/contact/contact-section";
import { ExperienceSection } from "@/components/experience/experience-section";
import { HighlightsSection } from "@/components/highlights/highlights-section";
import { FocusAreas } from "@/components/home/focus-areas";
import { Hero } from "@/components/home/hero";
import { FeaturedProjects } from "@/components/projects/featured-projects";
import { SkillsSection } from "@/components/skills/skills-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FocusAreas />
      <FeaturedProjects />
      <ExperienceSection />
      <SkillsSection />
      <HighlightsSection />
      <ContactSection />
    </>
  );
}
