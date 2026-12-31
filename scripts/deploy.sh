#!/usr/bin/env bash
set -euo pipefail

# One-command validate, commit, and push to trigger auto-deploy on GitHub Pages / Netlify.
# Usage: bash scripts/deploy.sh "update project description"

MSG="${1:-chore: update portfolio ($(date -u '+%Y-%m-%d %H:%M UTC'))}"
BRANCH="$(git rev-parse --abbrev-ref HEAD)"

echo "→ Validating build..."
bash "$(dirname "${BASH_SOURCE[0]}")/build-static.sh"

echo "→ Staging changes..."
git add -A

if git diff --cached --quiet; then
  echo "ℹ No new changes to commit. Checking if branch is ahead of origin..."
else
  echo "→ Committing: $MSG"
  git commit -m "$MSG"
fi

echo "→ Pushing $BRANCH to origin (triggers auto-deploy)..."
git push origin "$BRANCH"
echo "✓ Pushed! GitHub Actions & connected hosts will deploy automatically."
