#!/bin/sh
set -e

# Default values if environment variables are not supplied via OpenShift
export SOURCING_API_HOST="${SOURCING_API_HOST:-http://localhost:8080}"
export SOURCING_API_KEY_VALUE="${SOURCING_API_KEY_VALUE:-}"

# Generate active nginx config from template
if command -v envsubst >/dev/null 2>&1; then
    envsubst '${SOURCING_API_HOST} ${SOURCING_API_KEY_VALUE}' < /opt/app-root/etc/nginx.conf.template > /tmp/nginx.conf
else
    sed -e "s|\${SOURCING_API_HOST}|${SOURCING_API_HOST}|g" \
        -e "s|\${SOURCING_API_KEY_VALUE}|${SOURCING_API_KEY_VALUE}|g" \
        /opt/app-root/etc/nginx.conf.template > /tmp/nginx.conf
fi

echo "Smart Consumption Control UI starting on port 8080 (Upstream: ${SOURCING_API_HOST})"
exec nginx -c /tmp/nginx.conf -g 'daemon off;'
