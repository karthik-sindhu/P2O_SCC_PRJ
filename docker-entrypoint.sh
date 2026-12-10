#!/bin/sh
set -e

# Default values if environment variables are not supplied via OpenShift
export SOURCING_API_HOST="${SOURCING_API_HOST:-http://localhost:8080}"
export SOURCING_API_KEY_VALUE="${SOURCING_API_KEY_VALUE:-}"
export WORKON_POST_URL="${WORKON_POST_URL:-http://localhost:8080/workon-not-configured}"
export WORKON_USERNAME="${WORKON_USERNAME:-}"
export WORKON_PASSWORD="${WORKON_PASSWORD:-}"
export WORKON_BASIC_AUTH="$(printf '%s:%s' "${WORKON_USERNAME}" "${WORKON_PASSWORD}" | base64 | tr -d '\n')"

# Generate active nginx config from template
if command -v envsubst >/dev/null 2>&1; then
    envsubst '${SOURCING_API_HOST} ${SOURCING_API_KEY_VALUE} ${WORKON_POST_URL} ${WORKON_BASIC_AUTH}' < /opt/app-root/etc/nginx.conf.template > /tmp/nginx.conf
else
    sed -e "s|\${SOURCING_API_HOST}|${SOURCING_API_HOST}|g" \
        -e "s|\${SOURCING_API_KEY_VALUE}|${SOURCING_API_KEY_VALUE}|g" \
        -e "s|\${WORKON_POST_URL}|${WORKON_POST_URL}|g" \
        -e "s|\${WORKON_BASIC_AUTH}|${WORKON_BASIC_AUTH}|g" \
        /opt/app-root/etc/nginx.conf.template > /tmp/nginx.conf
fi

echo "Smart Consumption Control UI starting on port 8080 (Upstream: ${SOURCING_API_HOST})"
exec nginx -c /tmp/nginx.conf -g 'daemon off;'
