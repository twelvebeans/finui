# Agent Guide

Context for coding agents working on this Bun/Vue project. Read this before changing code.

## General instructions

- Keep human-facing text brief.
- Make small, focused changes. Do not rewrite unrelated code.
- Preserve current formatting: 4-space indentation, double quotes, semicolons.
- Add comments only when they explain non-obvious behavior.
- If a git commit fails, stop and report.

## Project setup

- Toolchain/task runner: [mise](https://mise.jdx.dev/) (`mise.toml`)
- Runtime/package manager: [Bun](https://bun.sh), pinned by mise
- Backend: Bun + [Hono](https://hono.dev): `src/index.ts` entrypoint, `src/server.ts` app/DB adapter
- Frontend: Vue 3 + Vue Router + Pinia in `src/frontend/`
- Styling: Tailwind CSS v4 + DaisyUI v5 in `src/frontend/main.css`
- Icons: local Vue render components in `src/frontend/components/icons.ts`
- Build tool: Vite (`vite.config.ts`), output to `dist/`
- Linting: ESLint flat config (`eslint.config.mjs`)
- Tests: Vitest in `tests/`
- Database: Postgres 18 via Docker Compose
- DB client: Prisma ORM 8 (`@prisma/orm-postgres`)
- Lockfiles: `bun.lock` and `mise.lock`; do not edit by hand

## Important files

- `mise.toml` — pinned tools and project tasks, including Docker commands
- `mise.lock` — resolved mise tool versions; update with `mise lock`
- `eslint.config.mjs` — ESLint flat config
- `package.json` — Bun scripts and dependencies
- `src/index.ts` — Bun entrypoint, DB wiring, static `dist/` serving
- `src/server.ts` — Hono app, API routes, DB adapter factory
- `src/frontend/router.ts` — frontend routes
- `src/frontend/stores/` — Pinia stores and API fetches
- `src/frontend/pages/` — route pages
- `tests/` — Vitest tests for API, stores, and formatters
- `docker-compose.yml` — Postgres service
- `prisma/contract.prisma` — Prisma 8 data contract
- `migrations/` — Prisma 8 schema migrations
- `docker/seed.sql` — CSV seed loader
- `docker/seed/finsynth_transactions.csv` — transaction seed CSV
- `.env` — local DB settings; do not commit secrets

## Commands

```sh
mise install             # install pinned tools
mise run install         # install deps
mise run dev             # Vite :5173 + Hono :3001
mise run build           # build frontend to dist/
mise run lint            # ESLint
mise run test            # Vitest
mise run typecheck       # TypeScript compiler
mise run start           # build, then serve app with Hono on :3001
mise run db-up           # docker compose up -d
mise run db-down         # docker compose down
mise run db-psql         # docker exec psql in the DB container
mise run db-migrate      # apply Prisma migrations
mise run db-seed         # load the CSV seed
mise run db-verify       # verify the database contract
mise run check           # lint, test, then build
```

Before finishing, run:

```sh
mise run check
```

## Environment

Root `.env` is used by Docker Compose and the Hono server. Expected local shape:

```env
POSTGRES_USER=finui
POSTGRES_PASSWORD=finui
POSTGRES_DB=finui
DATABASE_URL=postgresql://finui:finui@localhost:5432/finui
```

## Database notes

- Start DB with `mise run db-up` before calling API routes.
- Postgres schema changes are managed by Prisma migrations; seed data is loaded explicitly.
- To reload seed data from scratch:

```sh
mise run db-down
docker volume rm finui_postgres_data
mise run db-up
```

## Code conventions

- Keep TypeScript strict-friendly.
- Fix ESLint errors before finishing; do not lower rules to hide project issues.
- Add or update Vitest coverage for changed behavior.
- Use Pinia stores for shared frontend state and API calls.
- Use relative API paths (`/api/...`) from the frontend; Vite proxies them to `http://localhost:3001`.
- Keep database access behind the `Db` interface and use Prisma's typed ORM surfaces.
- Keep user-visible amounts/date formatting in `src/frontend/utils/format.ts` unless a feature needs otherwise.
- Keep app icons local unless adding an icon package is worth the bundle cost.
- When adding dependencies, use `mise exec -- bun add <pkg>` or `mise exec -- bun add -d <pkg>`; commit the updated `bun.lock`.
- When changing tool versions in `mise.toml`, run `mise lock` and commit the updated `mise.lock`.
- Never edit `mise.lock` by hand.

## Definition of done

- Relevant code path was checked manually or with `mise run check`.
- API changes were verified with the DB running when applicable.
- New or changed behavior is reflected in README or this guide when setup changes.
