import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  MapPin,
  MessageCircle,
} from "lucide-react";
import Image from "next/image";

import { ConfiguredLink } from "@/components/ui/configured-link";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/site";

type HeroProps = Readonly<{
  photoAvailable: boolean;
}>;

const DeveloperSnippet = () => (
  <div
    aria-label="Resumo técnico de Carlos Cândido"
    className="developer-snippet"
  >
    <div className="snippet-bar" aria-hidden="true">
      <span />
      <span />
      <span />
      <p>developer.ts</p>
    </div>
    <pre>
      <code>
        <span className="code-keyword">const</span> developer = {"{"}
        {"\n  "}name:{" "}
        <span className="code-value">&quot;{profile.name}&quot;</span>,{"\n  "}
        role:{" "}
        <span className="code-value">&quot;Full Stack Developer&quot;</span>,
        {"\n  "}focus: [
        {profile.focusAreas.map((area, index) => (
          <span key={area}>
            <span className="code-value">&quot;{area}&quot;</span>
            {index < profile.focusAreas.length - 1 ? ", " : ""}
          </span>
        ))}
        ]{"\n"}
        {"}"};<span aria-hidden="true" className="code-cursor" />
      </code>
    </pre>
  </div>
);

export const Hero = ({ photoAvailable }: HeroProps) => (
  <section className="hero section-shell" id="inicio">
    <div className="hero-copy">
      <div className="status-pill">
        <span aria-hidden="true" />
        {profile.availability}
      </div>

      <p className="hero-intro">Olá, eu sou {profile.name}.</p>
      <h1>{profile.headline}</h1>
      <p className="hero-description">{profile.heroDescription}</p>

      <div className="hero-actions">
        <a className="button button-primary" href="#projetos">
          Explorar projetos
          <ArrowDown aria-hidden="true" size={17} />
        </a>
        <a className="button button-secondary" href="#contato">
          Falar comigo
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
      </div>

      <div className="hero-meta">
        <p>
          <MapPin aria-hidden="true" size={15} />
          {profile.location}
        </p>
        <div aria-label="Redes e contatos" className="social-links">
          <ConfiguredLink
            className="text-link"
            href={profile.contact.whatsapp.href}
          >
            <MessageCircle aria-hidden="true" size={16} />
            {profile.contact.whatsapp.label}
          </ConfiguredLink>
          <ConfiguredLink
            className="text-link"
            href={profile.contact.github.href}
          >
            <Github aria-hidden="true" size={16} />
            {profile.contact.github.label}
          </ConfiguredLink>
          <ConfiguredLink
            className="text-link"
            href={profile.contact.linkedin.href}
          >
            <Linkedin aria-hidden="true" size={16} />
            {profile.contact.linkedin.label}
          </ConfiguredLink>
        </div>
      </div>
    </div>

    <div className="hero-visual">
      <div aria-hidden="true" className="hero-halo" />
      <div aria-hidden="true" className="hero-grid" />
      <figure className="portrait-frame">
        {photoAvailable ? (
          <Image
            alt={profile.photo.alt}
            className="portrait-image"
            fill
            priority
            sizes="(max-width: 768px) 88vw, 42vw"
            src={withBasePath(profile.photo.src)}
          />
        ) : (
          <div
            aria-label="Espaço reservado para o retrato de Carlos Cândido"
            className="portrait-fallback"
          >
            <span>{profile.initials}</span>
            <p>Retrato em breve</p>
          </div>
        )}
        <figcaption>
          <span>{profile.role}</span>
          <strong>{profile.location}</strong>
        </figcaption>
      </figure>
      <DeveloperSnippet />
      <div aria-hidden="true" className="orbit-label orbit-label-one">
        01 · BUILD
      </div>
      <div aria-hidden="true" className="orbit-label orbit-label-two">
        02 · LEARN
      </div>
    </div>
  </section>
);
