#!/usr/bin/env bash
# Production: homepage and guide hub SERP titles include (2027) after CTR pass 22b.
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"

check_title() {
  local path=$1
  local needle=$2
  local tmp
  tmp=$(mktemp)
  trap 'rm -f "$tmp"' RETURN
  curl -sL "${BASE}${path}" -o "$tmp"
  local title
  title=$(grep -oP '(?<=<title>)[^<]+' "$tmp" | head -n 1 || true)
  if [ -z "$title" ]; then
    echo "FAIL empty <title> on ${path}" >&2
    return 1
  fi
  if ! grep -qF "$needle" <<<"$title"; then
    echo "FAIL ${path} title missing ${needle}: ${title}" >&2
    return 1
  fi
  echo "OK ${path} -> ${title:0:72}..."
  return 0
}

fail=0
check_title / '(2027)' || fail=1
check_title /divorce-real-estate-guide '(2027)' || fail=1

test "$fail" -eq 0
echo "OK: CTR hub titles on production"