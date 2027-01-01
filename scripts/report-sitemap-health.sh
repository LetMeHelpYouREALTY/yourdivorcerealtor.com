#!/usr/bin/env bash
# Crawl sitemap URLs and print status codes (evidence for GSC Validate fix on 5xx).
set -euo pipefail
BASE="${1:-https://www.yourdivorcerealtor.com}"
OUT="${2:-}"
fail=0
count=0
fivexx=0

log() {
  if [ -n "$OUT" ]; then
    echo "$1" >>"$OUT"
  else
    echo "$1"
  fi
}

if [ -n "$OUT" ]; then
  : >"$OUT"
  log "url,http_code"
fi

while read -r url; do
  url="${url%/}"
  if [ "$url" = "${BASE}" ] || [ "$url" = "${BASE}/" ]; then
    url="${BASE%/}"
  fi
  code=$(curl -s -o /dev/null -w "%{http_code}" -L --max-redirs 5 "$url")
  count=$((count + 1))
  if [[ "$code" =~ ^5 ]]; then
    fivexx=$((fivexx + 1))
    fail=1
    log "FAIL,$code,$url"
  else
    log "$url,$code"
  fi
done < <(curl -sL "$BASE/sitemap.xml" | grep -oP '(?<=<loc>)[^<]+')

echo "Sitemap URLs: $count | 5xx: $fivexx" >&2
test "$fail" -eq 0
echo "OK: sitemap health report (no 5xx)" >&2