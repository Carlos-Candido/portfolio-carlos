import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CaseStudyPage } from "@/components/projects/case-study-page";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { projects } from "@/data/projects";

describe("project components", () => {
  it("renders the SIGO CSS mockup used by the visual prototype", () => {
    const sigo = projects[0];
    render(<ProjectMockup label={sigo.shortName} visual={sigo.visual} />);
    expect(
      screen.getByRole("figure", {
        name: `Representação visual do projeto ${sigo.shortName}`,
      }),
    ).toBeInTheDocument();
  });

  it("renders a complete case study with verified project evidence", () => {
    const sigo = projects[0];
    render(<CaseStudyPage project={sigo} />);

    expect(
      screen.getByRole("link", { name: /pular para o conteúdo/i }),
    ).toHaveAttribute("href", "#conteudo-principal");
    expect(
      screen.getByRole("heading", { name: "SIGO", level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /responsabilidades visíveis/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/desenvolvimento backend, regras de negócio/i),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("img", { name: /SIGO/i })).toHaveLength(4);
  });
});
