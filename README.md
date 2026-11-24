# ilmo0.5

Deployment repository for the student union Asteriski ry

## Tavoitetila järjestelmälle:
  
Nodejs + typescript:
Fastify (Express backup) - (Oon allerginen Nestjs syntaksille)
Prisma (Sequelize/node-postgres backup)
Supertokens autentikaatioon
Mahd Cypress testit
Zod validaatio välillä frontti-b
Nginx reverse proxyksi servun liikenteen haltijaksi
Arkkitehtuuriin lisäksi Bastion host, ssh avaimien hallinta

# Run instructions

Locally, .env.frontend and .env.backend paths need to be set to localhost.
You can skip straight to the docker compose up command below if working locally

On the server:
Check that .env files are in order in terms of build(production) and addresses
Configure git so that the project can be pulled (git keys)

To intialize subtrees, run the following commands:

git subtree add --prefix=ilmo-frontend https://github.com/mijma/ilmo-frontend.git master --squash
git subtree pull --prefix=ilmo-frontend https://github.com/mijma/ilmo-frontend.git master --squash
And on the server:
git subtree pull --prefix=ilmo-frontend git@ilmofront:mijma/ilmo-frontend.git master --squash

git subtree add --prefix=riski-ilmo-backend https://github.com/mijma/riski-ilmo-backend.git master --squash
git subtree pull --prefix=riski-ilmo-backend https://github.com/mijma/riski-ilmo-backend.git master --squash
And on the server:
git subtree pull --prefix=riski-ilmo-backend git@ilmoback:mijma/riski-ilmo-backend.git master --squash

Make sure .env variables have server's domain URLS, uncomment SUPERTOKENS_CORE_URI in .env.backend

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

1. Install Certbot:
   sudo apt install certbot

2. Issue certificate:
   sudo certbot certonly --standalone -d example.com

3. Certificates are stored in:
   /etc/letsencrypt/live/example.com/

4. Nginx container mounts this directory read-only:
   volumes:
     - /etc/letsencrypt:/etc/letsencrypt:ro

5. Renewal:
   Certbot auto-renews via systemd timer.
   Nginx reloads automatically after renewal.

# Manua certificate process:

sudo certbot certonly --manual --preferred-challenges http -d mysite.fi

You get a folder path and code.
Place the code in dist folder with the CA's provided filepath 

than place acquired certificates in nginx https server config

# Additional notes:

Do not dev on the subtrees of this project, they're meant to be readonly, dev on the actual base project repositories

If the dns server provider blocks traffic outside finland, certbot can't renew ssl keys