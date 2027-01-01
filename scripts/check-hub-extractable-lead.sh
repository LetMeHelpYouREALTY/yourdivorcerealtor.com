#!/usr/bin/env bash
# Homepage + /communities use custom layouts; still require extractable lead (pass 30).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
paths=(
  "$ROOT/src/app/[locale]/(marketing)/page.tsx"
  "$ROOT/src/app/[locale]/(marketing)/communities/page.tsx"
)

fail=0
for f in "${paths[@]}"; do
  if ! grep -q 'ExtractableAnswerBlock' "$f"; then
    echo "FAIL missing ExtractableAnswerBlock: $f" >&2
    fail=1
  fi
  if ! grep -q 'CONTENT_SEO_PASS_2027_01_HUB_LEAD' "$f"; then
    echo "FAIL missing CONTENT_SEO_PASS_2027_01_HUB_LEAD: $f" >&2
    fail=1
  fi
done

test "$fail" -eq 0
echo "OK: hub extractable lead on homepage + /communities"