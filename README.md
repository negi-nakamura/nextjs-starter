# nextjs-starter

A Next.js starter template with email and password authentication and a PostgreSQL database.

## What's included

- Next.js 16 (App Router) and React 19
- TypeScript with strict checking
- Tailwind CSS 4 and shadcn/ui
- Better Auth for email and password authentication
- PostgreSQL with Drizzle ORM
- Zod and React Hook Form for forms and validation
- TanStack Table and Tabler Icons
- Vitest and Testing Library for tests
- ESLint, Prettier, Husky, lint-staged, and Commitlint

## Getting started

### 1. Create your project

Click **Use this template** on GitHub, or clone the repository:

```bash
git clone <your-repo-url> my-app
cd my-app
```

### 2. Install dependencies

Use the Node.js version in `.nvmrc`.

```bash
npm ci
```

### 3. Configure environment variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env`.

- `DATABASE_URL`: connection string for your PostgreSQL database
- `BETTER_AUTH_SECRET`: a long random string
- `BETTER_AUTH_URL`: the base URL of the app, for example `http://localhost:3000`

Generate a secret with:

```bash
openssl rand -base64 32
```

Never commit `.env`.

### 4. Set up the database

You need a running PostgreSQL database, either local or hosted. Then apply the migrations:

```bash
npm run db:migrate
```

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: create a production build
- `npm start`: serve the production build
- `npm run lint`: run ESLint (`lint:fix` to auto-fix)
- `npm run typecheck`: generate Next.js types and run the TypeScript compiler
- `npm run format`: format the code with Prettier (`format:check` to only check)
- `npm run fix`: auto-fix lint issues and format the code
- `npm run check`: run typecheck, lint, and format check
- `npm test`: run Vitest in watch mode
- `npm run test:run`: run tests once
- `npm run test:coverage`: run tests with coverage
- `npm run validate`: run all checks and the tests once
- `npm run db:generate`: generate a migration from schema changes
- `npm run db:migrate`: apply migrations
- `npm run db:push`: push schema changes directly, without a migration
- `npm run db:pull`: introspect an existing database
- `npm run db:studio`: open Drizzle Studio
- `npm run fallow:dead-code`, `fallow:health`, and `fallow:duplication`: Fallow codebase analysis

## Project structure

```
src/
  app/                pages, layouts, and route handlers
  features/<feature>/ code for one feature, kept together
  components/ui/      shadcn components
  lib/                auth config and utilities
  db/                 Drizzle client and schemas
  test/               shared Vitest setup
docs/                 notes on optional technologies
```

`@/` maps to `src/`.

## Customize after cloning

- Rename the package in `package.json` and reset the version.
- Update the page title and description in `src/app/layout.tsx`.
- Replace the contents of this README.
- Update `AGENTS.md` with your project's details.
- Set your own environment variables and database.
- Review `docs/optional-technologies.md` for libraries you may want to add.

## Commits

This project uses [Conventional Commits](https://www.conventionalcommits.org/). See `.gitmessage` for the format and examples. Husky runs lint-staged before each commit and Commitlint on commit messages.

To use the commit message template locally:

```bash
git config commit.template .gitmessage
```

## AI coding agents

`AGENTS.md` describes the project for AI coding agents such as Codex. Keep it short and update it when the stack or commands change.
