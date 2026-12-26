/**
 * Single source of truth for site copy.
 * Every claim here must be traceable to public/Ramendra_Kumar_Ravi-Resume.pdf
 * or to the live project itself. Design claims (DESIGN, and the redesign counts)
 * come from the Dec 2026 Design Engineer resume. No invented metrics.
 */

export const SITE_URL = "https://portfolio-ramendra-ravi.vercel.app";

export const PERSONAL = {
  name: "Ramendra Kumar Ravi",
  firstName: "Ramendra",
  middleName: "Kumar",
  lastName: "Ravi",
  role: "Full Stack Engineer",
  company: "GAINSERV Infotech",
  tagline: "Full Stack Engineer · Frontend · Product design · Open to remote & relocation",
  summary:
    "2.5+ years building multi-tenant SaaS products end to end. I design the interface, ship it in React and Next.js, and build the C#/ASP.NET Core APIs and PostgreSQL behind it.",
  email: "robravi.ravi@gmail.com",
  phone: "+91 70799 74130",
  linkedin: "https://www.linkedin.com/in/ramendra-kumar-ravi/",
  github: "https://github.com/robravi",
  location: "Surat, India",
  availability: "Open to remote roles & relocation worldwide",
  resume: "/Ramendra_Kumar_Ravi-Resume.pdf",
};

/** Work-first stat bar. Every value is on the resume or measurable on a live project. */
export const METRICS = [
  { value: "2.5+", label: "Years building SaaS · at work" },
  { value: "120+", label: "Pull requests merged · since Apr 2026", accent: true },
  { value: "8", label: "Product areas redesigned · designed & shipped" },
  { value: "94 / 100", label: "Lighthouse mobile / desktop · AI Resume Analyzer" },
];

export const EXPERIENCE = [
  {
    role: "Full Stack Engineer",
    company: "GAINSERV Infotech Pvt. Ltd.",
    period: "Apr 2026 — Present",
    start: "2026-04",
    context: "Multi-tenant SaaS platform that governs AI coding agents",
    location: "Surat, India",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Angular",
      "ASP.NET Core",
      "PostgreSQL",
      "TimescaleDB",
      "OpenTelemetry",
    ],
    highlights: [
      "Built the token and cost telemetry pipeline for AI coding agents (Claude Code, Codex, Gemini, Copilot): a dedicated ingestion queue and worker, idempotent PostgreSQL writes into a TimescaleDB hypertable, spend APIs and Recharts dashboards.",
      "Designed and shipped redesigns of 8 dashboard areas in React 19, TanStack Query and Tailwind design tokens, and moved 18 tables to a shared numbered pagination.",
      "Delivered a software bill of materials (SBOM) feature across 3 codebases: CLI outbox, API snapshots, a daily worker that enriches vulnerability advisories and licences, and the dashboard.",
      "Integrated 6 third-party systems: Slack, Jira, Microsoft Teams, Zendesk, GitHub and Azure DevOps, including GitHub OAuth login over OpenIddict and a 4-step connect wizard.",
      "Hardened security and observability: shared Serilog setup that redacts secrets on all 5 service hosts, OpenTelemetry log export, config-driven admin seeding and a path-traversal fix.",
      "Built the BYOK (bring-your-own-key) AI configuration module in C# and Angular, plus a Model Pricing admin page that updates LLM pricing without a deploy. Repaired 37 failing EF Core tests that kept CI red.",
    ],
    lead: true,
  },
  {
    role: "Associate Full Stack Developer",
    company: "GAINSERV Infotech Pvt. Ltd.",
    period: "Sep 2024 — Mar 2026",
    start: "2024-09",
    context: "Product analytics SaaS: session replay, heatmaps, funnels, surveys, A/B testing",
    location: "Surat, India",
    stack: ["React", "Redux Toolkit", "Node.js", "Jest"],
    highlights: [
      "Built A/B testing reports: an all-experiments dashboard and per-experiment variant comparison by goal type in React and Redux Toolkit, with Node.js list APIs behind them.",
      "Introduced Jest and React Testing Library to the main frontend app, with unit tests across Redux slices, authentication flows and shared components.",
      "Resolved penetration-test and static-analysis findings: insecure randomness, incomplete sanitisation and polynomial ReDoS.",
      "Removed duplicate API calls and a race condition on report screens.",
    ],
    lead: false,
  },
  {
    role: "Web Development Intern",
    company: "GAINSERV Infotech Pvt. Ltd.",
    period: "Mar 2024 — Sep 2024",
    start: "2024-03",
    context: "Converted to full time in 6 months",
    location: "Surat, India",
    stack: ["React", "JavaScript", "CSS"],
    highlights: [
      "Built 20+ reusable React components adopted as the team's standard building blocks.",
      "Wrote the frontend architecture and onboarding documentation for the monorepo.",
    ],
    lead: false,
  },
];

