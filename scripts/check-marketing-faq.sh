#!/usr/bin/env bash
# Ensures every marketing page exports FAQPage schema (AEO rubric #3).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
mapfile -t pages < <(find "$ROOT/src/app/[locale]/(marketing)" -name page.tsx ! -path '*/portfolio/*')
missing=()
for p in "${pages[@]}"; do
  if ! grep -q 'generateFAQPageSchema' "$p"; then
    missing+=("$p")
  fi
done
if ((${#missing[@]})); then
  printf 'Missing FAQPage schema:\n' >&2
  printf '%s\n' "${missing[@]}" >&2
  exit 1
fi
echo "OK: FAQPage on ${#pages[@]} marketing routes"