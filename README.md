# ilmo0.5

Monorepo (frontend, backend and deployment) of the event sign-up tool for the student union Asteriski ry

## Tavoitetila järjestelmälle:
  
Nodejs + typescript:
Fastify (Express backup) - (Oon allerginen Nestjs syntaksille)
Prisma (Sequelize/node-postgres backup)
Supertokens autentikaatioon
Testit: Vitest (backend) ja Playwright (e2e)
Zod validaatio välillä frontti-b
Nginx reverse proxyksi servun liikenteen haltijaksi
Arkkitehtuuriin lisäksi Bastion host, ssh avaimien hallinta

# Run instructions

Locally, .env.frontend and .env.backend paths need to be set to localhost.
You can skip straight to the docker compose up command below if working locally

On the server:
Check that .env files are in order in terms of build(production) and addresses
Configure git so that the project can be pulled (git key/config file alias, origin etc)

Make sure .env variables have server's domain URLS, uncomment SUPERTOKENS_CORE_URI in .env.backend

Note! Nginx currently runs separately on the production server, inside its own container. The plan is to include an nginx container in this project's setup later
Note! The nginx instance on the server requires folders like /dist to be readable without admin priviledges, folder path might need to be modified
Note! Current setup uses cloudfare proxy, which has a multitude of fallbacks.
The server setup likely needs additional configuration on a non-cloudfare nameserver

Run command for the entire project:
docker compose up -d --build && docker image prune -f

# Setting up the automated workflow

Need private keys for github actions workflow and their equilevant public keys on the server.
Need private keys on the server to be able pull from github, github deploy keys used as pub equilevants before.
## Envs & secrets

I used Github actions secrets to store all environment variables for the workflow with names like ENV_FRONTEND
Github actions secrets also store the SSH_USER, SSH_HOST, PROJECTPATH and SSH_HOST_ASTERISKI_MEMBERS
Set up the authorized-keys on the server to have the private key that the workflow has on 'Set up SSH' step

The shortened ssh aliases and github details should be set into the config file inside .ssh/config

for example: git@ilmoback:mijma/riski-ilmo-backend
ilmoback can be an alias for github.com which points to a ssh private key,
also update username and reponame if the location is not inside my repo

# Testing

docker compose --profile test up --build
--build tells docker to rebuild the associated images

# Certificate Management

We use Certbot on the host machine to manage TLS certificates.

First create .env.nginx there, with NGINX_DOMAIN=example.com and
NGINX_CERT_DIR=/etc/letsencrypt/live/example.com

On the first deployment, run in the project root on the server:
1. sudo sh nginx/setup-certbot.sh example.com you@example.com
   (installs Certbot and gets the first certificate, port 80 must be free)
2. docker compose --profile prodnginx up -d --build
3. sudo sh nginx/setup-certbot.sh example.com you@example.com
   (sets up renewal through the running nginx)

- For automatic updates, run `ansible/maintenance.yml`, or use `ansible/setup.yml` for the whole setup
- Certificates are stored in /etc/letsencrypt/live/example.com/
- The nginx container mounts /etc/letsencrypt and /var/www/certbot read-only
- Certbot's systemd timer renews the certificate, and nginx reloads once a day to pick it up

# Manua certificate process:

sudo certbot certonly --manual --preferred-challenges http -d mysite.fi

You get a folder path and code.
Place the code in dist folder with the CA's provided filepath 

than place acquired certificates in nginx https server config

# Additional notes:

Develop directly in ilmo-frontend/ and riski-ilmo-backend/, the project no longer uses subtrees or separate base repositories

If the dns server provider blocks traffic outside finland, certbot can't renew ssl keys

# Development

## Pushing to master

When pushing from test to master do git push dev:master