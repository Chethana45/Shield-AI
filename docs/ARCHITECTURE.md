# ShieldAI Architecture & System Design

## 1. System Vision & Core Philosophy
ShieldAI is an enterprise-grade AI-powered digital protection platform that acts as a **cyber detective**.
Instead of outputting an opaque single verdict, the core engine (**TruthLens**) produces an explainable, evidence-backed case docket.

```
USER INPUT (Text, Image, PDF, URL)
       │
       ▼
1. INPUT PROCESSOR (Normalization, Sanitization, Type Detection)
       │
       ▼
2. CONTENT EXTRACTION (Safe OCR, PDF Parsing, Hardened URL Fetcher)
       │
       ▼
3. EVIDENCE ENGINE (Deterministic Signal Extraction)
       │
       ▼
4. RISK ENGINE (Deterministic Signal Aggregation & Calibration)
       │
       ▼
5. AI REASONING (Explainability, Summarization, Action Guidance)
       │
       ▼
6. INVESTIGATION BUILDER (Detective Case File Docket Generation)
       │
       ▼
7. EXPLAINABLE REPORT (Facts vs Inferences vs Uncertainties + Plain Language)
```

## 2. Monorepo Organization
```
shieldai/
├── apps/
│   ├── api/                   # Express + TypeScript + Prisma Backend
│   └── web/                   # React + Vite + Tailwind CSS Cyber Detective Frontend
├── packages/
│   ├── shared/                # Constants, risk defaults, rank definitions, response envelopes
│   ├── types/                 # Shared TypeScript models (Investigation, Evidence, RiskScore)
│   ├── validation/            # Zod validation schemas
│   ├── services/              # Swappable Provider interfaces (AI, OCR, Storage, URL Fetcher)
│   └── truthlens/             # TruthLens engine contracts and deterministic risk calculation
├── infrastructure/
│   └── docker/                # Multi-stage Dockerfiles and compose orchestration
├── evaluation/                # Benchmark dataset for accuracy & false positive evaluation
└── docs/                      # Technical documentation
```

## 3. Dependency Flow
The monorepo enforces clean unidirectional dependencies:
```
Frontend (apps/web)
       │
       ▼ (HTTP/JSON API)
Backend API (apps/api)
       │
       ▼
TruthLens Pipeline (packages/truthlens)
       │
       ▼
Provider Abstractions (packages/services)
       │
       ▼
Shared Contracts & Types (packages/types, packages/validation, packages/shared)
```

## 4. Risk Level Thresholds
- **0 – 30**: `LOW_RISK`
- **31 – 60**: `CAUTION`
- **61 – 80**: `SUSPICIOUS`
- **81 – 100**: `HIGH_RISK`
