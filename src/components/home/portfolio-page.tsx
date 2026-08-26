import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Braces,
  CloudCog,
  Code2,
  Database,
  Download,
  Github,
  Layers3,
  MessageCircle,
  RefreshCcw,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Hero } from "@/components/home/hero";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ConfiguredLink } from "@/components/ui/configured-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { withBasePath } from "@/lib/site";

type PortfolioPageProps = Readonly<{
  photoAvailable: boolean;
  resumeAvailable: boolean;
}>;

const serviceIcons = [Layers3, Braces, Workflow] as const;
const technologyIcons = [Code2, Braces, Database, CloudCog] as const;

const ServicesSection = () => (
  <section className="content-section section-shell" id="servicos">
    <Reveal>
      <SectionHeading
        description="Do painel interno à integração com serviços externos, cada entrega parte do fluxo que precisa funcionar melhor."
        eyebrow="Serviços"
        title="Soluções completas para operações que precisam sair do improviso."
      />
    </Reveal>

    <div className="services-grid">
      {profile.services.map((service, index) => {
        const Icon = serviceIcons[index] ?? Box;
        return (
          <Reveal
            className="service-card"
            delay={index * 0.06}
            key={service.title}
          >
            <div className="service-card-header">
              <Icon aria-hidden="true" />
              <span>0{index + 1}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul aria-label={`Entregas de ${service.title}`}>
              {service.deliverables.map((deliverable) => (
                <li key={deliverable}>{deliverable}</li>
              ))}
            </ul>
          </Reveal>
        );
      })}
    </div>

    <Reveal className="section-cta">
      <p>
        Tem um processo manual, um sistema travado ou uma nova operação para
        estruturar?
      </p>
      <ConfiguredLink
        ariaLabel="Conversar com Carlos Cândido sobre um projeto pelo WhatsApp"
        className="text-link icon-link"
        href={profile.contact.whatsapp.href}
      >
        Conversar sobre o projeto
        <ArrowUpRight aria-hidden="true" size={16} />
      </ConfiguredLink>
    </Reveal>
  </section>
);

const ProjectsSection = () => (
  <section className="content-section projects-section" id="projetos">
    <div className="section-shell">
      <Reveal>
        <SectionHeading
          description="Três produtos em domínios diferentes, escolhidos pela capacidade de provar arquitetura, regras de negócio, interface e persistência."
          eyebrow="Projetos selecionados"
          title="Sistemas apresentados pelo problema que resolvem."
        />
      </Reveal>

      <div className="project-list">
        {projects.map((project, index) => {
          const mainScreenshot = project.screenshots[0];
          return (
            <Reveal
              className={`project-case ${index === 0 ? "project-featured" : ""} ${index % 2 === 1 ? "project-reversed" : ""}`}
              key={project.slug}
            >
              <figure className="project-screenshot-frame">
                <div className="project-screenshot-topline">
                  <span>Case 0{index + 1}</span>
                  <span>Captura real</span>
                </div>
                {mainScreenshot ? (
                  <Image
                    alt={mainScreenshot.alt}
                    className="project-screenshot"
                    height={mainScreenshot.height}
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 1023px) 100vw, 62vw"
                    src={withBasePath(mainScreenshot.src)}
                    width={mainScreenshot.width}
                  />
                ) : null}
                <figcaption>{mainScreenshot?.caption}</figcaption>
              </figure>

              <article className="project-content">
                <div className="project-kicker">
                  <span>{project.type}</span>
                  <span>{project.status}</span>
                </div>
                <h3>{project.shortName}</h3>
                <p className="project-tagline">{project.tagline}</p>
                <p>{project.overview}</p>

                <dl className="project-proof">
                  <div>
                    <dt>Problema</dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div>
                    <dt>Papel de Carlos</dt>
                    <dd>{project.role}</dd>
                  </div>
                </dl>

                <ul
                  aria-label={`Tecnologias do ${project.shortName}`}
                  className="tag-list"
                >
                  {project.technologies.slice(0, 7).map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  <Link
                    className="button button-primary"
                    href={`/projetos/${project.slug}`}
                  >
                    Ver case completo
                    <ArrowRight aria-hidden="true" size={17} />
                  </Link>
                  {project.github ? (
                    <ConfiguredLink
                      className="text-link icon-link"
                      href={project.github.href}
                    >
                      <Github aria-hidden="true" size={16} />
                      GitHub
                    </ConfiguredLink>
                  ) : (
                    <span className="private-repository">
                      Repositório privado
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

const TechnologySection = () => (
  <section className="content-section section-shell" id="tecnologias">
    <Reveal>
      <SectionHeading
        description="Tecnologias organizadas pelo papel que cumprem na solução — sem uma parede de logos desconectados."
        eyebrow="Tecnologias"
        title="Uma stack para construir e entregar de ponta a ponta."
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

const AboutSection = ({
  resumeAvailable,
}: Readonly<{ resumeAvailable: boolean }>) => (
  <section className="content-section about-section" id="sobre">
    <div className="section-shell about-layout">
      <Reveal className="about-heading">
        <p className="eyebrow">Sobre</p>
        <h2>Formação técnica e prática construindo sistemas completos.</h2>
        <div className="about-actions">
          {resumeAvailable ? (
            <a
              className="button button-secondary"
              download
              href={withBasePath(profile.resume.src)}
            >
              <Download aria-hidden="true" size={17} />
              {profile.resume.label}
            </a>
          ) : null}
          <ConfiguredLink
            className="text-link icon-link"
            href={profile.contact.github.href}
          >
            <Github aria-hidden="true" size={16} />
            Ver GitHub
          </ConfiguredLink>
        </div>
      </Reveal>

      <Reveal className="about-copy" delay={0.06}>
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="education-list">
          {profile.education.map((item) => (
            <article key={item.course}>
              <span>{item.status}</span>
              <h3>{item.course}</h3>
              <p>{item.institution}</p>
            </article>
          ))}
        </div>
        <dl className="facts-grid">
          {profile.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);

const ContactSection = () => (
  <section className="contact-section" id="contato">
    <Reveal className="section-shell contact-inner">
      <div className="contact-icon" aria-hidden="true">
        <RefreshCcw />
      </div>
      <p className="eyebrow">Contato</p>
      <h2>Vamos organizar sua próxima operação em software?</h2>
      <p>
        Conte o que hoje depende de planilha, retrabalho ou ferramentas
        desconectadas. A conversa começa pelo problema e pelo resultado
        esperado.
      </p>
      <div className="contact-actions">
        <ConfiguredLink
          ariaLabel="Falar com Carlos Cândido pelo WhatsApp"
          className="button button-primary"
          href={profile.contact.whatsapp.href}
        >
          <MessageCircle aria-hidden="true" size={17} />
          Falar no WhatsApp
        </ConfiguredLink>
        <ConfiguredLink
          className="button button-secondary"
          href={profile.contact.linkedin.href}
        >
          LinkedIn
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
    <main id="conteudo-principal">
      <Hero photoAvailable={photoAvailable} />
      <ServicesSection />
      <ProjectsSection />
      <TechnologySection />
      <AboutSection resumeAvailable={resumeAvailable} />
      <ContactSection />
    </main>
    <Footer />
  </>
);
