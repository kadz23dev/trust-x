# TRUST-X

**Banking Decision Integrity Layer** — *Verify. Explain. Decide. Trust.*

TRUST-X is an AI-powered Decision Integrity Layer for banking workflows. It sits between banking evidence, AI recommendations, and final decision-making to detect unsupported, contradictory, incomplete, or potentially unsafe AI-driven decisions before action is taken.

---

## Overview

Banks use AI for document analysis, risk assessment, and financial decision-making. When underlying inputs are manipulated, contradictory, or incomplete, AI recommendations can become unsafe.

TRUST-X adds an independent verification and governance layer before an AI recommendation becomes an actionable decision:

1. **Receive** — Ingest the banking case, supporting documents, and AI recommendation.
2. **Verify** — Extract structured evidence, compute provenance hashes, and run deterministic validation & contradiction checks.
3. **Assess** — Build entity relationships, run the AI Challenger, and compute a 0–100 Decision Integrity Score.
4. **Explain** — Surface supporting, missing, and conflicting evidence with clear reasoning.
5. **Decide** — Route the case through Policy Gates to **Fast Track**, **Verify**, or **Human Review**, with a full audit trail.

---

## Core Features

- **Evidence Provenance**: Links extracted facts back to source documents, page/location, extraction method, confidence, verification status, and SHA-256 document hash.
- **Deterministic Verification**: Rule-based checks for salary consistency, arithmetic validation, identity/employer consistency, document completeness, and cross-source contradictions.
- **Entity & Evidence Graph**: Connects applicants, accounts, phones, employers, addresses, and related cases to surface cross-case risk signals.
- **AI Decision Contract & Challenger**: Structures AI outputs around supporting evidence, unsupported claims, missing evidence, and uncertainty, challenged by a second-pass risk check.
- **Decision Integrity Scoring & Policy Gates**: Combines evidence, graph, and AI signals into a 0–100 score and routes cases to **Fast Track**, **Verify**, or **Human Review**.
- **Human-in-the-Loop & Audit Trail**: Provides a reviewer workspace for high-risk cases and logs every evidence-to-decision action.

---

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, `@xyflow/react`, Recharts, Lucide Icons

---

## Project Structure

```text
trust-x-main/
├── frontend/
│   ├── app/(app)/          # Dashboard, cases, evidence, graph, AI, verification, reviews, audit, settings
│   ├── components/
│   │   ├── shell/          # App sidebar and top bar
│   │   ├── trust/          # Domain components (case workspace, entity graph, policy gates, etc.)
│   │   └── ui/             # Reusable UI primitives
│   └── lib/                # Case context, mock data, utilities
└── README.md
```

---

## Getting Started

```bash
cd frontend
pnpm install   # or npm install
pnpm dev       # or npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
