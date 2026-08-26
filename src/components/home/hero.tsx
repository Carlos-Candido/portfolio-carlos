import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Database,
  Layers3,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";

import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/site";

import styles from "@/components/prototype/visual-prototype.module.css";

type HeroProps = Readonly<{
  photoAvailable: boolean;
}>;

const expertise = [
  "C# / ASP.NET Core",
  "React / Next.js",
  "PostgreSQL / SQL Server",
] as const;

export const Hero = ({ photoAvailable }: HeroProps) => (
  <section
    aria-labelledby="hero-title"
    className={`${styles.prototype} ${styles.hero}`}
    id="inicio"
  >
    <div className={styles.heroGrid}>
      <div className={styles.heroCopy}>
        <div className={styles.status}>
          <span aria-hidden="true" />
          {profile.availability}
        </div>

        <p className={styles.intro}>Olá, eu sou {profile.name}.</p>
        <h1 id="hero-title">{profile.headline}</h1>
        <p className={styles.description}>{profile.heroDescription}</p>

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
          <a className={styles.secondaryAction} href="#projetos">
            Ver projetos
            <ArrowDown aria-hidden="true" size={17} />
          </a>
        </div>

        <ul aria-label="Principais áreas técnicas" className={styles.expertise}>
          {expertise.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div
        aria-label="Apresentação técnica de Carlos Cândido"
        className={styles.heroVisual}
      >
        <div aria-hidden="true" className={styles.visualGrid} />
        <div className={styles.portraitCard}>
          <div className={styles.portraitImage}>
            {photoAvailable ? (
              <Image
                alt={profile.photo.alt}
                fill
                priority
                sizes="(max-width: 767px) 78vw, 32rem"
                src={withBasePath(profile.photo.src)}
              />
            ) : (
              <div
                aria-label="Espaço reservado para o retrato profissional de Carlos Cândido"
                className="portrait-fallback"
              >
                <span>{profile.initials}</span>
                <p>Retrato em breve</p>
              </div>
            )}
          </div>
          <div className={styles.portraitCaption}>
            <span>{profile.role}</span>
            <strong>Backend-first</strong>
          </div>
        </div>

        <div className={styles.architectureCard}>
          <div className={styles.architectureHeader}>
            <Layers3 aria-hidden="true" size={17} />
            <span>Da interface aos dados</span>
          </div>
          <div className={styles.architectureFlow}>
            <span>
              <Braces aria-hidden="true" size={15} /> Interface
            </span>
            <ArrowRight aria-hidden="true" size={14} />
            <span>
              <ShieldCheck aria-hidden="true" size={15} /> API
            </span>
            <ArrowRight aria-hidden="true" size={14} />
            <span>
              <Database aria-hidden="true" size={15} /> Dados
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
);
