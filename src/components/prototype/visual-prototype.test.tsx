import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { VisualPrototype } from "@/components/prototype/visual-prototype";

describe("visual prototype", () => {
  it("presents the approved commercial positioning and verified SIGO case", () => {
    render(<VisualPrototype />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /desenvolvo sistemas web que organizam operações/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: /conversar com Carlos Cândido sobre um projeto/i,
      }),
    ).toHaveAttribute("href", "https://wa.me/5517991391284");
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /gestão de oficina conectada ao histórico/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/papel de Carlos/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /ver backend no GitHub/i }),
    ).toHaveAttribute("href", "https://github.com/PI-SIGO/SIGO-BackEnd");
  });
});
