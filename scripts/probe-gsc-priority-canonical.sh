#!/usr/bin/env bash
# All GSC priority URLs (gsc-priority-paths.sh): no 5xx; HTML canonical matches www clean path.
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT

fail=0
base_norm="${BASE%/}"

for path in "${GSC_PRIORITY_PATHS[@]}"; do
  want="${base_norm}${path}"
  code=$(curl -s -o "$tmp" -w "%{http_code}" -L --max-redirs 5 "${base_norm}${path}")
  if [[ "$code" =~ ^5 ]]; then
    echo "FAIL 5xx on ${path}" >&2
    fail=1
    continue
  fi
  canon=$(grep -oP '(?<=<link rel="canonical" href=")[^"]+' "$tmp" | head -1 || true)
  canon="${canon%/}"
  if [ "$canon" != "$want" ]; then
    echo "FAIL canonical on ${path}: got '${canon:-<empty>}' want '${want}'" >&2
    fail=1
  else
    echo "OK ${path}"
  fi
done

test "$fail" -eq 0
echo "OK: GSC priority canonical + status"