#!/usr/bin/env bash
set -euo pipefail

# Builds a clean static bundle in dist/ directly from the Frappe app sources.
# Usage:
#   bash scripts/build-static.sh                  # Root deploy (Netlify, custom domain)
#   BASE_PATH=/portfolio-frappe bash scripts/build-static.sh   # Subpath deploy (GitHub Pages)

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
BASE_PATH="${BASE_PATH:-}"

# Normalize BASE_PATH (empty or "/repo-name" with no trailing slash)
BASE_PATH="${BASE_PATH%/}"

echo "→ Checking JavaScript syntax..."
node --check "$ROOT_DIR/portfolio/public/js/portfolio.js"

echo "→ Checking Python syntax..."
if command -v python3 >/dev/null 2>&1; then
  python3 -m py_compile "$ROOT_DIR/portfolio/www/portfolio.py" "$ROOT_DIR/portfolio/hooks.py"
fi

echo "→ Assembling static bundle in dist/..."
rm -rf "$DIST_DIR"
mkdir -p "$DIST_DIR/assets/portfolio" "$DIST_DIR/portfolio"

cp -R "$ROOT_DIR/portfolio/public/." "$DIST_DIR/assets/portfolio/"
cp "$ROOT_DIR/portfolio/www/portfolio.html" "$DIST_DIR/index.html"
cp "$ROOT_DIR/portfolio/www/portfolio.html" "$DIST_DIR/portfolio/index.html"
touch "$DIST_DIR/.nojekyll"

# If deploying to a subpath (e.g. https://<user>.github.io/<repo>/), rewrite /assets/portfolio/ references
if [ -n "$BASE_PATH" ]; then
  echo "→ Rewriting asset paths for base path: $BASE_PATH"
  python3 - "$DIST_DIR" "$BASE_PATH" <<'PY'
import pathlib, sys

dist = pathlib.Path(sys.argv[1])
base = sys.argv[2]
for target in [
    dist / "index.html",
    dist / "portfolio" / "index.html",
    dist / "assets" / "portfolio" / "js" / "portfolio.js",
    dist / "assets" / "portfolio" / "css" / "portfolio.css",
]:
    if target.exists():
        text = target.read_text(encoding="utf-8")
        target.write_text(text.replace("/assets/portfolio/", f"{base}/assets/portfolio/"), encoding="utf-8")
PY
fi

echo "✓ Static build ready in $DIST_DIR"
