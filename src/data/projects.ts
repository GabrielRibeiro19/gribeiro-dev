import type { Project } from "./types";

/**
 * Featured projects (with caseStudySlug) appear as case cards, in this order;
 * the first one is the flagship and gets the wide card with its screenshot.
 * The rest appear in the freelance grid, screenshots first.
 */
export const projects: Project[] = [
  // ── Featured (case studies) ───────────────────────────────────────────
  {
    id: "piraturismo",
    name: "Pira Turismo",
    kind: "saas",
    tagline: {
      pt: "SaaS de turismo que criei do zero: agências publicam e vendem excursões, com IA para cadastrar viagens, anúncios nos grupos de WhatsApp e um site próprio para cada agência.",
      en: "Tourism SaaS I built from scratch: agencies publish and sell group trips, with AI to fill in trips, announcements in WhatsApp groups and a website of their own for each agency.",
    },
    url: "https://piraturismo.com.br",
    image: "/projects/piraturismo-painel.webp",
    logo: "/projects/logos/piraturismo.webp",
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Gemini + Claude", "WhatsApp"],
    caseStudySlug: "pira-turismo",
  },
  {
    id: "zig",
    name: "Zig — Eventos ao vivo",
    kind: "professional",
    tagline: {
      pt: "Dev fullstack via Cubos: pagamentos, adaptação ao CNPJ alfanumérico e a ferramenta interna que planeja a operação de eventos ao vivo.",
      en: "Fullstack developer via Cubos: payments, the alphanumeric CNPJ rollout and the internal tool that plans live-event operations.",
    },
    url: "https://zig.fun",
    stack: ["Node.js", "React", "TypeScript", "PostgreSQL", "AWS"],
    caseStudySlug: "zig-eventos-ao-vivo",
  },
  {
    id: "promoachei",
    name: "PromoAchei",
    kind: "saas",
    tagline: {
      pt: "Robô de ofertas que garimpa promoções na Shopee, no Mercado Livre e na Amazon, escreve a mensagem com IA e posta nos grupos de WhatsApp em fila, no horário certo.",
      en: "Deals bot that finds promotions on Shopee, Mercado Livre and Amazon, writes the message with AI and posts it to WhatsApp groups from a queue, at the right time.",
    },
    url: "https://promoachei.com.br",
    image: "/projects/promoachei.webp",
    stack: ["NestJS", "Next.js 16", "Prisma", "Evolution API", "LiteLLM"],
    caseStudySlug: "promoachei",
  },
  {
    id: "pirawebsites",
    name: "PiraWebSites",
    kind: "saas",
    tagline: {
      pt: "Minha marca de criação de sites: funil de leads WhatsApp-first e SEO local para 18 cidades.",
      en: "My website-building brand: WhatsApp-first lead funnel and local SEO for 18 cities.",
    },
    url: "https://pirawebsites.com.br",
    image: "/projects/pirawebsites.webp",
    stack: ["Next.js", "Tailwind", "SEO local", "JSON-LD", "GA4"],
    caseStudySlug: "pirawebsites",
  },
  {
    id: "grazy-modas",
    name: "Grazy Modas",
    kind: "freelance",
    tagline: {
      pt: "Loja virtual completa com painel administrativo próprio: catálogo, estoque e pedidos.",
      en: "Full online store with its own admin panel: catalog, inventory and orders.",
    },
    url: "https://grazymodas.com.br",
    image: "/projects/grazymodas.webp",
    stack: ["Next.js 16", "Prisma 7", "Auth.js", "Sentry", "Vitest"],
    caseStudySlug: "grazy-modas",
  },
  {
    id: "construtor-brandao",
    name: "Construtor Brandão",
    kind: "freelance",
    tagline: {
      pt: "Site institucional com CMS embutido para o cliente editar obras, depoimentos e conteúdo.",
      en: "Business website with a built-in CMS so the client can edit projects, testimonials and content.",
    },
    url: "https://construtorbrandao.com.br",
    stack: ["Next.js 16", "Payload CMS", "Tailwind v4", "shadcn/ui", "Neon"],
    caseStudySlug: "construtor-brandao",
  },

  // ── Freelance grid (delivered client sites) ───────────────────────────
  {
    id: "n3d",
    name: "N3D Impressions",
    kind: "freelance",
    tagline: {
      pt: "Loja de impressão 3D de Maringá: catálogo com carrinho que fecha o pedido no WhatsApp e um painel simples para a dona cadastrar peças e fotos.",
      en: "3D printing shop from Maringá: catalog with a cart that closes the order on WhatsApp and a simple panel for the owner to add items and photos.",
    },
    url: "https://www.n3dimpressions.com.br/",
    image: "/projects/n3d.webp",
    stack: ["Next.js 16", "Prisma 7", "Auth.js", "Neon", "Firebase Storage"],
  },
  {
    id: "portodosdoces",
    name: "Porto dos Doces",
    kind: "freelance",
    tagline: {
      pt: "Catálogo de doces de Piracicaba com o produto em 3D, aviso de aberto ou fechado na hora e painel da dona, com a API em NestJS.",
      en: "Dessert shop catalog from Piracicaba with the product in 3D, a live open/closed notice and an owner panel, backed by a NestJS API.",
    },
    url: "https://portodosdoces.com.br/",
    image: "/projects/portodosdoces.webp",
    stack: ["Next.js 16", "NestJS", "Three.js", "Playwright", "Lighthouse CI"],
  },
  {
    id: "visionx",
    name: "VisionX Solutions",
    kind: "freelance",
    tagline: {
      pt: "Site de empresa de segurança eletrônica e TI no Rio de Janeiro: serviços, galeria, blog, tema claro e escuro e orçamento pelo WhatsApp.",
      en: "Website for an electronic security and IT company in Rio de Janeiro: services, gallery, blog, light and dark themes and quotes over WhatsApp.",
    },
    url: "https://visionxsolutions.com.br/",
    image: "/projects/visionx.webp",
    stack: ["Next.js 16", "Tailwind v4", "Motion"],
  },
  {
    id: "levendoschi",
    name: "Levendoschi Engenharia",
    kind: "freelance",
    tagline: {
      pt: "Landing de conversão para escritório de engenharia em Vinhedo: o visitante manda a planta pelo WhatsApp e recebe o orçamento.",
      en: "Conversion landing page for an engineering firm in Vinhedo: visitors send their floor plan over WhatsApp and get a quote.",
    },
    url: "https://www.levendoschiengenharia.com.br/",
    image: "/projects/levendoschi.webp",
    stack: ["Next.js 16", "Tailwind v4", "SEO local"],
  },
  {
    id: "bressan",
    name: "Bressan Centro Automotivo",
    kind: "freelance",
    tagline: {
      pt: "Landing de oficina mecânica em Jundiaí com 45 serviços e agendamento pelo WhatsApp.",
      en: "Landing page for an auto repair shop in Jundiaí, with 45 services and booking over WhatsApp.",
    },
    url: "https://bressancentroautomotivo.com.br/",
    image: "/projects/bressan.webp",
    stack: ["Next.js 16", "Tailwind v4", "SEO local"],
  },
  {
    id: "chacara-recanto",
    name: "Chácara Recanto da Paz",
    kind: "freelance",
    tagline: {
      pt: "Site com calendário de disponibilidade e painel próprio para o dono gerenciar reservas, fotos e álbuns.",
      en: "Website with an availability calendar and its own panel for the owner to manage bookings, photos and albums.",
    },
    url: "https://www.chacararecantodapaz.com.br/",
    image: "/projects/chacara.webp",
    logo: "/projects/logos/chacara.svg",
    stack: ["Next.js 16", "Prisma", "NextAuth", "React Query"],
  },
  {
    id: "aluguelmesas",
    name: "Aluguel de Mesas Gonçalo",
    kind: "freelance",
    tagline: {
      pt: "Catálogo de locação com carrinho, reserva com endereço pelo CEP e dados do cliente preenchidos pelo telefone.",
      en: "Rental catalog with a cart, bookings with the address filled in from the zip code and returning customers recognized by phone.",
    },
    url: "https://www.aluguelmesasgoncalo.com.br/",
    image: "/projects/aluguelmesas.webp",
    logo: "/projects/logos/aluguelmesas.webp",
    stack: ["Next.js 16", "Prisma", "NextAuth", "Vitest"],
  },
  {
    id: "gastodaobra",
    name: "Gasto da Obra",
    kind: "freelance",
    tagline: {
      pt: "Sistema para controle de gastos financeiros de obras e construções.",
      en: "System for tracking construction project expenses.",
    },
    url: "https://www.gastodaobra.com.br/",
    image: "/projects/gastodaobra.webp",
    logo: "/projects/logos/gastodaobra.webp",
    stack: ["Next.js", "Node.js"],
  },
  {
    id: "polizel",
    name: "Polizel Florestal",
    kind: "freelance",
    tagline: {
      pt: "Site institucional para produção florestal de eucalipto, madeira e biomassa.",
      en: "Business website for eucalyptus, timber and biomass forestry production.",
    },
    url: "https://www.polizelflorestal.com/",
    image: "/projects/polizel.webp",
    logo: "/projects/logos/polizel.webp",
    stack: ["Next.js 16", "Tailwind v4"],
  },
  {
    id: "drfrancisco",
    name: "Dr. Francisco Menezes",
    kind: "freelance",
    tagline: {
      pt: "Site institucional com blog para autoridade e conteúdo médico.",
      en: "Business website with a blog for authority and medical content.",
    },
    url: "https://www.drfranciscomenezes.com.br/",
    image: "/projects/drfrancisco.webp",
    logo: "/projects/logos/drfrancisco.webp",
    stack: ["Next.js 16", "Tailwind"],
  },
  {
    id: "rodrigues",
    name: "Rodrigues Marcenaria",
    kind: "freelance",
    tagline: {
      pt: "Site institucional com blog e galeria filtrada por ambiente para marcenaria sob medida.",
      en: "Business website with a blog and a gallery filtered by room for a custom woodworking shop.",
    },
    url: "https://www.rodriguesmarcenaria.com.br/",
    image: "/projects/rodrigues.webp",
    logo: "/projects/logos/rodrigues.svg",
    stack: ["Next.js 16", "Tailwind"],
  },
  {
    id: "jpclog",
    name: "JPC Log Transportes",
    kind: "freelance",
    tagline: {
      pt: "Site institucional com blog para empresa de transportes.",
      en: "Business website with a blog for a logistics company.",
    },
    // Parceria encerrada em 2026 junto com as atividades da empresa; o
    // dominio saiu do ar. O link aponta para a pagina de caso no site da
    // PiraWebSites — sem isso o visitante cairia numa pagina de erro.
    url: "https://pirawebsites.com.br/portfolio/jpc-log-transportes",
    image: "/projects/jpclog.webp",
    logo: "/projects/logos/jpclog.webp",
    stack: ["Next.js", "Tailwind"],
  },
  {
    id: "bestpremium",
    name: "Best Premium",
    kind: "freelance",
    tagline: {
      pt: "Landing page focada em conversão e apresentação da marca.",
      en: "Landing page focused on conversion and brand presentation.",
    },
    url: "https://bestpremium.com.br/",
    image: "/projects/bestpremium.webp",
    logo: "/projects/logos/bestpremium.webp",
    stack: ["Next.js 16", "Tailwind"],
  },
];
