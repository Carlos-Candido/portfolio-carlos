import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Github,
  MessageCircle,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { ConfiguredLink } from "@/components/ui/configured-link";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/site";
import type { Project } from "@/types/portfolio";

type CaseStudyPageProps = Readonly<{
  project: Project;
}>;

export const CaseStudyPage = ({ project }: CaseStudyPageProps) => (
  <>
    <header className="case-header">
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>
      <div className="section-shell case-nav">
        <Link
          aria-label="Voltar para o portfólio"
          className="brand-mark"
          href="/"
        >
          <span>{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </Link>
        <Link className="text-link icon-link" href="/#projetos">
          <ArrowLeft aria-hidden="true" size={16} />
          Todos os projetos
        </Link>
      </div>
    </header>

    <main id="conteudo-principal">
      <section className="case-hero section-shell" id="inicio">
        <Reveal className="case-hero-copy">
          <Link className="case-back-link" href="/#projetos">
            <ArrowLeft aria-hidden="true" size={15} />
            Projetos
          </Link>
          <p className="eyebrow">Case study · {project.type}</p>
          <h1>{project.shortName}</h1>
          <p className="case-tagline">{project.tagline}</p>
          <p>{project.overview}</p>
          <div className="case-meta">
            <span>{project.status}</span>
            <span>{project.technologies.length} tecnologias</span>
            <span>{project.modules.length} áreas mapeadas</span>
          </div>
          <div className="project-actions">
            {project.github ? (
              <ConfiguredLink
                className="button button-secondary"
                href={project.github.href}
              >
                <Github aria-hidden="true" size={17} />
                {project.github.label}
              </ConfiguredLink>
            ) : (
              <span className="private-repository">Repositório privado</span>
            )}
            {project.demo ? (
              <ConfiguredLink
                className="text-link icon-link"
                href={project.demo.href}
              >
                {project.demo.label}
                <ArrowRight aria-hidden="true" size={16} />
              </ConfiguredLink>
            ) : null}
          </div>
        </Reveal>
        <Reveal className="case-hero-visual" delay={0.08}>
          {project.screenshots[0] ? (
            <Image
              alt={project.screenshots[0].alt}
              className="case-main-screenshot"
              height={project.screenshots[0].height}
              priority
              sizes="(max-width: 1023px) 100vw, 58vw"
              src={withBasePath(project.screenshots[0].src)}
              width={project.screenshots[0].width}
            />
          ) : null}
        </Reveal>
      </section>

      <section className="case-narrative section-shell">
        <Reveal className="narrative-intro">
          <p className="eyebrow">01 · Ponto de partida</p>
          <h2>Entender o cenário antes de desenhar a solução.</h2>
        </Reveal>
        <div className="narrative-grid">
          <Reveal className="narrative-card">
            <span>Contexto</span>
            <p>{project.context}</p>
          </Reveal>
          <Reveal className="narrative-card" delay={0.06}>
            <span>Problema</span>
            <p>{project.problem}</p>
          </Reveal>
          <Reveal className="narrative-card narrative-solution" delay={0.12}>
            <span>Solução</span>
            <p>{project.solution}</p>
          </Reveal>
          <Reveal className="narrative-card narrative-solution" delay={0.16}>
            <span>Papel de Carlos</span>
            <p>{project.role}</p>
          </Reveal>
        </div>
      </section>

      <section className="case-architecture">
        <div className="section-shell architecture-layout">
          <Reveal className="architecture-copy">
            <p className="eyebrow">02 · Arquitetura</p>
            <h2>Responsabilidades visíveis, evolução mais segura.</h2>
            <p>
              A estrutura abaixo registra as camadas e decisões de arquitetura
              efetivamente estudadas ou utilizadas neste projeto.
            </p>
          </Reveal>
          <Reveal className="architecture-map">
            {project.architecture.map((layer, index) => (
              <div key={layer}>
                <span>0{index + 1}</span>
                <strong>{layer}</strong>
                {index < project.architecture.length - 1 ? (
                  <ArrowRight aria-hidden="true" />
                ) : null}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="case-details section-shell">
        <Reveal className="case-detail-panel">
          <div className="panel-icon">
            <CheckCircle2 aria-hidden="true" />
          </div>
          <p className="eyebrow">03 · Funcionalidades</p>
          <h2>O que o sistema organiza.</h2>
          <ul className="feature-list">
            {project.modules.map((module) => (
              <li key={module}>{module}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="case-detail-panel" delay={0.06}>
          <div className="panel-icon">
            <Wrench aria-hidden="true" />
          </div>
          <p className="eyebrow">04 · Stack</p>
          <h2>Ferramentas do projeto.</h2>
          <ul className="large-tag-list">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="case-challenges section-shell">
        <Reveal className="challenge-heading">
          <p className="eyebrow">05 · Desafios técnicos</p>
          <h2>As decisões que mais exigem raciocínio.</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <ol className="challenge-list">
            {project.challenges.map((challenge, index) => (
              <li key={challenge}>
                <span>0{index + 1}</span>
                <p>{challenge}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="case-gallery">
        <div className="section-shell">
          <Reveal className="gallery-heading">
            <p className="eyebrow">06 · Produto em uso</p>
            <h2>Capturas reais do sistema.</h2>
            <p>
              As telas foram executadas localmente com dados fictícios de
              demonstração, sem informações pessoais reais.
            </p>
          </Reveal>
          <div className="gallery-grid">
            {project.screenshots.map((screenshot, index) => (
              <Reveal
                className={
                  index === 0
                    ? "gallery-main project-gallery-item"
                    : "project-gallery-item"
                }
                delay={index * 0.06}
                key={screenshot.src}
              >
                <figure>
                  <Image
                    alt={screenshot.alt}
                    height={screenshot.height}
                    loading="lazy"
                    sizes={
                      index === 0 ? "100vw" : "(max-width: 1023px) 100vw, 50vw"
                    }
                    src={withBasePath(screenshot.src)}
                    width={screenshot.width}
                  />
                  <figcaption>{screenshot.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="case-next section-shell">
        <Reveal>
          <p className="eyebrow">07 · Próxima conversa</p>
          <h2>Precisa organizar uma operação parecida?</h2>
          <p>
            Podemos conversar sobre o fluxo atual, os usuários envolvidos e o
            que uma primeira versão precisa resolver.
          </p>
          <div className="project-actions">
            <ConfiguredLink
              ariaLabel="Falar com Carlos Cândido pelo WhatsApp"
              className="button button-primary"
              href={profile.contact.whatsapp.href}
            >
              <MessageCircle aria-hidden="true" size={17} />
              Conversar sobre um projeto
            </ConfiguredLink>
            <Link className="text-link icon-link" href="/#projetos">
              Ver outros projetos
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>

    <Footer />
  </>
);
