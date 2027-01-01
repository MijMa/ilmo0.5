---
covers:
  - .github/workflows/main.yml
  - docker-compose.yml
  - ilmo-frontend/src/envconfig.ts
  - riski-ilmo-backend/src/envconfig/**
  - ilmo-frontend/Dockerfile
  - riski-ilmo-backend/Dockerfile
  - riski-ilmo-backend/entrypoint.sh
  - riski-ilmo-backend/src/routes/test&dataRoutes.ts
---

# Deployment

**A push to `master` deploys to production.** Daily work happens on `dev`.

## What the workflow does (`.github/workflows/main.yml`)

1. Writes the `.env.*` files from GitHub secrets (`ENV_FRONTEND`, `ENV_BACKEND`, `ENV_POSTGRES`,
   `ENV_SUPERTOKENS`, `ENV_TEST`).
2. Runs the backend and end-to-end tests with `docker compose --profile test`, and next to them
   `node agents/scripts/check-docs.mjs`. If a test container or the docs check fails, nothing is
   deployed. Run the docs check before merging to `master`, with everything committed: the code map
   also lists uncommitted files, and CI doesn't have those.
3. Connects to the server over SSH, resets the checkout to the tested commit, rebuilds
   `ilmo-frontend/dist` and the backend container, and removes old images.
4. The backend container applies the Prisma migrations every time it starts.

Each deploy also picks up newer Postgres 19, SuperTokens 12 and Node 26 images: `docker-compose.yml`
pulls them before starting or building. A new Postgres image restarts the database.

To check runs and logs, use the `github-workflows` skill. The `main.yml` files inside the frontend
and backend folders are left over from the old separate repositories; GitHub ignores them.

## Server

- nginx runs separately on the production server, in its own container. It isn't in this project's
  `docker-compose.yml`, and its config isn't in git.
- The `nginx` service in `docker-compose.yml` is meant to replace it later. It's under the
  `prodnginx` profile, so deploys don't pull or start it.
- To do: add an nginx server block template, the same as the server's real one but with template
  values. Ask the user to paste the real one, and replace every real value: the repo is public.
- nginx serves `ilmo-frontend/dist` and forwards `/api/` to the backend on :3000 without the `/api`
  prefix. Backend routes therefore never include `/api`.
- Compose publishes the backend on port 3000, for the separate nginx.
- Certificates and first-time server setup: `README.md`.

## The first deploy with the new names

- The database starts empty, in the `ilmo_postgres_data` volume. The server's data is expendable,
  so nothing is moved or backed up.
- Before pushing, change `miionpostgres` to `ilmopostgres` in `.env.backend` and `.env.supertokens`
  on the server, and in the `ENV_BACKEND` and `ENV_SUPERTOKENS` GitHub secrets.
- The old Postgres container keeps running, unused, until it's removed by hand.
- The network is now `ilmo-asteriski-net`, with the Compose project name in front. A separate nginx
  that's attached to the old network, instead of using port 3000 of the host, must be connected to
  the new one.
- The server needs Docker Compose 2.24 or newer.

## Moving an existing database to Postgres 19

Postgres 19 refuses to start on a volume that holds Postgres 18 data. The old files stay untouched,
but the site is down until the data is moved. An empty volume needs none of this.

1. While 18 is still running, in the project root on the server:
   `docker compose exec -T ilmopostgres sh -c 'pg_dumpall -U "$POSTGRES_USER"' > backup.sql`.
   Check that the file isn't empty.
2. `docker compose down`, then copy the `ilmo_postgres_data` volume somewhere safe and remove it.
3. Get the new code and run `docker compose up -d --wait ilmopostgres`, only that service.
4. `docker compose exec -T ilmopostgres sh -c 'psql -U "$POSTGRES_USER" -d postgres' < backup.sql`.
   Two "already exists" errors are expected, for the role and the `supertokens` database.
5. Start the rest: `docker compose up -d`.

The dump and restore between 18 and 19 was tested with small test tables (2027-01-01), not with
production data or through compose.

## First-time HTTPS setup

For the project's own nginx, once on a new server. `ansible/setup.yml` does all of it, including the
automatic updates below; the command is at the top of the file. By hand, from the project root, run
the script **twice**:

```bash
sudo sh nginx/setup-certbot.sh <domain> <email>    # installs certbot, gets the certificate
docker compose --profile prodnginx up -d --build
sudo sh nginx/setup-certbot.sh <domain> <email>    # moves renewal to the running nginx
```

- Before this, the server needs Docker, the repo and the `.env.*` files. Port 80 must be free, so it
  can't run next to the current separate nginx.
- The script only sets up HTTPS. After running it by hand, run `ansible/maintenance.yml` as well.
- Later deploys don't need it.
- `.env.nginx` on the server: `NGINX_DOMAIN=<domain>` and
  `NGINX_CERT_DIR=/etc/letsencrypt/live/<domain>`.
- Not run on a server yet. `nginx/nginx.conf` is written for the compose nginx container and hasn't been
  tested. It's listed in `.gitignore` but still committed, so it comes with the repo.

## Automatic updates

`ansible/maintenance.yml` is a template playbook, run once per server: security updates for the
system, and on Sundays at 04:00 a pull of the Postgres, SuperTokens and nginx images. A new Postgres
image restarts the database. Only for servers that use the project's nginx. Not run yet.

## Production envs

Production runs the compose setup in `agents/docs/run-advanced.md`, which reads these files from the
project root on the server.
The deploy doesn't update them: the GitHub secrets are only for the tests in CI.

Which files, their templates and how to change an entry: `agents/docs/envs.md`.

- In the two apps, a missing entry silently gets its local default. The dangerous ones are
  `SEED_MODE` (must be `off`, or every start deletes all events), `ENVIRONMENT` (must be
  `production`) and `ADMIN_PASSWORD` (the default is public).
- `DATABASE_URL` and `SUPERTOKENS_CORE_URI` use the container names, not `localhost`.

## Before the first real production use

- [ ] Before running `nginx/setup-certbot.sh` on the VM, add DNS records by hand in Cloudflare for both
  `<domain>` and `www.<domain>`, pointing at the VM. The script doesn't touch DNS. If either name
  doesn't reach the VM, no certificate is issued.
- [ ] Remove `POST /meta/wipe-db` in `riski-ilmo-backend/src/routes/test&dataRoutes.ts`, or block
  it in production. Only the superadmin can call it now, but it still works in production and
  deletes every event. The "Bobby Tables" link in
  `ilmo-frontend/src/components/smallUI/UserInfo.tsx` uses it.
- [ ] Check whether the Postgres credentials on the server should be changed from the public
  defaults. They're in `.env.postgres`, `.env.supertokens` and `DATABASE_URL` in `.env.backend`, and
  all three must match. An existing database keeps its old password until it's also changed in
  Postgres.
- [ ] Check whether the SuperTokens password hashing values (`PASSWORD_HASHING_ALG` and `ARGON2_*`
  in `.env.supertokens`) should be changed from the defaults in `envs.json`.
- [ ] Check the three dangerous entries in "Production envs" on the server. The comment in
  `riski-ilmo-backend/src/seed/seedDatabase.ts` says production refuses `reset`, but no code does.
- [ ] Remove the admin email and password prefilled in `ilmo-frontend/src/pages/Kirjautuminen.tsx`,
  and make sure production uses a different password: these are in the public repo and its history.
  - `ilmo-frontend/src/tests&data/tests/login.setup.ts` falls back to the same values. Remove them
    there too, and add the CI backend's `ADMIN_EMAIL` and `ADMIN_PASSWORD` to `.env.frontend` in CI
    (the `ENV_FRONTEND` secret).
  - If the admin email changes, update `ilmo-frontend/src/pages/UserManagement.tsx` as well: it
    hides the delete button only for `admin@admin.fi`.
- [ ] Check that the pulled containers match the server's processor type (e.g. `amd64` or `arm64`).
