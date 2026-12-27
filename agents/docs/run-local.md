---
covers:
  - ilmo-frontend/package.json
  - ilmo-frontend/vite.config.ts
  - ilmo-frontend/src/envconfig.ts
  - riski-ilmo-backend/package.json
  - riski-ilmo-backend/README.md
  - riski-ilmo-backend/src/envconfig/**
  - riski-ilmo-backend/src/server.ts
  - riski-ilmo-backend/src/seed/seedDatabase.ts
---

# Run locally

The everyday way to run and rerun the project. For the apps in containers, compose and what's
planned, see `agents/docs/run-advanced.md`.

Ask before running the app or its tests, and stop what you started when you're done.

## Default setup

The smallest setup that runs the whole project. Use it unless the user asks for something else.
Tested 2026-12-25.

| Part | Port | Start |
|---|---|---|
| Postgres, container `ilmopostgres` | 5432 | `docker start ilmopostgres supertokens` |
| SuperTokens, container `supertokens` | 3567 | Same command |
| Backend, on this machine | 3000 | `pnpm build`, then `pnpm start` in `riski-ilmo-backend/` |
| Frontend, on this machine | 5173 | `pnpm vite` in `ilmo-frontend/` |

- First time: follow "LOCAL setup" in `riski-ilmo-backend/README.md`. The user creates the two env
  files for the containers. The apps need none.
- Every backend start deletes the local events and adds the test events, unless `SEED_MODE=off`.
- Install packages with `pnpm install --ignore-scripts`. A plain install in a terminal generates a
  `pnpm-workspace.yaml`, which we don't use and git ignores.
- Each computer also needs the one-time `strictDepBuilds` setting from the readmes. `pnpm build` runs
  a plain install by itself when dependencies have changed, and that fails without the setting. The
  Dockerfiles use only the setting, because they have no terminal.
- `prisma generate` must have run once before the backend builds or type-checks.
- **Start Docker from PowerShell, never Git Bash.** Git Bash rewrites the mount path of the
  Postgres init script. The `supertokens` database is then never created, and SuperTokens crashes
  with `database "supertokens" does not exist`.
- The frontend dev server uses port 5173 only. If it's taken, ask; don't pick another port or stop
  the process that holds it.
- Agents: start Vite with `node node_modules/vite/bin/vite.js --port 5173 --strictPort`. Stopping
  the `pnpm vite` wrapper leaves the real server running.

## Frontend only, with mock data

`pnpm vite` in `ilmo-frontend/` with `VITE_ENVIRONMENT=localdev`. No backend, containers or login.

## What changed → what to rerun

| Changed | Do this |
|---|---|
| `ilmo-frontend/src/**` | Nothing, Vite hot-reloads |
| Frontend `.env` or `ilmo-frontend/vite.config.ts` | Nothing, Vite restarts itself |
| `riski-ilmo-backend/src/**` | `pnpm build`, then restart `pnpm start`. There is no watch mode: `pnpm dev` is a placeholder |
| `riski-ilmo-backend/prisma/schema.prisma` | `pnpm exec prisma migrate dev --name <name>`, `pnpm exec prisma generate`, then build and restart |
| `riski-ilmo-backend/src/seed/testData/` | Build, then restart the backend with `SEED_MODE=reset` |
| Backend code or tests, before running tests | Rebuild and restart the backend: the tests call the running server |
| A `package.json` | Ask first, then `pnpm install --ignore-scripts` in that folder and restart |

## Environment variables

The apps need no env file locally: each variable has a local default. To add or change one, see
`agents/docs/envs.md`.

| Variable | Values |
|---|---|
| `VITE_ENVIRONMENT` | `localdev`: mock data, no login. `development`: real backend, pre-fills name and email on the sign-up page. `production`: real backend |
| `ENVIRONMENT` (backend) | `development` allows requests from `http://localhost:5173`, anything else from `WEBSITE_DOMAIN`. |
| `SEED_MODE` (backend) | Unset: `reset`. `off`: nothing. `if-empty`: seeds an empty database. `reset`: **deletes every event on every start**, then seeds. Nothing blocks it in production |
| `MAIL_ENABLED` (backend) | `true` sends real email through Gmail. Anything else sends nothing |
