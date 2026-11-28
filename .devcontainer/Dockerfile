FROM node:22-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        git \
        ca-certificates \
        curl \
        wget \
        jq \
        unzip \
        zip \
        iputils-ping \
        net-tools \
        less \
        vim \
        nano \
    && npm install --global @anthropic-ai/claude-code \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Pinned package manager
RUN npm install -g pnpm@10.18.3

# One shared folder for all browsers, inside the container only
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

# Claude's browser: Playwright MCP (newest 0.0.x) + its matching Firefox.
# The ADD reruns this step whenever a new MCP version is published;
# otherwise Docker reuses the cached step.
ARG PW_MCP_RANGE=0.0.x
ADD https://registry.npmjs.org/@playwright/mcp/latest /tmp/playwright-mcp-latest.json
RUN npm install -g "@playwright/mcp@${PW_MCP_RANGE}" \
    && cd /usr/local/lib/node_modules/@playwright/mcp \
    && ./node_modules/.bin/playwright install --with-deps firefox \
    && chown -R node:node /ms-playwright \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/* /tmp/playwright-mcp-latest.json

WORKDIR /workspaces

USER node
CMD ["sleep", "infinity"]