FROM node:18-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml

RUN npm install -g pnpm

# Copy everything needed for dependency resolution
COPY package.json pnpm-lock.yaml ./

RUN npm install -g pnpm
RUN pnpm install --prod

COPY . .

CMD ["pnpm", "build"]