#!/usr/bin/env bash
# Pages using DivorcePageTemplate still need SITE_PHONE in source for AEO quotable NAP in body/FAQs.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
mapfile -t pages < <(find "$ROOT/src/app/[locale]/(marketing)" -name page.tsx ! -path '*/portfolio/*')
missing=()
for p in "${pages[@]}"; do
  if ! grep -q 'SITE_PHONE_DISPLAY' "$p"; then
    missing+=("$p")
  fi
done
if ((${#missing[@]})); then
  echo "Missing SITE_PHONE_DISPLAY in source (steering batch target):" >&2
  printf '%s\n' "${missing[@]}" >&2
  exit 1
fi
echo "OK: SITE_PHONE_DISPLAY on ${#pages[@]} marketing routes"