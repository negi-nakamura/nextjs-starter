<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# nextjs-starter

A Next.js starter template with email and password authentication and a PostgreSQL database.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Better Auth, PostgreSQL with Drizzle ORM, Zod, Vitest. Package manager: npm. Node.js: see `.nvmrc`.

## Commands

- `npm ci`: install dependencies
- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm run validate`: lint, typecheck, format check, and tests
- `npm run db:generate` and `npm run db:migrate`: create and apply migrations

## Structure

- `src/app/`: pages, layouts, and route handlers
- `src/features/<feature>/`: code for one feature (api, components, stores, schemas, hooks, types), kept together
- `src/components/ui/`: shadcn components
- `src/lib/`: auth config and utilities
- `src/db/`: Drizzle client and schemas
- `src/test/setup.ts`: shared Vitest setup

## Conventions

- `@/` maps to `src/`.
- Server Components by default; use `'use client'` only when needed.
- Validate external input with Zod.
- Conventional Commits; see `.gitmessage`.

## Environment variables

Defined in `.env` (see `.env.example`). Never commit or print values.

## Gotchas

- Keep project guidance outside the Next.js-managed blocks above.
- `next.config.ts` enables Cache Components. Read the bundled Next.js docs before changing data access or caching.
- Check the database target before running `db:migrate` or `db:push`.

## Spec-driven development

Once Spec Kit is initialized, specs will live in `specs/` and the constitution in `.specify/memory/constitution.md`. Do not put feature requirements or project principles in this file.

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
