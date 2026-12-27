# riski-ilmo-backend
Backend project for ilmo 1.0

Once the project is setup, running: pnpm build && pnpm start will be a great shortcut
(Or pnpm build; pnpm start in windows powershell)

There are 3 ways to run the system:
-Local; with running frontend and backend via host computer command console and local database and supertokens inside docker container instances
-containerized local: with all parts of the system running on the development computer using containers
-containerized remote: with all parts of the system containerized and running on the remote server

# LOCAL setup, run these in project folder, easiest restarts for casual dev

Prereq: install node and pnpm 12 (npm install -g pnpm@12)

Run once per computer, before the first install:
pnpm config set strictDepBuilds false --global

Then run in the project root:
pnpm install --ignore-scripts

Why both: some packages have install scripts that we don't need (here prisma and @prisma/engines).
pnpm 12 wants each one approved or refused. We skip them all, and that takes two things:
- strictDepBuilds false: a plain pnpm install only warns about skipped scripts, instead of failing with ERR_PNPM_IGNORED_BUILDS.
  Needed because pnpm build runs a plain install by itself when dependencies have changed. The Dockerfile sets it too.
- --ignore-scripts: doesn't even look for the scripts, so pnpm doesn't generate a pnpm-workspace.yaml asking about them.
  Only for installs you type yourself. The Dockerfile doesn't need it, pnpm writes that file only in a terminal.

If a pnpm-workspace.yaml still appears, delete it. Git ignores it.

Create .env.postgres and .env.supertokens in this folder, copy the values from postgres.env and supertokens.env in src/envconfig

1. Creating a network, run:
docker network create -d bridge ilmo-asteriski-net

2. DB: initial run on project root (Includes supertokens DB creation, run in anything but NOT GIT BASH)
If ran with git bash, a new folder is created within backend folder and supertokens table isn't created

docker run -d --name ilmopostgres --network ilmo-asteriski-net --env-file .env.postgres -p 5432:5432 -v ./scripts/create-supertokens-db.sql:/docker-entrypoint-initdb.d/create-supertokens-db.sql postgres:latest

3. Supertokens initial run: Run the following command in the project root

docker run -d --name supertokens --network ilmo-asteriski-net -p 3567:3567 -e ENABLE_HEALTHCHECK="true" --env-file .\.env.supertokens registry.supertokens.io/supertokens/supertokens-postgresql:12

4. To create and update existing prisma migrations - needs to be connected to db

npx prisma migrate dev --name init
(or npx prisma migrate deploy) to not create new migrations and only apply database changes

than run the following for ts types based on prisma schema
npx prisma generate

5. run the following commands in project root:
pnpm build && pnpm start (in windows powershell: pnpm build; pnpm start)

After this, the system should be ready to accept requests from the frontend

Rememba' to also install types:
npm i --save-dev @types/node

Upkeep:
Note that the prisma client must always run prisma generate after the database schema has been changed

# LOCAL CONTAINERIZED setup, run these in project folder

1.
Creating a network, run:
docker network create -d bridge ilmo-asteriski-net

2. DB: initial run on project root (Includes supertokens DB creation, run in anything but not git bash)

docker run -d --name ilmopostgres --network ilmo-asteriski-net --env-file .env.postgres -p 5432:5432 -v .\scripts\create-supertokens-db.sql:/docker-entrypoint-initdb.d/create-supertokens-db.sql postgres:latest

To apply migrations to database(create tables apply table changes) run:
npx prisma migrate deploy

3. Supertokens initial run: Run the following command in the project root

docker run -d --name supertokens --network ilmo-asteriski-net -p 3567:3567 -e ENABLE_HEALTHCHECK="true" --env-file .env.supertokens registry.supertokens.io/supertokens/supertokens-postgresql:12

4. Running the backend container

docker build -t riski-ilmo-backend .
docker run -d --name riski_ilmo_backend --network ilmo-asteriski-net -e SUPERTOKENS_CORE_URI="http://supertokens:3567" --env-file .env -p 3000:3000 riski-ilmo-backend

# CONTAINERIZED setup on the SERVER:

Instructions on how to run the full system are in the README.md in the root of this repository

# Local Testing:

for non-continous testing run:
pnpm test:run

## Testing in a container: 

docker build -f Dockerfile.test -t riski-ilmo-backend-test .
docker run --name riski_ilmo_backend_test --env-file .env -e TEST_API_URL=http://host.docker.internal:3000 --rm --add-host=host.docker.internal:host-gateway riski-ilmo-backend-test