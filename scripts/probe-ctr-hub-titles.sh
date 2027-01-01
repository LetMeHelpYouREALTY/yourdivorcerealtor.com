#!/usr/bin/env bash
# Production: homepage + GSC priority URLs show (2027) in <title> (CTR pass 22+ / pass 27 gate).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
NEEDLE='(2027)'

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

check_title() {
  local path=$1
  local tmp
  tmp=$(mktemp)
  trap 'rm -f "$tmp"' RETURN
  curl -sL "${BASE}${path}" -o "$tmp"
  local title
  title=$(grep -oP '(?<=<title>)[^<]+' "$tmp" | head -n 1 || true)
  if [ -z "$title" ]; then
    echo "FAIL empty <title> on ${path}" >&2
    return 1
  fi
  if ! grep -qF "$NEEDLE" <<<"$title"; then
    echo "FAIL ${path} title missing ${NEEDLE}: ${title}" >&2
    return 1
  fi
  echo "OK ${path} -> ${title:0:72}..."
  return 0
}

fail=0
check_title / || fail=1
for path in "${GSC_PRIORITY_PATHS[@]}"; do
  check_title "$path" || fail=1
done

test "$fail" -eq 0
echo "OK: CTR (2027) titles on homepage + GSC priority paths"