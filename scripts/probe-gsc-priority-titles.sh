#!/usr/bin/env bash
# Production check: GSC priority URLs return a non-empty <title> (CTR/SERP sanity).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT

fail=0
for path in "${GSC_PRIORITY_PATHS[@]}"; do
  curl -sL "${BASE}${path}" -o "$tmp"
  title=$(grep -oP '(?<=<title>)[^<]+' "$tmp" | head -n 1 || true)
  if [ -z "$title" ]; then
    echo "FAIL empty <title> on ${path}" >&2
    fail=1
  else
    echo "OK ${path} -> ${title:0:60}..."
  fi
done

if [ "$fail" -ne 0 ]; then
  exit 1
fi
echo "OK: GSC priority document titles"