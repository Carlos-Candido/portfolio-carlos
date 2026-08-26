import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Database,
  Github,
  Layers3,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ProjectMockup } from "@/components/projects/project-mockup";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/site";
import { projectVisuals } from "@/types/portfolio";

import styles from "./visual-prototype.module.css";

const expertise = [
  "C# / ASP.NET Core",
  "React / Next.js",
  "PostgreSQL / SQL Server",
] as const;

const projectCapabilities = [
  "Autenticação e regras de acesso",
  "Clientes, oficinas e funcionários",
  "Veículos e histórico de serviços",
  "Serviços, peças, pedidos e relatórios",
] as const;

export const VisualPrototype = () => (
  <main className={styles.prototype}>
    <section aria-labelledby="prototype-title" className={styles.hero}>
      <header className={styles.prototypeHeader}>
        <Link
          aria-label="Voltar ao portfólio atual"
          className={styles.brand}
          href="/"
        >
          <span>{profile.initials}</span>
          <strong>{profile.name}</strong>
        </Link>
        <p>Direção visual · Fase 2</p>
      </header>

      <div className={styles.heroGrid}>
        <div className={styles.heroCopy}>
          <div className={styles.status}>
            <span aria-hidden="true" />
            Disponível para projetos e oportunidades
          </div>

          <p className={styles.intro}>Olá, eu sou Carlos Cândido.</p>
          <h1 id="prototype-title">
            Desenvolvo sistemas web que organizam operações e tiram processos
            do improviso.
          </h1>
          <p className={styles.description}>
            Construo aplicações full stack, APIs e integrações com foco em .NET,
            React e bancos relacionais — do entendimento do fluxo à entrega.
          </p>

          <div className={styles.actions}>
            <a
              aria-label="Conversar com Carlos Cândido sobre um projeto pelo WhatsApp"
              className={styles.primaryAction}
              href={profile.contact.whatsapp.href}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden="true" size={18} />
              Vamos conversar sobre seu projeto
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a className={styles.secondaryAction} href="#projeto-destaque">
              Ver projeto em destaque
              <ArrowDown aria-hidden="true" size={17} />
            </a>
          </div>

          <ul aria-label="Principais áreas técnicas" className={styles.expertise}>
            {expertise.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div aria-label="Apresentação técnica de Carlos Cândido" className={styles.heroVisual}>
          <div aria-hidden="true" className={styles.visualGrid} />
          <div className={styles.portraitCard}>
            <div className={styles.portraitImage}>
              <Image
                alt={profile.photo.alt}
                fill
                priority
                sizes="(max-width: 767px) 78vw, 32rem"
                src={withBasePath(profile.photo.src)}
              />
            </div>
            <div className={styles.portraitCaption}>
              <span>Desenvolvedor Full Stack</span>
              <strong>Backend-first</strong>
            </div>
          </div>

          <div className={styles.architectureCard}>
            <div className={styles.architectureHeader}>
              <Layers3 aria-hidden="true" size={17} />
              <span>Da interface aos dados</span>
            </div>
            <div className={styles.architectureFlow}>
              <span><Braces aria-hidden="true" size={15} />Interface</span>
              <ArrowRight aria-hidden="true" size={14} />
              <span><ShieldCheck aria-hidden="true" size={15} />API</span>
              <ArrowRight aria-hidden="true" size={14} />
              <span><Database aria-hidden="true" size={15} />Dados</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section
      aria-labelledby="featured-project-title"
      className={styles.featuredProject}
      id="projeto-destaque"
    >
      <div className={styles.sectionShell}>
        <header className={styles.projectHeading}>
          <div>
            <p className={styles.eyebrow}>Projeto em destaque · SIGO</p>
            <h2 id="featured-project-title">
              Gestão de oficina conectada ao histórico de cada veículo.
            </h2>
          </div>
          <p>
            Projeto em equipe para centralizar clientes, oficinas, funcionários,
            veículos, serviços, peças e pedidos em uma aplicação web conectada a
            uma API REST.
          </p>
        </header>

        <div className={styles.projectLayout}>
          <div className={styles.projectVisual}>
            <div className={styles.visualLabel}>
              <span>Representação temporária</span>
              <small>Screenshot real na Fase 3</small>
            </div>
            <ProjectMockup label="SIGO" visual={projectVisuals.workshop} />
          </div>

          <article className={styles.projectContent}>
            <div className={styles.projectMeta}>
              <span>ASP.NET Core 8</span>
              <span>Next.js</span>
              <span>PostgreSQL</span>
            </div>

            <div className={styles.projectNarrative}>
              <div>
                <p className={styles.detailLabel}>Problema</p>
                <p>
                  Controles separados dificultam acompanhar o relacionamento
                  entre cliente, veículo, oficina e execução dos serviços.
                </p>
              </div>
              <div>
                <p className={styles.detailLabel}>Solução verificada</p>
                <p>
                  API em ASP.NET Core 8 com PostgreSQL, autenticação JWT, regras
                  de acesso, integração ViaCEP, relatórios e interface em Next.js.
                </p>
              </div>
              <div>
                <p className={styles.detailLabel}>Papel de Carlos</p>
                <p>
                  Desenvolvimento backend, regras de negócio, autenticação e
                  integração do frontend com a API.
                </p>
              </div>
            </div>

            <ul className={styles.capabilityList}>
              {projectCapabilities.map((capability) => (
                <li key={capability}>
                  <span aria-hidden="true" />
                  {capability}
                </li>
              ))}
            </ul>

            <div className={styles.projectActions}>
              <a
                className={styles.primaryAction}
                href="https://github.com/PI-SIGO/SIGO-BackEnd"
                rel="noreferrer"
                target="_blank"
              >
                <Github aria-hidden="true" size={18} />
                Ver backend no GitHub
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <a
                className={styles.textAction}
                href="https://github.com/PI-SIGO/SIGO-FrontEnd"
                rel="noreferrer"
                target="_blank"
              >
                Ver frontend
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
);