export const DESIGN = {
  caseStudy: { label: "Design case study: Chronos 3D", href: "/work/chronos-3d#design" },
  intro:
    "I design product interfaces as well as build them, with a focus on the states most designs skip: loading, empty, error, first-run and permission-based views.",
  items: [
    {
      value: "~25",
      title: "Interactive design boards",
      body: "Prototyped layout options, edge cases and every loading, empty, error and first-run state, then took them to cross-functional design reviews before coding.",
    },
    {
      value: "8",
      title: "Redesigns in production",
      body: "Code Review, Code Health, Impact, Guardrails, Team & Roles, Sources, Agents and Memory, shipped in React 19, TypeScript and Tailwind CSS.",
    },
    {
      value: "18",
      title: "Tables on one component",
      body: "A shared pagination and table footer that fixed pagers vanishing during loads, empty pages when lists shrank, and duplicate ARIA landmarks.",
    },
    {
      value: "8",
      title: "Areas moved to design tokens",
      body: "Settings and admin screens taken from hardcoded colours to semantic tokens, with skeleton loading in place of spinners.",
    },
    {
      value: "78",
      title: "Frames documenting the product",
      body: "An \"as built\" design canvas across 10 pages, including how each screen changes by role, so design and engineering share one reference.",
    },
    {
      value: "3",
      title: "Ways to read LLM spend",
      body: "Data views by model, agent and developer in Recharts, alongside a dependencies dashboard with licence breakdown.",
    },
  ],
  skills: [
    "UI/UX",
    "Interaction design",
    "Visual design",
    "Prototyping",
    "Wireframes",
    "Design systems",
    "Design tokens",
    "UX writing",
    "Data visualisation",
    "WCAG accessibility",
  ],
};

export type Project = {
  slug: string;
  name: string;
  url: string;
  github: string;
  stack: string[];
  /** Short mono stack line shown in the work row. */
  stackLine: string;
  /** One sentence for the work row. */
  summary: string;
  description: string;
  features: string[];
  metrics: { label: string; value: string }[];
  year: string;
  kind: "Personal project";
  /** Screenshot under /public/work, 1600x1000. */
  image: string;
  imageAlt: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "chronos-3d",
    name: "Chronos 3D Watch Configurator",
    url: "https://chronos-3d.vercel.app",
    github: "https://github.com/robravi/chronos-3d",
    stack: [
      "Next.js 16",
      "React Three Fiber",
      "TypeScript",
      "Zustand",
      "TanStack Query",
      ".NET 10 API",
      "xUnit",
      "Azure",
    ],
    stackLine: "Next.js 16 · R3F · .NET 10 · Azure",
    summary:
      "Fully procedural R3F watch with 0 KB of 3D assets, 6,552 shareable configurations, pricing verified by a .NET API on Azure.",
    description:
      "Real-time 3D watch configurator: a collection page of eight curated editions flowing into a 3D atelier. Every part of the watch is procedurally generated, with zero downloaded 3D assets, and pricing is verified server-side by an ASP.NET Core API on Azure.",
    features: [
      "Fully procedural 3D: lathe-profile case, 96-facet fluted bezel, sunburst dial driven by a generated anisotropy map, Roman numerals assembled from metal bars. Total 3D asset weight 0 KB.",
      "Server-authoritative pricing: instant optimistic totals on the client, re-validated by /api/quote at cart time. Tampered or incompatible configs rejected with 400, covered by xUnit tests.",
      "The URL is the configuration. Every design is a shareable deep link; state hydrates from the query string and mirrors back via debounced replaceState.",
      "Celestial zodiac complication: the dial becomes a night sky tinted by the chosen dial color, with the sign's constellation glowing in its traditional power color.",
      "Cinematic per-part camera focus with critically-damped springs, ~220 ms material transitions, postprocessing gated by PerformanceMonitor with adaptive DPR.",
      "CI/CD: GitHub Actions tests and deploys the API to Azure App Service; Vercel builds and deploys the web app.",
    ],
    metrics: [
      { label: "3D asset weight", value: "0 KB" },
      { label: "Configurations", value: "6,552" },
      { label: "Curated editions", value: "8" },
    ],
    year: "2026",
    kind: "Personal project",
    image: "/work/chronos-3d.jpg",
    imageAlt:
      "Chronos atelier: a polished steel watch with a fluted bezel and sunburst blue dial beside the configurator panel",
  },
  {
    slug: "ai-resume-analyzer",
    name: "AI Resume Analyzer",
    url: "https://ai-analyzer-neon-omega.vercel.app",
    github: "https://github.com/robravi/Ai-analyzer",
    stack: ["Next.js (SSR)", "Zustand", "TanStack Query", "Groq", "Llama 3.3 70B"],
    stackLine: "Next.js · Groq · Llama 3.3 70B",
    summary:
      "Upload a resume, get real-time AI feedback on skill gaps and ATS compatibility. Llama 3.3 70B via Groq. Lighthouse 94 mobile, 100 desktop.",
    description:
      "Full-stack AI resume analyzer: upload a resume and get real-time feedback on skill gaps and ATS compatibility. Next.js SSR with Llama 3.3 70B via Groq for low-latency inference.",
    features: [
      "Upload PDF or DOCX resumes and receive section-by-section scoring with actionable improvement suggestions.",
      "ATS compatibility check across formatting, keyword density and structure.",
      "Job description matching: compares the resume against a specific posting to surface skill gaps.",
      "Save and track analysis history to monitor improvement over time.",
      "Lighthouse performance 94 on mobile and 100 on desktop, with zero cumulative layout shift.",
    ],
    metrics: [
      { label: "Lighthouse mobile", value: "94" },
      { label: "Lighthouse desktop", value: "100" },
      { label: "Cumulative layout shift", value: "0" },
    ],
    year: "2025",
    kind: "Personal project",
    image: "/work/ai-resume-analyzer.jpg",
    imageAlt:
      "AI Resume Analyzer landing page: 'Your Resume, Perfected', powered by Llama 3.3 70B on Groq",
  },
];

