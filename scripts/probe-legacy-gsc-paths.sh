#!/usr/bin/env bash
# Probe legacy/auth/API paths that often appear as GSC 5xx or soft errors.
set -euo pipefail
BASE="${1:-https://www.yourdivorcerealtor.com}"
paths=(
  /sign-in /sign-up /dashboard /dashboard/user-profile
  /en/sign-in /en/dashboard /fr/contact /fr/
  /clerk /api/ /api/ai/run /api/health
  /counter /wp-admin /xmlrpc.php
  /_next/static/chunks/fake.js
)
echo "Probing $BASE (expect 301/308/404/410, not 5xx)"
fail=0
for p in "${paths[@]}"; do
  c=$(curl -s -o /dev/null -w "%{http_code}" -g "${BASE}${p}")
  printf "%3s %s\n" "$c" "$p"
  if [[ "$c" =~ ^5 ]]; then
    fail=1
    echo "UNEXPECTED 5xx: $p" >&2
  fi
done
test "$fail" -eq 0
echo OK