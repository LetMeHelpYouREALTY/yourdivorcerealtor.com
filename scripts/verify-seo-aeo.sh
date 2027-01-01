#!/usr/bin/env bash
# Production smoke checks for SEO / AEO loop (run against www canonical host).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"

echo "== robots AI allowlist (>=${MIN_UAS:-18} UAs, GPTBot present) =="
UA_COUNT=$(curl -sL "$BASE/robots.txt" | grep -cE '^User-Agent:' || true)
GPT=$(curl -sL "$BASE/robots.txt" | grep -c 'GPTBot' || true)
echo "User-Agent lines: $UA_COUNT"
test "$UA_COUNT" -ge "${MIN_UAS:-18}"
test "$GPT" -ge 1

echo "== llms.txt =="
llms_body=$(curl -sL "$BASE/llms.txt")
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/llms.txt")
echo "HTTP $code"
test "$code" = "200"
for needle in can-i-sell-my-house-during-divorce divorce-home-valuation community-property-divorce-house what-to-do-with-house-in-divorce divorce-buyout-options divorce-appraisal-services divorce-property-division attorney-resources about divorce-real-estate-checklist; do
  echo "$llms_body" | grep -q "$needle" || { echo "FAIL llms.txt missing $needle"; exit 1; }
done
echo "llms.txt includes top GSC citation URLs"

echo "== GSC junk paths (410) =="
JUNK_PATHS=("/\$" "/%24" "/&" "/%26")
for path in "${JUNK_PATHS[@]}"; do
  c=$(curl -s -g -o /dev/null -w "%{http_code}" "${BASE}${path}")
  echo "${path} -> $c"
  test "$c" = "410"
done

echo "== sitemap (all locs return 200) =="
fail=0
while read -r url; do
  c=$(curl -s -o /dev/null -w "%{http_code}" "$url")
  if [ "$c" != "200" ]; then
    echo "FAIL $c $url"
    fail=1
  fi
done < <(curl -sL "$BASE/sitemap.xml" | grep -oP '(?<=<loc>)[^<]+')
test "$fail" -eq 0

echo "OK: SEO/AEO production verify passed for $BASE"