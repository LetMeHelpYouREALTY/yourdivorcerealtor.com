#!/usr/bin/env bash
# Smoke-test GSC priority URLs in docs/gsc-indexing-request-list.md (expect 200 on www).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

fail=0
for path in "${GSC_PRIORITY_PATHS[@]}"; do
  c=$(curl -s -o /dev/null -w "%{http_code}" "${BASE}${path}")
  echo "${c} ${path}"
  if [ "$c" != "200" ]; then
    fail=1
  fi
done

test "$fail" -eq 0
echo "OK: GSC priority indexing URLs"