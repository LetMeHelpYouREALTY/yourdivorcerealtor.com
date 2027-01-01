#!/usr/bin/env bash
# GSC priority routes must expose ExtractableAnswerBlock (pass 28 AEO lead steering).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

fail=0
for path in "${GSC_PRIORITY_PATHS[@]}"; do
  slug="${path#/}"
  f="$ROOT/src/app/[locale]/(marketing)/${slug}/page.tsx"
  if [ ! -f "$f" ]; then
    echo "FAIL missing page: $f" >&2
    fail=1
    continue
  fi
  if ! grep -q 'extractableLead=' "$f"; then
    echo "FAIL missing extractableLead prop: $f" >&2
    fail=1
  fi
  if ! grep -q 'ExtractableAnswerBlock' "$f"; then
    echo "FAIL missing ExtractableAnswerBlock: $f" >&2
    fail=1
  fi
  if ! grep -q 'CONTENT_SEO_PASS_2027_01_' "$f"; then
    echo "FAIL missing CONTENT_SEO_PASS_2027_01_* date stamp: $f" >&2
    fail=1
  fi
done

test "$fail" -eq 0
echo "OK: GSC priority pages include extractable lead answer block"