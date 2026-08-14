import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { withBasePath } from "@/lib/site";

describe("layout components", () => {
  it("opens and closes the accessible mobile navigation", () => {
    render(<Header resumeAvailable={false} />);

    const menuButton = screen.getByRole("button", { name: "Abrir menu" });
    fireEvent.click(menuButton);
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    fireEvent.click(screen.getByRole("button", { name: "Fechar menu" }));
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("offers the resume only when the file exists", () => {
    const { rerender } = render(<Header resumeAvailable={false} />);
    expect(screen.queryAllByText("Baixar currículo")[0]).toHaveAttribute(
      "aria-disabled",
      "true",
    );

    rerender(<Header resumeAvailable />);
    expect(
      screen.getAllByRole("link", { name: /baixar currículo/i })[0],
    ).toHaveAttribute(
      "href",
      withBasePath("/documents/curriculo-carlos-candido.pdf"),
    );
  });

  it("renders footer identity and a back-to-top link", () => {
    render(<Footer />);
    expect(
      screen.getByText(/Carlos Alberto Ferreira Cândido/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /voltar ao topo/i }),
    ).toHaveAttribute("href", "#inicio");
  });
});
