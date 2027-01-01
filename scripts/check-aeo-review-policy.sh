#!/usr/bin/env bash
# AEO rubric #7: no self-serving Review/AggregateRating on LocalBusiness (Google review-snippet policy).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
fail=0

testimonials="$ROOT/src/app/[locale]/(marketing)/testimonials/page.tsx"
if grep -q 'generateReviewSchema' "$testimonials"; then
  echo "FAIL testimonials page still emits self-serving Review JSON-LD" >&2
  fail=1
fi

if grep -q 'getSharedReviewSchemas' "$ROOT/src/app" -r --include='*.tsx' 2>/dev/null; then
  echo "FAIL app routes import getSharedReviewSchemas" >&2
  fail=1
fi

lb="$ROOT/src/lib/schema.ts"
if awk '/export function generateLocalBusinessSchema/,/^}/' "$lb" | grep -q 'aggregateRating'; then
  echo "FAIL generateLocalBusinessSchema must not set aggregateRating" >&2
  fail=1
fi

test "$fail" -eq 0
echo "OK: AEO review policy (no self-serving Review/AggregateRating on entity)"