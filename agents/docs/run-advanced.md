---
covers:
  - docker-compose.yml
  - ilmo-frontend/Dockerfile
  - ilmo-frontend/Dockerfile.test
  - ilmo-frontend/readme.md
  - riski-ilmo-backend/Dockerfile
  - riski-ilmo-backend/Dockerfile.test
  - riski-ilmo-backend/entrypoint.sh
  - riski-ilmo-backend/README.md
---

# Run in containers

How the container setups are supposed to work, and what's planned. The default is
`agents/docs/run-local.md`; use these only when the task or the user needs them.

If a setup doesn't behave as described, tell the user before changing anything. When you have run
one successfully, update its status here.

## Which part runs where

| Part | Default setup | Own container | Compose |
|---|---|---|---|
| Postgres, SuperTokens | Container | Same containers | Its own pair, with separate data |
| Backend, port 3000 | This machine | Yes | Yes, applies migrations at start |
| Frontend | Dev server, port 5173 | Builds `ilmo-frontend/dist` and exits | Same build container |

- Only one backend can use port 3000 at a time. Stop the others first.
- The frontend container never serves a page. In production nginx serves `ilmo-frontend/dist`.
- Between containers, addresses use the container or service name, not `localhost`.

## Local containerized

**Status:** not tested since the config files were added (2026-12-25).

Each part in its own container, on the Docker network `miion-asteriski-net`.
- Postgres, SuperTokens and backend: "LOCAL CONTAINERIZED setup" in `riski-ilmo-backend/README.md`.
  This backend container doesn't apply migrations; run them from this machine first.
- Frontend build: the docker builder section in `ilmo-frontend/readme.md`.

## Compose

**Status:** not tested since the config files were added (2026-12-25).

`docker compose up -d --build` in the root starts everything, as in production.
- It reads only the root files `.env.frontend`, `.env.backend`, `.env.postgres` and
  `.env.supertokens`. "Production envs" in `agents/docs/deployment.md` lists their entries.
- A value set in the shell never reaches the containers. Ask the user to change the file.
- Its Postgres and SuperTokens can't be reached from this machine, only from the other containers.
- `docker compose down` followed by `up` starts with an empty database.

## Test containers

**Status:** not tested since the config files were added (2026-12-25).

`docker compose --profile test up --build` starts compose, runs the backend tests and then the
end-to-end tests, as CI does. The backend tests also need the root file `.env.test`, with the
entries of `riski-ilmo-backend/src/envconfig/testConfig.ts`.

## What changed → what to rerun

| Changed | Do this |
|---|---|
| `riski-ilmo-backend/src/**`, in compose | `docker compose up -d --build riski_ilmo_backend` |
| `riski-ilmo-backend/src/**`, in its own container | Build the image again, then remove and recreate the container |
| `ilmo-frontend/src/**` | `docker compose run --rm --build riski_ilmo_frontend_build`. Also starts the backend |
| `riski-ilmo-backend/prisma/schema.prisma` | Create the migration locally first, then rebuild the backend |
| `riski-ilmo-backend/src/seed/testData/` | Rebuild the backend, with `SEED_MODE=reset` in `.env.backend` |
| A root `.env.*` file | `docker compose up -d` |
| Any code, before running the test containers | `docker compose --profile test up --build`. Test code is baked into the images |
| `docker-compose.yml` or a Dockerfile | Ask before changing. Then `docker compose up -d --build` |

## Planned

- An nginx container in compose, so that it also serves the frontend: "Server" in
  `agents/docs/deployment.md`.
- A lasting Postgres volume in compose: "Before the first real production use" in the same file.
- A watch mode for the local backend, in place of the `pnpm dev` placeholder.
