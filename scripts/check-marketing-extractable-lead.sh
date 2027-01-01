#!/usr/bin/env bash
# Marketing routes using DivorcePageTemplate must expose extractableLead (pass 29).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

should_skip() {
  local f=$1
  [[ "$f" == *'/privacy/'* ]] && return 0
  [[ "$f" == *'/terms/'* ]] && return 0
  [[ "$f" == *'/sitemap/'* ]] && return 0
  [[ "$f" == *'/portfolio/'* ]] && return 0
  return 1
}

fail=0
count=0
while IFS= read -r -d '' f; do
  should_skip "$f" && continue
  if ! grep -q 'DivorcePageTemplate' "$f"; then
    continue
  fi
  count=$((count + 1))
  if ! grep -q 'extractableLead=' "$f"; then
    echo "FAIL missing extractableLead: $f" >&2
    fail=1
  fi
  if ! grep -qE 'CONTENT_SEO_PASS_2027_01_(LEAD|MARKETING_LEAD|CDRE_QUERY|AGENT_LANDING|AEO_REVIEWS)' "$f"; then
    echo "FAIL missing pass lead date constant: $f" >&2
    fail=1
  fi
done < <(find "$ROOT/src/app/[locale]/(marketing)" -name page.tsx -print0)

test "$fail" -eq 0
echo "OK: extractableLead on ${count} DivorcePageTemplate marketing routes"