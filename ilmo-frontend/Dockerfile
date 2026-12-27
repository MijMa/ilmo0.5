FROM node:22-alpine

WORKDIR /app

# Enable Corepack (comes with Node)
RUN corepack enable
# Downloads the pnpm binary. Activate a specific pnpm version globally
RUN corepack prepare pnpm@latest --activate

# Copy everything needed for dependency resolution
COPY package.json pnpm-lock.yaml ./
# Some packages have install scripts that we don't need. pnpm 12 skips them, but then fails the install.
# This setting turns that error into a warning. Locally we also use --ignore-scripts, see the readme
RUN pnpm config set strictDepBuilds false --global

RUN pnpm install --prod --ignore-scripts=false

COPY . .

CMD ["pnpm", "build"]