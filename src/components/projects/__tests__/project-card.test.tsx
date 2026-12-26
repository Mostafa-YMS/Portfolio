import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { Project } from "@/content";

import { ProjectCard } from "../project-card";

const project: Project = {
  id: "test-1",
  slug: "test-project",
  title: "Test Project",
  shortDescription: "A test project description",
  category: "web-app",
  stack: ["React", "TypeScript"],
  links: [],
  featured: true,
  confidential: false,
  verified: true,
};

describe("ProjectCard", () => {
  it("links its title to the case study", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("heading", { name: "Test Project" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Test Project" })).toHaveAttribute(
      "href",
      "/projects/test-project",
    );
  });

  it("shows the category and stack", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByText("Web app")).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Technologies" })).toHaveTextContent("ReactTypeScript");
  });

  it("marks confidential work as private", () => {
    render(<ProjectCard project={{ ...project, confidential: true }} />);

    expect(screen.getByText("Web app, private work")).toBeInTheDocument();
  });
});
