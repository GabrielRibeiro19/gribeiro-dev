import type { CaseStudy } from "./types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "zig-eventos-ao-vivo",
    projectId: "zig",
    title: {
      pt: "Pagamentos, CNPJ alfanumérico e ferramentas internas para eventos ao vivo",
      en: "Payments, alphanumeric CNPJ and internal tools for live events",
    },
    subtitle: {
      pt: "Zig · via Cubos Tecnologia",
      en: "Zig · via Cubos Tecnologia",
    },
    role: {
      pt: "Desenvolvedor Fullstack Pleno",
      en: "Mid-level Fullstack Developer",
    },
    period: {
      pt: "mai 2025 — atual",
      en: "May 2025 — present",
    },
    problem: {
      pt: [
        "A Zig é referência em tecnologia para o entretenimento ao vivo no Brasil: suas soluções rodam em grandes eventos, arenas e operações com milhares de pessoas ao mesmo tempo. Uma mudança no pagamento ou no fechamento de um evento não pode parar a operação no meio de um show.",
        "Alocado pela Cubos Tecnologia, trabalho no backend e no frontend das soluções que sustentam essas operações, do dinheiro que entra ao planejamento do evento seguinte.",
      ],
      en: [
        "Zig is a leading technology company for live entertainment in Brazil: its products run at large events, arenas and operations with thousands of people at once. A change to payments or to an event's closing cannot stop the operation in the middle of a show.",
        "Allocated through Cubos Tecnologia, I work on the backend and frontend of the products behind these operations, from the money coming in to planning the next event.",
      ],
    },
    solution: {
      pt: [
        "Comecei na tribo de Payments, no extrato financeiro e na carteira dos estabelecimentos: filtros, saldo com entradas e saídas, visão por competência e por caixa, lançamentos futuros e o fluxo de saques e antecipações. Também trabalhei em integrações com adquirentes e com o Pix (conferência da chave antes de pagar, limites e divisão de saques grandes) e na conciliação de transações pendentes, com rotina agendada, aprovação por permissão e estorno.",
        "Fiz a adaptação ao CNPJ alfanumérico da Receita Federal: um value object com o novo cálculo do dígito verificador (cada caractere vale o código ASCII menos 48), quatro validadores antigos unificados num só, colunas e queries ajustadas e uma feature flag ligada área por área em cerca de 12 partes do produto, como fiscal, saques, adquirência, antecipação, relatórios e login do PDV. No frontend, máscaras e schemas Zod com a mesma validação.",
        "Hoje, na tribo de Produtos Internos, construo a ferramenta que a empresa usa para planejar a operação de cada evento: criação da ordem de serviço em etapas, envio de materiais para a logística por uma rotina idempotente, publicação de vagas numa plataforma de staffing e o avanço automático de etapas, entregue em quatro merge requests encadeados atrás de feature flag. Migrei também a integração com o CRM: a ordem de serviço nasce por webhook, com trava por transação para pedidos simultâneos e reenvio que não duplica.",
        "Parte do trabalho é investigar bugs de produção com consultas só de leitura e corrigir com teste: data e fuso horário, cobrança errada no fechamento, condição de corrida em permissões. Reviso merge requests dos colegas no GitLab e acompanho a saúde da plataforma no Grafana, no Loki e no Datadog. No dia a dia uso o Claude Code com uma worktree por tarefa, MCPs de GitLab, ClickUp e Slack e entrega guiada por spec.",
      ],
      en: [
        "I started in the Payments tribe, on the merchants' financial statement and wallet: filters, balance with inflows and outflows, accrual and cash views, scheduled entries and the withdrawal and prepayment flows. I also worked on integrations with acquirers and with Pix (checking the key before paying, limits and splitting large withdrawals) and on reconciling pending transactions, with a scheduled job, permission-based approval and reversals.",
        "I adapted the product to Brazil's new alphanumeric CNPJ (company tax ID): a value object with the new check-digit calculation (each character is worth its ASCII code minus 48), four legacy validators merged into one, columns and queries adjusted, and a feature flag turned on area by area across about 12 parts of the product, such as tax, withdrawals, acquiring, prepayments, reports and POS login. On the frontend, masks and Zod schemas with the same validation.",
        "Today, in the Internal Products tribe, I build the tool the company uses to plan each event's operation: a step-by-step service order wizard, a job that sends materials to logistics idempotently, posting jobs to a staffing platform and automatic stage progression, shipped in four chained merge requests behind a feature flag. I also migrated the CRM integration: the service order is created by webhook, with a transaction lock for concurrent requests and retries that never duplicate.",
        "Part of the work is investigating production bugs with read-only queries and fixing them with tests: dates and time zones, wrong charges at closing, a race condition in permissions. I review teammates' merge requests on GitLab and watch the platform's health in Grafana, Loki and Datadog. Day to day I use Claude Code with one worktree per task, GitLab, ClickUp and Slack MCPs and spec-driven delivery.",
      ],
    },
    stack: [
      {
        label: { pt: "Backend", en: "Backend" },
        items: ["Node.js", "TypeScript", "Express", "Knex", "PostgreSQL", "Redis + BullMQ", "Jest"],
      },
      {
        label: { pt: "Frontend", en: "Frontend" },
        items: ["React 19", "Vite", "TanStack Query", "Tailwind", "MobX", "Zod"],
      },
      {
        label: { pt: "Cloud & observabilidade", en: "Cloud & observability" },
        items: ["AWS (RDS, S3)", "OpenTelemetry", "Grafana", "Loki", "Datadog"],
      },
      {
        label: { pt: "Fluxo de trabalho", en: "Workflow" },
        items: ["GitLab", "Code review", "Feature flags", "ClickUp", "Claude Code"],
      },
    ],
    results: [
      {
        value: { pt: "CNPJ alfanumérico", en: "Alphanumeric CNPJ" },
        label: {
          pt: "em cerca de 12 áreas do produto, com feature flag",
          en: "across about 12 product areas, behind a feature flag",
        },
      },
      {
        value: { pt: "2 tribos", en: "2 tribes" },
        label: {
          pt: "Payments e Produtos Internos",
          en: "Payments and Internal Products",
        },
      },
      {
        value: { pt: "Ponta a ponta", en: "End to end" },
        label: {
          pt: "do banco de dados à tela, com testes",
          en: "from the database to the screen, with tests",
        },
      },
    ],
    images: [],
    links: { live: "https://zig.fun" },
    confidential: true,
  },
  {
    slug: "pira-turismo",
    projectId: "piraturismo",
    title: {
      pt: "Do site de uma agência a um SaaS de turismo com IA e WhatsApp",
      en: "From one agency's website to a tourism SaaS with AI and WhatsApp",
    },
    subtitle: {
      pt: "Pira Turismo · produto próprio",
      en: "Pira Turismo · own product",
    },
    role: {
      pt: "Idealizador e desenvolvedor fullstack",
      en: "Creator and fullstack developer",
    },
    period: {
      pt: "2026 — atual",
      en: "2026 — present",
    },
    problem: {
      pt: [
        "Agências de excursão do interior vendem pelo WhatsApp: o pacote sai num flyer, a lista de passageiros fica num caderno e cada parcela é cobrada de cabeça. O viajante não tem onde comparar as saídas da cidade dele, e a agência pequena não tem site nem tempo para manter um.",
        "O que começou como o site de uma agência de Piracicaba virou um marketplace com painel de gestão: a agência cadastra a viagem, o Pira Turismo divulga e acompanha a operação até o embarque. Hoje 12 agências aprovadas publicam por ele, com 161 viagens publicadas e anúncios em 16 grupos de WhatsApp, um por cidade de embarque.",
      ],
      en: [
        "Small-town group-trip agencies sell over WhatsApp: the package goes out as a flyer, the passenger list lives in a notebook and every installment is chased from memory. Travelers have nowhere to compare departures from their own city, and a small agency has neither a website nor the time to keep one.",
        "What started as the website of one agency in Piracicaba became a marketplace with a management panel: the agency lists the trip, Pira Turismo promotes it and follows the operation until boarding. Today 12 approved agencies publish through it, with 161 trips published and announcements in 16 WhatsApp groups, one per departure city.",
      ],
    },
    solution: {
      pt: [
        "São dois Next.js num monorepo Turborepo (o site dos viajantes e o painel das agências) e uma API NestJS com Prisma e PostgreSQL: 97 módulos, 642 rotas, 114 tabelas e 4.792 testes automatizados. Cada agência só enxerga o que é dela, cada pessoa da equipe só as áreas do seu perfil de acesso, e os recursos pagos seguem o plano, com exceções que o super admin libera por agência e com prazo.",
        "A IA entra onde a agência perde tempo. Ela cola o anúncio do WhatsApp ou manda o flyer, e a viagem sai preenchida. A arte da viagem é desenhada pela IA e conferida por um segundo modelo, que lê a imagem e compara os textos. Roteiro, ideias de pacote e posts do blog partem de uma pesquisa no Google com fonte. São 24 tarefas de IA, cada uma com um modelo principal e um de reserva, escolhidos numa tela do super admin e roteados por um gateway LiteLLM. O que o modelo costuma errar fica no código: data, ano e feriado são calculados, e promoção ou número de vagas só entram com o trecho do anúncio que prova.",
        "O WhatsApp é o canal principal. Viagem nova vira anúncio nos grupos das cidades de embarque, com fila, reserva antes do envio e nova tentativa com espera crescente. São dois provedores (Evolution API para enviar, Whapi para administrar os grupos) e um monitor que me avisa quando um deles cai. A equipe da agência conversa com um assistente no WhatsApp que consulta inscritos e parcelas e cria rascunho de viagem por texto, flyer ou áudio; qualquer alteração só acontece depois de um \"sim\" conferido na mensagem original.",
        "Cada agência ganha um site próprio, no subdomínio ou no domínio dela, registrado pela API da Vercel com prova de posse por registro TXT. Por trás da venda há parcelas com Pix copia e cola no padrão do Banco Central (BR Code com CRC16), recibo e contrato em PDF, mapa de assentos por ônibus, lista de espera com vaga reservada por 24 horas e suporte em tempo real por SSE.",
        "A produção roda numa VM com Docker Compose e Caddy, e o deploy pelo GitHub Actions só termina quando o health check responde. Os logs saem do Pino para o Loki e o Grafana, e um vigia me avisa por e-mail e WhatsApp quando uma das 31 rotinas agendadas falha ou atrasa.",
      ],
      en: [
        "There are two Next.js apps in a Turborepo monorepo (the travelers' site and the agencies' panel) and a NestJS API with Prisma and PostgreSQL: 97 modules, 642 routes, 114 tables and 4,792 automated tests. Each agency sees only its own data, each team member only the areas of their access profile, and paid features follow the plan, with per-agency exceptions the super admin can grant for a set period.",
        "AI goes where agencies lose time. They paste the WhatsApp ad or upload the flyer, and the trip comes out filled in. The trip artwork is drawn by AI and checked by a second model that reads the image and compares the text. Itineraries, package ideas and blog posts start from a Google search with sources. There are 24 AI tasks, each with a primary and a fallback model, picked on a super admin screen and routed through a LiteLLM gateway. What models usually get wrong lives in code: dates, years and holidays are calculated, and promotions or seat counts only go in with the quote from the ad that proves them.",
        "WhatsApp is the main channel. A new trip becomes an announcement in the groups of its departure cities, with a queue, a reservation before each send and retries with growing backoff. There are two providers (Evolution API to send, Whapi to manage the groups) and a monitor that alerts me when either goes down. The agency team chats with a WhatsApp assistant that looks up passengers and installments and drafts trips from text, a flyer or a voice note; any change only happens after a \"yes\" checked against the original message.",
        "Each agency gets a website of its own, on a subdomain or its own domain, registered through the Vercel API with ownership proven by a TXT record. Behind the sale there are installments with Pix codes following the Central Bank standard (BR Code with CRC16), receipts and contracts in PDF, seat maps per bus, a waitlist that holds a seat for 24 hours and real-time support over SSE.",
        "Production runs on a VM with Docker Compose and Caddy, and the GitHub Actions deploy only finishes once the health check responds. Logs flow from Pino to Loki and Grafana, and a watchdog alerts me by email and WhatsApp when one of the 31 scheduled jobs fails or runs late.",
      ],
    },
    stack: [
      {
        label: { pt: "Frontend", en: "Frontend" },
        items: ["Next.js 15", "React 19", "TypeScript", "Tailwind v4", "shadcn/ui", "React Query"],
      },
      {
        label: { pt: "Backend", en: "Backend" },
        items: ["NestJS", "Prisma", "PostgreSQL", "Jest", "pdfkit", "sharp"],
      },
      {
        label: { pt: "IA", en: "AI" },
        items: ["Gemini", "Claude", "LiteLLM", "Google Search grounding"],
      },
      {
        label: { pt: "Integrações", en: "Integrations" },
        items: ["Evolution API", "Whapi.Cloud", "Vercel API", "Resend", "Firebase Storage", "Web Push"],
      },
      {
        label: { pt: "Infra & observabilidade", en: "Infra & observability" },
        items: ["Docker Compose", "Caddy", "GitHub Actions", "Grafana", "Loki", "Turborepo"],
      },
    ],
    results: [
      {
        value: { pt: "161 viagens", en: "161 trips" },
        label: {
          pt: "publicadas por 12 agências aprovadas",
          en: "published by 12 approved agencies",
        },
      },
      {
        value: { pt: "4.792 testes", en: "4,792 tests" },
        label: {
          pt: "automatizados na API",
          en: "automated in the API",
        },
      },
      {
        value: { pt: "24 tarefas de IA", en: "24 AI tasks" },
        label: {
          pt: "cada uma com um modelo de reserva",
          en: "each with a fallback model",
        },
      },
    ],
    images: [
      {
        src: "/projects/piraturismo-painel.webp",
        alt: {
          pt: "Painel da agência no Pira Turismo, com viagens, inscritos, leads e receita (agência de demonstração)",
          en: "Agency dashboard in Pira Turismo, with trips, passengers, leads and revenue (demo agency)",
        },
      },
      {
        src: "/projects/piraturismo-importar-ia.webp",
        alt: {
          pt: "Edição de viagem com o Importar com IA, que preenche a viagem a partir do anúncio ou do flyer",
          en: "Trip editor with Import with AI, which fills in the trip from the ad or the flyer",
        },
      },
      {
        src: "/projects/piraturismo-site-agencia.webp",
        alt: {
          pt: "Site próprio de uma agência, gerado pelo Pira Turismo (agência de demonstração)",
          en: "An agency's own website, generated by Pira Turismo (demo agency)",
        },
      },
    ],
    links: { live: "https://piraturismo.com.br" },
  },
  {
    slug: "promoachei",
    projectId: "promoachei",
    title: {
      pt: "Um robô que garimpa ofertas e posta no WhatsApp sozinho",
      en: "A bot that finds deals and posts them to WhatsApp on its own",
    },
    subtitle: {
      pt: "PromoAchei · produto próprio",
      en: "PromoAchei · own product",
    },
    role: {
      pt: "Idealizador e desenvolvedor fullstack",
      en: "Creator and fullstack developer",
    },
    period: {
      pt: "jul 2026 — atual",
      en: "Jul 2026 — present",
    },
    problem: {
      pt: [
        "Grupo de ofertas no WhatsApp dá trabalho o dia inteiro: achar a promoção, gerar o link de afiliado, escrever a mensagem, postar e não repetir o mesmo produto. Feito à mão, o grupo para quando a pessoa para.",
        "Quis transformar esse trabalho num sistema que roda sozinho, com um painel para revisar o que entra e um site público com as ofertas.",
      ],
      en: [
        "A WhatsApp deals group is a full-day job: find the promotion, generate the affiliate link, write the message, post it and avoid repeating the same product. Done by hand, the group stops when the person stops.",
        "I wanted to turn that work into a system that runs on its own, with a panel to review what comes in and a public site listing the deals.",
      ],
    },
    solution: {
      pt: [
        "A API em NestJS, com Prisma e PostgreSQL, busca ofertas por conectores: a Shopee pela API de afiliados, o Mercado Livre pela API oficial de catálogo e a Amazon. Um radar também lê grupos de ofertas e transforma cada mensagem com um produto numa descoberta, sem duplicar o mesmo item.",
        "Na aprovação, a IA escreve a mensagem. No piloto automático, ela escolhe o que postar entre candidatos já pontuados por desconto, avaliação e vendas. Antes disso, o código tira os produtos parecidos demais (similaridade de Jaccard entre os títulos): numa busca por \"smart tv\", o piloto chegou a trazer cinco controles remotos.",
        "A postagem é uma fila. Um cron confere a cada 10 segundos a janela de horário, no fuso de São Paulo com o servidor em UTC, e o intervalo mínimo entre posts, com trava contra execução duplicada. Cada oferta vai para os grupos e canais das categorias dela pela Evolution API, e o link curto do site conta os cliques separando os de robôs.",
        "O painel em Next.js 16 mostra descobertas, fila, histórico e configurações, e o site público lista as ofertas ativas. A API roda na mesma VM do Pira Turismo, com deploy pelo GitHub Actions, e o front fica na Vercel.",
      ],
      en: [
        "The NestJS API, with Prisma and PostgreSQL, fetches deals through connectors: Shopee through its affiliate API, Mercado Livre through the official catalog API, and Amazon. A radar also reads deal groups and turns each single-product message into a discovery, without duplicating items.",
        "On approval, AI writes the message. On autopilot, it picks what to post among candidates already scored by discount, rating and sales. Before that, code removes products that are too similar (Jaccard similarity between titles): searching for \"smart tv\", the autopilot once brought back five remote controls.",
        "Posting is a queue. A cron checks every 10 seconds the posting window, in São Paulo time while the server runs on UTC, and the minimum gap between posts, with a lock against overlapping runs. Each deal goes to the groups and channels of its categories through the Evolution API, and the site's short link counts clicks, separating bot traffic.",
        "The Next.js 16 panel shows discoveries, the queue, history and settings, and the public site lists active deals. The API runs on the same VM as Pira Turismo, deployed through GitHub Actions, and the frontend lives on Vercel.",
      ],
    },
    stack: [
      {
        label: { pt: "Backend", en: "Backend" },
        items: ["NestJS 11", "Prisma", "PostgreSQL", "Cron jobs"],
      },
      {
        label: { pt: "Frontend", en: "Frontend" },
        items: ["Next.js 16", "React 19", "Tailwind", "shadcn/ui"],
      },
      {
        label: { pt: "Integrações", en: "Integrations" },
        items: ["Evolution API", "Shopee Afiliados", "Mercado Livre API", "LiteLLM"],
      },
      {
        label: { pt: "Infra", en: "Infra" },
        items: ["Docker", "GitHub Actions", "Vercel"],
      },
    ],
    results: [
      {
        value: { pt: "3 lojas", en: "3 stores" },
        label: {
          pt: "Shopee, Mercado Livre e Amazon conectadas",
          en: "Shopee, Mercado Livre and Amazon connected",
        },
      },
      {
        value: { pt: "10 segundos", en: "10 seconds" },
        label: {
          pt: "entre cada conferência da fila de postagem",
          en: "between each check of the posting queue",
        },
      },
      {
        value: { pt: "No ar", en: "Live" },
        label: {
          pt: "em promoachei.com.br",
          en: "at promoachei.com.br",
        },
      },
    ],
    images: [
      {
        src: "/projects/promoachei.webp",
        alt: {
          pt: "Página inicial do PromoAchei, com as ofertas ao vivo e as lojas",
          en: "PromoAchei home page, with live deals and stores",
        },
      },
    ],
    links: { live: "https://promoachei.com.br" },
  },
  {
    slug: "pirawebsites",
    projectId: "pirawebsites",
    title: {
      pt: "A marca por trás dos sites: funil de leads e SEO local",
      en: "The brand behind the websites: lead funnel and local SEO",
    },
    subtitle: {
      pt: "PiraWebSites · marca própria",
      en: "PiraWebSites · own brand",
    },
    role: {
      pt: "Fundador e desenvolvedor",
      en: "Founder and developer",
    },
    period: {
      pt: "2024 — atual",
      en: "2024 — present",
    },
    problem: {
      pt: [
        "Trabalhos freelance chegavam por indicação, mas sem uma marca era difícil transmitir confiança, mostrar portfólio e captar clientes de forma previsível em Piracicaba e região.",
        "Pequenos negócios locais buscam 'criação de sites' no Google e acabam em plataformas genéricas — faltava uma presença que competisse nessa busca e convertesse a visita em conversa.",
      ],
      en: [
        "Freelance work came through referrals, but without a brand it was hard to convey trust, showcase a portfolio and win clients predictably in Piracicaba and the surrounding region.",
        "Local small businesses search Google for 'website creation' and land on generic platforms — what was missing was a presence that could compete for that search and turn the visit into a conversation.",
      ],
    },
    solution: {
      pt: [
        "Criei a PiraWebSites: site próprio em Next.js com App Router, desenhado para conversão — formulário curto (nome + WhatsApp) já no hero, que envia e-mail e abre o WhatsApp com mensagem pré-preenchida. Funil WhatsApp-first do primeiro clique ao fechamento.",
        "SEO local de verdade: 28 landing pages estáticas por cidade (/criacao-de-sites-em-[cidade]) geradas com generateStaticParams, JSON-LD LocalBusiness e FAQPage, sitemap e metadados por página — cada cidade da região com a sua porta de entrada indexável.",
        "A marca vai além do site: portfólio de clientes integrado, páginas de proposta comercial personalizadas por cliente e um kit de conteúdo para Instagram com posts e stories gerados a partir de templates HTML.",
      ],
      en: [
        "I created PiraWebSites: my own Next.js App Router website designed for conversion — a short form (name + WhatsApp) right in the hero that sends an email and opens WhatsApp with a pre-filled message. A WhatsApp-first funnel from first click to closing.",
        "Real local SEO: 28 static per-city landing pages (/criacao-de-sites-em-[city]) generated with generateStaticParams, LocalBusiness and FAQPage JSON-LD, sitemap and per-page metadata — every city in the region gets its own indexable entry point.",
        "The brand goes beyond the site: an integrated client portfolio, per-client commercial proposal pages and an Instagram content kit with posts and stories generated from HTML templates.",
      ],
    },
    stack: [
      {
        label: { pt: "Frontend", en: "Frontend" },
        items: ["Next.js (App Router)", "Tailwind", "Framer Motion"],
      },
      {
        label: { pt: "Conversão & SEO", en: "Conversion & SEO" },
        items: ["SSG por cidade", "JSON-LD LocalBusiness", "RHF + Zod", "Nodemailer", "GA4"],
      },
    ],
    results: [
      {
        value: { pt: "10+ sites", en: "10+ websites" },
        label: {
          pt: "entregues sob a marca para clientes da região",
          en: "delivered under the brand for regional clients",
        },
      },
      {
        value: { pt: "28 cidades", en: "28 cities" },
        label: {
          pt: "landing pages de SEO local indexáveis",
          en: "indexable local-SEO landing pages",
        },
      },
      {
        value: { pt: "WhatsApp-first", en: "WhatsApp-first" },
        label: {
          pt: "funil de captação do hero ao fechamento",
          en: "lead funnel from hero to closing",
        },
      },
    ],
    images: [
      {
        src: "/projects/pirawebsites.webp",
        alt: {
          pt: "Página inicial do site da PiraWebSites",
          en: "PiraWebSites home page",
        },
      },
    ],
    links: { live: "https://pirawebsites.com.br" },
  },
  {
    slug: "grazy-modas",
    projectId: "grazy-modas",
    title: {
      pt: "E-commerce completo com painel administrativo próprio",
      en: "Full e-commerce with its own admin panel",
    },
    subtitle: {
      pt: "Grazy Modas · freelance",
      en: "Grazy Modas · freelance",
    },
    role: {
      pt: "Desenvolvedor fullstack (freelance)",
      en: "Fullstack developer (freelance)",
    },
    period: {
      pt: "2026 — atual",
      en: "2026 — present",
    },
    problem: {
      pt: [
        "Uma loja de moda precisava vender online sem depender apenas de redes sociais: catálogo próprio, controle de estoque e gestão de pedidos em um lugar só — sem pagar mensalidade de plataformas prontas que não se adaptam ao negócio.",
      ],
      en: [
        "A fashion store needed to sell online without depending only on social media: its own catalog, inventory control and order management in one place — without paying monthly fees for off-the-shelf platforms that don't fit the business.",
      ],
    },
    solution: {
      pt: [
        "Loja virtual construída em Next.js 16 com App Router e Tailwind v4, focada em performance, SEO e uma experiência de compra fluida no celular — onde está a maioria das clientes. Checkout fecha direto no WhatsApp, com carrinho persistido no servidor.",
        "Painel administrativo sob medida com Auth.js v5 (login Google + credenciais, com revalidação da sessão contra o banco a cada request) e PostgreSQL no Neon via Prisma 7: produtos, estoque por tamanho, pedidos, cupons, banners e blog gerenciados pela própria lojista. Frete e rastreio integrados à API dos Correios, uploads server-only no Firebase Storage e rate limiting com Upstash Redis.",
        "Monitoramento e qualidade de gente grande: Sentry nos três runtimes do Next (client, server e edge) com scrubbing de PII para LGPD, GA4 com Consent Mode v2 e Meta Pixel controlado pelo painel — tudo condicionado ao aceite de cookies. Mais de 40 arquivos de testes com Vitest e hooks de pre-commit/pre-push protegem cada entrega.",
      ],
      en: [
        "Online store built with Next.js 16 App Router and Tailwind v4, focused on performance, SEO and a smooth mobile shopping experience — where most customers are. Checkout closes directly on WhatsApp, with a server-persisted cart.",
        "Tailor-made admin panel with Auth.js v5 (Google + credentials login, session revalidated against the database on every request) and PostgreSQL on Neon via Prisma 7: products, per-size inventory, orders, coupons, banners and blog managed by the store owner herself. Shipping quotes and tracking integrated with the Correios API, server-only uploads to Firebase Storage and rate limiting with Upstash Redis.",
        "Serious monitoring and quality: Sentry across all three Next runtimes (client, server and edge) with PII scrubbing for LGPD compliance, GA4 with Consent Mode v2 and an admin-controlled Meta Pixel — all gated behind cookie consent. 40+ Vitest test files and pre-commit/pre-push hooks protect every delivery.",
      ],
    },
    stack: [
      {
        label: { pt: "Frontend", en: "Frontend" },
        items: ["Next.js 16", "React 19", "Tailwind v4", "shadcn/Base UI"],
      },
      {
        label: { pt: "Backend & Dados", en: "Backend & Data" },
        items: ["Prisma 7", "PostgreSQL (Neon)", "Auth.js v5", "Upstash Redis", "Firebase Storage"],
      },
      {
        label: { pt: "Observabilidade & Qualidade", en: "Observability & Quality" },
        items: ["Sentry (client/server/edge)", "GA4 Consent Mode v2", "Vitest (40+)", "Husky"],
      },
    ],
    results: [
      {
        value: { pt: "Independência", en: "Independence" },
        label: {
          pt: "a lojista gerencia tudo sem dev",
          en: "the owner manages everything without a dev",
        },
      },
      {
        value: { pt: "Sentry", en: "Sentry" },
        label: {
          pt: "erros rastreados em client, server e edge",
          en: "errors tracked across client, server and edge",
        },
      },
      {
        value: { pt: "40+ testes", en: "40+ tests" },
        label: {
          pt: "Vitest cobrindo a lógica de negócio",
          en: "Vitest covering the business logic",
        },
      },
    ],
    images: [
      {
        src: "/projects/grazymodas.webp",
        alt: {
          pt: "Página inicial da loja Grazy Modas",
          en: "Grazy Modas store home page",
        },
      },
    ],
    links: { live: "https://grazymodas.com.br" },
  },
  {
    slug: "construtor-brandao",
    projectId: "construtor-brandao",
    title: {
      pt: "Site institucional com CMS embutido no próprio app",
      en: "Business website with a CMS built into the app",
    },
    subtitle: {
      pt: "Construtor Brandão · freelance",
      en: "Construtor Brandão · freelance",
    },
    role: {
      pt: "Desenvolvedor fullstack (freelance)",
      en: "Fullstack developer (freelance)",
    },
    period: {
      pt: "2026 — atual",
      en: "2026 — present",
    },
    problem: {
      pt: [
        "Um construtor precisava de um site profissional que a própria equipe pudesse atualizar: novas obras no portfólio, depoimentos de clientes e conteúdo institucional — sem chamar um desenvolvedor a cada mudança.",
      ],
      en: [
        "A construction contractor needed a professional website his own team could update: new portfolio projects, client testimonials and business content — without calling a developer for every change.",
      ],
    },
    solution: {
      pt: [
        "Site em Next.js 16 com Payload CMS 3 rodando dentro do próprio app: um único deploy entrega o site público e o painel de edição, sem serviços separados.",
        "Conteúdo em PostgreSQL (Neon) e imagens no Firebase Storage; interface com Tailwind v4 e shadcn/ui sobre Base UI. O cliente edita obras, depoimentos e textos em um admin com controle de acesso.",
      ],
      en: [
        "Website in Next.js 16 with Payload CMS 3 running inside the app itself: a single deploy ships both the public site and the editing panel, with no separate services.",
        "Content in PostgreSQL (Neon) and images in Firebase Storage; interface with Tailwind v4 and shadcn/ui on Base UI. The client edits projects, testimonials and copy in an access-controlled admin.",
      ],
    },
    stack: [
      {
        label: { pt: "Frontend", en: "Frontend" },
        items: ["Next.js 16", "Tailwind v4", "shadcn/ui"],
      },
      {
        label: { pt: "CMS & Dados", en: "CMS & Data" },
        items: ["Payload CMS 3", "PostgreSQL (Neon)", "Firebase Storage"],
      },
    ],
    results: [
      {
        value: { pt: "1 deploy", en: "1 deploy" },
        label: {
          pt: "site + CMS no mesmo app Next.js",
          en: "site + CMS in the same Next.js app",
        },
      },
      {
        value: { pt: "Autonomia", en: "Autonomy" },
        label: {
          pt: "equipe atualiza o site sem dev",
          en: "the team updates the site without a dev",
        },
      },
    ],
    images: [],
    links: { live: "https://construtorbrandao.com.br" },
  },
];
