#!/usr/bin/env bash
# When GSC exports URL drilldowns, place CSVs under docs/seo-evidence/ and re-run.
# Exits 0 if no drilldown files present (optional gate).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
EVIDENCE="$ROOT/docs/seo-evidence"

shopt -s nullglob
files=(
  "$EVIDENCE"/gsc-drilldown-5xx*.csv
  "$EVIDENCE"/gsc-drilldown-duplicate-canonical*.csv
)

if ((${#files[@]} == 0)); then
  echo "SKIP: no gsc-drilldown-*.csv in docs/seo-evidence (upload from Search Console Coverage)"
  exit 0
fi

fail=0
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT

for csv in "${files[@]}"; do
  echo "== $(basename "$csv") =="
  while IFS= read -r line || [ -n "$line" ]; do
  [[ "$line" == url* ]] && continue
  [[ -z "${line// }" ]] && continue
  url=$(echo "$line" | cut -d',' -f1 | tr -d '"' | tr -d ' ')
  [[ -z "$url" ]] && continue
  if [[ "$url" != http* ]]; then
    url="${BASE%/}${url}"
  fi
  code=$(curl -s -o /dev/null -w "%{http_code}" -L --max-redirs 5 "$url")
  echo "$code $url"
  if [[ "$code" =~ ^5 ]]; then
    echo "FAIL 5xx still live: $url" >&2
    fail=1
  fi
  done <"$csv"
done

test "$fail" -eq 0
echo "OK: GSC drilldown URLs probed (no live 5xx)"