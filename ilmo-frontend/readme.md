# This is a prototyping project folder for the upcoming registration and seat placement planning tool used by Asteriski ry

## Dev environment requirements and development:
    Make sure Node (22.22 or newer) and pnpm 12 are installed (npm install -g pnpm@12)
    Run once per computer: pnpm config set strictDepBuilds false --global
    Run pnpm install --ignore-scripts to install dependencies
    Run pnpm vite to start the development server. Then open the displayed URL within your browser of choise

### Why both strictDepBuilds and --ignore-scripts?
Some packages have install scripts that we don't need (here browser-tabs-lock, which only prints a message).
pnpm 12 wants each one approved or refused. We skip them all, and that takes two things:
- strictDepBuilds false: a plain pnpm install only warns about skipped scripts, instead of failing with ERR_PNPM_IGNORED_BUILDS.
  Needed because pnpm build runs a plain install by itself when dependencies have changed. The Dockerfiles set it too.
- --ignore-scripts: doesn't even look for the scripts, so pnpm doesn't generate a pnpm-workspace.yaml asking about them.
  Only for installs you type yourself. The Dockerfiles don't need it, pnpm writes that file only in a terminal.

If a pnpm-workspace.yaml still appears, delete it. Git ignores it.

.env tiedostoa ei tarvita lokaalisti: src/envconfig.ts sisältää jokaiselle arvolle lokaalin oletuksen.
.env tiedoston arvot menevät oletusten edelle.

Jos devaat ilman backendia, VITE_ENVIRONMENT env variableen tulee asettaa: localdev

Frontti buildaa /dist kansion käyttäjien jakelua varten. Buildaus tapahtuu prodissa kontin kautta.

## Ohje lokaalia docker builder konttia varten:

docker build -t riski-ilmo-frontend .
docker run --name riski_ilmo_frontend --env-file .env -v "./dist:/app/dist" -p 5173:5173 riski-ilmo-frontend

# Testing run and install instructions:
To run e2e tests trough the frontend without using a testing container:
- Install playwright as part of the frontend dependencies
pnpm install --ignore-scripts
- Than run:
PLAYWRIGHT_BROWSERS_PATH="$PWD/.playwright-browsers" pnpm exec playwright install firefox

and than run
pnpm test

NOTE: Test commands written on git bash. Playwright finds the tests with playwright.config.ts

## To run end to end tests in a container:

docker build -f Dockerfile.test -t riski-ilmo-e2e .
docker run --name riski_ilmo_e2e --rm --network host --env-file .env riski-ilmo-e2e

# THIS SHOULD WORK ON CI/CD

docker build -f Dockerfile.test -t riski-ilmo-e2e .
docker run --name riski_ilmo_e2e --rm --network host --env-file .env riski-ilmo-e2e

On Windows/Mac Docker Desktop, host networking must be turned on first:
Settings -> Resources -> Network -> Enable host 