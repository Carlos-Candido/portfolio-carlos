import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ConfiguredLink } from "@/components/ui/configured-link";
import { PageTransition } from "@/components/ui/page-transition";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

describe("UI components", () => {
  it("renders configured links as anchors", () => {
    render(
      <ConfiguredLink className="link" href="https://example.com">
        Abrir
      </ConfiguredLink>,
    );
    expect(screen.getByRole("link", { name: "Abrir" })).toHaveAttribute(
      "href",
      "https://example.com",
    );
  });

  it("renders TODO links as explicitly disabled", () => {
    render(
      <ConfiguredLink className="link" href="TODO_REPLACE_LINK">
        GitHub
      </ConfiguredLink>,
    );
    expect(
      screen.getByRole("link", { name: /link ainda não configurado/i }),
    ).toHaveAttribute("aria-disabled", "true");
  });

  it("renders reveal and page transition content", () => {
    render(
      <PageTransition>
        <Reveal id="conteudo">Conteúdo animado</Reveal>
      </PageTransition>,
    );
    expect(screen.getByText("Conteúdo animado")).toBeInTheDocument();
    expect(screen.getByText("Conteúdo animado")).toHaveAttribute(
      "id",
      "conteudo",
    );
  });

  it("renders a semantic section heading", () => {
    render(
      <SectionHeading
        description="Descrição"
        eyebrow="01 · Seção"
        title="Título"
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Título", level: 2 }),
    ).toBeInTheDocument();
    expect(screen.getByText("Descrição")).toBeInTheDocument();
  });
});
