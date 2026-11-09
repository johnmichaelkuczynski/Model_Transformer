FROM node:22-bookworm-slim

RUN npm install -g npm@11

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --include=dev

COPY . .

ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
RUN npx playwright install --with-deps chromium

RUN npm run build \
    && npm prune --omit=dev \
    && mkdir -p tools/r1/runs tools/demo-video/output \
    && chown -R node:node /app /ms-playwright

ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000

USER node

CMD ["npm", "run", "start"]
