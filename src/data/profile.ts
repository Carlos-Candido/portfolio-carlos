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
  availability: "Disponível para projetos e oportunidades",
  headline:
    "Desenvolvo sistemas web que organizam operações e tiram processos do improviso.",
  heroDescription:
    "Construo aplicações full stack, APIs e integrações com foco em .NET, React e bancos relacionais — do entendimento do fluxo à entrega.",
  focusAreas: ["APIs", "Web", "Automation"],
  about: [
    "Sou Técnico em Desenvolvimento de Sistemas pela ETEC e curso Análise e Desenvolvimento de Sistemas na FATEC Jales.",
    "Atuo de ponta a ponta em projetos práticos: entendo o fluxo, estruturo regras de negócio, construo APIs, interfaces e persistência e preparo a aplicação para ser entregue.",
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
      href: "https://github.com/Carlos-Candido",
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
  services: [
    {
      title: "Sistemas web e SaaS",
      description:
        "Aplicações para organizar cadastros, operações, permissões, dashboards e rotinas internas em uma única plataforma.",
      deliverables: [
        "Sistemas de gestão",
        "Dashboards administrativos",
        "Produtos SaaS",
      ],
    },
    {
      title: "APIs e integrações",
      description:
        "APIs REST e conexões entre frontend, banco de dados e serviços externos, com contratos e autenticação bem definidos.",
      deliverables: [
        "ASP.NET Core",
        "Autenticação JWT",
        "Integrações externas",
      ],
    },
    {
      title: "Automação e evolução",
      description:
        "Automação de tarefas, modernização e manutenção de aplicações que precisam reduzir etapas manuais e continuar evoluindo.",
      deliverables: ["Automações", "Modernização", "Manutenção evolutiva"],
    },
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
        "Construção de sistemas completos para oficinas, gestão pública e atendimento conversacional.",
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
        "Node.js",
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
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
] as const;

export const isConfiguredLink = (href: string): boolean =>
  href.length > 0 && !href.startsWith("TODO_REPLACE");
