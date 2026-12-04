# Fair Hiring AI

A multi-tenant SaaS recruitment and talent intelligence platform. It helps recruiters manage
candidates, discover relevant skills and make evidence-based hiring decisions with AI assistance.

AI supports human decision-making. It never makes final hiring or rejection decisions on its own.

## Status

Early foundation stage. Only the workspace root tooling (TypeScript, ESLint, Prettier, pnpm
workspace) exists so far. Applications and infrastructure will be added incrementally.

## Prerequisites

- Node.js 24 LTS. The version is recorded in `.nvmrc`; run `nvm use` to select it.
- pnpm 10.34.9, for example installed globally with `npm install -g pnpm@10.34.9`.

The `packageManager` and `engines` fields in `package.json` document these versions. pnpm
reads them, but they are not a hard guarantee for every tool or environment, so check your
versions with `node -v` and `pnpm -v`.

## Getting started

```bash
nvm use
pnpm install
pnpm lint
pnpm format:check
```

## Scripts

| Script              | Purpose                                    |
| ------------------- | ------------------------------------------ |
| `pnpm lint`         | Lint the repository with ESLint            |
| `pnpm lint:fix`     | Lint and auto-fix where possible           |
| `pnpm format`       | Format files with Prettier                 |
| `pnpm format:check` | Check formatting without writing changes   |
| `pnpm typecheck`    | Run `typecheck` in every workspace package |

## Local ports (planned)

| Service              | Port |
| -------------------- | ---- |
| Next.js (`apps/web`) | 3000 |
| NestJS (`apps/api`)  | 4000 |
| PostgreSQL           | 5432 |
| Redis                | 6379 |

## Repository structure (planned)

```
apps/
  web/          Next.js frontend
  api/          NestJS backend
  worker/       Background job processing (BullMQ)
packages/
  contracts/    Shared types and API contracts
  validation/   Shared validation schemas
  config/       Shared configuration
infrastructure/ Infrastructure configuration
docs/           Architecture and technical documentation
```

These directories are created only when they are needed.

## Technology stack

Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, NestJS, PostgreSQL, Prisma, pgvector,
Redis, BullMQ, Docker, Jest, Supertest, Playwright, GitHub Actions. The target cloud platform is AWS.
