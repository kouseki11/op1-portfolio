export type RoleFilter = "all" | "backend" | "ai" | "fullstack";

export type DomainColor = "cobalt" | "coral" | "mint" | "marigold";

export interface StackGroup {
  id: string;
  label: string;
  domain: DomainColor;
  role: Exclude<RoleFilter, "all">;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  roleTitle: string;
  period: string;
  domain: DomainColor;
  tags: Exclude<RoleFilter, "all">[];
  highlights: Array<{
    title: string;
    detail: string;
  }>;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
  detail: string;
}

export const OWNER = {
  name: "MUHAMAD FADHIL DAKSANA",
  handle: "kouseki11",
  role: "Full-Stack Developer | Back-End Developer | AI Native Engineer",
  location: "BOGOR, ID",
  fullLocation: "Bogor, West Java, Indonesia",
  email: "muhamadfadhildaksana@gmail.com",
  phone: "+62 838 1197 2903",
  github: "https://github.com/kouseki11",
  linkedin: "https://linkedin.com/in/muhamad-fadhil-daksana",
  kirinukiUrl: "https://kirinuki-studio.daksana.online",
  shioriUrl: "https://shiori.daksana.online",
};

export const DOMAIN_STYLES: Record<
  DomainColor,
  {
    hex: string;
    bg: string;
    softBg: string;
    text: string;
    border: string;
    label: string;
  }
> = {
  cobalt: {
    hex: "#2563EB",
    bg: "bg-[#2563EB]",
    softBg: "bg-[#EFF6FF]",
    text: "text-[#2563EB]",
    border: "border-[#2563EB]",
    label: "DISTRIBUTED BACKEND",
  },
  coral: {
    hex: "#FF4D2D",
    bg: "bg-[#FF4D2D]",
    softBg: "bg-[#FFF1EE]",
    text: "text-[#FF4D2D]",
    border: "border-[#FF4D2D]",
    label: "AI NATIVE",
  },
  mint: {
    hex: "#10B981",
    bg: "bg-[#10B981]",
    softBg: "bg-[#ECFDF5]",
    text: "text-[#059669]",
    border: "border-[#10B981]",
    label: "OFFLINE-FIRST & EVENTS",
  },
  marigold: {
    hex: "#F59E0B",
    bg: "bg-[#F59E0B]",
    softBg: "bg-[#FFFBEB]",
    text: "text-[#D97706]",
    border: "border-[#F59E0B]",
    label: "HARDWARE & TELEMETRY",
  },
};

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "backend-go",
    label: "Backend, Queues & Gateways",
    domain: "cobalt",
    role: "backend",
    items: [
      "Go (Echo v4, Fiber v2, GORM)",
      "RabbitMQ (16+ Workers)",
      "Redis / Rueidis (TTL, Locks)",
      "PostgreSQL",
      "Node.js (NestJS, AdonisJS)",
      "PHP (Laravel 11)",
    ],
  },
  {
    id: "ai-native",
    label: "AI Native & RAG",
    domain: "coral",
    role: "ai",
    items: [
      "Hybrid RAG (Vectorize + FTS5)",
      "RRF + bge-reranker-base",
      "Workers AI & LLM Workflows",
      "Python (FastAPI)",
      "Citation Grounding",
    ],
  },
  {
    id: "fullstack-offline",
    label: "Full-Stack & Offline-First",
    domain: "mint",
    role: "fullstack",
    items: [
      "Next.js 15 / React 19",
      "TypeScript (Strict)",
      "TanStack Query & Table",
      "Vue.js",
      "IndexedDB + Bg Sync",
      "Midtrans Snap",
    ],
  },
  {
    id: "infra-ops",
    label: "Infra & DevOps",
    domain: "marigold",
    role: "backend",
    items: [
      "Docker",
      "CI/CD Pipelines",
      "Swagger / OpenAPI",
      "SHA256 Dedup",
      "Webhooks & S2S",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "lumos",
    company: "PT Lumos Inisiatif Indonesia",
    location: "Jakarta Selatan, DKI Jakarta",
    roleTitle: "Fullstack Developer & AI Native Engineer",
    period: "June 2024 - Present",
    domain: "cobalt",
    tags: ["backend", "ai", "fullstack"],
    highlights: [
      {
        title: "Airpay Middleware & Payment Aggregation (Go, Echo v4, PostgreSQL, Redis)",
        detail:
          "Unified payment aggregator consolidating 25+ gateways (DANA, Xendit, Midtrans, PayU, Stripe, ZaloPay, Faspay, OneBrick, DragonPay, MoMo Pay, bKash) behind one master API with SHA256 deduplication, flat_percentage fee-bearer engine, weekday settlement windows, and Stripe recurring flows.",
      },
      {
        title: "Mediaplatform / Wakiads (Go 1.24, Fiber v2, RabbitMQ, React 19)",
        detail:
          "5-repo ad-tech stack: mediaplatform-lp (Go/Fiber + Rueidis pixel tracker), mediaplatform-core-worker (16 AMQP consumers for delayed S2S postbacks & ROAS cohorts), mediaplatform-datasource (JWT REST APIs), and Laravel 11 CMS modernized to React 19 + TanStack Query/Table SPA.",
      },
      {
        title: "AI Native Workflows & Viatelecom PPOB Dashboard",
        detail:
          "Integrated autonomous coding agents and LLM scaffolding into engineering pipelines, plus built a centralized PPOB transaction monitor with operational observability.",
      },
    ],
  },
  {
    id: "pedianet",
    company: "Pedianet (PT Pedianet Mandiri)",
    location: "Indonesia",
    roleTitle: "Full-Stack Web Developer",
    period: "2024 - 2026 (Annual Event Cycle)",
    domain: "mint",
    tags: ["fullstack", "backend"],
    highlights: [
      {
        title: "PIN PAPDI Event Management Ecosystem (Banjarmasin, Makassar, Lombok)",
        detail:
          "End-to-end national scientific congress platform for Indonesian Society of Internal Medicine with dynamic workshop seat quotas and role-based finance recaps.",
      },
      {
        title: "Midtrans Snap & Offline-First QR Check-In",
        detail:
          "Automated Midtrans Snap callback reconciliations, TCPDF certificate issuance, and IndexedDB + background sync QR badge scanner for venue Wi-Fi dropouts.",
      },
    ],
  },
  {
    id: "immobi",
    company: "PT Immobi Solusi Prima",
    location: "Jakarta Selatan, DKI Jakarta",
    roleTitle: "Full-Stack Developer",
    period: "January 2023 - July 2023",
    domain: "marigold",
    tags: ["fullstack", "backend"],
    highlights: [
      {
        title: "Fieldtrack Ecosystem (Telkomsel)",
        detail:
          "Scalable AdonisJS backend APIs and Next.js/React real-time monitoring dashboards tracking attendance and field operations for thousands of staff.",
      },
      {
        title: "ERP Finance Management",
        detail:
          "Financial workflow APIs and Vue.js interfaces automating internal invoice reconciliation and enterprise financial audits.",
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "ut",
    school: "Universitas Terbuka",
    degree: "Bachelor of Science in Data Science (S1 Sains Data)",
    period: "2026 - 2030 (Expected)",
    detail: "Statistical modeling, data engineering, and applied machine learning.",
  },
  {
    id: "wikrama",
    school: "SMK Wikrama Bogor",
    degree: "Software and Game Development",
    period: "2021 - 2024",
    detail:
      "Built enterprise web applications (Cashier Systems, PPDB, Library, Attendance Portals) using modular architectures.",
  },
];
