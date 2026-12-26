import type { ExperienceItem } from "./types";

export const experience: ExperienceItem[] = [
  {
    id: "cubos-zig",
    company: "Cubos Tecnologia",
    client: "Zig",
    url: "https://zig.fun",
    role: {
      pt: "Desenvolvedor Fullstack Pleno",
      en: "Mid-level Fullstack Developer",
    },
    summary: {
      pt: "Alocado à Zig, referência em tecnologia para o entretenimento ao vivo. Comecei na tribo de Payments e hoje atuo na tribo de Produtos Internos, no backend e no frontend das soluções que rodam em grandes eventos, arenas e operações de alto volume.",
      en: "Allocated to Zig, a leading live-entertainment technology company. I started in the Payments tribe and today work in the Internal Products tribe, on the backend and frontend of products that run at large events, arenas and high-volume operations.",
    },
    highlights: {
      pt: [
        "Adaptação ao CNPJ alfanumérico da Receita Federal: novo cálculo do dígito verificador, validadores unificados e feature flag ligada em cerca de 12 áreas do produto",
        "Payments: extrato financeiro e carteira dos estabelecimentos, saques e antecipações, integrações com adquirentes e Pix e conciliação de transações pendentes",
        "Produtos Internos: ferramenta de planejamento da operação de eventos, com ordem de serviço em etapas, rotinas idempotentes e avanço automático de etapas atrás de feature flag",
        "Migração da integração com o CRM por webhook, com trava por transação e reenvio sem duplicar",
        "Investigação de bugs de produção com consultas só de leitura, correções com teste e code review no GitLab",
        "Observabilidade com Grafana, Loki e Datadog; Claude Code com MCPs de GitLab, ClickUp e Slack no dia a dia",
      ],
      en: [
        "Adapted the product to Brazil's new alphanumeric CNPJ (company tax ID): new check-digit calculation, unified validators and a feature flag rolled out across about 12 product areas",
        "Payments: merchants' financial statement and wallet, withdrawals and prepayments, acquirer and Pix integrations and reconciliation of pending transactions",
        "Internal Products: a tool to plan each event's operation, with a step-by-step service order, idempotent jobs and automatic stage progression behind a feature flag",
        "Migrated the CRM integration to webhooks, with a transaction lock and retries that never duplicate",
        "Production bug investigation with read-only queries, fixes backed by tests and code review on GitLab",
        "Observability with Grafana, Loki and Datadog; Claude Code with GitLab, ClickUp and Slack MCPs day to day",
      ],
    },
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Datadog", "Grafana"],
    start: "2025-05",
    end: null,
  },
  {
    id: "smartbreeder",
    company: "SmartBreeder",
    role: {
      pt: "Desenvolvedor Front End Júnior",
      en: "Junior Front End Developer",
    },
    summary: {
      pt: "Desenvolvimento de novas telas do sistema da empresa com ReactJS, a partir de protótipos do Figma e do design system do software.",
      en: "Built new screens for the company's system with ReactJS, from Figma prototypes and the product's design system.",
    },
    highlights: {
      pt: [
        "Criação de telas seguindo layout prototipado no Figma",
        "Componentes reutilizáveis dentro do design system",
        "Integração e consumo de APIs",
      ],
      en: [
        "Screens built from layouts prototyped in Figma",
        "Reusable components within the design system",
        "API integration and consumption",
      ],
    },
    stack: ["React", "TypeScript", "Figma"],
    start: "2024-09",
    end: "2025-05",
  },
  {
    id: "tbrweb-dev",
    company: "TBrWeb",
    role: {
      pt: "Desenvolvedor Full Stack Júnior",
      en: "Junior Full Stack Developer",
    },
    summary: {
      pt: "Mais de 20 sites entregues para clientes, com layouts exclusivos, de ponta a ponta: do front ao deploy.",
      en: "Delivered 20+ client websites with custom layouts, end to end: from frontend to deploy.",
    },
    highlights: {
      pt: [
        "Sites codados à mão em HTML, CSS, JavaScript e ASP clássico, respeitando a identidade visual de cada cliente",
        "Sites e sistemas também com React, Next.js, Node.js e Tailwind",
        "Configuração e otimização de SEO nos sites dos clientes",
        "Integrações com APIs, desenvolvimento de backend e front-end",
        "Deploy completo: configuração de servidores na AWS e apontamento de domínios/subdomínios",
        "Atendimento a clientes: correção de bugs, melhorias e e-mail corporativo na hospedagem própria da empresa",
      ],
      en: [
        "Websites hand-coded in HTML, CSS, JavaScript and Classic ASP, honoring each client's visual identity",
        "Websites and systems with React, Next.js, Node.js and Tailwind as well",
        "SEO setup and optimization for client websites",
        "API integrations, backend and frontend development",
        "Full deployment: AWS server setup and domain/subdomain configuration",
        "Client support: bug fixes, improvements and corporate email on the company's own hosting",
      ],
    },
    stack: ["HTML", "CSS", "JavaScript", "ASP", "React", "Next.js", "Node.js", "Tailwind", "AWS"],
    start: "2022-07",
    end: "2024-08",
  },
  {
    id: "tbrweb-helpdesk",
    company: "TBrWeb",
    role: {
      pt: "Suporte Técnico Help Desk",
      en: "Help Desk Technical Support",
    },
    summary: {
      pt: "Porta de entrada na tecnologia: suporte técnico e resolução de problemas — de estagiário a efetivado em 6 meses, e de lá para o time de desenvolvimento.",
      en: "My way into tech: technical support and troubleshooting — from intern to full-time in 6 months, and from there to the development team.",
    },
    highlights: {
      pt: [],
      en: [],
    },
    stack: [],
    start: "2021-06",
    end: "2022-07",
  },
  {
    id: "qsorriso",
    company: "Clínicas QSorriso",
    role: {
      pt: "Telemarketing",
      en: "Telemarketing",
    },
    summary: {
      pt: "Prospecção de clientes e agendamento de consultas. A base de comunicação e experiência do cliente que carrego até hoje no trabalho com times e usuários.",
      en: "Customer prospecting and appointment scheduling. The foundation in communication and customer experience I still carry into my work with teams and users.",
    },
    highlights: {
      pt: [],
      en: [],
    },
    stack: [],
    start: "2020-12",
    end: "2021-05",
  },
];
