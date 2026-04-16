#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
MODE="${1:-prod}"

if [ ! -f "$PROJECT_DIR/package.json" ]; then
  echo "package.json not found in $PROJECT_DIR"
  exit 1
fi

cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
if fuser "$PORT/tcp" >/dev/null 2>&1; then
  echo "Port $PORT is in use, killing existing process..."
  fuser -k "$PORT/tcp" >/dev/null 2>&1 || true
  sleep 0.5
fi

if [ ! -d "$PROJECT_DIR/node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

if [ "$MODE" = "dev" ]; then
  echo "Starting development server..."
  exec npm run dev
fi

if [ "$MODE" = "build" ]; then
  echo "Building project..."
  exec npm run build
fi

echo "Building project..."
npm run build

echo "Starting production server..."
exec npm run start
