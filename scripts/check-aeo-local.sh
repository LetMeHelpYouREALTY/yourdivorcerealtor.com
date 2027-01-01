#!/usr/bin/env bash
# Local AEO gates before ship (add production when BASE is set).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
npm run check:marketing-faq
npm run check:marketing-phone
npm run check:marketing-nap
npm run check:gsc-priority-meta
npm run check:gsc-priority-title-year
npm run check:gsc-priority-extractable-lead
npm run check:marketing-extractable-lead
npm run check:hub-extractable-lead
npm run check:marketing-meta-phone
npm run check:aeo-review-policy
npm run check:types
if [[ -n "${BASE:-}" ]]; then
  npm run check:seo-aeo -- "$BASE"
else
  echo "Skip prod curl (set BASE=https://www.yourdivorcerealtor.com to include check:seo-aeo)"
fi
echo "OK: local AEO gates"