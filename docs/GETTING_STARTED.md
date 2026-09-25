# Getting Started with ShieldAI

## Prerequisites
- **Node.js**: `v20.x` or `v22.x`
- **NPM**: `v10.x+`
- **Docker & Docker Compose** (optional for containerized PostgreSQL)

---

## Quickstart Setup

### 1. Clone & Install Dependencies
```bash
git clone <repo-url>
cd "Shield AI"

# Copy environment template
cp .env.example .env

# Install all monorepo dependencies
npm install
```

### 2. Generate Prisma Database Client
```bash
npm run prisma:generate
```

### 3. Build Shared Packages
```bash
npm run build:packages
```

### 4. Run Development Servers
To run both API (`http://localhost:4000`) and Frontend (`http://localhost:5173`) concurrently:
```bash
# Terminal 1: Backend API
npm run dev:api

# Terminal 2: Web Frontend
npm run dev:web
```

---

## Running Verification Commands

### Linting & Code Quality
```bash
npm run lint
```

### TypeScript Typechecks
```bash
npm run typecheck
```

### Running Test Suites
```bash
npm test
```

### Docker Local Stack
```bash
docker compose -f infrastructure/docker/docker-compose.yml up -d
```
