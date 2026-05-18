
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


# ---------- 1) BUILDER STAGE ----------
#Using 22-slim for both so that prisma generate can run and be used (Slim (glibc) ≠ Alpine (musl))
FROM node:22-slim AS builder
WORKDIR /app

# Enable Corepack (comes with Node)
RUN corepack enable
# Downloads the pnpm binary. Activate a specific pnpm version globally
RUN corepack prepare pnpm@latest --activate

# Copy package files first (better caching)
COPY package.json pnpm-lock.yaml ./

# Install ALL deps (including devDeps)
RUN pnpm install --ignore-scripts=false

# Copy the rest of the project into image
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build TypeScript → dist/
RUN pnpm tsc --ignore-scripts=false

# ---------- 2) RUNTIME STAGE ----------
FROM node:22-slim AS runtime
WORKDIR /app

# Install pnpm (optional but matches my CMD)
# Enable Corepack (comes with Node)
RUN corepack enable
# Downloads the pnpm binary. Activate a specific pnpm version globally
RUN corepack prepare pnpm@latest --activate

# Copy only production dependencies
COPY package.json pnpm-lock.yaml entrypoint.sh prisma ./
RUN pnpm install --prod --ignore-scripts=false

# Copy compiled JS + Prisma client
COPY --from=builder /app/dist ./dist

# Expose port
EXPOSE 3000

# Start server (node dist/server.js)
CMD ["pnpm", "start"]