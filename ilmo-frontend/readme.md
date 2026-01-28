This is a prototyping project folder for the upcoming registration and seat placement planning tool used by Asteriski ry

Dev environment requirements and development:
    Make sure Node, pnpm and vite are installed
    Run pnpm install on bash to install dependencies
    Run pnpm vite to start the development server. Then open the displayed URL within your browser of choise

Jos devaat ilman backendia, VITE_ENVIRONMENT env variableen tulee asettaa: localdev

ps. tee robots.txt


Ohje docker konttia varten:

docker build -t riski-ilmo-frontend .
docker run -d --name riski_ilmo_frontend --network miion-asteriski-net --env-file .env -p 5173:5173 riski-ilmo-frontend