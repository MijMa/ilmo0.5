---
covers:
  - docker-compose.yml
  - entrypoint.sh
  - ilmo-frontend/package.json
  - ilmo-frontend/vite.config.ts
  - riski-ilmo-backend/package.json
  - riski-ilmo-backend/entrypoint.sh
  - riski-ilmo-backend/src/server.ts
  - riski-ilmo-backend/src/seed/seedDatabase.ts
---

# Run and rerun

Ask before running the app or its tests, and stop what you started when you're done.

## What changed → what to rerun

| Changed | Do this |
|---|---|
| `ilmo-frontend/src/**` | Nothing, Vite hot-reloads |
| Frontend `.env` or `ilmo-frontend/vite.config.ts` | Nothing, Vite restarts itself |
| `riski-ilmo-backend/src/**`, run locally | `pnpm build`, then restart `pnpm start`. There is no watch mode: `pnpm dev` is a placeholder |
| `riski-ilmo-backend/src/**`, run in compose | `docker compose up -d --build riski_ilmo_backend` |
| `riski-ilmo-backend/prisma/schema.prisma` | `pnpm exec prisma migrate dev --name <name>`, `pnpm exec prisma generate`, then build and restart |
| `riski-ilmo-backend/src/seed/testData/` | Build, then restart the backend with `SEED_MODE=reset`, which deletes every event. For compose, see "Environment variables" |
| Backend code or tests, before running tests | Rebuild and restart the backend: the tests call the running server |
| Anything, when testing in compose | `docker compose --profile test up --build`. Test code is baked into the images |
| A `package.json` | Ask first, then `pnpm install` in that folder and restart |
| `docker-compose.yml` or a Dockerfile | Ask before changing. Then `docker compose up -d --build` |

## Ways to run it

Pick the smallest one that shows your change.

| Need | How |
|---|---|
| Frontend only, with mock data | `pnpm vite` in `ilmo-frontend/` with `VITE_ENVIRONMENT=localdev` |
| Frontend against a real backend | The backend as below, and `pnpm vite` with `VITE_BACKEND_URL=http://localhost:3000` |
| Backend on this machine | Start the Postgres and SuperTokens containers, then `pnpm build` and `pnpm start` in `riski-ilmo-backend/` |
| Everything in containers | `docker compose up -d --build` in the root |

- First-time setup of the local containers: `riski-ilmo-backend/README.md`. After that,
  `docker start miionpostgres supertokens` is enough.
- `prisma generate` must have run once before the backend builds or type-checks.
- The compose stack runs the backend on :3000 (health check: `GET /meta/health`), and a one-shot
  container writes `ilmo-frontend/dist`. It doesn't serve the frontend.
- **Start Docker from PowerShell, never Git Bash.** Git Bash rewrites the mount path of the
  Postgres init script. The `supertokens` database is then never created, and SuperTokens crashes
  with `database "supertokens" does not exist`.
- The frontend dev server uses port 5173 only. If it's taken, ask; don't pick another port or stop
  the process that holds it.
- Agents: start Vite with `node node_modules/vite/bin/vite.js --port 5173 --strictPort`. Stopping
  the `pnpm vite` wrapper leaves the real server running.

## Environment variables

Agents can't read or edit `.env` files.
- **Local runs** (`pnpm start`, Vite, Vitest) read `.env` in each project folder. To test a different
  value, set it in the shell; that overrides the file. The URLs must point at localhost.
- **Compose** reads only the `.env.*` files in the root. A value set in the shell never reaches the
  containers. Ask the user to change the file, then run `docker compose up -d`.

| Variable | Values |
|---|---|
| `VITE_ENVIRONMENT` | `localdev`: mock data, no login. `development`: real backend, pre-fills name and email on the sign-up page. `production`: real backend |
| `ENVIRONMENT` (backend) | `development` allows requests from `http://localhost:5173`, anything else from `WEBSITE_DOMAIN`. |
| `SEED_MODE` (backend) | Unset or `off`: nothing. `if-empty`: seeds an empty database. `reset`: **deletes every event on every start**, then seeds. Nothing blocks it in production |
| `MAIL_ENABLED` (backend) | `true` sends real email through Gmail. Anything else sends nothing |
