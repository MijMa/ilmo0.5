FROM node:22-alpine

WORKDIR /app

# Enable Corepack (comes with Node)
RUN corepack enable
# Downloads the pnpm binary. Activate a specific pnpm version globally
RUN corepack prepare pnpm@latest --activate

# Copy everything needed for dependency resolution
COPY package.json pnpm-lock.yaml ./

RUN pnpm install --prod --ignore-scripts=false

COPY . .

CMD ["pnpm", "build"]