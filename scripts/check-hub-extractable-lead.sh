#!/usr/bin/env bash
# Custom-layout marketing pages (not DivorcePageTemplate) require extractable lead.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

check() {
  local rel=$1
  local date_const=$2
  local f="$ROOT/src/app/[locale]/(marketing)/${rel}"
  if ! grep -q 'ExtractableAnswerBlock' "$f"; then
    echo "FAIL missing ExtractableAnswerBlock: $f" >&2
    return 1
  fi
  if ! grep -q "$date_const" "$f"; then
    echo "FAIL missing $date_const: $f" >&2
    return 1
  fi
  return 0
}

fail=0
home="$ROOT/src/app/[locale]/(marketing)/page.tsx"
if ! grep -q 'ExtractableAnswerBlock' "$home"; then
  echo "FAIL missing ExtractableAnswerBlock: $home" >&2
  fail=1
fi
if ! grep -qE 'CONTENT_SEO_PASS_2027_01_(HUB_LEAD|CDRE_QUERY)' "$home"; then
  echo "FAIL homepage missing HUB_LEAD or CDRE_QUERY date stamp" >&2
  fail=1
fi
check communities/page.tsx CONTENT_SEO_PASS_2027_01_HUB_LEAD || fail=1
check homes/page.tsx CONTENT_SEO_PASS_2027_01_INVENTORY_LEAD || fail=1
check sell/page.tsx CONTENT_SEO_PASS_2027_01_INVENTORY_LEAD || fail=1

test "$fail" -eq 0
echo "OK: extractable lead on standalone marketing layouts (/, communities, homes, sell)"