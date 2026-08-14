import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Box,
  Braces,
  CloudCog,
  Code2,
  Database,
  Github,
  GraduationCap,
  Layers3,
  MessageCircle,
  Network,
  Workflow,
} from "lucide-react";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/home/hero";
import { ProjectMockup } from "@/components/projects/project-mockup";
import { ConfiguredLink } from "@/components/ui/configured-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

type PortfolioPageProps = Readonly<{
  photoAvailable: boolean;
  resumeAvailable: boolean;
}>;

const technologyIcons = [Code2, Braces, Database, CloudCog] as const;

const AboutSection = () => (
  <section className="about-section content-section section-shell" id="sobre">
    <Reveal className="about-layout">
      <div className="about-heading">
        <p className="eyebrow">01 · Sobre</p>
        <h2>Engenharia com contexto, produto com propósito.</h2>
      </div>
      <div className="about-copy">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <dl className="facts-grid">
          {profile.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  </section>
);

const TrajectorySection = () => (
  <section className="content-section section-shell" id="trajetoria">
    <Reveal>
      <SectionHeading
        description="Uma trajetória construída pela formação técnica, prática em projetos completos e aprofundamento contínuo em arquitetura de software."
        eyebrow="02 · Trajetória"
        title="Aprender, construir, entender melhor."
      />
    </Reveal>
    <div className="timeline">
      {profile.trajectory.map((item, index) => (
        <Reveal className="timeline-item" delay={index * 0.06} key={item.title}>
          <div className="timeline-index">0{index + 1}</div>
          <div>
            <span className="timeline-status">{item.status}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

const ProjectsSection = () => (
  <section className="content-section projects-section" id="projetos">
    <div className="section-shell">
      <Reveal>
        <SectionHeading
          description="Sistemas acadêmicos tratados como produtos: contexto, regras de negócio, arquitetura e experiência de uso — não apenas telas e endpoints."
          eyebrow="03 · Projetos selecionados"
          title="Projetos que começam no problema."
        />
      </Reveal>

      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal
            className={`project-case ${index === 0 ? "project-featured" : ""} ${index % 2 === 1 ? "project-reversed" : ""}`}
            key={project.slug}
          >
            <div className="project-visual-panel">
              <span className="project-number">0{index + 1}</span>
              <ProjectMockup
                label={project.shortName}
                visual={project.visual}
              />
            </div>

            <article className="project-content">
              <div className="project-kicker">
                <span>{project.type}</span>
                <span>{project.status}</span>
              </div>
              <h3>{project.shortName}</h3>
              <p className="project-tagline">{project.tagline}</p>
              <p>{project.overview}</p>

              <div className="project-detail-block">
                <p className="detail-label">Principais módulos</p>
                <ul>
                  {project.modules
                    .slice(0, index === 0 ? 6 : 4)
                    .map((module) => (
                      <li key={module}>{module}</li>
                    ))}
                </ul>
              </div>

              <ul
                aria-label={`Tecnologias do ${project.shortName}`}
                className="tag-list"
              >
                {project.technologies.slice(0, 6).map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>

              <div className="project-actions">
                <Link
                  className="button button-primary"
                  href={`/projetos/${project.slug}`}
                >
                  Ler case study
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
                <ConfiguredLink
                  className="text-link icon-link"
                  href={project.github.href}
                >
                  <Github aria-hidden="true" size={16} />
                  GitHub
                </ConfiguredLink>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const TechnologySection = () => (
  <section className="content-section section-shell" id="tecnologias">
    <Reveal>
      <SectionHeading
        description="Ferramentas escolhidas conforme o problema, com maior concentração no ecossistema .NET, aplicações web e bancos relacionais."
        eyebrow="04 · Tecnologias"
        title="Uma stack para entregar de ponta a ponta."
      />
    </Reveal>
    <div className="technology-bento">
      {profile.technologies.map((group, index) => {
        const Icon = technologyIcons[index] ?? Box;
        return (
          <Reveal
            className={`technology-card technology-card-${index + 1}`}
            delay={index * 0.05}
            key={group.category}
          >
            <Icon aria-hidden="true" className="technology-icon" />
            <h3>{group.category}</h3>
            <p>{group.description}</p>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        );
      })}
    </div>
  </section>
);

const EngineeringSection = () => (
  <section className="content-section engineering-section">
    <div className="section-shell engineering-grid">
      <Reveal className="engineering-intro">
        <p className="eyebrow">05 · Além do código</p>
        <h2>Software também é decisão.</h2>
        <p>
          Código é uma parte da entrega. A outra é organizar responsabilidades,
          explicitar contratos e construir uma base que continue compreensível.
        </p>
        <div
          className="architecture-flow"
          aria-label="Fluxo de arquitetura em camadas"
        >
          <span>Interface</span>
          <ArrowRight aria-hidden="true" />
          <span>Application</span>
          <ArrowRight aria-hidden="true" />
          <span>Domain</span>
        </div>
      </Reveal>

      <div className="principle-grid">
        {profile.engineeringPrinciples.map((principle, index) => {
          const icons = [Layers3, Blocks, Network] as const;
          const Icon = icons[index] ?? Code2;
          return (
            <Reveal
              className="principle-card"
              delay={index * 0.06}
              key={principle.title}
            >
              <Icon aria-hidden="true" />
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

const AutomationSection = () => (
  <section className="content-section section-shell automation-layout">
    <Reveal className="automation-copy">
      <p className="eyebrow">06 · Automações & integrações</p>
      <h2>Serviços conversando, tarefas acontecendo.</h2>
      <p>
        Uma área de estudo e prática voltada a conectar ferramentas, processar
        mensagens e reduzir etapas manuais com responsabilidade.
      </p>
    </Reveal>
    <Reveal className="automation-console">
      <div className="automation-flow" aria-hidden="true">
        <span>
          <Workflow /> Event
        </span>
        <i />
        <span>
          <Braces /> Process
        </span>
        <i />
        <span>
          <ArrowUpRight /> Deliver
        </span>
      </div>
      <ul>
        {profile.automations.map((automation) => (
          <li key={automation}>{automation}</li>
        ))}
      </ul>
    </Reveal>
  </section>
);

const PresenceAndEducationSection = () => (
  <section className="content-section section-shell split-section" id="github">
    <Reveal className="presence-panel">
      <div className="panel-icon">
        <Github aria-hidden="true" />
      </div>
      <p className="eyebrow">Presença técnica</p>
      <h2>Código aberto à conversa.</h2>
      <p>
        Repositórios dos projetos, estudos de arquitetura e experimentos de
        frontend ficam centralizados no GitHub.
      </p>
      <ConfiguredLink
        className="button button-secondary"
        href={profile.contact.github.href}
        showUnavailableIcon
      >
        Visitar GitHub
        <ArrowUpRight aria-hidden="true" size={17} />
      </ConfiguredLink>
      <div
        className="repository-preview"
        aria-label="Projetos preparados para publicação"
      >
        {projects.map((project) => (
          <div key={project.slug}>
            <span>{project.shortName}</span>
            <small>{project.technologies[0]}</small>
          </div>
        ))}
      </div>
    </Reveal>

    <Reveal className="education-panel" id="formacao">
      <div className="panel-icon">
        <GraduationCap aria-hidden="true" />
      </div>
      <p className="eyebrow">Formação</p>
      <h2>Base técnica, evolução contínua.</h2>
      <div className="education-list">
        {profile.education.map((item) => (
          <article key={item.course}>
            <span>{item.status}</span>
            <h3>{item.course}</h3>
            <p>{item.institution}</p>
          </article>
        ))}
      </div>
    </Reveal>
  </section>
);

const ContactSection = () => (
  <section className="contact-section" id="contato">
    <Reveal className="section-shell contact-inner">
      <p className="eyebrow">07 · Contato</p>
      <h2>Vamos transformar uma ideia em software?</h2>
      <p>
        Estou aberto a oportunidades, projetos e conversas sobre sistemas que
        precisam sair do papel com clareza e boa engenharia.
      </p>
      <div className="contact-actions">
        <ConfiguredLink
          ariaLabel="Falar com Carlos Cândido pelo WhatsApp"
          className="button button-primary"
          href={profile.contact.whatsapp.href}
          showUnavailableIcon
        >
          <MessageCircle aria-hidden="true" size={17} />
          Falar no WhatsApp
        </ConfiguredLink>
        <ConfiguredLink
          className="button button-secondary"
          href={profile.contact.linkedin.href}
          showUnavailableIcon
        >
          LinkedIn
          <ArrowUpRight aria-hidden="true" size={17} />
        </ConfiguredLink>
        <ConfiguredLink
          className="button button-secondary"
          href={profile.contact.github.href}
          showUnavailableIcon
        >
          GitHub
          <ArrowUpRight aria-hidden="true" size={17} />
        </ConfiguredLink>
      </div>
    </Reveal>
  </section>
);

export const PortfolioPage = ({
  photoAvailable,
  resumeAvailable,
}: PortfolioPageProps) => (
  <>
    <Header resumeAvailable={resumeAvailable} />
    <main>
      <Hero photoAvailable={photoAvailable} />
      <AboutSection />
      <TrajectorySection />
      <ProjectsSection />
      <TechnologySection />
      <EngineeringSection />
      <AutomationSection />
      <PresenceAndEducationSection />
      <ContactSection />
    </main>
    <Footer />
  </>
);
