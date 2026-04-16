#!/usr/bin/env bash
set -euo pipefail
#https://cx-acoustic.netlify.app
#管理后台：https://app.netlify.com/projects/cx-acoustic
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

SITE_ID=$(grep -oP '"siteId":\s*"\K[^"]+' .netlify/state.json 2>/dev/null || echo "")

if [ "${1:-}" = "--rename" ]; then
  NEW_NAME="${2:-}"
  if [ -z "$NEW_NAME" ]; then
    echo "Usage: ./netlify.sh --rename <new-name>"
    exit 1
  fi
  if [ -z "$SITE_ID" ]; then
    echo "No linked site found. Run a deploy first."
    exit 1
  fi
  echo "Renaming site to: $NEW_NAME ..."
  npx netlify-cli api updateSite --data "{\"site_id\":\"$SITE_ID\",\"body\":{\"name\":\"$NEW_NAME\"}}" > /dev/null
  echo "Done! New URL: https://$NEW_NAME.netlify.app"
  exit 0
fi

if [ ! -d "$PROJECT_DIR/node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

echo "Building project..."
npm run build

echo "Deploying to Netlify..."
npx netlify-cli deploy --prod --dir=out --message="Deploy $(date '+%Y-%m-%d %H:%M:%S')"
