#!/usr/bin/env bash
# Fails when production serves a known Vercel SHA that does not match origin/main.
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
EXPECTED="${2:-}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
if [ -z "$EXPECTED" ]; then
  git -C "$ROOT" fetch origin main --quiet 2>/dev/null || true
  EXPECTED=$(git -C "$ROOT" rev-parse origin/main)
fi

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT

code=$(curl -sL -o "$tmp" -w "%{http_code}" "${BASE}/api/build-info")
if [ "$code" = "404" ] || [ "$code" = "403" ]; then
  echo "WARN: /api/build-info HTTP ${code} on ${BASE} (deploy passes 25+ first) — skip sha probe" >&2
  exit 0
fi
test "$code" = "200"

live=$(node -e "const j=JSON.parse(require('fs').readFileSync(process.argv[1],'utf8')); console.log(j.sha||'');" "$tmp")

if [ -z "$live" ]; then
  echo "WARN: empty VERCEL_GIT_COMMIT_SHA on ${BASE} — skip sha probe" >&2
  exit 0
fi

if [ "$live" != "$EXPECTED" ]; then
  echo "FAIL production sha ${live:0:7} != expected ${EXPECTED:0:7} (origin/main)" >&2
  echo "       Redeploy main in Vercel or wait for production build to finish." >&2
  exit 1
fi

echo "OK production serves origin/main ${EXPECTED:0:7}"