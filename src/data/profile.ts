import type {
  ConfigurableLink,
  Education,
  TechnologyGroup,
  TimelineItem,
} from "@/types/portfolio";

export const profile = {
  name: "Carlos Cândido",
  fullName: "Carlos Alberto Ferreira Cândido",
  initials: "CC",
  role: "Desenvolvedor Full Stack",
  location: "Jales, São Paulo — Brasil",
  availability: "Aberto a oportunidades e novos projetos",
  headline: "Transformo problemas reais em software funcional.",
  heroDescription:
    "Desenvolvo aplicações web, APIs REST, sistemas de gestão e automações com foco em arquitetura backend e experiências claras para quem usa.",
  focusAreas: ["APIs", "Web", "Automation"],
  about: [
    "Sou desenvolvedor de software em início de carreira, formado como Técnico em Desenvolvimento de Sistemas e atualmente cursando Análise e Desenvolvimento de Sistemas na FATEC Jales.",
    "Gosto de entender o problema antes da tecnologia. Meu trabalho combina backend, interfaces web e banco de dados para transformar processos manuais em sistemas úteis, organizados e preparados para evoluir.",
  ],
  photo: {
    src: "/profile/carlos-candido.jpg",
    alt: "Retrato profissional de Carlos Cândido",
  },
  resume: {
    src: "/documents/curriculo-carlos-candido.pdf",
    label: "Baixar currículo",
  },
  contact: {
    whatsapp: { label: "WhatsApp", href: "https://wa.me/5517991391284" },
    github: {
      label: "GitHub",
      href: "https://github.com/Carlos-Candido/portfolio-carlos",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/carlos-alberto-candido",
    },
  } satisfies Record<string, ConfigurableLink>,
  facts: [
    { label: "Formação", value: "ADS · FATEC Jales" },
    { label: "Backend", value: ".NET & APIs REST" },
    { label: "Frontend", value: "Next.js & React" },
    { label: "Foco", value: "Sistemas de gestão" },
  ],
  trajectory: [
    {
      title: "Técnico em Desenvolvimento de Sistemas",
      description:
        "Formação concluída na ETEC Jales e base prática em desenvolvimento de software.",
      status: "Concluído",
    },
    {
      title: "Desenvolvimento de projetos acadêmicos",
      description:
        "Construção de sistemas completos para oficinas, gestão hospitalar e administração pública.",
      status: "Projetos aplicados",
    },
    {
      title: "Análise e Desenvolvimento de Sistemas",
      description:
        "Graduação na FATEC Jales com aprofundamento em arquitetura, dados e engenharia de software.",
      status: "Cursando",
    },
    {
      title: "Projetos Full Stack e automações",
      description:
        "Aplicação dos estudos em APIs, interfaces modernas, integrações e sistemas orientados a eventos.",
      status: "Foco atual",
    },
  ] satisfies readonly TimelineItem[],
  education: [
    {
      course: "Análise e Desenvolvimento de Sistemas",
      institution: "FATEC Jales",
      status: "Cursando",
    },
    {
      course: "Técnico em Desenvolvimento de Sistemas",
      institution: "ETEC Jales",
      status: "Concluído",
    },
  ] satisfies readonly Education[],
  technologies: [
    {
      category: "Backend",
      description: "APIs, autenticação e regras de negócio.",
      items: [
        "C#",
        ".NET",
        "ASP.NET Core",
        "Entity Framework Core",
        "REST APIs",
        "JWT",
      ],
    },
    {
      category: "Frontend",
      description: "Interfaces web responsivas e tipadas.",
      items: ["Next.js", "React", "TypeScript", "JavaScript", "HTML", "CSS"],
    },
    {
      category: "Banco de dados",
      description: "Modelagem relacional e persistência.",
      items: ["PostgreSQL", "SQL Server", "MySQL", "SQL"],
    },
    {
      category: "Infra & ferramentas",
      description: "Do desenvolvimento à documentação e entrega.",
      items: ["Docker", "Git", "GitHub", "Swagger", "AWS"],
    },
  ] satisfies readonly TechnologyGroup[],
  engineeringPrinciples: [
    {
      title: "Arquitetura",
      description:
        "Clean Architecture, DDD, arquitetura em camadas e estudo de microsserviços.",
    },
    {
      title: "Design de código",
      description:
        "SOLID, separação de responsabilidades, Repository e Service Patterns.",
    },
    {
      title: "APIs confiáveis",
      description:
        "Contratos REST, DTOs, autenticação JWT e documentação com Swagger.",
    },
  ],
  automations: [
    "Automação de WhatsApp e bots",
    "Integração Discord → Telegram",
    "Processamento de mensagens",
    "Integração com APIs e serviços externos",
    "Estudos de sistemas orientados a eventos",
  ],
} as const;

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Trajetória", href: "#trajetoria" },
  { label: "Projetos", href: "#projetos" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "Contato", href: "#contato" },
] as const;

export const isConfiguredLink = (href: string): boolean =>
  href.length > 0 && !href.startsWith("TODO_REPLACE");
