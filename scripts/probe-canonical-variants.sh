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

echo "== apex host redirect =="
apex_final=$(curl -s -o /dev/null -w "%{url_effective}" -L --max-redirs 5 "https://yourdivorcerealtor.com/can-i-sell-my-house-during-divorce")
apex_final="${apex_final%/}"
want_apex="${BASE}/can-i-sell-my-house-during-divorce"
want_apex="${want_apex%/}"
echo "apex -> ${apex_final}"
if [ "$apex_final" != "$want_apex" ]; then
  echo "FAIL apex should land on www canonical" >&2
  fail=1
fi

test "$fail" -eq 0
echo "OK: canonical variants for sample GSC URLs"