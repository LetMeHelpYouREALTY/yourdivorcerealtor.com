#!/usr/bin/env bash
# GSC priority URLs must expose phone in meta description (CTR + NAP steering).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PHONE='(702) 500-1955'

PATHS=(
  can-i-sell-my-house-during-divorce
  how-to-sell-house-during-divorce
  divorce-home-valuation
  certified-divorce-real-estate-expert
  community-property-divorce-house
  selling-home-during-divorce
  divorce-settlement-options
  divorce-buyout-options
  what-to-do-with-house-in-divorce
  selling-house-during-divorce-nevada-guide
  divorce-real-estate-guide
  divorce-appraisal-services
  divorce-property-division
)

fail=0
for slug in "${PATHS[@]}"; do
  f="$ROOT/src/app/[locale]/(marketing)/${slug}/page.tsx"
  if [ ! -f "$f" ]; then
    echo "FAIL missing page file: $f" >&2
    fail=1
    continue
  fi
  if ! grep -A4 "description:" "$f" | grep -q "$PHONE"; then
    echo "FAIL missing $PHONE in meta description: $f" >&2
    fail=1
  fi
done

test "$fail" -eq 0
echo "OK: GSC priority pages include phone in meta description"