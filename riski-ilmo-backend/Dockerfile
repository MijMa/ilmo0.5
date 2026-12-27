#NOTES

#Using 22-slim for both so that prisma generate can run and be used (Slim (glibc) ≠ Alpine (musl))
FROM node:22-slim AS base
ENV PNPM_HOME="/pnpm"
#Prepending /pnpm to the existing PATH, weird linuxstuff
ENV PATH="$PNPM_HOME:$PATH"
# Enable Corepack (comes with Node)
RUN corepack enable
COPY . /app
WORKDIR /app
# Some packages have install scripts that we don't need. pnpm 12 skips them, but then fails the install.
# This setting turns that error into a warning. Locally we also use --ignore-scripts, see the readme
RUN pnpm config set strictDepBuilds false --global

# ---------- BUILDER STAGE ----------
# 2 stage enables smaller runtime image(smaller node_modules) and less runtime package dependencies
# Note, database table creation aka running migrations is not part of this container but docker-compose/user
# Supertokens database table creation is handled by postgres startup command/compose file

FROM base AS prod-deps
#Install production dependencies, we use this for node_modules during runtime
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --prod --frozen-lockfile

FROM base AS build
#Install all dependencies, we use this for creating /dist and src/generated prisma code
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

# Experimental/cursed code to trick prisma into letting us past builder stage, later inject real url env
ARG DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder"
ENV DATABASE_URL=$DATABASE_URL

# Generate Prisma client
RUN npx prisma generate
# Build TypeScript → dist/
RUN pnpm run build

#-----RUNNER-----
FROM base

# Note: no lockfiles

COPY --from=prod-deps /app/node_modules /app/node_modules
COPY --from=build /app/dist /app/dist

# Expose port
EXPOSE 3000

# Start server (node dist/server.js), note no pnpm as pnpm start starts a separate process
CMD ["node", "dist/server.js"]




#OLD NON MULTI STAGE DOCKERFILE (TODO DELETE):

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
