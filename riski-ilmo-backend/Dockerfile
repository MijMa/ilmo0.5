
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
FROM node:18-alpine AS builder
WORKDIR /app

RUN npm install -g pnpm

# Copy package files first (better caching)
COPY package.json pnpm-lock.yaml ./

# Install ALL deps (including devDeps)
RUN pnpm install

# Copy the rest of the project into image
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build TypeScript → dist/
RUN pnpm tsc

# ---------- 2) RUNTIME STAGE ----------
FROM node:18-alpine AS runtime
WORKDIR /app

# Install pnpm globally (optional but matches my CMD)
RUN npm install -g pnpm

# Copy only production dependencies
COPY package.json pnpm-lock.yaml entrypoint.sh prisma ./
RUN pnpm install --prod

# Copy compiled JS + Prisma client
COPY --from=builder /app/dist ./dist
# COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
# COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma

# Expose port
EXPOSE 3000

# Start server (node dist/server.js)
CMD ["pnpm", "start"]