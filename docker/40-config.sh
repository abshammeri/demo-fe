#!/bin/sh
# Writes the backend address into the page's settings on every start.
set -eu
url=$(printf %s "${API_URL:-}" | sed 's/[\\"]/\\&/g')
printf 'window.APP_CONFIG = { apiUrl: "%s" }\n' "$url" > /usr/share/nginx/html/config.js