export const ABOUT = {
  paragraphs: [
    "I'm Ramendra, a full stack engineer at GAINSERV Infotech. I work on a multi-tenant SaaS platform that governs AI coding agents: cost telemetry, software bills of materials, third-party integrations, and much of the customer dashboard.",
    "I like owning a feature from the first design board to the deployed API. That means prototyping the options, settling the loading, empty and error states, building it in React and Next.js, and writing the C#/ASP.NET Core and PostgreSQL behind it.",
    "I work daily with agentic AI tooling inside a normal review-and-test workflow. I'm open to full stack, frontend and design engineering roles on a product team that cares about how things look and how they hold up.",
  ],
  facts: ["Surat, India", "Open to remote & relocation worldwide"],
};

export const PROCESS = [
  {
    title: "Prototype first",
    body: "Interactive design boards compare layouts and cover every state, reviewed before any production code.",
  },
  {
    title: "Tests gate merges",
    body: "Jest, Vitest and React Testing Library on the front, xUnit on .NET services.",
  },
  {
    title: "CI / CD",
    body: "GitHub Actions and Azure DevOps pipelines, deploying to Vercel and Azure App Service.",
  },
  {
    title: "Measured, then shipped",
    body: "Lighthouse and Core Web Vitals tracked on data-heavy screens; WCAG accessibility as a baseline.",
  },
];

export const TOOLS: { group: string; items: string[]; highlight?: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "C#", "SQL", "HTML5", "CSS3"],
    highlight: ["TypeScript", "C#"],
  },
  {
    group: "Frontend",
    items: [
      "React 19",
      "Next.js 16",
      "Angular",
      "Tailwind CSS",
      "TanStack Query",
      "Redux Toolkit",
      "Zustand",
      "Recharts",
      "React Three Fiber",
      "Framer Motion",
      "Auth.js",
    ],
    highlight: ["React 19", "Next.js 16"],
  },
  {
    group: "Backend & data",
    items: [
      "ASP.NET Core (.NET 10)",
      "ABP Framework",
      "Node.js",
      "Express",
      "REST",
      "GraphQL",
      "OAuth 2.0 / OIDC",
      "Hangfire",
      "PostgreSQL",
      "TimescaleDB",
      "Redis",
      "RabbitMQ / Bull",
    ],
    highlight: ["ASP.NET Core (.NET 10)"],
  },
  {
    group: "Testing & observability",
    items: ["xUnit", "Vitest", "Jest", "React Testing Library", "Serilog", "OpenTelemetry", "SigNoz"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS (EKS, ECR)", "Docker", "Kubernetes / Helm", "GitHub Actions", "Azure DevOps", "Nx", "Turborepo", "Git"],
  },
  {
    group: "AI engineering",
    items: ["Claude Code", "MCP", "LLM cost telemetry", "BYOK provider config", "LLM APIs (Groq)"],
  },
];

export const EDUCATION = {
  degree: "B.Tech, Electrical & Electronics Engineering",
  university: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology",
};

export const NAV = [
  { label: "Experience", href: "/#experience" },
  { label: "Design", href: "/#design" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
];
