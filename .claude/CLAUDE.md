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

### Backend (`riski-ilmo-backend/`)
- `pnpm exec prisma generate`: generates the client into `src/generated/prisma`. It is required before building or type-checking, and must be rerun after every `prisma/schema.prisma` change.
- `pnpm exec prisma migrate dev --name <name>`: creates a migration (needs a running DB). Use `prisma migrate deploy` to apply migrations without creating new ones (the container entrypoint does this).

The backend tests are **HTTP integration tests against an already running backend**. They do not import the server. They need `TEST_API_URL` (default `http://localhost:$PORT`) plus `ADMIN_EMAIL`/`ADMIN_PASSWORD` matching the server's (see `.env.test`). They log in through SuperTokens header-mode auth (`src/util/vitest/testHelpers.ts`) and run serially (`fileParallelism: false`) because they share one database. `server.ts` skips `listen()` when the `VITEST` env var is set.

### Full stack (repo root)
- `docker compose up -d --build`: Postgres, SuperTokens core, backend (:3000, health check `GET /meta/health`), and a one-shot frontend build container that writes `ilmo-frontend/dist`.
- `docker compose --profile test up --build`: also runs `riski_ilmo_backend_test` (Vitest) and then `riski_ilmo_e2e` (Playwright). This is the same thing CI runs.
- For local runs, the `.env.frontend`/`.env.backend` URLs must point at localhost.

## Architecture


### Backend
- **Resources:** `src/routes/<resource>/` holds `<resource>Routes.ts` (validation, auth, status codes) and `<resource>.service.ts` (Prisma calls). Export new route plugins from `routes/routeBarrel.ts` and mount them in `routes/registerRoutes.ts`. Most plugins have no prefix, so put the full path in the route.
- **Auth:** SuperTokens. Protect routes with `{ preHandler: verifySession() }`; leave public only what the sign-up page needs.
- **Validation and errors:** use the Zod schemas in `src/validation/`. Throw `AppError` subclasses (`util/errorHandler/errors.ts`) instead of building error replies; the central handler also turns `ZodError` into a 400.
- **Imports:** Node ESM without path aliases. Relative imports need `.js` extensions, including the generated Prisma client (`generated/prisma/client.js`).
- **Live participant counts (SSE):** `routes/participant/streams.ts` keeps clients in memory, so run only one backend instance. Sign-ups broadcast through `util/broadCastParticipantCount.ts`. The stream writes to `reply.raw`, so it sets its own CORS headers; keep them in sync with the CORS config in `server.ts`.
- **Email:** `src/email/`, enabled only when `MAIL_ENABLED=true`.

### Data model (`prisma/schema.prisma`)
`Event` 1→N `Form` 1→N `Participant`, with cascade deletes going down. A form's **`fields` is a JSON document** describing the dynamic sign-up form layout the admin builds, and `Participant.answers` is JSON shaped by that layout. The frontend `src/types/form-types.ts`/`participant-types.ts` and the backend Zod schemas both describe this shape, so keep them in sync when changing it. `Event.owner` is the SuperTokens user id.

### Frontend
- Routing (`src/routes.tsx`): `/ilmoittautuminen/:formId` is the public sign-up page. Everything under `/admin` is wrapped by `AdminEntry` (SuperTokensWrapper). `/admin/kirjaudu` is the login page, and the rest sits behind `RequireSession`. Admin pages are lazy-loaded.

### CI/CD (`.github/workflows/main.yml`)
A push to `master` writes the `.env.*` files from GitHub secrets and runs `docker compose --profile test`, which fails if either test container exits non-zero. On success it SSHes to the server, `git subtree pull`s both projects, rebuilds the frontend `dist` and the backend container, and prunes images. Prisma migrations run in the backend container's `entrypoint.sh` on every start. The subtrees' own github workflows are disabled.

## Process Lifecycle and Cleanup

Ensure that Claude process is not left running and is automatically terminated when the Bash session exits.
I want all Claude code processes started by this session to stop when I exit Bash.

## Gotchas
- Don't start the Postgres container from Git Bash using the README's `docker run` commands. Git Bash's path conversion breaks the init-script mount, so the SuperTokens database never gets created.
- The dev container mounts this repo at `/workspace/ilmo0.5`, and its `postCreateCommand` runs the installs and `prisma generate` (see `.devcontainer/readme.md`).

## Folder structure
- Always prefer simple levels of abstraction in the file structure. It must be easy for humans to comprehend.
- Keep the list of items in each folder fairly small and contextual (grouped by what belongs together), so it doesn't overwhelm the reader.
- When editing file structure, offer suggestions to improve the folder structure to match the current conventions of the TypeScript frameworks in use.

## Code comments
- If a function or component is not easily understandable from its name alone, add a comment describing its purpose directly above its declaration.
- If a piece of code inside a function or component is unusual or lengthy (e.g. a `.map` inside a loop), add a comment describing its purpose before it. For a loop, put the comment before the loop.
- Comments may also go on the same line, right after the code, but only if the whole line (code + comment) is at most 90 characters long.
