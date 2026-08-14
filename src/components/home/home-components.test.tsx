import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Hero } from "@/components/home/hero";
import { PortfolioPage } from "@/components/home/portfolio-page";

describe("home components", () => {
  it("renders the hero with the supplied positioning and a neutral photo fallback", () => {
    render(<Hero photoAvailable={false} />);
    expect(
      screen.getByRole("heading", {
        name: /transformo problemas reais/i,
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(/espaço reservado para o retrato/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/developer.ts/i)).toBeInTheDocument();
  });

  it("renders every required home section and the real projects", () => {
    render(<PortfolioPage photoAvailable resumeAvailable />);
    expect(
      screen.getByRole("heading", {
        name: /projetos que começam no problema/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "SIGO" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Hospix" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Civitas" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /vamos transformar uma ideia em software/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: /falar com Carlos Cândido pelo WhatsApp/i,
      }),
    ).toHaveAttribute("href", "https://wa.me/5517991391284");
    expect(
      screen.getByRole("img", {
        name: /retrato profissional de Carlos Cândido/i,
      }),
    ).toBeInTheDocument();
  });
});
