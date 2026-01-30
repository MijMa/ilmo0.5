FROM node:18-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml

RUN npm install -g pnpm

# Copy everything needed for dependency resolution
COPY package.json pnpm-lock.yaml ./

RUN npm install -g pnpm
RUN pnpm install

COPY . .

#Note also vite.config host prop if ypu're manipulating environments
EXPOSE 5173

CMD ["pnpm", "vite"]


#Prod template:

# FROM node:18-alpine AS build
# WORKDIR /app

# COPY package.json pnpm-lock.yaml ./
# RUN npm install -g pnpm
# RUN pnpm install

# COPY . .
# RUN pnpm build

# FROM nginx:alpine
# COPY --from=build /app/dist /usr/share/nginx/html
# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]
