import { ArrowUp, Github, Linkedin, MessageCircle } from "lucide-react";

import { ConfiguredLink } from "@/components/ui/configured-link";
import { profile } from "@/data/profile";

export const Footer = () => (
  <footer className="site-footer">
    <div className="section-shell footer-grid">
      <div>
        <a aria-label="Voltar ao início" className="brand-mark" href="#inicio">
          <span>{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>
        <p>Software útil nasce de problemas bem compreendidos.</p>
      </div>
      <div className="footer-links" aria-label="Links de contato">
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
      <a className="back-to-top" href="#inicio">
        Voltar ao topo
        <ArrowUp aria-hidden="true" size={16} />
      </a>
    </div>
    <div className="section-shell footer-bottom">
      <p>
        © {new Date().getFullYear()} {profile.fullName}
      </p>
      <p>Desenvolvido com Next.js e atenção aos detalhes.</p>
    </div>
  </footer>
);
