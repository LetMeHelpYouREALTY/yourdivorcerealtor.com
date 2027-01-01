#!/usr/bin/env bash
# GSC priority URLs must expose phone in meta description (CTR + NAP steering).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PHONE='(702) 500-1955'

# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

fail=0
for path in "${GSC_PRIORITY_PATHS[@]}"; do
  slug="${path#/}"
  f="$ROOT/src/app/[locale]/(marketing)/${slug}/page.tsx"
  if [ ! -f "$f" ]; then
    echo "FAIL missing page file: $f" >&2
    fail=1
    continue
  fi
  if ! grep -A6 "description:" "$f" | grep -q "$PHONE"; then
    echo "FAIL missing $PHONE in meta description: $f" >&2
    fail=1
  fi
done

test "$fail" -eq 0
echo "OK: GSC priority pages include phone in meta description"