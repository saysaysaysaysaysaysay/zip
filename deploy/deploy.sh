#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "${SCRIPT_DIR}"

echo "==> Pull latest code"
git -C .. fetch origin main
git -C .. reset --hard origin/main

echo "==> Run database migrations"
docker compose run --rm migrate

echo "==> Build and start frontend + nginx"
docker compose up -d --build frontend nginx

echo "==> Done"
docker compose ps
