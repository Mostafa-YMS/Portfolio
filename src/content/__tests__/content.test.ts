import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import * as content from "..";

const { engineeringHighlights, experiences, projects, resumeMetadata, skillGroups, skills } =
  content;

describe("content", () => {
  it("contains no unfinished placeholders", () => {
    expect(JSON.stringify(content)).not.toContain("[PLACEHOLDER");
  });

  it("only publishes verified claims", () => {
    const claims = [
      ...projects,
      ...engineeringHighlights,
      ...projects.flatMap((project) => project.highlights ?? []),
      ...experiences.flatMap((experience) => experience.highlights),
    ];
    expect(claims.filter((claim) => !claim.verified)).toEqual([]);
  });

  it("gives every project a unique kebab-case slug", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("shows every skill in exactly one group", () => {
    const shown = skillGroups.flatMap(({ categories }) =>
      skills.filter((skill) => categories.includes(skill.category)).map((skill) => skill.name),
    );
    expect(shown.toSorted()).toEqual(skills.map((skill) => skill.name).toSorted());
  });

  it("points to a resume that exists", () => {
    expect(existsSync(join(process.cwd(), "public", resumeMetadata.filePath))).toBe(true);
  });
});
