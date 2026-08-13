import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found section-shell">
      <p className="eyebrow">404 · Página não encontrada</p>
      <h1>Este caminho não leva a nenhum projeto.</h1>
      <p>Volte ao portfólio para explorar os cases disponíveis.</p>
      <Link className="button button-primary" href="/">
        <ArrowLeft aria-hidden="true" size={17} />
        Voltar ao início
      </Link>
    </main>
  );
}
