import headshotImage from "../../frontend/src/assets/headshot.jpg";
import arenaPreview from "../../frontend/src/assets/arena-preview.jpg";
import bossRushPreview from "../../frontend/src/assets/boss-rush-preview.jpg";
import cornellDtiLogo from "../../frontend/src/assets/company-logos/cornell-dti.svg";
import cornellUniversityLogo from "../../frontend/src/assets/company-logos/cornell-university.svg";
import h2Logo from "../../frontend/src/assets/company-logos/H2.png";
import googleLogo from "../../frontend/src/assets/company-logos/google.png";
import lowesLogo from "../../frontend/src/assets/company-logos/lowes.png";
import palmettoLogo from "../../frontend/src/assets/company-logos/palmetto.svg";
import redVenturesLogo from "../../frontend/src/assets/company-logos/red-ventures.webp";
import velocitorLogo from "../../frontend/src/assets/company-logos/velocitor.png";
import compressorPreview from "../../frontend/src/assets/compressor-preview.svg";
import erdos195Preview from "../../frontend/src/assets/erdos-195-preview.svg";
import erdos273Preview from "../../frontend/src/assets/erdos-273-preview.svg";
import erdos558Preview from "../../frontend/src/assets/erdos-558-preview.svg";
import geneticPreview from "../../frontend/src/assets/genetic-preview.jpg";
import hearthPreview from "../../frontend/src/assets/hearth-preview.jpg";
import jaggerscriptPreview from "../../frontend/src/assets/jaggerscript-preview.jpg";
import jaggerGamesPreview from "../../frontend/src/assets/jagger-games-preview.jpg";
import jetstreamPreview from "../../frontend/src/assets/jetstream-preview.jpg";
import liveboardPreview from "../../frontend/src/assets/liveboard-canvas-editor.jpg";
import monadPreview from "../../frontend/src/assets/monad-preview.jpg";
import nflRulebookPreview from "../../frontend/src/assets/nfl-rulebook-verification-preview.jpg";
import ojamlPreview from "../../frontend/src/assets/ojaml-preview.jpg";
import pipsnetPreview from "../../frontend/src/assets/pipsnet-preview.jpg";
import portfolioPreview from "../../frontend/src/assets/portfolio-preview.jpg";
import renginePreview from "../../frontend/src/assets/rengine-preview.jpg";
import riskPreview from "../../frontend/src/assets/risk-preview.jpg";
import tsxlightRendererPreview from "../../frontend/src/assets/tsxlight-renderer-preview.jpg";
import type { ProfileContent, ProjectCategoryMeta } from "../types/content";


const _viteEnv: Record<string, string | undefined> =
  (typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env) ||
  {};

function _isLocalRuntime(): boolean {
  if (_viteEnv.MODE === "test") return false;
  if (_viteEnv.DEV || _viteEnv.MODE === "development") return true;
  if (typeof window !== "undefined" && window.location) {
    const h = window.location.hostname;
    if (
      h === "localhost" ||
      h === "127.0.0.1" ||
      h === "[::1]" ||
      h === "0.0.0.0" ||
      h.endsWith(".localhost")
    ) {
      return true;
    }
    return false;
  }
  return false;
}

function _localOrigin(port: number): string {
  if (typeof window !== "undefined" && window.location) {
    const protocol = window.location.protocol || "http:";
    const host = window.location.hostname || "localhost";
    return `${protocol}//${host}:${port}`;
  }
  return `http://localhost:${port}`;
}

const _siteUrl = (key: string, localPort: number, prodFallback: string) => {
  const raw = _viteEnv[key]?.trim();
  if (raw) return raw.replace(/\/+$/, "");
  if (_isLocalRuntime()) return _localOrigin(localPort);
  return prodFallback.replace(/\/+$/, "");
};

const PORTFOLIO_URL = _siteUrl("VITE_PORTFOLIO_URL", 5173, "https://jaggerbrulato.com");
const GAMES_URL = _siteUrl("VITE_GAMES_URL", 5174, "https://games.jaggerbrulato.com");
const PAPERS_URL = _siteUrl("VITE_PAPERS_URL", 5176, "https://papers.jaggerbrulato.com");
const ARENA_URL = _siteUrl("VITE_ARENA_URL", 5177, "https://arena.jaggerbrulato.com");
const JETSTREAM_URL = _siteUrl("VITE_JETSTREAM_URL", 5178, "https://jetstream.jaggerbrulato.com");
const RISK_URL = _siteUrl("VITE_RISK_URL", 5180, "https://risk.jaggerbrulato.com");
const PIPSNET_URL = _siteUrl("VITE_PIPSNET_URL", 5186, "https://pipsnet.jaggerbrulato.com");
const BOSSRUSH_WIKI_URL = _siteUrl("VITE_BOSSRUSH_WIKI_URL", 5187, "https://bossrush-wiki.jaggerbrulato.com");
const NFL_RULEBOOK_VERIFICATION_URL = _siteUrl("VITE_NFL_RULEBOOK_VERIFICATION_URL", 5188, "https://nfl-rulebook-verification.jaggerbrulato.com");
const EDITOR_URL = _siteUrl("VITE_EDITOR_URL", 5182, "https://editor.jaggerbrulato.com");
const DESIGN_URL = _siteUrl("VITE_DESIGN_URL", 5183, "https://design.jaggerbrulato.com");
const FINANCE_URL = _siteUrl("VITE_FINANCE_URL", 5184, "https://finance.jaggerbrulato.com");
const INTERACTIVE3D_URL = _siteUrl("VITE_INTERACTIVE3D_URL", 5185, "https://interactive3d.jaggerbrulato.com");

export const headshotAsset = headshotImage;

export const projectCategories: ProjectCategoryMeta[] = [
  {
    id: "research",
    label: "Research",
    description: "Formal proofs, AI/ML, compression, quant, and audio DSP."
  },
  {
    id: "systems",
    label: "Systems",
    description: "Compilers, runtimes, libraries, and full-stack products."
  },
  {
    id: "play",
    label: "Play",
    description: "Games, engines, and interactive simulations."
  }
];

