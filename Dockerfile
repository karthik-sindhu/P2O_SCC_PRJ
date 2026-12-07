# ==============================================================================
# Stage 1: Build the React Application
# ==============================================================================
FROM registry.access.redhat.com/ubi9/nodejs-20:latest AS builder

USER root
WORKDIR /opt/app-root/src

# Copy package definitions and optional .npmrc (if provided via build secret)
COPY package*.json .npmrc* ./

# Install dependencies (respecting .npmrc if present)
RUN npm ci --ignore-scripts || npm install

# Copy application source code
COPY index.html vite.config.js ./
COPY src/ ./src/

# Build production bundle
RUN npm run build

# ==============================================================================
# Stage 2: Production Nginx Runtime (Red Hat UBI 9 Nginx - Non-root)
# ==============================================================================
FROM registry.access.redhat.com/ubi9/nginx-124:latest

USER root

# Install gettext (provides envsubst) for dynamic runtime environment variable injection
RUN dnf install -y gettext && dnf clean all

# Copy built static assets from builder stage
COPY --from=builder /opt/app-root/src/dist /opt/app-root/src

# Copy Nginx template and entrypoint script
COPY nginx.conf.template /opt/app-root/etc/nginx.conf.template
COPY docker-entrypoint.sh /opt/app-root/docker-entrypoint.sh

# Ensure OpenShift arbitrary UID / GID 0 compatibility per restricted SCC
RUN chmod +x /opt/app-root/docker-entrypoint.sh && \
    chown -R 1001:0 /opt/app-root && \
    chmod -R g+rwX /opt/app-root /tmp

# Switch to default non-root user (UID 1001)
USER 1001

EXPOSE 8080

ENTRYPOINT ["/opt/app-root/docker-entrypoint.sh"]
