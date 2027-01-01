#!/usr/bin/env bash
# Duplicate-URL variants should land on the www path without /en or /fr prefix (no 5xx).
set -euo pipefail
BASE="${BASE:-https://www.yourdivorcerealtor.com}"
PATHS=(
  /can-i-sell-my-house-during-divorce
  /divorce-home-valuation
  /community-property-divorce-house
)
fail=0

for p in "${PATHS[@]}"; do
  want="${BASE}${p}"
  for variant in "${p}" "/en${p}" "/fr${p}"; do
    code=$(curl -s -o /dev/null -w "%{http_code}" -L --max-redirs 5 "${BASE}${variant}")
    final_url=$(curl -s -o /dev/null -w "%{url_effective}" -L --max-redirs 5 "${BASE}${variant}")
    final_url="${final_url%/}"
    want_norm="${want%/}"
    echo "$code ${variant} -> ${final_url}"
    if [[ "$code" =~ ^5 ]]; then
      echo "UNEXPECTED 5xx on ${variant}" >&2
      fail=1
    fi
    if [ "$final_url" != "$want_norm" ]; then
      echo "FAIL expected final URL ${want_norm}" >&2
      fail=1
    fi
  done
done

test "$fail" -eq 0
echo "OK: canonical variants for sample GSC URLs"