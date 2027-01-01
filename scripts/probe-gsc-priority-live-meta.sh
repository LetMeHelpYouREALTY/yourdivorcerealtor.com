#!/usr/bin/env bash
# Production check: GSC priority URLs render phone in HTML (meta or body).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
PHONE='500-1955'

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT

fail=0
for path in "${GSC_PRIORITY_PATHS[@]}"; do
  curl -sL "${BASE}${path}" -o "$tmp"
  if ! grep -qF "$PHONE" "$tmp"; then
    echo "FAIL live HTML missing phone hint on ${path}" >&2
    fail=1
  else
    echo "OK ${path}"
  fi
done

if [ "$fail" -ne 0 ]; then
  exit 1
fi
echo "OK: GSC priority live meta/body phone"