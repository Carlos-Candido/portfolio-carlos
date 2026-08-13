import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CaseStudyPage } from "@/components/projects/case-study-page";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { projects } from "@/data/projects";

describe("project components", () => {
  it.each(projects)("renders the $shortName CSS mockup", (project) => {
    render(<ProjectMockup label={project.shortName} visual={project.visual} />);
    expect(screen.getByRole("figure", { name: `Representação visual do projeto ${project.shortName}` })).toBeInTheDocument();
  });

  it("renders a complete case study without inventing future steps", () => {
    const sigo = projects[0];
    render(<CaseStudyPage project={sigo} />);

    expect(screen.getByRole("heading", { name: "SIGO", level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /responsabilidades visíveis/i })).toBeInTheDocument();
    expect(screen.getByText(/próximos passos serão documentados/i)).toBeInTheDocument();
  });
});
