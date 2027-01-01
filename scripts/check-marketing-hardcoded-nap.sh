#!/usr/bin/env bash
# Body copy must use nap-prose/site-contact for GBP address (single source of truth).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
hits=$(grep -r '601 N\. Pecos' "$ROOT/src/app" --include '*.tsx' 2>/dev/null || true)
if [ -n "$hits" ]; then
  echo 'FAIL: hardcoded street in app routes; use GBP_OFFICE_INLINE from @/lib/nap-prose' >&2
  echo "$hits" >&2
  exit 1
fi
echo 'OK: no hardcoded GBP street in marketing pages'