### Multi-stage Dockerfile for Angular Universal (SSR)
### Builder: full Node image to install dev deps and produce `dist/` (browser + server)
FROM node:20 AS builder
WORKDIR /app

# Install deps for build (using package-lock if present)
COPY package*.json ./
RUN npm ci

# Copy sources and run the production SSR build
COPY . .
# This project defines `build:ssr`; it should create the `dist/` output used at runtime
RUN npm run build:ssr


### Runtime: smaller image that only contains runtime deps and built artifacts
FROM node:20-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=4000

# Create a non-root user for improved security
RUN groupadd -r app && useradd -r -g app -d /app app

# Copy built artifacts from the builder stage
COPY --from=builder /app/dist ./dist

# Copy package manifests to install only production deps deterministically
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund

# Ensure files are owned by the runtime user
RUN chown -R app:app /app
USER app

# Expose port expected by `server.ts` (falls back to 4000)
EXPOSE 4000

# Healthcheck (optional) - simple TCP probe via curl in minimal form
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
	CMD node -e "require('http').get({host:'127.0.0.1',port:process.env.PORT||4000}, ()=>process.exit(0)).on('error',()=>process.exit(1))"

# Start the server using the server bundle produced by the SSR build
CMD ["node", "dist/angular-template/server/server.mjs"]
