# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Environment and dependency rules (pnpm only, no Dockerfile/Compose changes without asking, etc.) live in `.claude/CLAUDE.md`.

## What this repo is

The deployment repository for an event sign-up tool ("ilmo") built for the student union Asteriski ry. It joins two projects that are pulled in as **git subtrees**:

- `ilmo-frontend/`: React 18 + Vite + TypeScript SPA (upstream: `mijma/ilmo-frontend`)
- `riski-ilmo-backend/`: Fastify 5 + Prisma 7 (Postgres) + SuperTokens API (upstream: `mijma/riski-ilmo-backend`)

The root holds only deployment glue: `docker-compose.yml`, `nginx.conf` (nginx runs on the host, not in compose), the `.env.*` files, and the CI/CD workflow.

**The root README says the subtrees are meant to be read-only here and that development belongs in the upstream repositories.** Changes under either subtree folder have to be pushed upstream and then pulled back in with `git subtree pull --prefix=<dir> ... master --squash`. Check with the user before committing subtree changes in this repo.

The domain language is Finnish. Use this glossary for file, route and type names: *ilmoittautuminen* = sign-up/registration, *tapahtuma* = event, *lomake* = form, *osallistuja* = participant, *kirjautuminen/kirjaudu* = login, *koti* = home, *käyttäjienhallinta* = user management.

## Commands

Since this project is a deployment repository, it is only supposed to be ran through docker compose

### Backend (`riski-ilmo-backend/`)
- `pnpm exec prisma generate`: generates the client into `src/generated/prisma`. It is required before building or type-checking, and must be rerun after every `prisma/schema.prisma` change.
- `pnpm exec prisma migrate dev --name <name>`: creates a migration (needs a running DB). Use `prisma migrate deploy` to apply migrations without creating new ones (the container entrypoint does this).
- `pnpm build` (tsc → `dist/`), then `pnpm start` (`node dist/server.js`). **`pnpm dev` is a non-working placeholder.**
- `pnpm test:run`: Vitest, single run. `pnpm test` runs it in watch mode.
- Single test file: `pnpm test:run src/util/vitest/event.test.ts`. Single test by name: `pnpm test:run -t "<name>"`.

The backend tests are **HTTP integration tests against an already running backend**. They do not import the server. They need `TEST_API_URL` (default `http://localhost:$PORT`) plus `ADMIN_EMAIL`/`ADMIN_PASSWORD` matching the server's (see `.env.test`). They log in through SuperTokens header-mode auth (`src/util/vitest/testHelpers.ts`) and run serially (`fileParallelism: false`) because they share one database. `server.ts` skips `listen()` when the `VITEST` env var is set.

### Frontend (`ilmo-frontend/`)
- `pnpm dev`: Vite dev server on :5173. Set `VITE_ENVIRONMENT=localdev` to develop without a backend.
- `pnpm build`: builds `dist/`, which nginx serves in production.
- `pnpm typecheck`: `tsc -b --noEmit`. The project has no ESLint/Prettier, so `tsc` is the linter (`noUnusedLocals`/`noUnusedParameters` are on).
- E2E tests are Playwright (Firefox only) and there is no Playwright config, so tests are found from the project root (currently `src/tests&data/tests/mainpath.test.ts`). The `pnpm test` script uses Windows `set` syntax and opens the UI. To run headless: `pnpm exec playwright test [file]`. The E2E test needs a built `dist/` served by `vite preview` and a live backend.

### Full stack (repo root)
- `docker compose up -d --build`: Postgres, SuperTokens core, backend (:3000, health check `GET /meta/health`), and a one-shot frontend build container that writes `ilmo-frontend/dist`.
- `docker compose --profile test up --build`: also runs `riski_ilmo_backend_test` (Vitest) and then `riski_ilmo_e2e` (Playwright). This is the same thing CI runs.
- For local runs, the `.env.frontend`/`.env.backend` URLs must point at localhost.

## Architecture

### Request path in production
Browser → host nginx → static `ilmo-frontend/dist` (SPA fallback to `index.html`), with `/api/*` proxied to `127.0.0.1:3000/`. **nginx strips the `/api` prefix**, so backend routes are registered without it (`/event/...`, `/auth/...`). `VITE_BACKEND_URL` includes `/api` in prod.

