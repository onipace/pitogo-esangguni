# eSANGGUNI

**AI-powered legal intelligence for Philippine local governance -- so every ordinance is compliant, every citizen gets answers, and no municipality governs in the dark.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Claude AI](https://img.shields.io/badge/Claude-Anthropic-orange)](https://anthropic.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## The Problem

Philippine municipalities pass ordinances under the 532-section Local Government Code (R.A. 7160) -- without legal counsel. Fourth to sixth class municipalities like Pitogo, Quezon cannot afford dedicated lawyers. Council members spend hours searching through dense legal text, risk ultra vires acts that trigger COA disallowances, and citizens have zero access to legal information outside office hours.

**The result:** Ordinances get struck down. Public funds get disallowed. Citizens give up asking.

## Our Solution

eSANGGUNI puts an AI legal team inside every Sangguniang Bayan. Three specialized AI modules, each trained on R.A. 7160, work together to transform how municipalities legislate and serve citizens:

- **E.L.L.A.** answers legal research questions in seconds -- with exact R.A. 7160 citations
- **O.B.R.A.** drafts compliant ordinances through a guided wizard and reviews them for risks
- **Y.A.L.A.** gives citizens 24/7 answers about permits, taxes, and services in plain Tagalog

No more guesswork. No more ultra vires risk. No more citizens turned away at closed offices.

## Features

### E.L.L.A. -- Executive & Legislative Legal Assistant
Ask any question about R.A. 7160 and get cited answers in under 30 seconds. E.L.L.A. uses Retrieval-Augmented Generation to search the Local Government Code and return precise legal provisions -- not generic summaries. Supports English and Tagalog queries.

### O.B.R.A. -- Ordinance Builder & Research Assistant
Draft tax, regulatory, appropriation, or general ordinances through a step-by-step wizard. O.B.R.A. generates properly structured Philippine legislative documents with WHEREAS clauses, numbered sections, penal provisions, and effectivity clauses -- all citing the correct R.A. 7160 sections. Then review any draft for compliance risks before it reaches the floor.

### Y.A.L.A. -- Your AI Legislative Assistant
A citizen-facing chatbot that explains government services in plain, conversational Tagalog or English. Business permits, barangay clearances, local taxes, civil registry -- Y.A.L.A. answers the questions that used to require a trip to Municipal Hall.

### Public Landing Page
Professional municipal website with Sanggunian member profiles, photo gallery, module overview, and integrated Y.A.L.A. widget for instant citizen access.

## Who Is This For?

**Sangguniang Bayan Members** like Kagawad Maria Santos -- committee chairs who need to draft ordinances quickly, cite the law correctly, and avoid compliance risks without a legal team.

**Citizens** like Juan dela Cruz -- small business owners who need clear answers about permits and procedures without legal jargon, available 24/7 in their language.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 + shadcn/ui |
| **AI Engine** | Anthropic Claude API (RAG) |
| **Icons** | Lucide React |
| **Testing** | Vitest |

## Quick Start

### Prerequisites

- Node.js 18+
- npm or pnpm
- Anthropic API key (optional -- demo mode works without it)

### Installation

```bash
git clone <repo-url>
cd esangguni
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

### Demo Mode

eSANGGUNI runs in full demo mode without an API key. All three AI modules return realistic mock responses based on actual R.A. 7160 content. To enable live AI:

1. Get an API key from [Anthropic Console](https://console.anthropic.com/)
2. Set `ANTHROPIC_API_KEY` in `.env.local`
3. Restart the dev server

### Demo Credentials

- **Email:** demo@pitogo.gov.ph
- **Password:** demo123

## Environment Variables

| Variable | Description | Required |
|----------|-------------|:--------:|
| `ANTHROPIC_API_KEY` | Anthropic Claude API key | No (demo mode) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | No (demo mode) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | No (demo mode) |

## Project Structure

```
esangguni/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Landing page
│   │   ├── sign-in/page.tsx          # Authentication
│   │   ├── portal/
│   │   │   ├── page.tsx              # Dashboard
│   │   │   ├── layout.tsx            # Portal layout + sidebar
│   │   │   ├── ella/page.tsx         # E.L.L.A. legal research
│   │   │   ├── obra/page.tsx         # O.B.R.A. ordinance drafting
│   │   │   └── yala/page.tsx         # Y.A.L.A. admin analytics
│   │   └── api/
│   │       ├── chat/route.ts         # E.L.L.A. + Y.A.L.A. chat API
│   │       └── obra/
│   │           ├── draft/route.ts    # Ordinance generation API
│   │           └── review/route.ts   # Compliance review API
│   ├── components/
│   │   ├── landing/                  # Landing page components
│   │   ├── shared/                   # Portal shared components
│   │   ├── ella/                     # E.L.L.A. components
│   │   ├── obra/                     # O.B.R.A. components
│   │   └── ui/                       # shadcn/ui primitives
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── claude.ts             # Anthropic client
│   │   │   ├── prompts.ts            # System prompts
│   │   │   └── rag.ts               # RAG search engine
│   │   └── data/
│   │       └── ra7160.ts             # R.A. 7160 indexed sections
│   └── types/
│       └── index.ts                  # TypeScript definitions
├── docs/
│   ├── PRD.md                        # Product Requirements
│   ├── DESIGN.md                     # UI Design System
│   └── PRP.md                        # Code Generation Prompt
└── vitest.config.ts
```

## Testing

```bash
npx vitest run        # Run tests once
npx vitest            # Run tests in watch mode
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## License

MIT
