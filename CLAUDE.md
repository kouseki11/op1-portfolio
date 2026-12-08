# CLAUDE.md — Project Specification & Engineering Guardrails

## 1. Project Identity
- **Owner:** Muhamad Fadhil Daksana (`kouseki11`)
- **Role:** Full-Stack Developer | Back-End Developer | AI Native Engineer
- **Location:** Bogor, West Java, Indonesia
- **Contact:** `muhamadfadhildaksana@gmail.com` | GitHub: `https://github.com/kouseki11` | LinkedIn: `https://linkedin.com/in/muhamad-fadhil-daksana`
- **Core Stack:** Next.js 15 (App Router), TypeScript (strict), Tailwind CSS, Framer Motion, Lucide React.

## 2. Visual Direction: "Tactile Hardware x Swiss Editorial Bento" (STRICT ANTI-SLOP)
You MUST follow a tactile, daylight hardware aesthetic inspired by Teenage Engineering (OP-1) and Swiss Grid editorial design.
- **FORBIDDEN (Zero Tolerance):**
  - NO dark-mode default backgrounds, NO neon purple/cyan gradients, NO generic glassmorphism (`backdrop-blur`), NO floating abstract 3D blobs, NO generic SaaS hero copy ("Building the future of web...").
  - NO placeholder Lorem Ipsum or fake projects. Use ONLY the verified portfolio data below.
- **REQUIRED DESIGN TOKENS:**
  - **Canvas:** Warm Paper Cream (`#F6F5F0`) with subtle CSS radial dot-grid (`#D6D3CD`, `1px`, `20px` spacing).
  - **Cards:** Pure White (`#FFFFFF`) or Matte Off-White (`#FAF9F6`), `2px solid #18181B` border, crisp hard offset shadow (`4px 4px 0px #18181B`), active press state (`translate(2px, 2px)` with `2px 2px 0px #18181B`).
  - **Typography:** Clean geometric sans-serif (`Plus Jakarta Sans` or `Space Grotesk`) for headings + `JetBrains Mono` for metrics, tags, timestamps, and terminal/API outputs.
  - **Domain Color Coding:**
    - `#2563EB` (Electric Cobalt) -> Distributed Backend, Go, Payment & Queues
    - `#FF4D2D` (Signal Vermilion/Coral) -> AI Native Products (Kirinuki & Shiori)
    - `#10B981` (Acid Mint/Emerald) -> Offline-First & Event Systems (PIN PAPDI, Fieldtrack)
    - `#F59E0B` (Marigold Yellow) -> Live Hardware Widgets, Spotify Deck & Sandbox Controls

## 3. Verified Candidate Data & Projects
1. **Kirinuki AI (`https://kirinuki-studio.daksana.online`)** — *AI Native Product*
   - AI-powered video clipping studio that converts long-form videos and livestreams into short-form vertical clips with automated hook detection and dynamic captions.
2. **Shiori (`https://shiori.daksana.online`)** — *AI Native Product*
   - Document AI chat & structured data extraction platform powered by Retrieval-Augmented Generation (RAG) with source citation grounding for PDF documents.
3. **Airpay Middleware & Payment Aggregation** — *PT Lumos Inisiatif Indonesia (June 2024 – Present)*
   - Unified payment aggregator in Go (Echo), PostgreSQL, and Redis consolidating 25+ payment gateways (DANA, Xendit, Midtrans, PayU, Stripe, ZaloPay, Faspay, OneBrick) behind one master API with SHA256 deduplication middleware, fee-bearer engine, and async webhook reconciliation.
4. **Mediaplatform / Wakiads** — *PT Lumos Inisiatif Indonesia*
   - High-traffic ad-tech infrastructure across 5 repos: Go/Fiber ultra-low latency landing & pixel tracker (`mediaplatform-lp`), 16 RabbitMQ consumer workers (`mediaplatform-core-worker`) for delayed S2S postbacks & ROAS cohorts, plus Laravel 11 to React + TypeScript SPA modernization.
5. **PIN PAPDI Event Ecosystem** — *Pedianet (2024–2026 Annual Cycles)*
   - National congress platform for Indonesian Society of Internal Medicine across Banjarmasin, Makassar, and Lombok. Features Midtrans Snap reconciliation, dynamic workshop quotas, automated TCPDF certificates, and an **offline-first QR badge scanner** using `IndexedDB` + background sync for venue network dropouts.
6. **Fieldtrack & ERP Finance** — *PT Immobi Solusi Prima (Jan 2023 – Jul 2023)*
   - Telkomsel field-staff tracking APIs (AdonisJS + Next.js) and Vue.js internal invoice reconciliation ERP.
7. **Education:**
   - Universitas Terbuka — B.Sc. in Data Science / S1 Sains Data (2026–2030)
   - SMK Wikrama Bogor — Software & Game Development (2021–2024)

## 4. Coding & Architecture Standards
- Keep interactive simulations deterministic, fast, and client-side smooth (60fps) with zero external paid dependencies.
- Build a real server-side Next.js Route Handler (`/api/spotify/now-playing`) using Spotify Web API OAuth2 Refresh Token flow with `Cache-Control` / ISR revalidation (`30s`) and a graceful fallback state if credentials are missing.
- Ensure mobile responsiveness: Bento grid collapses cleanly to 1-column on mobile while keeping all interactive switches usable via touch.