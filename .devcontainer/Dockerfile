FROM node:22-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        git \
        ca-certificates \
    && npm install --global pnpm @anthropic-ai/claude-code \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Firefox (consumer release), clean and rm-rf clean docker cache and indexes
# Playwright CLI + Firefox (Huom, Playwright, Playwright CLI, Playwright MCP)
# RUN npm install -g playwright @playwright/cli \
#     && npx playwright install --with-deps firefox \
#     && apt-get clean \
#     && rm -rf /var/lib/apt/lists/*

WORKDIR /workspaces

USER node
CMD ["sleep", "infinity"]