import { projectVisuals, type Project } from "@/types/portfolio";

export const projects = [
  {
    slug: "sigo",
    name: "SIGO — Sistema de Informatização e Gerenciamento de Oficinas",
    shortName: "SIGO",
    type: "Projeto acadêmico · Sistema completo",
    tagline: "A operação de uma oficina, conectada de ponta a ponta.",
    overview:
      "Plataforma criada para digitalizar e centralizar a rotina de oficinas mecânicas, substituindo controles manuais e planilhas por uma operação integrada.",
    context:
      "Oficinas precisam coordenar pessoas, veículos, serviços, peças, pedidos e informações financeiras dentro do mesmo fluxo de atendimento.",
    problem:
      "Quando cada parte da operação vive em um controle separado, o acompanhamento do serviço perde contexto e a comunicação entre oficina e cliente fica fragmentada.",
    solution:
      "O SIGO reúne os principais módulos da oficina em uma aplicação web com API REST, autenticação JWT e acessos distintos para administrador, funcionário, oficina e cliente.",
    architecture: [
      "Controllers",
      "Services",
      "Repositories",
      "DTOs",
      "Models",
      "Builders",
      "Data",
    ],
    technologies: [
      "C#",
      "ASP.NET Core 8",
      "Entity Framework Core",
      "AutoMapper",
      "JWT",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Docker",
      "Swagger",
    ],
    modules: [
      "Clientes e funcionários",
      "Oficinas e veículos",
      "Ordens de serviço",
      "Estoque, peças e pedidos",
      "Controle financeiro",
      "Comunicação e acompanhamento de serviços",
    ],
    challenges: [
      "Organizar múltiplos módulos e regras de negócio no mesmo sistema.",
      "Definir permissões para diferentes tipos de usuário com autenticação JWT.",
      "Manter a comunicação entre frontend, API e persistência claramente separada.",
    ],
    nextSteps: [],
    status: "Em evolução acadêmica",
    visual: projectVisuals.workshop,
    github: { label: "Ver no GitHub", href: "TODO_REPLACE_GITHUB_SIGO" },
    demo: null,
  },
  {
    slug: "hospix",
    name: "Hospix — Sistema de Gestão Hospitalar",
    shortName: "Hospix",
    type: "Projeto acadêmico · Arquitetura de software",
    tagline: "Domínios hospitalares organizados por responsabilidade.",
    overview:
      "Sistema hospitalar desenvolvido para explorar como decisões de arquitetura ajudam a separar domínios complexos e manter o software compreensível.",
    context:
      "Uma operação hospitalar reúne fluxos sensíveis e relacionados, como atendimento ao paciente, internações, exames, prescrições e faturamento.",
    problem:
      "Concentrar todos esses domínios sem limites claros aumenta o acoplamento e dificulta a evolução independente de partes críticas do sistema.",
    solution:
      "O Hospix aplica conceitos de Clean Architecture, microsserviços e arquitetura híbrida. O faturamento é isolado em um BillingService dedicado.",
    architecture: ["Entities", "Use Cases", "Adapters", "Frameworks", "BillingService"],
    technologies: [
      "ASP.NET Core",
      "C#",
      "Entity Framework Core",
      "PostgreSQL",
      "Docker",
      "Next.js",
    ],
    modules: [
      "Autenticação",
      "Pacientes",
      "Internações",
      "Exames",
      "Prescrições",
      "Faturamento",
    ],
    challenges: [
      "Definir fronteiras entre domínios hospitalares relacionados.",
      "Experimentar uma arquitetura híbrida sem perder clareza entre as camadas.",
      "Isolar o domínio de faturamento em um serviço próprio.",
    ],
    nextSteps: [],
    status: "Projeto acadêmico",
    visual: projectVisuals.hospital,
    github: { label: "Ver no GitHub", href: "TODO_REPLACE_GITHUB_HOSPIX" },
    demo: null,
  },
  {
    slug: "civitas",
    name: "Civitas — Sistema de Gestão Pública Municipal",
    shortName: "Civitas",
    type: "Projeto acadêmico · Gestão pública",
    tagline: "Processos municipais em uma base digital organizada.",
    overview:
      "Sistema voltado à centralização de processos administrativos e financeiros da gestão pública municipal.",
    context:
      "A administração pública municipal depende de informações consistentes para organizar processos e acompanhar rotinas administrativas e financeiras.",
    problem:
      "Processos descentralizados dificultam a organização das informações e a continuidade do trabalho entre diferentes áreas da administração.",
    solution:
      "O Civitas propõe uma aplicação web integrada a uma API REST e banco relacional para apoiar a digitalização e a organização da gestão municipal.",
    architecture: ["Aplicação web", "API REST", "Persistência relacional"],
    technologies: ["C#", "ASP.NET Core", "PostgreSQL", "Next.js", "TypeScript", "SQL"],
    modules: ["Processos administrativos", "Processos financeiros"],
    challenges: [
      "Modelar uma base capaz de representar processos da administração municipal.",
      "Manter a separação entre interface, API e persistência de dados.",
    ],
    nextSteps: [],
    status: "Projeto acadêmico",
    visual: projectVisuals.civic,
    github: { label: "Ver no GitHub", href: "TODO_REPLACE_GITHUB_CIVITAS" },
    demo: null,
  },
] as const satisfies readonly Project[];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
