#!/usr/bin/env bash
# Smoke-test GSC priority URLs in docs/gsc-indexing-request-list.md (expect 200 on www).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"

PATHS=(
  /can-i-sell-my-house-during-divorce
  /how-to-sell-house-during-divorce
  /divorce-home-valuation
  /certified-divorce-real-estate-expert
  /community-property-divorce-house
  /selling-home-during-divorce
  /divorce-settlement-options
  /divorce-buyout-options
  /what-to-do-with-house-in-divorce
  /selling-house-during-divorce-nevada-guide
  /divorce-real-estate-guide
  /divorce-appraisal-services
  /divorce-property-division
)

fail=0
for path in "${PATHS[@]}"; do
  c=$(curl -s -o /dev/null -w "%{http_code}" "${BASE}${path}")
  echo "${c} ${path}"
  if [ "$c" != "200" ]; then
    fail=1
  fi
done

test "$fail" -eq 0
echo "OK: GSC priority indexing URLs"