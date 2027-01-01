#!/usr/bin/env bash
# Pass 38: live HTML must not emit self-serving aggregateRating; testimonials surfaces Google reviews CTA.
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
fail=0

check_no_aggregate() {
  local path=$1
  curl -sL --retry 2 --retry-delay 1 "${BASE}${path}" -o "$tmp"
  if [ ! -s "$tmp" ]; then
    echo "FAIL empty response for ${path}" >&2
    fail=1
    return
  fi
  if grep -q 'aggregateRating' "$tmp"; then
    echo "FAIL ${path} HTML contains aggregateRating (review-snippet policy)" >&2
    fail=1
  fi
}

check_no_aggregate /
check_no_aggregate /testimonials

if ! grep -qE 'View Google reviews|google\.com/maps/search/\?api=1' "$tmp"; then
  echo "FAIL /testimonials missing Google reviews CTA (pass 38)" >&2
  fail=1
fi

test "$fail" -eq 0
echo "OK: live AEO review policy (no aggregateRating, testimonials Google reviews CTA)"