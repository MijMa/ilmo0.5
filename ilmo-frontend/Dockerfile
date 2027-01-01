# Vite needs alpine to build dist so no bookworm
FROM node:26-alpine

WORKDIR /app

# Install Corepack (Node 25 and newer no longer include it)
RUN npm install -g corepack && corepack enable
# Downloads the pnpm binary. Activate a specific pnpm version globally
RUN corepack prepare pnpm@latest --activate

# Copy everything needed for dependency resolution
COPY package.json pnpm-lock.yaml ./
# Warn about skipped install scripts instead of failing the install
RUN pnpm config set strictDepBuilds false --global

RUN pnpm install --prod --ignore-scripts=false

COPY . .

CMD ["pnpm", "build"]