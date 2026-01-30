# ilmo0.5
Deployment repository for the student union Asteriski ry

To intialize subtrees, run the following commands:

git subtree add --prefix=ilmo-frontend https://www.github.com/mijma/ilmo-frontend.git master --squash
git subtree pull --prefix=ilmo-frontend https://www.github.com/mijma/ilmo-frontend.git master --squash

git subtree add --prefix=riski-ilmo-backend https://www.github.com/mijma/riski-ilmo-backend.git master --squash
git subtree pull --prefix=riski-ilmo-backend https://www.github.com/mijma/riski-ilmo-backend.git master --squash

Than proceed with running the dockerfile
docker-compose up?