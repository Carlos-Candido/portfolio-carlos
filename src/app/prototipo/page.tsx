import type { Metadata } from "next";

import { VisualPrototype } from "@/components/prototype/visual-prototype";

export const metadata: Metadata = {
  title: "Protótipo visual — Fase 2",
  description:
    "Protótipo de direção visual para o portfólio profissional de Carlos Cândido.",
  robots: {
    follow: false,
    index: false,
  },
};

export default function PrototypePage() {
  return <VisualPrototype />;
}
