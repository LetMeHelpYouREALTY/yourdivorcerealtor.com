#!/usr/bin/env bash
# Production: sample pass-22 marketing URLs render GBP phone in HTML (meta or body).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
PHONE='500-1955'

PATHS=(
  /about
  /attorney-resources
  /divorce-real-estate-checklist
  /homes
  /sell
)

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT

fail=0
for path in "${PATHS[@]}"; do
  curl -sL "${BASE}${path}" -o "$tmp"
  if ! grep -qF "$PHONE" "$tmp"; then
    echo "FAIL live HTML missing phone on ${path}" >&2
    fail=1
  else
    echo "OK ${path}"
  fi
done

test "$fail" -eq 0
echo "OK: marketing live phone sample (pass 22 routes)"