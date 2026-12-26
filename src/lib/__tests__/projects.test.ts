import { describe, expect, it } from "vitest";

import { projects, type Project } from "@/content";

import { getProjectBySlug, getPublicLinks, getRelatedProjects, isIndexable } from "../projects";

const [first] = projects as [Project, ...Project[]];
const links: Project["links"] = [{ type: "repo", href: "https://example.com/repo" }];

describe("project helpers", () => {
  it("finds a project by slug", () => {
    expect(getProjectBySlug(first.slug)).toBe(first);
    expect(getProjectBySlug("non-existent-slug-xyz")).toBeUndefined();
  });

  it("excludes the current project from related projects", () => {
    expect(getRelatedProjects(first)).not.toContain(first);
  });

  it("keeps confidential and unverified projects out of search engines", () => {
    expect(isIndexable({ ...first, confidential: true, verified: true })).toBe(false);
    expect(isIndexable({ ...first, confidential: false, verified: false })).toBe(false);
    expect(isIndexable({ ...first, confidential: false, verified: true })).toBe(true);
  });

  it("never exposes links for confidential projects", () => {
    expect(getPublicLinks({ ...first, confidential: true, links })).toEqual([]);
    expect(getPublicLinks({ ...first, confidential: false, links })).toEqual(links);
  });
});
