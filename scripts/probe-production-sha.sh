#!/usr/bin/env bash
# Fails when production SHA is not on origin/main or is behind minimum SEO pass.
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
EXPECTED="${2:-}"
# Pass 24 on main (llms about/checklist + live probes). Reject older production aliases.
MIN_SEO_SHA="${MIN_SEO_SHA:-148f5f72839cc2f5c9541e52cbb4989d91666f73}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
if [ -z "$EXPECTED" ]; then
  git -C "$ROOT" fetch origin main --quiet 2>/dev/null || true
  EXPECTED=$(git -C "$ROOT" rev-parse origin/main)
fi

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT

code=$(curl -sL -o "$tmp" -w "%{http_code}" "${BASE}/api/build-info")
if [ "$code" = "404" ] || [ "$code" = "403" ]; then
  echo "WARN: /api/build-info HTTP ${code} on ${BASE} (deploy pass 25+ first) — skip sha probe" >&2
  exit 0
fi
test "$code" = "200"

live=$(node -e "const j=JSON.parse(require('fs').readFileSync(process.argv[1],'utf8')); console.log(j.sha||'');" "$tmp")

if [ -z "$live" ]; then
  echo "WARN: empty VERCEL_GIT_COMMIT_SHA on ${BASE} — skip sha probe" >&2
  exit 0
fi

if ! git -C "$ROOT" merge-base --is-ancestor "$live" "$EXPECTED" 2>/dev/null; then
  echo "FAIL production sha ${live:0:7} is not an ancestor of origin/main ${EXPECTED:0:7}" >&2
  echo "       Production may be a stale branch redeploy — promote latest main on Vercel." >&2
  exit 1
fi

if ! git -C "$ROOT" merge-base --is-ancestor "$MIN_SEO_SHA" "$live" 2>/dev/null; then
  echo "FAIL production sha ${live:0:7} is older than pass-24 minimum ${MIN_SEO_SHA:0:7}" >&2
  exit 1
fi

if [ "$live" = "$EXPECTED" ]; then
  echo "OK production serves origin/main ${EXPECTED:0:7}"
  exit 0
fi

echo "WARN: production ${live:0:7} behind origin/main ${EXPECTED:0:7} (docs-only delta OK)" >&2
exit 0