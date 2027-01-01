#!/usr/bin/env bash
# Marketing article routes should expose GBP phone in meta description (CTR/NAP steering).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PHONE='(702) 500-1955'

should_skip() {
  local f=$1
  [[ "$f" == *'/privacy/'* ]] && return 0
  [[ "$f" == *'/terms/'* ]] && return 0
  [[ "$f" == *'/sitemap/'* ]] && return 0
  [[ "$f" == *'/portfolio/'* ]] && return 0
  return 1
}

fail=0
while IFS= read -r -d '' f; do
  should_skip "$f" && continue
  if ! grep -A6 'description:' "$f" | head -8 | grep -qF "$PHONE"; then
    echo "FAIL missing $PHONE in meta description: $f" >&2
    fail=1
  fi
done < <(find "$ROOT/src/app/[locale]/(marketing)" -name page.tsx -print0)

test "$fail" -eq 0
echo "OK: marketing meta descriptions include GBP phone (excl. privacy/terms/sitemap/portfolio)"