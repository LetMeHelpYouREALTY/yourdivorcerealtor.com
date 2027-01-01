#!/usr/bin/env bash
# Ensure every sitemap URL returns 200 and HTML canonical matches the sitemap loc (www, no /en).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"

normalize_url() {
  printf '%s' "${1%/}"
}

fail=0

while read -r url; do
  url="$(normalize_url "$url")"
  code=$(curl -s -o /tmp/sitemap-probe.html -w "%{http_code}" -L --max-redirs 5 "$url")
  if [ "$code" != "200" ]; then
    echo "FAIL HTTP $code $url"
    fail=1
    continue
  fi
  canon=$(grep -oP '(?<=rel="canonical" href=")[^"]+' /tmp/sitemap-probe.html 2>/dev/null | head -1 || true)
  if [ -z "$canon" ]; then
    echo "FAIL no canonical $url"
    fail=1
    continue
  fi
  canon="$(normalize_url "$canon")"
  if [ "$canon" != "$url" ]; then
    echo "FAIL canonical mismatch"
    echo "  sitemap: $url"
    echo "  canonical: $canon"
    fail=1
  fi
done < <(curl -sL "$BASE/sitemap.xml" | grep -oP '(?<=<loc>)[^<]+')

rm -f /tmp/sitemap-probe.html
if [ "$fail" -ne 0 ]; then
  exit 1
fi
echo "OK: sitemap canonical probe passed for $BASE"