#!/usr/bin/env bash
# Fast production SEO smoke (~2–5 min): build-info, critical URLs, local gates, live subset.
# Full gate: npm run check:seo-all
# Recursive verify: npm run seo:improve-loop
set -euo pipefail

BASE="${BASE:-https://www.yourdivorcerealtor.com}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

FAILED=0

run_step() {
  local title=$1
  shift
  echo ""
  echo "== smoke: ${title} =="
  if "$@"; then
    echo "OK: ${title}"
  else
    echo "FAIL: ${title}" >&2
    FAILED=1
  fi
}

# --- production SHA (same gate as check:seo-all) ---
run_step "production build-info / SHA" bash "$ROOT/scripts/probe-production-sha.sh" "$BASE"

# --- critical URL HTTP ---
critical_http() {
  local paths=(
    /
    /api/build-info
    /robots.txt
    /llms.txt
    /sitemap.xml
    /divorce-real-estate-agent-las-vegas
    /certified-divorce-real-estate-expert
    /homes
    /sell
    /communities
  )
  local fail=0
  for path in "${paths[@]}"; do
    local code
    code=$(curl -s -o /dev/null -w "%{http_code}" -L "${BASE}${path}")
    if [ "$code" != "200" ]; then
      echo "FAIL HTTP ${code} ${BASE}${path}" >&2
      fail=1
    else
      echo "OK HTTP 200 ${path}"
    fi
  done
  for path in "${GSC_PRIORITY_PATHS[@]}"; do
    local code
    code=$(curl -s -o /dev/null -w "%{http_code}" -L "${BASE}${path}")
    if [ "$code" != "200" ]; then
      echo "FAIL HTTP ${code} ${BASE}${path}" >&2
      fail=1
    fi
  done
  test "$fail" -eq 0
}
run_step "critical production URLs (200)" critical_http

# --- quick robots / llms (subset of check:seo-aeo) ---
robots_llms_smoke() {
  local ua_count gpt code
  ua_count=$(curl -sL "$BASE/robots.txt" | grep -cE '^User-Agent:' || true)
  gpt=$(curl -sL "$BASE/robots.txt" | grep -c 'GPTBot' || true)
  test "$ua_count" -ge 18
  test "$gpt" -ge 1
  code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/llms.txt")
  test "$code" = "200"
  curl -sL "$BASE/llms.txt" | grep -q 'divorce-real-estate-agent-las-vegas'
}
run_step "robots + llms subset" robots_llms_smoke

# --- sitemap sample (first 12 locs + junk 410) ---
sitemap_sample_smoke() {
  local fail=0 n=0
  while read -r url; do
  n=$((n + 1))
  if [ "$n" -gt 12 ]; then
    break
  fi
  local c
  c=$(curl -s -o /dev/null -w "%{http_code}" "$url")
  if [ "$c" != "200" ]; then
    echo "FAIL $c $url" >&2
    fail=1
  fi
  done < <(curl -sL "$BASE/sitemap.xml" | grep -oP '(?<=<loc>)[^<]+' | head -n 12)
  local junk c
  for junk in '/$' '/%24'; do
    c=$(curl -s -g -o /dev/null -w "%{http_code}" "${BASE}${junk}")
    if [ "$c" != "410" ]; then
      echo "FAIL junk ${junk} -> $c (expected 410)" >&2
      fail=1
    fi
  done
  test "$fail" -eq 0
}
run_step "sitemap sample + junk 410" sitemap_sample_smoke

# --- local source gates (fast) ---
run_step "gsc-priority-meta (source)" npm run check:gsc-priority-meta --silent
run_step "gsc-priority-extractable-lead (source)" npm run check:gsc-priority-extractable-lead --silent
run_step "hub-extractable-lead (source)" npm run check:hub-extractable-lead --silent
run_step "marketing-meta-phone sample gate (source)" npm run check:marketing-meta-phone --silent

# --- live HTML subset ---
run_step "gsc-priority live phone" bash "$ROOT/scripts/probe-gsc-priority-live-meta.sh" "$BASE"
run_step "marketing meta sample live" bash "$ROOT/scripts/probe-marketing-live-meta-sample.sh" "$BASE"
run_step "extractable lead live (hubs + GSC)" bash "$ROOT/scripts/probe-extractable-lead-live.sh" "$BASE"
run_step "llms pass-24/36 lines" bash "$ROOT/scripts/probe-llms-pass24.sh" "$BASE"
run_step "aeo review policy live" bash "$ROOT/scripts/probe-aeo-review-policy-live.sh" "$BASE"

echo ""
if [ "$FAILED" -ne 0 ]; then
  echo "smoke:seo FAILED — see docs/seo-recursive-improvement-loop.md" >&2
  exit 1
fi
echo "smoke:seo OK for ${BASE}"
exit 0