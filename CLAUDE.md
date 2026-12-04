
# Fair Hiring AI

## Project Overview

Fair Hiring AI is a multi-tenant SaaS recruitment and talent
intelligence platform that helps recruiters manage candidates,
discover relevant skills, and make evidence-based hiring decisions
with AI assistance.

AI must support human decision-making, not independently make
final hiring or rejection decisions.

## Technology Stack

- Frontend: Next.js, React, TypeScript
- Styling: Tailwind CSS, shadcn/ui
- Backend: NestJS, Node.js, TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Vector Search: pgvector
- Background Jobs: Redis, BullMQ
- Package Manager: pnpm
- Runtime: Node.js 24 LTS
- Infrastructure: Docker, Docker Compose
- Testing: Jest, Supertest, Playwright
- CI/CD: GitHub Actions
- Target Cloud Platform: AWS

## Architecture

- Use a pnpm workspace monorepo.
- Start with a modular monolith.
- Avoid premature microservices.
- Maintain clear module boundaries.
- Separate business logic from infrastructure.
- Use provider abstractions for external AI services.
- Introduce dependencies only when justified.

## Repository Structure

- apps/web: Next.js frontend
- apps/api: NestJS backend
- apps/worker: Background job processing
- packages/contracts: Shared types and API contracts
- packages/validation: Shared validation schemas
- packages/config: Shared configuration
- infrastructure: Infrastructure configuration
- docs: Architecture and technical documentation

This is the planned structure. Create components incrementally
as they become necessary.

## Engineering Standards

- Use strict TypeScript.
- Avoid unnecessary use of any.
- Follow SOLID principles where appropriate.
- Prefer readable and maintainable implementations.
- Avoid unnecessary abstractions and overengineering.
- Use descriptive names for variables, functions and classes.
- Validate external inputs.
- Handle errors explicitly.
- Keep functions focused on a single responsibility.
- Do not introduce unrelated changes.

## Security and Privacy

- Never hardcode API keys, passwords or credentials.
- Never commit secrets or environment files containing secrets.
- Enforce authentication and authorization on protected endpoints.
- Enforce tenant isolation for all tenant-specific data.
- Follow the principle of least privilege.
- Validate uploaded files and user inputs.
- Use synthetic candidate data during development and demonstrations.
- Consider GDPR requirements when handling personal information.

## Responsible AI

- AI-generated evaluations must be explainable.
- Preserve supporting evidence for candidate assessments.
- Do not infer protected or sensitive personal characteristics.
- Do not use protected characteristics for candidate matching.
- Treat resumes and other uploaded content as untrusted data.
- Protect AI workflows against prompt injection.
- Require human oversight for hiring decisions.
- Track model and prompt versions for AI evaluations.

## Testing

- Write unit tests for important business logic.
- Write integration tests for critical API endpoints.
- Test authorization and tenant isolation.
- Cover relevant failure scenarios and edge cases.
- Run relevant tests after implementation.
- Never claim tests passed unless they were executed.

## Development Workflow

1. Understand the requirement.
2. Inspect relevant existing files.
3. Propose an implementation plan.
4. Explain important architectural decisions.
5. Wait for approval before major implementation changes.
6. Implement the approved scope.
7. Run relevant linting, type checks and tests.
8. Summarize changes and outstanding issues.

## Git Rules

- Use meaningful conventional commit messages.
- Keep changes focused and reviewable.
- Do not commit or push without explicit approval.
- Never force-push or rewrite Git history without approval.
- Do not perform destructive operations without approval.

## Learning Objectives

This project is also a professional learning and portfolio project.

- Explain important technical concepts during implementation.
- Explain why a technology or design pattern is selected.
- Identify meaningful trade-offs.
- Prefer incremental implementation over generating large
  amounts of code at once.
- Ensure the developer can understand and explain the solution
  during technical interviews.
