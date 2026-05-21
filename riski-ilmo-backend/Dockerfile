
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
FROM base AS AS prod-deps
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --prod --frozen-lockfile
RUN npx prisma generate

FROM base AS build
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile
# Generate Prisma client
RUN npx prisma generate
# Build TypeScript → dist/
RUN pnpm run build

#-----RUNNER-----
FROM base

COPY --from=prod-deps /app/node_modules /app/node_modules
COPY --from=build /app/dist /app/dist

# Copy only production dependencies
COPY package.json pnpm-lock.yaml entrypoint.sh prisma ./
RUN pnpm install --prod --ignore-scripts=false
# COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
# COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma


# Expose port
EXPOSE 3000

# Start server (node dist/server.js)
CMD ["pnpm", "start"]