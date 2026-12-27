---
covers:
  - envs.json
  - ilmo-frontend/src/envconfig.ts
  - riski-ilmo-backend/src/envconfig/**
---

# Env files

Where each env file goes and how to change an entry. Agents can't read or edit `.env` files: tell
the user which entry to change in which file.

## Placement

The root env files are the ones compose reads. Each local env file mirrors one of them.

| Root env file | Local env file | Local template |
|---|---|---|
| `.env.frontend` | `ilmo-frontend/.env` | `ilmo-frontend/src/envconfig.ts` |
| `.env.backend` | `riski-ilmo-backend/.env` | `riski-ilmo-backend/src/envconfig/config.ts` |
| `.env.test` | `riski-ilmo-backend/.env` | `riski-ilmo-backend/src/envconfig/testConfig.ts` |
| `.env.postgres` | `riski-ilmo-backend/.env.postgres` | `riski-ilmo-backend/src/envconfig/postgres.env` |
| `.env.supertokens` | `riski-ilmo-backend/.env.supertokens` | `riski-ilmo-backend/src/envconfig/supertokens.env` |
| `.env.nginx` | none | none, used by `nginx.conf` |

## Writing

`envs.json` is the template of the root env files, and the local templates mirror its entries. When
an entry is added, renamed or removed, or its default changes, update both in the same change.

- Values may differ, such as `localhost` locally and container names in compose.
- Each app reads its variables in one place, `envconfig.ts` or `config.ts`, as
  `env ?? local default`. Add a new variable there, and read it as `config.NAME` elsewhere.
- Secrets get no default, and no template holds real secrets or domains: the repo is public.
