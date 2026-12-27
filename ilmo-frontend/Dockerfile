FROM node:22-alpine

WORKDIR /app

# Enable Corepack (comes with Node)
RUN corepack enable
# Downloads the pnpm binary. Activate a specific pnpm version globally
RUN corepack prepare pnpm@latest --activate

# Copy everything needed for dependency resolution
COPY package.json pnpm-lock.yaml ./
# pnpm 12 stops the install if a package has an install script that isn't approved. Only warn and skip it
RUN pnpm config set strictDepBuilds false --global

RUN pnpm install --prod --ignore-scripts=false

COPY . .

CMD ["pnpm", "build"]