### Backend
- `src/server.ts` initializes SuperTokens, CORS (only `http://localhost:5173` when `ENVIRONMENT=development`, otherwise `WEBSITE_DOMAIN`), the SuperTokens Fastify plugin, and the central error handler, then calls `registerRoutes`. On startup it checks mail config and `ensureAdminUserExists()` seeds the admin account from `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
- Each resource follows the pattern `src/routes/<resource>/<resource>Routes.ts` (Fastify plugin: parse/validate, auth, status codes) plus `<resource>.service.ts` (Prisma calls). Plugins are exported through `routes/routeBarrel.ts` and mounted in `routes/registerRoutes.ts`. Only `eventCrudRoutes` (`/event`) and `metaRoutes` (`/meta`) have prefixes.
- Protected routes use `{ preHandler: verifySession() }` from SuperTokens (emailpassword recipe, `apiBasePath: /auth`). Public routes are the ones a sign-up page needs: fetching an event/form by form id, submitting an *ilmoittautuminen*, and the participant-count stream.
- Validation uses Zod schemas in `src/validation/*.schema.ts`. Errors go through `util/errorHandler/errorHandler.ts`: an `AppError` → its own status code, a `ZodError` → 400, then sign-up-specific errors, then SuperTokens' handler. Throw `AppError` subclasses (`errors.ts`) instead of building error replies ad hoc.
- The backend is Node ESM (`module: nodenext`) with no path aliases, so relative imports must use `.js` extensions, including imports of the generated Prisma client (`../generated/prisma/client.js`).
- Live participant counts are sent as Server-Sent Events: `GET /participantcountstream/:formId` (`routes/participant/streams.ts`) keeps an **in-memory** `Map<formId, Set<response>>`, and `util/broadCastParticipantCount.ts` pushes updates after sign-ups or changes. This assumes a single backend instance. The SSE route sets its CORS headers by hand.
- Email (nodemailer, Gmail OAuth or generic SMTP) lives in `src/email/` and is controlled by `MAIL_ENABLED`.

### Data model (`prisma/schema.prisma`)
`Event` 1→N `Form` 1→N `Participant`, with cascade deletes going down. A form's **`fields` is a JSON document** describing the dynamic sign-up form layout the admin builds (inputs, radios, checkboxes, nested subfields and groups), and `Participant.answers` is JSON shaped by that layout. The frontend `src/types/form-types.ts`/`participant-types.ts` and the backend Zod schemas both describe this shape, so keep them in sync when changing it. `Event.owner` is the SuperTokens user id.

### Frontend
- Routing (`src/routes.tsx`): `/ilmoittautuminen/:formId` is the public sign-up page. Everything under `/admin` is wrapped by `AdminEntry` (SuperTokensWrapper). `/admin/kirjaudu` is the login page, and the rest sits behind `RequireSession`. Admin pages are lazy-loaded.
- Network calls are standalone axios functions in `src/handlers/network-handlers/` (one file per endpoint, all using `import.meta.env.VITE_BACKEND_URL`). Form-editing state changes are in `src/handlers/formHandlers/`. A large part of the form builder works by updating deeply nested state through **path arrays** (`utils/getValueByStatePath.ts`, `utils/recursiveNonsense/changeObjectByPath.ts`).
- Global client state is small: Zustand stores in `src/utils/stores/`. Everything else is component state.
- `src/tests&data/` holds initial state objects, fixtures, Zod validators (Zod is lazy-loaded via `loadZod()` in `index.tsx`), and the Playwright test.
- Import aliases are `src/*`, `public/*`, `assets/*` (vite.config.ts + tsconfig.app.json).
- All routes, paths and URLs come from `VITE_*` variables in `.env.frontend`, and they are compiled into `dist/` at build time.

### CI/CD (`.github/workflows/main.yml`)
A push to `master` writes the `.env.*` files from GitHub secrets and runs `docker compose --profile test`, which fails if either test container exits non-zero. On success it SSHes to the server, `git subtree pull`s both projects, rebuilds the frontend `dist` and the backend container, and prunes images. Prisma migrations run in the backend container's `entrypoint.sh` on every start. The subtrees' own `.github/workflows` are disabled (their triggers are commented out).

## Process Lifecycle and Cleanup

Ensure that Claude process is not left running and is automatically terminated when the Bash session exits.
I want all Claude code processes started by this session to stop when I exit Bash.

## Gotchas
- Don't start the Postgres container from Git Bash using the README's `docker run` commands. Git Bash's path conversion breaks the init-script mount, so the SuperTokens database never gets created.
- The dev container mounts this repo at `/workspace/ilmo0.5`, and its `postCreateCommand` runs the installs and `prisma generate` (see `.devcontainer/readme.md`).
