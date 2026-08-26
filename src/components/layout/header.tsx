"use client";

import { Download, FileClock, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { navigation, profile } from "@/data/profile";
import { withBasePath } from "@/lib/site";

type Theme = "dark" | "light";

type HeaderProps = Readonly<{
  resumeAvailable: boolean;
}>;

export const Header = ({ resumeAvailable }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [theme, setTheme] = useState<Theme>("dark");
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
      document.documentElement.style.colorScheme = savedTheme;
    }
  }, []);

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              second.intersectionRatio - first.intersectionRatio,
          )[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { rootMargin: "-28% 0px -62%", threshold: [0, 0.2, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    firstMobileLinkRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo
      </a>
      <div className="nav-shell">
        <a aria-label="Ir para o início" className="brand-mark" href="#inicio">
          <span>{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <nav aria-label="Navegação principal" className="desktop-nav">
          {navigation.map((item) => {
            const sectionId = item.href.slice(1);
            return (
              <a
                aria-current={
                  activeSection === sectionId ? "location" : undefined
                }
                className="nav-link"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            aria-label={`Ativar tema ${theme === "dark" ? "claro" : "escuro"}`}
            className="icon-button"
            onClick={toggleTheme}
            type="button"
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" />
            ) : (
              <Moon aria-hidden="true" />
            )}
          </button>

          {resumeAvailable ? (
            <a
              className="resume-button desktop-resume"
              download
              href={withBasePath(profile.resume.src)}
            >
              <Download aria-hidden="true" size={16} />
              {profile.resume.label}
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="resume-button desktop-resume is-disabled"
              title="Currículo disponível em breve"
            >
              <FileClock aria-hidden="true" size={16} />
              {profile.resume.label}
            </span>
          )}

          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="icon-button menu-button"
            onClick={() => setMenuOpen((current) => !current)}
            ref={menuButtonRef}
            type="button"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        aria-hidden={!menuOpen}
        aria-label="Navegação mobile"
        className="mobile-nav"
        data-open={menuOpen}
        id="mobile-navigation"
      >
        {navigation.map((item, index) => {
          const sectionId = item.href.slice(1);
          return (
            <a
              aria-current={
                activeSection === sectionId ? "location" : undefined
              }
              href={item.href}
              key={item.href}
              onClick={closeMenu}
              ref={index === 0 ? firstMobileLinkRef : undefined}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>0{index + 1}</span>
              {item.label}
            </a>
          );
        })}
        {resumeAvailable ? (
          <a
            download
            href={withBasePath(profile.resume.src)}
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            <Download aria-hidden="true" size={16} />
            {profile.resume.label}
          </a>
        ) : null}
      </nav>
    </header>
  );
};