export const profileContent: ProfileContent = {
  name: "Jagger Brulato",
  title: "Staff full-stack engineer across product, systems, platform, and infrastructure work.",
  location: "United States",
  email: "jagger@jaggerbrulato.com",
  heroSummary:
    "I’m a staff engineer at **H2 Corporation**, where I lead frontend architecture for an **AI-native construction platform**. I work across **product, backend, platform, data, infrastructure, and developer tooling**. I like roles where those pieces connect.",
  heroBullets: [
    "I’ve worked at **Google, startups, platform teams, and product teams**.",
    "I can **lead the work, make technical decisions, write the code, mentor engineers, and keep the system understandable as it grows**.",
    "My side projects follow the same pattern: **languages, runtimes, compilers, simulations, games, compression, renderers, and backend utilities**."
  ],
  metrics: [
    { label: "Main lane", value: "Full-stack" },
    { label: "Favorite work", value: "Product" },
    { label: "Also into", value: "Platform + PL" },
    { label: "Start Here", value: "OJaml" }
  ],
  links: [
    { label: "Email", href: "mailto:jagger@jaggerbrulato.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jaggerbrulato/" },
    { label: "GitHub", href: "https://github.com/JBoss925" },
    { label: "Resume", href: "/files/resume.pdf" }
  ],
  sectionCopy: [
    {
      id: "experience",
      eyebrow: "WHERE I’VE WORKED · 2016 — PRESENT",
      headlineTop: "Places I’ve built",
      headlineAccent: "and teams I’ve led.",
      description:
        "Startups, Google, platform teams, and campus orgs — everywhere I’ve shipped production software and owned it end to end.",
      mobileDescription:
        "Startups, Google, platform teams, and campus orgs — everywhere I’ve shipped production software."
    },
    {
      id: "projects",
      eyebrow: "THINGS I’VE BUILT",
      headlineTop: "What I build",
      headlineAccent: "outside of work.",
      description:
        "Compilers, runtimes, neural solvers, cooperative games, audio plugins, and physics sims I wrote because I wanted to understand how they really work.",
      mobileDescription:
        "Compilers, neural solvers, cooperative games, audio plugins, and physics sims — with live demos and papers."
    },
    {
      id: "demos",
      eyebrow: "TRY THEM LIVE",
      headlineTop: "Don’t take my word",
      headlineAccent: "— run them here.",
      description:
        "Language playgrounds, a browser neural solver, a quant terminal, a physics sim, a rendering engine, and daily games you can try right in the browser.",
      mobileDescription:
        "Language playgrounds, a neural solver, a quant terminal, a physics sim, and daily games right in the browser."
    },
    {
      id: "library",
      eyebrow: "PAPERS & DOCS",
      headlineTop: "How I built them,",
      headlineAccent: "written out.",
      description:
        "Long-form writeups and technical docs covering the design calls, tradeoffs, and internals behind my bigger projects.",
      mobileDescription:
        "Long-form writeups and technical docs covering the tradeoffs and internals behind my projects."
    },
    {
      id: "about",
      eyebrow: "ABOUT ME",
      headlineTop: "Hi, I’m Jagger.",
      headlineAccent: "Here’s how I work.",
      description:
        "A bit about me, how I work with teams, the other portfolio views I built for fun, and the easiest ways to reach me.",
      mobileDescription:
        "A bit about me, how I work with teams, my other portfolio views, and how to reach me."
    }
  ],
  sceneSections: [
    {
      id: "hero",
      label: "Intro",
      eyebrow: "Intro",
      title: "I’m a staff full-stack engineer across product, platform, data, and infrastructure.",
      summary:
        "I’ve built customer apps, backend services, platform automation, data pipelines, dashboards, mobile software, and developer tooling.",
      position: [-8, 3, -1],
      camera: [-1, 1.8, 14],
      target: [-4, 1.4, 0],
      accent: "#57d0ff"
    },
    {
      id: "impact",
      label: "Focus",
      eyebrow: "Focus",
      title: "I like making products, platforms, and internal tools easier to use.",
      summary:
        "That can be a React product surface, a Node service, a Terraform workflow, a Beam pipeline, a Grafana dashboard, or a cleaner API for another engineer.",
      position: [-2, 0, 1],
      camera: [2, 1.2, 12],
      target: [0, 0.2, 0],
      accent: "#8de7c1"
    },
    {
      id: "experience",
      label: "Experience",
      eyebrow: "Experience",
      title: "I’ve worked at Google, startups, platform teams, and product teams.",
      summary:
        "I’ve owned systems end to end: product behavior, backend design, data flow, deployment, observability, and the workflow around it.",
      position: [4, 1.8, -2],
      camera: [5.5, 2.1, 11],
      target: [4.2, 1, -1.5],
      accent: "#f7a95b"
    },
    {
      id: "projects",
      label: "Projects",
      eyebrow: "Projects",
      title: "The projects show how I build outside of work.",
      summary:
        "I build compilers, interpreters, runtimes, simulations, games, compression experiments, renderers, engines, libraries, and backend utilities.",
      position: [7, -1.6, 0],
      camera: [6.5, 0.6, 12.5],
      target: [6.2, -0.8, 0],
      accent: "#df7dff"
    },
    {
      id: "craft",
      label: "Craft",
      eyebrow: "How I work",
      title: "I care about clear boundaries, practical architecture, and maintainable systems.",
      summary:
        "I like code that is easy to understand, easy to change, observable, testable, and built around clear tradeoffs.",
      position: [1, -3.4, -1],
      camera: [1.8, -1.1, 12.8],
      target: [1.5, -2, -0.5],
      accent: "#ffd36f"
    },
    {
      id: "leadership",
      label: "Leadership",
      eyebrow: "Leadership",
      title: "I lead while staying close to the code and the production details.",
      summary:
        "I set direction, make decisions, mentor engineers, organize execution, review code, and do implementation work myself.",
      position: [-5.6, -3.2, 0],
      camera: [-3.9, -0.95, 12.6],
      target: [-4.9, -1.75, 0],
      accent: "#8fc9a3"
    },
    {
      id: "contact",
      label: "Contact",
      eyebrow: "Contact",
      title: "If you need a staff engineer who can lead and build, reach out.",
      summary:
        "Email is the easiest way to reach me. The resume, GitHub, and LinkedIn are here too if you want the longer version first.",
      position: [-10.4, -1.5, 1],
      camera: [-7.6, 0.25, 13],
      target: [-8.8, -0.45, 0],
      accent: "#ff8ca8"
    }
  ],
  experience: [
    {
      slug: "h2-corporation-staff-forward-deployed-engineer",
      company: "H2 Corporation",
      role: "Staff Forward-Deployed Engineer",
      timeframe: "2026-Present",
      location: "Remote",
      logo: h2Logo,
      logoAlt: "H2 Corporation logo",
      summary:
        "Staff engineer leading frontend architecture and development of a purpose-built, AI-native construction platform centered around an infinite-canvas interface.",
      highlights: [
        "Architecting and developing a scalable infinite-canvas interface for construction plans, supporting detailed annotations, markup, and human-in-the-loop review and editing.",
        "Integrating custom computer vision models into core application workflows, including object detection, optical character recognition (OCR), and context-aware object classification.",
        "Working directly with the client as part of a forward-deployed engineering team, translating domain-specific requirements into product features and driving development from initial design through implementation, QA, and delivery."
      ],
      tags: [
        { label: "React", tone: "framework" },
        { label: "Frontend architecture", tone: "practice" },
        { label: "Staff engineering", tone: "practice" },
        { label: "Forward-deployed engineering", tone: "practice" },
        { label: "Client collaboration", tone: "practice" },
        { label: "Product delivery", tone: "practice" },
        { label: "Human-in-the-loop review", tone: "practice" },
        { label: "Infinite canvas", tone: "domain" },
        { label: "Annotations", tone: "practice" },
        { label: "Markup tools", tone: "practice" },
        { label: "Construction technology", tone: "domain" },
        { label: "AI", tone: "domain" },
        { label: "Computer vision", tone: "domain" },
        { label: "Object detection", tone: "domain" },
        { label: "OCR", tone: "domain" }
      ]
    },
    {
      slug: "palmetto-software-development-engineer-iii",
      company: "Palmetto",
      role: "Software Development Engineer III",
      timeframe: "2026",
      location: "Charlotte, NC",
      logo: palmettoLogo,
      logoAlt: "Palmetto logo",
      summary:
        "Senior software engineering role at a clean-energy startup, focused on the Palmetto app and the backend services behind its home-energy product experience.",
      highlights: [
        "Built Node/Express services, MongoDB integrations, React product surfaces, and testable flows that help the Palmetto app turn complex home-energy data into a clearer customer experience.",
        "Delivered customer-facing marketplace, rewards, recommendations, referrals, and onboarding features for homeowners moving through solar and energy workflows.",
        "Contributed to solar production, electricity usage, grid export, utility connection, and energy-trend analytics for the newer Solar and Electricity usage experience.",
        "Improved OAuth/JWT/Auth0-backed utility authentication, account state, energy history, and statistics flows across iOS, Android, and web clients.",
        "Supported idempotent onboarding, account-state, and third-party provider workflows with queue infrastructure so customer actions move reliably across services and app clients."
      ],
      tags: [
        { label: "TypeScript", tone: "language" },
        { label: "JavaScript", tone: "language" },
        { label: "React", tone: "framework" },
        { label: "Three.js", tone: "framework" },
        { label: "Node.js", tone: "framework" },
        { label: "Express", tone: "framework" },
        { label: "NestJS", tone: "framework" },
        { label: "Vite", tone: "framework" },
        { label: "Webpack", tone: "framework" },
        { label: "Babel", tone: "framework" },
        { label: "MongoDB", tone: "infrastructure" },
        { label: "GCP", tone: "infrastructure" },
        { label: "Docker", tone: "infrastructure" },
        { label: "Kafka", tone: "infrastructure" },
        { label: "RabbitMQ", tone: "infrastructure" },
        { label: "BullMQ", tone: "infrastructure" },
        { label: "Auth0", tone: "infrastructure" },
        { label: "API gateways", tone: "infrastructure" },
        { label: "Senior engineering", tone: "practice" },
        { label: "REST APIs", tone: "practice" },
        { label: "OAuth", tone: "practice" },
        { label: "JWT", tone: "practice" },
        { label: "SSR", tone: "practice" },
        { label: "Testing", tone: "practice" },
        { label: "3D scenes", tone: "practice" },
        { label: "Full-stack", tone: "practice" },
        { label: "Responsive UI", tone: "practice" },
        { label: "Authentication", tone: "practice" },
        { label: "Async event handling", tone: "practice" },
        { label: "Event-driven workflows", tone: "practice" },
        { label: "Idempotent systems", tone: "practice" },
        { label: "Startup engineering", tone: "domain" },
        { label: "Energy data", tone: "domain" },
        { label: "Backend systems", tone: "domain" },
        { label: "Consumer apps", tone: "domain" },
        { label: "Mobile apps", tone: "domain" },
        { label: "Utility integrations", tone: "domain" },
        { label: "Home energy", tone: "domain" },
        { label: "Smart home integration", tone: "domain" }
      ]
    },
    {
      slug: "red-ventures-platform-engineer",
      company: "Red Ventures",
      role: "Platform Engineer",
      timeframe: "2024-2025",
      location: "Fort Mill, SC",
      logo: redVenturesLogo,
      logoAlt: "Red Ventures logo",
      summary:
        "Built internal platform capabilities used by Red Ventures engineers to launch, operate, and understand applications without rebuilding the same infrastructure each time.",
      highlights: [
        "Designed, prototyped, and developed internal applications that turned common launch paths into a few-click platform experience for engineering teams.",
        "Built prototype applications and reusable infrastructure patterns as guides for client teams, allowing future teams to spin up similar projects in minutes.",
        "Built React platform surfaces backed by Golang runtime automation and a custom Terraform provider that generated and deployed infrastructure repeatably.",
        "Worked across Kubernetes/Helm workflows, ECS/Fargate services, routing, domains, and async work queues so client applications could be provisioned and operated through the platform.",
        "Built Grafana dashboards and Databricks reporting pipelines that let engineers analyze cost, availability, process health, and other architecture-shaping metrics."
      ],
      tags: [
        { label: "Golang", tone: "language" },
        { label: "TypeScript", tone: "language" },
        { label: "Python", tone: "language" },
        { label: "React", tone: "framework" },
        { label: "Terraform", tone: "infrastructure" },
        { label: "AWS", tone: "infrastructure" },
        { label: "Redis", tone: "infrastructure" },
        { label: "ECS", tone: "infrastructure" },
        { label: "Fargate", tone: "infrastructure" },
        { label: "SQS", tone: "infrastructure" },
        { label: "nginx", tone: "infrastructure" },
        { label: "API gateways", tone: "infrastructure" },
        { label: "Helm", tone: "infrastructure" },
        { label: "Kubernetes", tone: "infrastructure" },
        { label: "Docker", tone: "infrastructure" },
        { label: "DynamoDB", tone: "infrastructure" },
        { label: "Amazon RDS", tone: "infrastructure" },
        { label: "PostgreSQL", tone: "infrastructure" },
        { label: "Lambda", tone: "infrastructure" },
        { label: "Lambda@Edge", tone: "infrastructure" },
        { label: "Route 53", tone: "infrastructure" },
        { label: "Grafana", tone: "infrastructure" },
        { label: "Databricks", tone: "infrastructure" },
        { label: "Platform automation", tone: "practice" },
        { label: "Custom providers", tone: "practice" },
        { label: "CI/CD", tone: "practice" },
        { label: "Observability", tone: "practice" },
        { label: "Tracing", tone: "practice" },
        { label: "Dashboards", tone: "practice" },
        { label: "ETL pipelines", tone: "practice" },
        { label: "Incident response", tone: "practice" },
        { label: "Cost optimization", tone: "practice" },
        { label: "Developer experience", tone: "practice" },
        { label: "Security governance", tone: "practice" },
        { label: "Platform engineering", tone: "domain" },
        { label: "Web", tone: "domain" },
        { label: "Internal developer platform", tone: "domain" },
        { label: "High-traffic systems", tone: "domain" }
      ]
    },
    /*
    {
      slug: "lowes-software-engineer",
      company: "Lowe’s",
      role: "Software Engineer",
      timeframe: "2024",
      location: "Charlotte, NC",
      logo: lowesLogo,
      logoAlt: "Lowe's logo",
      summary:
        "Worked as a full-time software engineer after interning there earlier, contributing in a large enterprise environment with real production delivery expectations.",
      highlights: [
        "Built and maintained enterprise retail systems in a mature production environment with established delivery processes.",
        "Maintained a suite of 20+ Java microservices, updating Docker images and runtimes, upgrading Alpine base versions, and addressing security vulnerabilities across the service fleet.",
        "Shipped backend changes inside existing stakeholder, review, and release workflows rather than in isolation, keeping changes compatible with a larger retail platform.",
        "Built on earlier experience with Lowe's merchandising and pricing systems, adding more depth in large-scale backend delivery and enterprise software coordination."
      ],
      tags: [
        { label: "Java", tone: "language" },
        { label: "Spring", tone: "framework" },
        { label: "Spring Boot", tone: "framework" },
        { label: "Kafka", tone: "infrastructure" },
        { label: "Distributed systems", tone: "domain" },
        { label: "Enterprise software", tone: "domain" },
        { label: "Production delivery", tone: "practice" },
        { label: "Retail systems", tone: "domain" },
        { label: "Merchandising systems", tone: "domain" }
      ]
    },
    */
    {
      slug: "google-software-engineer",
      company: "Google",
      role: "L4 Software Engineer",
      timeframe: "2021-2024",
      location: "Sunnyvale, CA",
      logo: googleLogo,
      logoAlt: "Google logo",
      summary:
        "Built distributed data systems at Google for M&A integrations, shared data infrastructure, and internal reporting in a high-scale production environment.",
      highlights: [
        "Designed a Beam/Dataflow integration service from scratch that automated tech stack integrations between Google and acquisitions, saving hundreds of engineering hours and ETL software licenses.",
        "Led L3 developers and TVCs on a high-performance, reusable, self-service platform for Google's M&A integration needs.",
        "Built and executed pipelines dynamically from protobuf definitions and user-provided variables, with a live UI for tracking execution so teams could reuse, reconfigure, launch, and iterate on pipelines quickly.",
        "Built the Java codebase from first line to live service, including CI/CD, compute orchestration, role management, encryption, parallel execution, custom transforms, and custom endpoints.",
        "Worked with Bazel, Pub/Sub, Spanner, BigQuery, Bigtable, Cloud SQL, PostgreSQL, GoogleSQL, Capacitor, Cloud Storage, and other databases, sources, and sinks to support flexible batch and streaming pipeline execution.",
        "Surfaced data and metrics used by other Google teams, including accounting, HR, Google Cloud, and acquisition teams powering their own systems."
      ],
      tags: [
        { label: "Java", tone: "language" },
        { label: "SQL", tone: "language" },
        { label: "Bazel", tone: "framework" },
        { label: "Dataflow", tone: "framework" },
        { label: "gRPC", tone: "framework" },
        { label: "Apache Beam", tone: "framework" },
        { label: "Spanner", tone: "infrastructure" },
        { label: "Bigtable", tone: "infrastructure" },
        { label: "BigQuery", tone: "infrastructure" },
        { label: "Pub/Sub", tone: "infrastructure" },
        { label: "Capacitor", tone: "infrastructure" },
        { label: "GoogleSQL", tone: "infrastructure" },
        { label: "Cloud SQL", tone: "infrastructure" },
        { label: "PostgreSQL", tone: "infrastructure" },
        { label: "Cloud Storage", tone: "infrastructure" },
        { label: "Code generation", tone: "practice" },
        { label: "Streaming pipelines", tone: "practice" },
        { label: "ETL", tone: "practice" },
        { label: "Batch processing", tone: "practice" },
        { label: "Protocol buffers", tone: "practice" },
        { label: "Pipeline orchestration", tone: "practice" },
        { label: "Self-service tooling", tone: "practice" },
        { label: "Internal developer tools", tone: "practice" },
        { label: "Graph execution", tone: "practice" },
        { label: "Analytics", tone: "domain" },
        { label: "M&A systems", tone: "domain" },
        { label: "Data pipelines", tone: "domain" },
        { label: "Data warehousing", tone: "domain" },
        { label: "Reporting systems", tone: "domain" },
        { label: "Distributed systems", tone: "domain" },
        { label: "Integration systems", tone: "domain" }
      ]
    },
    {
      slug: "cornell-dti-developer-lead",
      company: "Cornell Design & Tech Initiative",
      role: "Developer Lead",
      timeframe: "2020-2021",
      location: "Cornell University",
      logo: cornellDtiLogo,
      logoAlt: "Cornell Design and Tech Initiative logo",
      summary:
        "Oversaw development across Cornell DTI, a 100+ member student product organization, while staying hands-on with implementation and developer support.",
      highlights: [
        "Helped teams build products for Cornell undergrads, professors, Disability Services, CULift dispatchers, housing search, course planning, office hours, student research, and DTI's own internal operations.",
        "Supported CoursePlan's automatic degree-requirement tracking, Queue Me In's office-hours queue and analytics, Carriage's accessibility ride scheduling, CU Apartments' housing reviews, and IDOL's 100+ member org automation.",
        "Guided React, Vue, Angular, React Native, Flutter, Node, Firebase, GraphQL, and native mobile teams through architecture decisions, release issues, and code review without turning leadership into distance from the code.",
        "Balanced hands-on implementation, product management, design collaboration, code review, mentoring, release support, and practical architecture decisions across multiple products.",
        "Worked with PMs, designers, TPMs, and developers to keep scopes clear, ownership explicit, and production releases moving across semester-based teams.",
        "Improved developer onboarding and review practices so teams could keep shipping software that real Cornell communities used."
      ],
      tags: [
        { label: "TypeScript", tone: "language" },
        { label: "JavaScript", tone: "language" },
        { label: "Java", tone: "language" },
        { label: "Swift", tone: "language" },
        { label: "Kotlin", tone: "language" },
        { label: "Dart", tone: "language" },
        { label: "React", tone: "framework" },
        { label: "Angular", tone: "framework" },
        { label: "Node", tone: "framework" },
        { label: "Flutter", tone: "framework" },
        { label: "Vue.js", tone: "framework" },
        { label: "Svelte", tone: "framework" },
        { label: "Next.js", tone: "framework" },
        { label: "GraphQL", tone: "framework" },
        { label: "React Native", tone: "framework" },
        { label: "MongoDB", tone: "infrastructure" },
        { label: "Firebase", tone: "infrastructure" },
        { label: "Firestore", tone: "infrastructure" },
        { label: "GitHub", tone: "infrastructure" },
        { label: "Figma", tone: "infrastructure" },
        { label: "Leadership", tone: "practice" },
        { label: "REST APIs", tone: "practice" },
        { label: "CI/CD", tone: "practice" },
        { label: "Mentorship", tone: "practice" },
        { label: "Code review", tone: "practice" },
        { label: "Product management", tone: "practice" },
        { label: "Design collaboration", tone: "practice" },
        { label: "Deployment pipelines", tone: "practice" },
        { label: "Release support", tone: "practice" },
        { label: "Developer onboarding", tone: "practice" },
        { label: "Architecture review", tone: "practice" },
        { label: "Web", tone: "domain" },
        { label: "iOS", tone: "domain" },
        { label: "Android", tone: "domain" },
        { label: "Mobile", tone: "domain" },
        { label: "Accessibility", tone: "domain" },
        { label: "EdTech", tone: "domain" },
        { label: "Campus apps", tone: "domain" }
      ]
    },
    {
      slug: "google-swe-intern",
      company: "Google",
      role: "SWE Intern",
      timeframe: "2020",
      location: "Remote",
      logo: googleLogo,
      logoAlt: "Google logo",
      summary:
        "Created an open-source scheduler and roster organizer for Alvin Ailey Dance Company in NYC, building a multi-user full-stack experience shaped closely with clients and stakeholders.",
      highlights: [
        "Held weekly meetings with Alvin Ailey clients and stakeholders to design the product around real scheduling, roster, and dancer operations.",
        "Translated a manual coordination process into role-specific workflows for administrators, schedulers, and dancers using the same shared roster data.",
        "Built Angular and Angular Material interfaces plus custom data structures for drag-and-drop roster editing, administration tools, and dancer self-service time-off requests.",
        "Built the Java/Spring Boot backend with PostgreSQL-backed APIs, access controls, notifications, backup rotations, and collaboration-friendly scheduling flows behind the open-source product."
      ],
      tags: [
        { label: "Java", tone: "language" },
        { label: "TypeScript", tone: "language" },
        { label: "Angular", tone: "framework" },
        { label: "Spring Boot", tone: "framework" },
        { label: "Angular Material", tone: "framework" },
        { label: "JUnit", tone: "framework" },
        { label: "PostgreSQL", tone: "infrastructure" },
        { label: "GCP", tone: "infrastructure" },
        { label: "Full-stack", tone: "practice" },
        { label: "REST APIs", tone: "practice" },
        { label: "CI/CD", tone: "practice" },
        { label: "Authentication", tone: "practice" },
        { label: "Authorization", tone: "practice" },
        { label: "Admin tooling", tone: "practice" },
        { label: "Open source", tone: "practice" },
        { label: "Drag-and-drop UI", tone: "practice" },
        { label: "Backup automation", tone: "practice" },
        { label: "Stakeholder collaboration", tone: "practice" },
        { label: "Web", tone: "domain" },
        { label: "Mobile", tone: "domain" },
        { label: "Mobile notifications", tone: "domain" },
        { label: "Scheduling software", tone: "domain" },
        { label: "Multi-user systems", tone: "domain" }
      ]
    },
    {
      slug: "cornell-dti-technical-project-manager",
      company: "Cornell Design & Tech Initiative",
      role: "Technical Project Manager",
      timeframe: "2017-2020",
      location: "Cornell University",
      logo: cornellDtiLogo,
      logoAlt: "Cornell Design and Tech Initiative logo",
      summary:
        "Led the Cue app subteam while also doing full-stack product work across the interface, backend APIs, and deployment setup that kept the project moving.",
      highlights: [
        "Led the Cue app subteam building native iOS and Android apps plus the web and backend systems that powered Cornell campus-event discovery.",
        "Worked across React/Redux event-management surfaces, Django and Node APIs, shared event data models, and deployment setup so technical decisions stayed connected to the user experience.",
        "Coordinated developers, mentored teammates, reviewed code, collaborated with designers in Figma, managed sprints, and moved the product toward app-store deployment."
      ],
      tags: [
        { label: "TypeScript", tone: "language" },
        { label: "JavaScript", tone: "language" },
        { label: "Python", tone: "language" },
        { label: "Swift", tone: "language" },
        { label: "Java", tone: "language" },
        { label: "Kotlin", tone: "language" },
        { label: "React", tone: "framework" },
        { label: "Redux", tone: "framework" },
        { label: "Django", tone: "framework" },
        { label: "Django REST Framework", tone: "framework" },
        { label: "Node.js", tone: "framework" },
        { label: "Express", tone: "framework" },
        { label: "GraphQL", tone: "framework" },
        { label: "Material UI", tone: "framework" },
        { label: "Webpack", tone: "framework" },
        { label: "MongoDB", tone: "infrastructure" },
        { label: "Firebase", tone: "infrastructure" },
        { label: "Firestore", tone: "infrastructure" },
        { label: "GitHub Actions", tone: "infrastructure" },
        { label: "Heroku", tone: "infrastructure" },
        { label: "AWS", tone: "infrastructure" },
        { label: "GCP", tone: "infrastructure" },
        { label: "Figma", tone: "infrastructure" },
        { label: "REST APIs", tone: "practice" },
        { label: "Product management", tone: "practice" },
        { label: "Agile", tone: "practice" },
        { label: "Code review", tone: "practice" },
        { label: "Mentorship", tone: "practice" },
        { label: "Design collaboration", tone: "practice" },
        { label: "App store deployment", tone: "practice" },
        { label: "Technical direction", tone: "practice" },
        { label: "Project leadership", tone: "practice" },
        { label: "Web", tone: "domain" },
        { label: "Desktop", tone: "domain" },
        { label: "iOS", tone: "domain" },
        { label: "Android", tone: "domain" },
        { label: "Mobile", tone: "domain" }
      ]
    },
    {
      slug: "cornell-dti-full-stack-developer",
      company: "Cornell Design & Tech Initiative",
      role: "Full Stack Developer",
      timeframe: "2017-2019",
      location: "Cornell University",
      logo: cornellDtiLogo,
      logoAlt: "Cornell Design and Tech Initiative logo",
      summary:
        "Worked as a full-stack developer on a Cornell DTI project team, building user interfaces and backend systems across multiple platforms.",
      highlights: [
        "Built native mobile features, supporting React/Redux web interfaces, and other client surfaces used by the Cue events team.",
        "Contributed to Django and Node backend systems, REST APIs, product data, and deployment paths that kept the mobile and web experiences moving together.",
        "Worked on Cue across the student-facing mobile app, organization-facing event management website, and backend APIs for Cornell campus events.",
        "Contributed across both frontend and backend responsibilities, which established the multi-platform full-stack workflow that later carried into team leadership work.",
        "Kept event creation, organization data, discovery flows, and API behavior aligned across the web manager, mobile clients, and backend service."
      ],
      tags: [
        { label: "TypeScript", tone: "language" },
        { label: "JavaScript", tone: "language" },
        { label: "Python", tone: "language" },
        { label: "Swift", tone: "language" },
        { label: "Java", tone: "language" },
        { label: "React", tone: "framework" },
        { label: "Redux", tone: "framework" },
        { label: "Django", tone: "framework" },
        { label: "Django REST Framework", tone: "framework" },
        { label: "Node.js", tone: "framework" },
        { label: "Express", tone: "framework" },
        { label: "Material UI", tone: "framework" },
        { label: "Webpack", tone: "framework" },
        { label: "Heroku", tone: "infrastructure" },
        { label: "Full-stack", tone: "practice" },
        { label: "REST APIs", tone: "practice" },
        { label: "Web", tone: "domain" },
        { label: "iOS", tone: "domain" },
        { label: "Android", tone: "domain" },
        { label: "Mobile", tone: "domain" }
      ]
    },
    {
      slug: "lowes-software-engineering-intern",
      company: "Lowe’s",
      role: "Software Engineering Intern",
      timeframe: "2019",
      location: "Mooresville, NC",
      logo: lowesLogo,
      logoAlt: "Lowe's logo",
      summary:
        "Worked on Lowe's Central Price Master, contributing across frontend, backend microservices, and the surrounding delivery tooling.",
      highlights: [
        "Owned an Angular/TypeScript data-filtering view for Central Price Master end to end, connecting frontend behavior to a backend aggregation service used by internal pricing teams.",
        "Built and maintained Java/Spring Boot microservices supporting Lowe's merchandising and pricing workflows, with PostgreSQL/NoSQL data access, REST APIs, and JUnit coverage around the delivery path.",
        "Worked with Jenkins, Jira, Bitbucket, Docker, GCP, and Google Container Registry as part of the surrounding delivery, testing, security, and infrastructure workflow.",
        "Learned how internal enterprise software moves through real review, release, and operational constraints."
      ],
      tags: [
        { label: "Java", tone: "language" },
        { label: "TypeScript", tone: "language" },
        { label: "SQL", tone: "language" },
        { label: "Angular", tone: "framework" },
        { label: "Spring Boot", tone: "framework" },
        { label: "Maven", tone: "framework" },
        { label: "JUnit", tone: "framework" },
        { label: "PostgreSQL", tone: "infrastructure" },
        { label: "Jenkins", tone: "infrastructure" },
        { label: "Bitbucket", tone: "infrastructure" },
        { label: "Docker", tone: "infrastructure" },
        { label: "GCR", tone: "infrastructure" },
        { label: "GCP", tone: "infrastructure" },
        { label: "NoSQL", tone: "infrastructure" },
        { label: "Jira", tone: "practice" },
        { label: "REST APIs", tone: "practice" },
        { label: "Unit testing", tone: "practice" },
        { label: "Integration testing", tone: "practice" },
        { label: "CI/CD", tone: "practice" },
        { label: "Security", tone: "practice" },
        { label: "End-to-end ownership", tone: "practice" },
        { label: "Web", tone: "domain" },
        { label: "Microservices", tone: "domain" },
        { label: "Enterprise retail systems", tone: "domain" },
        { label: "Pricing systems", tone: "domain" },
        { label: "Merchandising systems", tone: "domain" },
        { label: "Data aggregation", tone: "domain" }
      ]
    },
    {
      slug: "incite-analytics-full-stack-developer",
      company: "Incite Analytics",
      role: "Full Stack Developer",
      timeframe: "2018-2019",
      location: "Cornell University",
      logo: cornellUniversityLogo,
      logoAlt: "Cornell University logo",
      summary:
        "Worked at a cardiovascular health startup, building product functionality that helped track and detect heart problems in patients across mobile clients and backend systems.",
      highlights: [
        "Built patient-facing iOS and Android interfaces for cardiovascular health applications used to track and detect heart problems.",
        "Worked on Django backend systems, SQL/PostgreSQL/MySQL data management, REST APIs, AWS hosting, reporting, testing, and patient-data workflows supporting cardiovascular product behavior.",
        "Worked in a smaller startup environment where communication between product behavior, web/mobile implementation, HIPAA-aware data concerns, and clinical analytics mattered just as much as the code itself.",
        "Helped connect mobile patient-facing workflows with backend data management so product decisions stayed close to real healthcare use cases and reporting needs."
      ],
      tags: [
        { label: "Python", tone: "language" },
        { label: "Swift", tone: "language" },
        { label: "Java", tone: "language" },
        { label: "SQL", tone: "language" },
        { label: "React", tone: "framework" },
        { label: "Django", tone: "framework" },
        { label: "PostgreSQL", tone: "infrastructure" },
        { label: "MySQL", tone: "infrastructure" },
        { label: "AWS", tone: "infrastructure" },
        { label: "Database management", tone: "infrastructure" },
        { label: "Full-stack", tone: "practice" },
        { label: "REST APIs", tone: "practice" },
        { label: "HIPAA", tone: "practice" },
        { label: "ETL", tone: "practice" },
        { label: "Reporting", tone: "practice" },
        { label: "Testing", tone: "practice" },
        { label: "Product engineering", tone: "practice" },
        { label: "Health tech", tone: "domain" },
        { label: "Startup engineering", tone: "domain" },
        { label: "Patient data", tone: "domain" },
        { label: "Clinical analytics", tone: "domain" },
        { label: "Web frontend", tone: "domain" },
        { label: "iOS", tone: "domain" },
        { label: "Android", tone: "domain" },
        { label: "Mobile", tone: "domain" }
      ]
    },
    {
      slug: "velocitor-software-engineer-intern",
      company: "Velocitor",
      role: "Software Engineer Intern",
      timeframe: "2016",
      location: "Charlotte, NC",
      logo: velocitorLogo,
      logoAlt: "Velocitor logo",
      summary:
        "Built cross-platform mobile software in C# and Xamarin for large-client operational applications, while also contributing platform-specific code on both Android and iOS.",
      highlights: [
        "Supported simultaneous C#/.NET and Xamarin development while still handling platform-specific mobile behavior when shared abstractions were not enough.",
        "Wrote Java Android and Objective-C iOS code alongside the shared application layer, including REST API integration, SQLite/local storage, testing, debugging, and app-store deployment work.",
        "Worked on applications for inventory management, live GPS driver tracking, logistics, fleet management, and bus scheduling, so the software was tied directly to real operational use cases.",
        "Built in an environment where cross-platform abstractions still had to respect native mobile behavior, device APIs, offline/local data, and client-specific operational workflows."
      ],
      tags: [
        { label: "C#", tone: "language" },
        { label: "Java", tone: "language" },
        { label: "Objective-C", tone: "language" },
        { label: "Xamarin", tone: "framework" },
        { label: "Xamarin.Forms", tone: "framework" },
        { label: "Xamarin.iOS", tone: "framework" },
        { label: "Xamarin.Android", tone: "framework" },
        { label: ".NET", tone: "framework" },
        { label: "SQLite", tone: "infrastructure" },
        { label: "REST APIs", tone: "practice" },
        { label: "Mobile testing", tone: "practice" },
        { label: "Debugging", tone: "practice" },
        { label: "App store deployment", tone: "practice" },
        { label: "Binding libraries", tone: "practice" },
        { label: "Cross-platform apps", tone: "practice" },
        { label: "Native interop", tone: "practice" },
        { label: "Mobile", tone: "domain" },
        { label: "Android", tone: "domain" },
        { label: "iOS", tone: "domain" },
        { label: "Inventory systems", tone: "domain" },
        { label: "Scheduling software", tone: "domain" },
        { label: "GPS tracking", tone: "domain" },
        { label: "Logistics software", tone: "domain" },
        { label: "Fleet management", tone: "domain" }
      ]
    }
  ],
  projectCategories,
  projects: [
    {
      slug: "erdos-195",
      title: "Erdős Problem #195",
      category: "research",
      description:
        "A **14-module, 14,309-line, 416-theorem pure-kernel Lean 4.35.0 + Mathlib** formalization and **102-node Living Knowledge Graph** for **Erdős Problem #195** matching DeepMind's **195.lean** by `rfl`—resolving Continuous Erdős #195 (3 ≤ k_cont^{a.e.} ≤ 4) and all mixed-radix maps (k = 4), with **0 `sorry`, 0 `native_decide`, and 451/451 standard-axiom declarations**.",
      impact:
        "Refutes k_cont = ∞ and proves the exact continuous counterpart of Adenwalla (2022) via h(x) = x ⊕ ⅓ on staggered (R=4, s=2) polarity shells plus a 10-line Universal Mixed-Radix & Tree Automorphism 4-AP Theorem (k = 4); uncovers the 5-way (1,0,3,2) spectral unification, proves a zero-branching 7-line C < 15/7 bounded-ratio impossibility theorem and Joint (2,3)-scale rigidity (x ≺ −4x), introduces Forced-Precedence Digraph D^(∞) Sound Ambient-Halo CEGAR slashing extinction radii by 16%–29% (DRAT through c = 3.75, solver UNSAT through c = 4.25), and builds a zero-float exact rational (ℚ) 40-row flag-algebra certificate proving limsup T_f(r)/r ≥ 3.4708023376 (full discrete #195 remains open at k ∈ {3, 4}).",
      stack: [
        "Lean 4",
        "Mathlib",
        "Formal Verification",
        "Additive Combinatorics",
        "Continuous Dynamics",
        "Flag Algebras",
        "SAT / CEGAR",
        "Knowledge Graphs",
        "Theorem Proving",
        "Lake",
        "Python",
        "C"
      ],
      image: erdos195Preview,
      links: [
        { label: "Open Paper", href: `${PAPERS_URL}/erdos-195` },
        { label: "Source", href: "https://github.com/JBoss925/erdos-problems/tree/main/195" }
      ]
    },
    {
      slug: "erdos-273",
      title: "Erdős Problem #273",
      category: "research",
      description:
        "An **8-module, 16,632-line, 477-theorem pure-kernel Lean 4.35.0 + Mathlib** formalization of **Erdős Problem #273** matching DeepMind's **273.lean** by `rfl`—featuring the **first Lean 4 formalization of BBMST (2022)**, **world-record p_max > 947**, and a **compact 252-congruence System O record** with **0 `sorry` and 0 `native_decide`**.",
      impact:
        "Machine-checks our new world record p_max > 947 (p ≥ 953, 92 exact-rational BBMST leaves, smashing Jul 2026's p > 877), infinite 7-smooth impossibility, ω(lcm) ≥ 5, and 8 elementary obstruction families (Profinite Affine Rigidity, Exact Parity Conservation, Dirichlet χ₃ 3-free ω ≥ 11), while constructively verifying a 252-congruence Compact System O world record (max p = 604,801 — 200.2× smaller than our 432-cong witness — 1,013-node CoverTree, plus 253-cong strictly avoiding p = 5).",
      stack: [
        "Lean 4",
        "Mathlib",
        "Formal Verification",
        "Number Theory",
        "Covering Systems",
        "Theorem Proving",
        "Pratt Certificates",
        "BBMST Distortion",
        "Dependent Types",
        "Lake",
        "Python",
        "C"
      ],
      image: erdos273Preview,
      links: [
        { label: "Open Paper", href: `${PAPERS_URL}/erdos-273` },
        { label: "Source", href: "https://github.com/JBoss925/erdos-problems/tree/main/273" }
      ]
    },
    {
      slug: "erdos-558",
      title: "Erdős Problem #558",
      category: "research",
      description:
        "A self-contained, kernel-checked **Lean 4.35.0 + Mathlib** formalization of **Erdős Problem #558** on multicolor bipartite Ramsey numbers R_k(K_{s,t})—matching Google DeepMind's **FormalConjectures/ErdosProblems/558.lean** verbatim by `rfl` across **13 modules with 0 `sorry`, 0 `native_decide`, and strictly standard axioms**.",
      impact:
        "Proves exact infinite families including the full Burr–Roberts multicolor star theorem, exact small values (R₂(C₄) = 6, R₃(C₄) = 11, R₂(K₂,₃) = 10), a unified spectral trace obstruction yielding R_k(C₄) ≤ k² + k + 1, tight algebraic asymptotics for C₄, K_{2,t} (exact leading constant t − 1), and K₃,₃ via projective norm graphs, and three newly discovered Symmetric Generalized Hadamard frontier records certified by Lean's kernel decide: R₃(K₂,₅) ∈ [37, 40], R₄(K₂,₄) ∈ [49, 53], and R₅(K₂,₃) ∈ [51, 56].",
      stack: [
        "Lean 4",
        "Mathlib",
        "Formal Verification",
        "Ramsey Theory",
        "Extremal Combinatorics",
        "Theorem Proving",
        "Spectral Graph Theory",
        "Algebraic Combinatorics",
        "Generalized Hadamard Matrices",
        "Dependent Types",
        "Lake",
        "Python",
        "C"
      ],
      image: erdos558Preview,
      links: [
        { label: "Open Paper", href: `${PAPERS_URL}/erdos-558` },
        { label: "Source", href: "https://github.com/JBoss925/erdos-problems/tree/main/558" }
      ]
    },
    {
      slug: "nfl-rulebook-verification",
      title: "NFL Rulebook Verification",
      category: "research",
      description:
        "A complete machine-checked formalization and adversarial audit of the **2026 Official Playing Rules of the National Football League** in pure **Lean 4.37.1**—covering **19/19 Rules, 116/116 Sections, and 348/348 Articles** across **18,389 lines and 571 theorems with zero `sorry` and zero `axiom`**.",
      impact:
        "Compiles 59/59 Lake build jobs with zero warnings and zero escape hatches. Proves 8 foundational cross-rule invariants—including exact NFL score reachability (proving 6–1 is legal while 7–1 is impossible) and 3D solid-steel goalpost equivalence below 45 ft—while exposing 13 direct contradictions, 12 real bugs (including a 2026 Rule 6-1-5 kickoff touchback non-monotonicity), 7 structural paradoxes, 34 Penalty Summary discrepancies, and a published 91-page PDF Index truncated at letter U, all explored in a 6-page animated interactive report.",
      stack: [
        "Lean 4",
        "Formal Verification",
        "Dependent Types",
        "Theorem Proving",
        "Lake",
        "Domain Modeling",
        "Invariant Proofs",
        "Adversarial Audit",
        "SVG Play Diagrams",
        "Vanilla JS",
        "CSS",
        "Static Web App",
        "Netlify"
      ],
      image: nflRulebookPreview,
      links: [
        { label: "Open Report", href: `${NFL_RULEBOOK_VERIFICATION_URL}/` },
        { label: "Open Paper", href: `${PAPERS_URL}/nfl-rulebook-verification` },
        { label: "Source", href: "https://github.com/JBoss925/nfl-rulebook-verification" }
      ]
    },
    {
      slug: "ojaml",
      title: "OJaml",
      category: "systems",
      description:
        "An OCaml-inspired language and compiler built end to end in TypeScript with **lexing, recursive-descent parsing, Hindley-Milner-style inference, polymorphic functions, signature-checked modules, structural patterns, polymorphic collections, ADTs, records, tuples, and WebAssembly emission**.",
      impact:
        "The browser-native Monaco playground and Node CLI share the same WABT-backed pipeline, with diagnostics, hovers, completions, closure conversion, high-arity and staged functions, floats, strings, sequencing/pipelines, sets, maps, runtime checks, and compiler-specialization coverage.",
      stack: [
        "OJaml",
        "TypeScript",
        "React",
        "Vite",
        "WebAssembly",
        "WAT emission",
        "WABT",
        "Monaco Editor",
        "Hover metadata",
        "Autocomplete",
        "Recursive descent parser",
        "Static analysis",
        "Hindley-Milner typing",
        "Type inference",
        "Polymorphic functions",
        "Module signatures",
        "Tuple projection",
        "Closure conversion",
        "Structural patterns",
        "First-class functions",
        "Polymorphic collections",
        "Polymorphic ADTs",
        "Higher-order functions",
        "CLI tooling",
        "Vitest",
        "Runtime safety",
        "Type systems",
        "Compilers"
      ],
      image: ojamlPreview,
      icon: "ojaml",
      links: [
        { label: "Open Editor", href: "/ojaml" },
        { label: "Open Paper", href: `${PAPERS_URL}/ojaml` },
        { label: "Source", href: "https://github.com/JBoss925/OJaml" }
      ]
    },
    {
      slug: "boss-rush",
      title: "Boss Rush",
      category: "play",
      description:
        "A 1–4 player cooperative bullet-hell roguelike in Godot 4.5 featuring **rotatable 2.5D arenas, 19 playable classes, 56 procedural dungeons, 65 multi-phase bosses, 809 items, player-hosted ENet co-op, and an auto-synced 1,145-page encyclopedia**.",
      impact:
        "Separates a SceneTree-free 60 Hz simulation addon (95K+ LOC of typed GDScript) from an O(N) 512-bin 360° depth-sorted 2.5D renderer. Runs >1,200 live pooled projectiles in 3.65 ms p50, packs 30 Hz 4-player ENet snapshots strictly under 1,200 B MTU, enforces single-owner loot ledgers and atomic SHA-256 A/B saves, and verifies 10,812+ assertions across 18 headless and multi-process Vulkan harnesses.",
      stack: [
        "Godot 4.5",
        "GDScript",
        "ENet P2P",
        "2.5D Rendering",
        "Bullet-Hell",
        "Spatial Hashing",
        "Procedural Generation",
        "Deterministic RNG",
        "State Synchronization",
        "VitePress",
        "Vue 3",
        "Python",
        "Vulkan",
        "PCM Audio Calibration",
        "Atomic Persistence"
      ],
      image: bossRushPreview,
      links: [
        { label: "Open Wiki", href: `${BOSSRUSH_WIKI_URL}/` },
        { label: "Open Paper", href: `${PAPERS_URL}/boss-rush` },
        { label: "Source", href: "https://github.com/JBoss925/BossRush" }
      ]
    },
    {
      slug: "pipsnet",
      title: "PipsNet",
      category: "research",
      description:
        "A browser-native neuro-symbolic solver and live training lab for NYT Pips built around a **zero-dependency 15.4K-parameter recurrent Graph Neural Network (~30 KB int16), live Neural Vision belief overlays, head-to-head solver races, and configurable 4.6K–55.9K model training in a Web Worker**.",
      impact:
        "Implemented from scratch in pure TypeScript over Float32Array buffers with hand-derived analytical BPTT verified by finite differences, decoupled AdamW, solution-first procedural data generation, and exact checkerboard-parity pruning. Cuts average backtracks by 16.6× and search steps by 8.2× on unseen hard puzzles against a classical baseline sharing the exact same symbolic filter.",
      stack: [
        "TypeScript",
        "React",
        "Vite",
        "Graph Neural Networks",
        "Neuro-Symbolic AI",
        "Backpropagation (BPTT)",
        "AdamW",
        "Web Workers",
        "Float32Array",
        "Int16 Quantization",
        "Constraint Satisfaction",
        "Procedural Data",
        "Zero ML dependencies"
      ],
      image: pipsnetPreview,
      links: [
        { label: "Open App", href: `${PIPSNET_URL}/` },
        { label: "Open Paper", href: `${PAPERS_URL}/pipsnet` },
        { label: "Source", href: "https://github.com/JBoss925/PipsNet" }
      ]
    },
    {
      slug: "risk",
      title: "Risk",
      category: "research",
      description:
        "A browser-native quantitative research and paper trading terminal built around a **62-indicator WebAssembly engine, 24 composable strategies, strictly causal walk-forward forecasting, an interactive live-chart replay simulator, and real-time OCO bracket execution**.",
      impact:
        "All computation runs locally inside a dedicated Web Worker backed by a compiled AssemblyScript kernel—sub-millisecond indicator sweeps, 9,785 precomputed multi-asset benchmarks across 52 blue-chip stocks and indexes, held-out 30% out-of-sample backtests, live chart trade recommendations, and optional Alpaca Paper API mirroring.",
      stack: [
        "WebAssembly",
        "AssemblyScript",
        "JavaScript",
        "Web Workers",
        "HTML Canvas",
        "Technical indicators",
        "Quantitative finance",
        "Causal backtesting",
        "Out-of-sample validation",
        "Monte Carlo simulation",
        "Kalman filter",
        "Paper trading",
        "OCO brackets",
        "Alpaca API",
        "WebSockets",
        "IndexedDB",
        "Netlify Functions",
        "Zero runtime dependencies"
      ],
      image: riskPreview,
      links: [
        { label: "Open App", href: `${RISK_URL}/` },
        { label: "Source", href: "https://github.com/JBoss925/risk" }
      ]
    },
    {
      slug: "liveboard",
      title: "LiveBoard",
      category: "systems",
      description:
        "A distributed collaborative whiteboard with **realtime sync, Redis-backed fanout, durable PostgreSQL canvas state, transient drag/style previews, shared undo/redo history, live cursors, presence indicators, file management, access control, grouping, transforms, text styling, and infinite-canvas navigation**.",
      impact:
        "FastAPI replicas coordinate through Redis Pub/Sub and shared rate-limit counters while PostgreSQL tracks revisions, history, memberships, and canvas JSON. Clients reconcile durable revisions, recover from gaps or rate limits, and keep remote cursors in sync.",
      stack: [
        "TypeScript",
        "React",
        "Vite",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Redis",
        "WebSockets",
        "Docker",
        "Docker Compose",
        "SVG editor",
        "Realtime collaboration",
        "Distributed support",
        "Redis Pub/Sub",
        "Durable storage",
        "Transient operations",
        "Live sync",
        "Cursor syncing",
        "Rate limiting",
        "Revision reconciliation",
        "Server-side history",
        "Undo / redo",
        "Presence",
        "Access control",
        "Folder trees",
        "Drag and drop",
        "Infinite canvas",
        "Text controls",
        "Shape grouping",
        "Z-ordering",
        "Operational state"
      ],
      image: liveboardPreview,
      links: [
        { label: "Open Paper", href: `${PAPERS_URL}/liveboard` },
        { label: "Source", href: "https://github.com/JBoss925/LiveBoard" }
      ]
    },
    {
      slug: "hearth",
      title: "Hearth",
      category: "research",
      description:
        "A Max for Live warm-saturation device with **GenExpr DSP, adaptive tone control, anti-aliased tube drive, flux memory, and transient bloom**.",
      impact:
        "The project combines implementation and research: a real M4L audio effect plus a technical paper explaining the pleasantness-constrained DSP architecture behind it.",
      stack: [
        "Max",
        "Max for Live",
        "Ableton Live",
        "Max 10",
        "GenExpr",
        "Gen DSP",
        "Node.js build tooling",
        "Audio DSP",
        "Saturation",
        "ADAA",
        "Hysteresis",
        "Transient processing",
        "Stereo processing",
        "Research writing"
      ],
      image: hearthPreview,
      links: [
        {
          label: "Download Hearth 1.0",
          href: "https://github.com/JBoss925/Hearth/releases/download/v1.0/Hearth.1.0.amxd"
        },
        { label: "Open Paper", href: `${PAPERS_URL}/hearth` },
        { label: "Source", href: "https://github.com/JBoss925/Hearth" }
      ]
    },
    {
      slug: "jaggerscript",
      title: "JaggerScript",
      category: "systems",
      description:
        "A small typed scripting language with **classes, constructors, scoped member access, control flow, object allocation, and a browser-runnable interpreter**.",
      impact:
        "This is one of the clearest examples of how I like to work: **own the grammar, compiler normalization, heap-backed runtime, Monaco diagnostics, syntax highlighting, examples, and playground interface** around it.",
      stack: [
        "JaggerScript",
        "TypeScript",
        "React",
        "Vite",
        "PEG parser",
        "Monaco Editor",
        "Monarch highlighting",
        "Diagnostics",
        "Object model",
        "Interpreter",
        "Browser tooling",
        "Language design",
        "Runtime systems"
      ],
      image: jaggerscriptPreview,
      icon: "jaggerscript",
      links: [
        { label: "Open Editor", href: "/jaggerscript" },
        { label: "Open Paper", href: `${PAPERS_URL}/jaggerscript` },
        { label: "Source", href: "https://github.com/JBoss925/JaggerScript" }
      ]
    },
    {
      slug: "aixc-compressor",
      title: "AIXC Compressor",
      category: "research",
      description:
        "A deterministic predictor-based text compression format with **packed hit/miss streams, residual coding, manifest hashing, and multiple predictor backends**.",
      impact:
        "It explores how much archive size can move when encoder and decoder share a predictor contract, with a reference codec, CLI, tests, benchmarks, and a local workbench.",
      stack: [
        "C",
        "Python",
        "Native C extension",
        "C hot paths",
        "Compression",
        "Binary formats",
        "Predictor models",
        "LZP",
        "Hugging Face",
        "PyTorch",
        "Huffman coding",
        "CRC / SHA integrity",
        "CLI tooling",
        "Pytest",
        "Ruff",
        "Benchmarking"
      ],
      image: compressorPreview,
      links: [
        { label: "Open Paper", href: `${PAPERS_URL}/aixc-compressor` },
        { label: "Source", href: "https://github.com/JBoss925/aixc-compressor" }
      ]
    },
    {
      slug: "genetic-ts",
      title: "Genetic Algorithms in TypeScript",
      category: "play",
      description:
        "An interactive simulation where a **genetic algorithm** learns the launch velocity needed to hit a target under changing gravity, wind, mutation, and population settings.",
      impact:
        "Change the environment, drag the target, rerun the population, and watch the algorithm **adapt in real time** through best-path traces, ghost trajectories, hit-rate metrics, and generation-by-generation feedback.",
      stack: [
        "TypeScript",
        "React",
        "Vite",
        "Matter.js",
        "Vitest",
        "Genetic algorithms",
        "Seeded randomness",
        "Population evolution",
        "Interactive simulation",
        "Physics modeling",
        "Trajectory search",
        "Data visualization",
        "Parameter tuning"
      ],
      image: geneticPreview,
      icon: "genetic",
      links: [
        {
          label: "Open Demo",
          href: "/genetic-ts"
        },
        { label: "Open Paper", href: `${PAPERS_URL}/genetic-ts` },
        { label: "Source", href: "https://github.com/JBoss925/GeneticTS" }
      ]
    },
    {
      slug: "jagger-games",
      title: "Jagger Games",
      category: "play",
      description:
        "A collection of browser games: **Jordle**, **Jolor**, **Jinx**, **Judoku**, and **Jigsaw** are daily puzzles, while **Domes** is a standalone two-player strategy game.",
      impact:
        "They share the same site architecture, with puzzle generation, local persistence, archive handling where it fits, and responsive game interfaces.",
      stack: [
        "TypeScript",
        "React",
        "Vite",
        "Vitest",
        "Daily puzzles",
        "Word games",
        "Color games",
        "Logic puzzles",
        "Sudoku",
        "Jigsaw puzzles",
        "Local persistence",
        "Deterministic daily seeds",
        "JSON puzzle data",
        "SVG assets",
        "Archive systems",
        "Turn-based gameplay",
        "Game UI",
        "Responsive UI"
      ],
      image: jaggerGamesPreview,
      relatedLinks: [
        {
          label: "Jordle",
          href: `${GAMES_URL}/jordle`,
          description: "Six-letter word puzzle with daily boards and archives."
        },
        {
          label: "Jolor",
          href: `${GAMES_URL}/jolor`,
          description: "Color-name guessing game where you dial in the target swatch."
        },
        {
          label: "Jinx",
          href: `${GAMES_URL}/jinx`,
          description: "Minefield logic puzzle built around reveals, flags, and hints."
        },
        {
          label: "Judoku",
          href: `${GAMES_URL}/judoku`,
          description: "Compact 6x6 sudoku with notes mode and quick daily solves."
        },
        {
          label: "Jigsaw",
          href: `${GAMES_URL}/jigsaw`,
          description: "Tile-swap picture puzzle with a new scrambled image each day."
        },
        {
          label: "Domes",
          href: `${GAMES_URL}/domes`,
          description: "Two-player strategy game about movement, tempo, and board control."
        }
      ],
      links: [
        { label: "Open Games", href: `${GAMES_URL}/` },
        {
          label: "Source",
          href: "https://github.com/JBoss925/jagger-games"
        }
      ]
    },
    {
      slug: "tsxlight-renderer",
      title: "TSXLight Renderer",
      category: "systems",
      description:
        "A proof-of-concept TSX rendering engine for web and Electron apps, built around a **custom JSX factory**, server-managed component trees, and socket-triggered callbacks.",
      impact:
        "This is the kind of lower-level experiment I enjoy because it forces me to think about **rendering, state persistence, per-user sessions, and page transitions** from first principles.",
      stack: [
        "TypeScript",
        "Custom JSX factory",
        "TSX",
        "SSR",
        "Socket.io",
        "Electron",
        "Express",
        "WebSocket",
        "JSDOM",
        "Firebase Admin",
        "Material UI",
        "State management",
        "Page management",
        "Callback registry",
        "Rendering architecture",
        "Realtime UI"
      ],
      image: tsxlightRendererPreview,
      icon: "tsxlight",
      links: [
        { label: "Open Paper", href: `${PAPERS_URL}/tsxlight-renderer` },
        { label: "Source", href: "https://github.com/JBoss925/tsxlight-renderer" }
      ]
    },
    {
      slug: "rengine",
      title: "Rengine",
      category: "play",
      description:
        "A small rendering and game engine experiment with **scenes, entities, transform hierarchies, animation loops, and switchable canvas or React output**.",
      impact:
        "What I like about this one is that the interesting work sits below the demo: **engine boundaries, update loops, renderer abstraction, and entity composition** you can reason about directly.",
      stack: [
        "TypeScript",
        "React",
        "Vite",
        "Canvas rendering",
        "Game loops",
        "Entity systems",
        "Scene graphs",
        "Transform hierarchies",
        "Renderer abstraction",
        "Debug visualization",
        "Vitest",
        "Engine architecture"
      ],
      image: renginePreview,
      icon: "rengine",
      links: [
        { label: "Open Demo", href: "/rengine" },
        { label: "Open Paper", href: `${PAPERS_URL}/rengine` },
        { label: "Source", href: "https://github.com/JBoss925/Rengine" }
      ]
    },
    {
      slug: "portfolio-site",
      title: "Portfolio Views",
      category: "systems",
      description:
        "Five different portfolio frontends — including this one — all powered by one shared TypeScript data model, alongside **embedded live demos, technical papers, documentation, and six daily games**.",
      impact:
        "One shared profile, experience, and project model drives five completely different interfaces in the same monorepo: a 120-cube spatial showcase, a scroll-driven Interactive 3D constellation, an editorial Design edition, a VS Code-style Editor with a working terminal, and a live Finance terminal.",
      stack: [
        "TypeScript",
        "React",
        "Vite",
        "Shared data model",
        "Multi-frontend monorepo",
        "Three.js",
        "@react-three/fiber",
        "@react-three/drei",
        "InstancedMesh",
        "Web Audio API",
        "React Router",
        "Matter.js",
        "Monaco Editor",
        "WABT",
        "KaTeX",
        "Vitest",
        "Playwright",
        "Responsive UI"
      ],
      image: portfolioPreview,
      relatedLinks: [
        {
          label: "Main (Spatial Cubes)",
          href: `${PORTFOLIO_URL}/`,
          description:
            "120-cube GameCube-inspired 3D showcase with spatial Web Audio, inline theaters, and embedded demos."
        },
        {
          label: "Interactive 3D",
          href: INTERACTIVE3D_URL,
          description:
            "Scroll-driven Three.js constellation backdrop with glass cards and direct section deep links."
        },
        {
          label: "Design",
          href: DESIGN_URL,
          description:
            "Editorial magazine layout focused on clean typography, grids, and reading flow."
        },
        {
          label: "Editor",
          href: EDITOR_URL,
          description:
            "VS Code-inspired workspace with a file tree, command palette, and interactive terminal."
        },
        {
          label: "Finance",
          href: FINANCE_URL,
          description:
            "Live market-terminal interpretation presenting projects and experience as research coverage."
        }
      ],
      links: [
        { label: "Open Main Site", href: `${PORTFOLIO_URL}/` },
        { label: "Source", href: "https://github.com/JBoss925/jagger-website" }
      ]
    },
    {
      slug: "jetstream",
      title: "JetStream",
      category: "systems",
      description:
        "A production-oriented weather app that uses **Open-Meteo data**, a React/Vite dashboard, a NestJS backend-for-frontend, and an installable PWA shell.",
      impact:
        "The useful work is in the quality-of-life details: **saved preferences, live and deterministic test modes, direct or backend data paths, rich weather instruments, and service-worker caching** that make it feel like a real app.",
      stack: [
        "TypeScript",
        "React",
        "Vite",
        "NestJS",
        "Node.js",
        "Open-Meteo",
        "REST APIs",
        "Swagger",
        "PWA",
        "Service workers",
        "LocalStorage",
        "NPM workspaces",
        "ESLint",
        "Vitest"
      ],
      image: jetstreamPreview,
      links: [
        { label: "Open App", href: `${JETSTREAM_URL}/` },
        { label: "Source", href: "https://github.com/JBoss925/JetStream" }
      ]
    },
    {
      slug: "random-arena",
      title: "Random Arena",
      category: "play",
      description:
        "A frontend-only daily prediction game built around **deterministic, perfectly elastic 2D ball fights**, seed-driven matchups, distinct fighter kits, rotating weapons, projectiles, particles, and interactive arena hazards.",
      impact:
        "The same seed reproduces the complete simulation at a fixed 60 Hz timestep, making daily cards and shareable endless or versus matches consistent without a backend. A headless testing harness runs every fighter pairing from both sides and publishes balance statistics for tuning unique abilities within explicit counterplay limits.",
      stack: [
        "TypeScript",
        "HTML Canvas",
        "Vite",
        "Deterministic simulation",
        "Fixed-timestep physics",
        "Elastic collision solver",
        "Seeded random generation",
        "Composable behavior system",
        "Web Audio API",
        "Particle systems",
        "Headless simulation",
        "Balance testing",
        "Static JSON",
        "Responsive UI",
        "Netlify"
      ],
      image: arenaPreview,
      links: [
        { label: "Open Arena", href: `${ARENA_URL}/` },
        { label: "Source", href: "https://github.com/JBoss925/RandomArena" }
      ]
    },
    {
      slug: "chains",
      title: "Chains",
      category: "systems",
      description:
        "A TypeScript monadic pattern for wrapping a value, composing transformations over it, changing output types, and layering side behaviors like history or undo on top.",
      impact:
        "It is the kind of abstraction work I enjoy most: simple at the call site, but strong enough to support richer behavior underneath through generic metadata, fluent chaining, history tracking, and undoable state transitions.",
      stack: [
        "TypeScript",
        "Monads",
        "Generics",
        "Type-changing chains",
        "Composable abstractions",
        "Generic metadata",
        "API design",
        "Functional patterns",
        "History / undo",
        "Fluent APIs",
        "State transitions"
      ],
      image: monadPreview,
      links: [
        {
          label: "Reference",
          href: "https://gist.github.com/JBoss925/183ba9fa079ebab1d5f908fbf7725243"
        }
      ]
    }
  ],
  skillClusters: [
    {
      title: "Working with a team",
      summary:
        "I’m most useful when a team needs clear technical direction, thoughtful code review, architecture calls, and someone willing to jump into the hard implementation work right alongside everyone else.",
      paragraphs: [
        "At H2 Corporation, I work directly with the client as a forward-deployed staff engineer—staying right in the feedback loop, turning messy construction-plan workflows into product specs, and leading frontend architecture from initial design through QA and delivery.",
        "Earlier, as Developer Lead for Cornell Design & Tech Initiative, I helped guide a 100+ person student product organization across web and mobile subteams—reviewing PRs across React, Vue, Flutter, and native stacks, unblocking releases, and helping semester-based teams ship real tools for campus. At Google, I led L3 engineers and TVCs building a self-service M&A integration platform from scratch, and during my Google internship I ran weekly design sessions with Alvin Ailey Dance Company stakeholders to replace manual scheduling spreadsheets with a shared multi-user app."
      ],
      evidence: [
        {
          label: "H2 Corporation · Staff FDE",
          context: "Forward-deployed client collaboration & frontend architecture lead",
          target: {
            kind: "experience",
            slug: "h2-corporation-staff-forward-deployed-engineer"
          }
        },
        {
          label: "Google · L4 Software Engineer",
          context: "Led L3 developers & TVCs on Google’s M&A integration platform",
          target: { kind: "experience", slug: "google-software-engineer" }
        },
        {
          label: "Cornell DTI · Developer Lead",
          context: "Mentored, reviewed, and supported releases across a 100+ member org",
          target: { kind: "experience", slug: "cornell-dti-developer-lead" }
        },
        {
          label: "Cornell DTI · Technical PM",
          context: "Led the Cue mobile and web subteam from Figma to app-store prep",
          target: {
            kind: "experience",
            slug: "cornell-dti-technical-project-manager"
          }
        },
        {
          label: "Google · SWE Intern",
          context: "Weekly stakeholder design sessions with Alvin Ailey Dance Company",
          target: { kind: "experience", slug: "google-swe-intern" }
        }
      ],
      items: [
        "Technical leadership",
        "Developer onboarding",
        "Cross-functional communication",
        "System design",
        "Execution under ambiguity"
      ]
    },
    {
      title: "Systems and platform work",
      summary:
        "A lot of the work I enjoy most sits underneath the UI: internal developer platforms, distributed data pipelines, queues, Terraform automation, and observability that lets other engineers move faster without guessing.",
      paragraphs: [
        "At Red Ventures, I built internal platform tooling backed by Go runtime automation and a custom Terraform provider so product teams could spin up ECS/Fargate services, Kubernetes/Helm workloads, routing, and queues in a few clicks—paired with Grafana dashboards and Databricks pipelines so teams could see cost, availability, and process health.",
        "At Google, I built a dynamic Apache Beam and Dataflow service from the first line of Java to live production, generating batch and streaming pipelines from protobuf definitions across Spanner, BigQuery, Bigtable, and Pub/Sub. At Palmetto, I worked on idempotent onboarding and utility-integration workflows over Kafka, RabbitMQ, and BullMQ. Outside of work, LiveBoard synchronizes FastAPI replicas over Redis Pub/Sub with durable PostgreSQL revision history, and AIXC Compressor explores predictor-backed binary archives with native C hot paths."
      ],
      evidence: [
        {
          label: "Red Ventures · Platform Engineer",
          context: "Custom Terraform provider, Go automation, K8s/ECS & Grafana",
          target: { kind: "experience", slug: "red-ventures-platform-engineer" }
        },
        {
          label: "Google · L4 Software Engineer",
          context: "Dynamic Beam/Dataflow integration service & self-service pipelines",
          target: { kind: "experience", slug: "google-software-engineer" }
        },
        {
          label: "Palmetto · SDE III",
          context: "Idempotent home-energy workflows backed by Kafka, RabbitMQ & BullMQ",
          target: {
            kind: "experience",
            slug: "palmetto-software-development-engineer-iii"
          }
        },
        {
          label: "LiveBoard",
          context: "Distributed realtime whiteboard using WebSockets, Redis Pub/Sub & Postgres",
          target: { kind: "project", slug: "liveboard" }
        },
        {
          label: "AIXC Compressor",
          context: "Deterministic predictor-based binary archive format with C hot paths",
          target: { kind: "project", slug: "aixc-compressor" }
        }
      ],
      items: [
        "Distributed systems",
        "Platform engineering",
        "Cloud computing",
        "Observability",
        "Performance-minded design"
      ]
    },
    {
      title: "Range",
      summary:
        "I’ve worked across enough layers—web, native mobile, backend services, data pipelines, cloud infrastructure, and compilers—that I can follow a problem all the way down instead of stopping at a team boundary.",
      paragraphs: [
        "My work has spanned a pretty wide stretch of software: C#/Xamarin, Java Android, and Objective-C iOS fleet and GPS tracking apps at Velocitor; HIPAA-aware cardiovascular mobile and Django systems at Incite Analytics; Java/Spring Boot pricing microservices at Lowe’s; consumer home-energy apps at Palmetto; and an AI-native infinite-canvas construction platform with computer vision and OCR at H2 Corporation.",
        "That same curiosity drives my side projects. OJaml compiles an ML-family language with Hindley-Milner type inference straight to WebAssembly in the browser; Hearth is an Ableton Max for Live audio saturation plugin built in GenExpr DSP; Rengine is a custom TypeScript scene-graph and rendering engine; and JetStream is an installable React + NestJS weather PWA."
      ],
      evidence: [
        {
          label: "H2 Corporation · Staff FDE",
          context: "Infinite-canvas React architecture + computer vision & OCR workflows",
          target: {
            kind: "experience",
            slug: "h2-corporation-staff-forward-deployed-engineer"
          }
        },
        {
          label: "Velocitor · SWE Intern",
          context: "Cross-platform C#/Xamarin alongside native Android & iOS code",
          target: { kind: "experience", slug: "velocitor-software-engineer-intern" }
        },
        {
          label: "Incite Analytics · Full Stack",
          context: "Patient-facing iOS/Android apps + HIPAA-aware Django backend",
          target: {
            kind: "experience",
            slug: "incite-analytics-full-stack-developer"
          }
        },
        {
          label: "OJaml",
          context: "OCaml-inspired compiler emitting WebAssembly + Monaco playground",
          target: { kind: "project", slug: "ojaml" }
        },
        {
          label: "Hearth",
          context: "Audio saturation DSP plugin for Ableton Live built in GenExpr",
          target: { kind: "project", slug: "hearth" }
        },
        {
          label: "Rengine",
          context: "Custom scene-graph, transform hierarchy & canvas/React renderer",
          target: { kind: "project", slug: "rengine" }
        },
        {
          label: "JetStream",
          context: "Full-stack React + NestJS weather dashboard & offline PWA",
          target: { kind: "project", slug: "jetstream" }
        }
      ],
      items: [
        "Frontend engineering",
        "Backend APIs",
        "Mobile development",
        "Programming language tooling",
        "TypeScript, Java, Python, C#"
      ]
    }
  ],
  jaggerscriptIntro: {
    headline: "A language project I built end to end.",
    summary:
      "JaggerScript is a browser-runnable interpreter for a small typed scripting language. I built the parser, compiler stage, runtime, examples, diagnostics, and playground as one complete project.",
    bullets: [
      "The parser, compiler stage, and interpreter are separate parts of the implementation.",
      "The examples are actual programs from the repo, not placeholder demo text.",
      "The browser route is meant to be a usable playground, not a screenshot of an idea."
    ]
  }
};
