import { projectVisuals, type Project } from "@/types/portfolio";

export const projects = [
  {
    slug: "sigo",
    name: "SIGO — Sistema de Informatização e Gerenciamento de Oficinas",
    shortName: "SIGO",
    type: "Sistema web full stack · Gestão de oficinas",
    tagline: "Gestão de oficina conectada ao histórico de cada veículo.",
    overview:
      "Projeto em equipe para centralizar clientes, oficinas, funcionários, veículos, serviços, peças e pedidos em uma aplicação web conectada a uma API REST.",
    context:
      "A operação de uma oficina reúne pessoas, veículos, serviços, peças e pedidos que precisam permanecer conectados durante todo o atendimento.",
    problem:
      "Controles separados dificultam acompanhar o relacionamento entre cliente, veículo, oficina e execução dos serviços.",
    solution:
      "O SIGO integra uma interface em Next.js a uma API ASP.NET Core 8 com PostgreSQL, autenticação JWT, regras de acesso, ViaCEP e relatórios.",
    architecture: [
      "Controllers",
      "Services",
      "Repositories",
      "DTOs",
      "Models",
      "Data",
    ],
    technologies: [
      "C#",
      "ASP.NET Core 8",
      "Entity Framework Core",
      "JWT",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Docker",
    ],
    modules: [
      "Autenticação e regras de acesso",
      "Clientes, oficinas e funcionários",
      "Veículos e histórico de serviços",
      "Serviços, peças e pedidos",
      "Relatórios e acompanhamento",
      "Integração de endereço com ViaCEP",
    ],
    challenges: [
      "Organizar múltiplos módulos e regras de negócio no mesmo sistema.",
      "Definir permissões para diferentes perfis com autenticação JWT.",
      "Manter frontend, API e persistência claramente separados.",
    ],
    nextSteps: [],
    role: "Desenvolvimento backend, regras de negócio, autenticação e integração do frontend com a API.",
    status: "Projeto em equipe",
    visual: projectVisuals.workshop,
    screenshots: [
      {
        src: "/projects/sigo/sigo-dashboard.webp",
        alt: "Dashboard do SIGO com indicadores de clientes, funcionários, serviços, peças, pedidos e veículos",
        caption: "Visão geral da operação da oficina",
        width: 1440,
        height: 1000,
      },
      {
        src: "/projects/sigo/sigo-veiculos.webp",
        alt: "Tela de veículos cadastrados no SIGO",
        caption: "Gestão de veículos e status de atendimento",
        width: 1440,
        height: 1000,
      },
      {
        src: "/projects/sigo/sigo-area-cliente.webp",
        alt: "Área do cliente do SIGO com veículos e histórico de serviços",
        caption: "Veículos e histórico na área do cliente",
        width: 900,
        height: 1000,
      },
    ],
    github: {
      label: "Ver backend no GitHub",
      href: "https://github.com/PI-SIGO/SIGO-BackEnd",
    },
    demo: {
      label: "Ver frontend no GitHub",
      href: "https://github.com/Carlos-Candido/teste-sigo-front",
    },
  },
  {
    slug: "civitas",
    name: "Civitas — Sistema de Gestão Pública Municipal",
    shortName: "Civitas",
    type: "ERP web · Gestão pública municipal",
    tagline: "Orçamento e despesas públicas em um fluxo digital rastreável.",
    overview:
      "ERP para organizar despesas, orçamentos, instituições, fornecedores, documentos e fluxos da administração pública municipal.",
    context:
      "A gestão municipal precisa relacionar instituições, secretarias, fornecedores, documentos, orçamento e execução de despesas.",
    problem:
      "Dados distribuídos entre áreas e controles separados reduzem a rastreabilidade e dificultam acompanhar o orçamento e as despesas.",
    solution:
      "O Civitas conecta um painel web a uma API ASP.NET Core 9 com PostgreSQL, autenticação JWT, paginação e auditoria de operações.",
    architecture: [
      "Controllers",
      "Services",
      "Repositories",
      "DTOs",
      "Entity Framework Core",
    ],
    technologies: [
      "C#",
      "ASP.NET Core 9",
      "Entity Framework Core",
      "JWT",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
    ],
    modules: [
      "Despesas e orçamentos",
      "Instituições e secretarias",
      "Fornecedores",
      "Documentos e fluxos",
      "Usuários e permissões",
      "Auditoria e paginação",
    ],
    challenges: [
      "Representar relacionamentos entre orçamento, instituições e despesas.",
      "Padronizar rotas e respostas em uma API com diversos recursos.",
      "Validar dados de fornecedor, despesa e secretaria antes da persistência.",
    ],
    nextSteps: [],
    role: "Participação no backend com validações de fornecedor, despesa e secretaria, além da refatoração das rotas da API.",
    status: "Projeto em equipe",
    visual: projectVisuals.civic,
    screenshots: [
      {
        src: "/projects/civitas/civitas-dashboard.webp",
        alt: "Dashboard do Civitas com resumo de orçamento e despesas municipais",
        caption: "Resumo operacional e financeiro",
        width: 1440,
        height: 1000,
      },
      {
        src: "/projects/civitas/civitas-despesas.webp",
        alt: "Tela de filtros e gestão de despesas no Civitas",
        caption: "Filtros e gestão de despesas",
        width: 1440,
        height: 1000,
      },
      {
        src: "/projects/civitas/civitas-instituicoes.webp",
        alt: "Tela de instituições municipais no Civitas",
        caption: "Instituições, gastos e saldos",
        width: 1440,
        height: 1000,
      },
    ],
    github: {
      label: "Ver backend no GitHub",
      href: "https://github.com/Fatec-ADS-AMS2025/civitas-backend",
    },
    demo: {
      label: "Ver frontend no GitHub",
      href: "https://github.com/Fatec-ADS-AMS2025/civitas-frontend",
    },
  },
  {
    slug: "flowzap",
    name: "FlowZap — CRM Conversacional",
    shortName: "FlowZap",
    type: "Projeto autoral · CRM conversacional",
    tagline: "Atendimento, agenda e automações no mesmo contexto.",
    overview:
      "CRM conversacional full stack que reúne atendimento, contatos, agenda, templates e automações em uma operação centralizada.",
    context:
      "Equipes que atendem por mensagens precisam alternar entre conversas, contatos, agenda e tarefas de acompanhamento.",
    problem:
      "Quando cada etapa fica em uma ferramenta diferente, o histórico se perde e o atendimento depende de ações manuais repetidas.",
    solution:
      "O FlowZap reúne a operação em uma interface Next.js e uma API ASP.NET Core 10 estruturada com Domain, Application, Infrastructure e API.",
    architecture: [
      "Domain",
      "Application",
      "Infrastructure",
      "API",
      "Frontend",
    ],
    technologies: [
      "C#",
      "ASP.NET Core 10",
      "CQRS",
      "SignalR",
      "JWT",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "TanStack Query",
    ],
    modules: [
      "Dashboard e funil de atendimento",
      "Conversas e contatos",
      "Agenda",
      "Automações",
      "Templates",
      "Tema e persistência da demonstração",
    ],
    challenges: [
      "Manter os mesmos contratos nos modos de API simulada e real.",
      "Separar casos de uso, domínio, persistência e camada HTTP.",
      "Preparar conversas em tempo real, lembretes e autenticação sem acoplar a interface.",
    ],
    nextSteps: [],
    role: "Concepção e desenvolvimento full stack do produto e do modo de demonstração.",
    status: "Projeto autoral · Repositório privado",
    visual: projectVisuals.conversation,
    screenshots: [
      {
        src: "/projects/flowzap/flowzap-dashboard.webp",
        alt: "Dashboard do FlowZap com métricas, gráfico e funil de atendimento",
        caption: "Visão geral do atendimento",
        width: 1440,
        height: 1357,
      },
      {
        src: "/projects/flowzap/flowzap-conversas.webp",
        alt: "Tela de conversas do FlowZap com lista de contatos e mensagens",
        caption: "Atendimento conversacional",
        width: 1440,
        height: 1000,
      },
      {
        src: "/projects/flowzap/flowzap-automacoes.webp",
        alt: "Tela de automações do FlowZap",
        caption: "Criação e ativação de automações",
        width: 1440,
        height: 1000,
      },
    ],
    github: null,
    demo: null,
  },
] as const satisfies readonly Project[];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);
