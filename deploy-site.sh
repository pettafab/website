#!/bin/bash
# Deploy pettafab.com to Cloudflare Pages (project pettafab-site). Source of truth: github.com/pettafab/website.
# Usage: deploy-site.sh [checkout-dir]   (default: a fresh clone)
set -euo pipefail
SRC="${1:-}"; T=$(mktemp -d)
if [ -z "$SRC" ]; then gh repo clone pettafab/website "$T/src" -- -q; SRC="$T/src"; fi
rsync -a --exclude .git --exclude CNAME --exclude .nojekyll "$SRC/" "$T/out/"
[ -f "$T/out/_headers" ] || printf '/*.vtt\n  Content-Type: text/vtt; charset=utf-8\n' > "$T/out/_headers"
find "$T/out" -type f -size +25M -print | grep . && { echo "files over 25 MB (Pages limit)"; exit 1; } || true
wrangler pages deploy "$T/out" --project-name pettafab-site --branch main --commit-dirty=true
rm -rf "$T"
