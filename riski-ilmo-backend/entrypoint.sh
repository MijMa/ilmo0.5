#!/bin/sh
# Run Prisma migrations, then start the server, this is exclusively for docker-compose
npx prisma migrate deploy
exec "$@"