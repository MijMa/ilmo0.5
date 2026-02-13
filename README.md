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


To intialize subtrees, run the following commands:

git subtree add --prefix=ilmo-frontend https://github.com/mijma/ilmo-frontend.git master --squash
git subtree pull --prefix=ilmo-frontend https://github.com/mijma/ilmo-frontend.git master --squash
And on the server:
git subtree pull --prefix=ilmo-frontend git@ilmofront:mijma/ilmo-frontend.git master --squash

git subtree add --prefix=riski-ilmo-backend https://github.com/mijma/riski-ilmo-backend.git master --squash
git subtree pull --prefix=riski-ilmo-backend https://github.com/mijma/riski-ilmo-backend.git master --squash
And on the server:
git subtree pull --prefix=riski-ilmo-backend git@ilmoback:mijma/riski-ilmo-backend.git master --squash

Than proceed with running the dockerfile
docker-compose up

Note! The nginx instance on the server requires folders like /dist to be readable without admin priviledges, folder path might need to be modified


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

You get a foler path and code.
Place the code in dist folder with the CA's provided filepath 

than place acquired certificates in nginx https server config