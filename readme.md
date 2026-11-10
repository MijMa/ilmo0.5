# This is a prototyping project folder for the upcoming registration and seat placement planning tool used by Asteriski ry

## Dev environment requirements and development:
    Make sure Node, pnpm and vite are installed
    Run pnpm install on bash to install dependencies
    Run pnpm vite to start the development server. Then open the displayed URL within your browser of choise

Jos devaat ilman backendia, VITE_ENVIRONMENT env variableen tulee asettaa: localdev

Frontti buildaa /dist kansion käyttäjien jakelua varten. Buildaus tapahtuu prodissa kontin kautta.

## Ohje lokaalia docker builder konttia varten:

docker build -t riski-ilmo-frontend .
docker run --name riski_ilmo_frontend --env-file .env -v "./dist:/app/dist" -p 5173:5173 riski-ilmo-frontend

# Testing run and install instructions:
To run e2e tests trough the frontend without using a testing container:
- Add playwright as a devdependependency, and intall it
pnpm add -D @playwright/test
pnpm install
- Than run:
PLAYWRIGHT_BROWSERS_PATH="$PWD/.playwright-browsers" pnpm exec playwright install firefox

and than run
pnpm test

NOTE: Test commands written on git bash