import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Github,
  Layers3,
  Route,
  Wrench,
} from "lucide-react";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { ConfiguredLink } from "@/components/ui/configured-link";
import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/data/profile";
import type { Project } from "@/types/portfolio";

type CaseStudyPageProps = Readonly<{
  project: Project;
}>;

export const CaseStudyPage = ({ project }: CaseStudyPageProps) => (
  <>
    <header className="case-header">
      <div className="section-shell case-nav">
        <Link aria-label="Voltar para o portfólio" className="brand-mark" href="/">
          <span>{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </Link>
        <Link className="text-link icon-link" href="/#projetos">
          <ArrowLeft aria-hidden="true" size={16} />
          Todos os projetos
        </Link>
      </div>
    </header>

    <main>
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
          <ConfiguredLink className="button button-secondary" href={project.github.href} showUnavailableIcon>
            <Github aria-hidden="true" size={17} />
            {project.github.label}
          </ConfiguredLink>
        </Reveal>
        <Reveal className="case-hero-visual" delay={0.08}>
          <ProjectMockup label={project.shortName} visual={project.visual} />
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
                {index < project.architecture.length - 1 ? <ArrowRight aria-hidden="true" /> : null}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="case-details section-shell">
        <Reveal className="case-detail-panel">
          <div className="panel-icon"><CheckCircle2 aria-hidden="true" /></div>
          <p className="eyebrow">03 · Funcionalidades</p>
          <h2>O que o sistema organiza.</h2>
          <ul className="feature-list">
            {project.modules.map((module) => <li key={module}>{module}</li>)}
          </ul>
        </Reveal>

        <Reveal className="case-detail-panel" delay={0.06}>
          <div className="panel-icon"><Wrench aria-hidden="true" /></div>
          <p className="eyebrow">04 · Stack</p>
          <h2>Ferramentas do projeto.</h2>
          <ul className="large-tag-list">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </Reveal>
      </section>

      <section className="case-challenges section-shell">
        <Reveal className="challenge-heading">
          <p className="eyebrow">05 · Desafios técnicos</p>
          <h2>As decisões que mais exigem raciocínio.</h2>
        </Reveal>
        <ol className="challenge-list">
          {project.challenges.map((challenge, index) => (
            <Reveal delay={index * 0.06} key={challenge}>
              <li><span>0{index + 1}</span><p>{challenge}</p></li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="case-gallery">
        <div className="section-shell">
          <Reveal className="gallery-heading">
            <p className="eyebrow">06 · Galeria conceitual</p>
            <h2>Uma leitura visual do sistema.</h2>
            <p>Mockups construídos em HTML e CSS enquanto as capturas reais são preparadas.</p>
          </Reveal>
          <div className="gallery-grid">
            <Reveal className="gallery-main"><ProjectMockup label={project.shortName} visual={project.visual} /></Reveal>
            <Reveal className="gallery-architecture" delay={0.06}>
              <Layers3 aria-hidden="true" />
              <p>Arquitetura</p>
              <div>{project.architecture.slice(0, 5).map((layer) => <span key={layer}>{layer}</span>)}</div>
            </Reveal>
            <Reveal className="gallery-modules" delay={0.1}>
              <Route aria-hidden="true" />
              <p>Domínios e módulos</p>
              <div>{project.modules.slice(0, 5).map((module) => <span key={module}>{module}</span>)}</div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="case-next section-shell">
        <Reveal>
          <p className="eyebrow">07 · Próximos passos</p>
          <h2>O case continua evoluindo.</h2>
          {project.nextSteps.length > 0 ? (
            <ul>{project.nextSteps.map((step) => <li key={step}>{step}</li>)}</ul>
          ) : (
            <p>
              Os próximos passos serão documentados conforme novas etapas e
              decisões do projeto forem consolidadas.
            </p>
          )}
          <Link className="button button-primary" href="/#projetos">
            Ver outros projetos
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </Reveal>
      </section>
    </main>

    <Footer />
  </>
);
