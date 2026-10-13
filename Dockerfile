
#NOTES

#One can bind source code as the volume if developing on the container:
    #Makes code changes affect the container too
#docker run -it --rm \
  #-p 5173:5173 \
  #-v $(pwd):/app \
  #frontend

# FROM node:18-alpine AS builder

# WORKDIR /app

# # Copy package.json and package-lock.json first to leverage Docker caching
# COPY package.json pnpm-lock.yaml ./

# RUN npm install -g pnpm

# RUN pnpm install --prod

# COPY . .

# RUN npx prisma generate

# RUN pnpm tsc

# EXPOSE 3000

# CMD ["pnpm", "start"]


#Using 22-slim for both so that prisma generate can run and be used (Slim (glibc) ≠ Alpine (musl))
FROM node:22-slim AS base
ENV PNPM_HOME="/pnpm"
#Prepending /pnpm to the existing PATH, weird linuxstuff
ENV PATH="$PNPM_HOME:$PATH"
# Enable Corepack (comes with Node)
RUN corepack enable
COPY . /app
WORKDIR /app

# ---------- BUILDER STAGE ----------
FROM base AS prod-deps
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --prod --frozen-lockfile

FROM base AS build
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

# Experimental/cursed code to trick prisma into letting us past builder stage, later inject real url env
ARG DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder"
ENV DATABASE_URL=$DATABASE_URL

# Generate Prisma client (Note; migrate to create tables is in docker compose file of prod project)
RUN npx prisma generate
# Build TypeScript → dist/
RUN pnpm run build

#-----RUNNER-----
FROM base

# Copy only production dependencies - PROLLY DONT NEED THIS SINCE ALREADY IN BUILDER FROM ORIG. REPO
#The entrypoint file is not ran without the docker compose file, this should be fixed TODO
#What the upper line means is that if the database tables do not exist yet, 
# running this container won't create them
# COPY package.json pnpm-lock.yaml entrypoint.sh prisma ./

COPY --from=prod-deps /app/node_modules /app/node_modules
COPY --from=build /app/dist /app/dist
#Copy generated prisma client code from builder to runner
# COPY --from=build /app/src/generated/prisma /app/dist/generated/prisma
# obsolete as generated prisma client is in the node_modules

# Expose port
EXPOSE 3000

# Start server (node dist/server.js)
CMD ["pnpm", "start"]