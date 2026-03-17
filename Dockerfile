# ─────────────────────────────────────────────────────────────
# Stage 1: Install dependencies
# ─────────────────────────────────────────────────────────────
FROM node:20-alpine AS deps

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install production + dev deps (needed for build)
RUN npm ci

# ─────────────────────────────────────────────────────────────
# Stage 2: Build the Next.js application
# ─────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Disable Next.js telemetry during build
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ─────────────────────────────────────────────────────────────
# Stage 3: Production runner
# OpenShift runs containers as a random non-root UID —
# we grant write access to /app to the root GROUP (gid=0)
# so any assigned UID can still write to the working dir.
# ─────────────────────────────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# OpenShift expects apps to listen on 8080 (non-privileged)
ENV PORT=8080
ENV HOSTNAME="0.0.0.0"

# Copy only what's needed from the standalone build
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Allow any UID (OpenShift's random UID) to read/write
RUN chown -R 1001:0 /app && chmod -R g+rwX /app

# Drop to a non-root user
USER 1001

EXPOSE 8080

CMD ["node", "server.js"]
