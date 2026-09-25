# 🛡️ ShieldAI — TruthLens Digital Protection Platform

ShieldAI is an AI-powered digital protection platform designed to help users investigate suspicious messages, websites, recruitment offers, contracts, and subscription traps.

Powered by the **TruthLens** engine, ShieldAI treats every investigation like a digital detective case file, pairing deterministic signal extraction with explainable AI reasoning.

---

## 🏛️ Architecture Overview
```
Shield AI/
├── apps/
│   ├── api/                     # Node.js + Express + TypeScript + Prisma ORM
│   └── web/                     # React + Vite + Tailwind CSS Cyber Detective UI
├── packages/
│   ├── shared/                  # Constants, risk defaults, gamification ranks
│   ├── types/                   # Unified domain & API type models
│   ├── validation/              # Zod validation schemas
│   ├── services/                # Swappable Provider interfaces (AI, OCR, Storage, URL Fetcher)
│   └── truthlens/               # TruthLens core pipeline & risk engine
├── infrastructure/              # Dockerfiles and compose setups
├── evaluation/                  # Evaluation & benchmark datasets
└── docs/                        # Architecture & Security documentation
```

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Build packages & generate Prisma client
npm run build:packages
npm run prisma:generate

# 3. Start development
npm run dev:api   # API at http://localhost:4000
npm run dev:web   # Web at http://localhost:5173
```

---

## 🔒 Security Principles
- **Untrusted Input**: All user and external content is isolated from system instructions.
- **SSRF Hardened**: Safe URL fetching blocks private subnets and metadata endpoints.
- **Privacy by Design**: Structured logs with header and token redactions.
- **Deterministic Risk Scoring**: Risk calculation derived from structured signals before AI reasoning.
