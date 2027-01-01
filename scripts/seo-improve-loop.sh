#!/usr/bin/env bash
# Recursive SEO verify loop: smoke (default) or full check:seo-all, with fix hints between passes.
#
# Usage:
#   npm run seo:improve-loop
#   SEO_LOOP_MODE=full npm run seo:improve-loop
#   MAX_PASSES=3 SEO_LOOP_WAIT=1 npm run seo:improve-loop
#
# CI: use npm run smoke:seo (single pass). Do not set SEO_LOOP_WAIT in CI.
# Green ≠ GSC KPI goals — see docs/seo-loop-terminal-state.md
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MAX_PASSES="${MAX_PASSES:-3}"
SEO_LOOP_MODE="${SEO_LOOP_MODE:-smoke}"
BASE="${BASE:-https://www.yourdivorcerealtor.com}"

if [ -t 0 ] && [ -t 1 ] && [ -z "${SEO_LOOP_WAIT:-}" ]; then
  SEO_LOOP_WAIT=1
else
  SEO_LOOP_WAIT="${SEO_LOOP_WAIT:-0}"
fi

print_hints() {
  cat <<'HINTS'

Fix hints (common failures):
  • Production SHA behind main → promote latest origin/main on Vercel; see docs/gsc-operations-checklist.md §0
  • Live HTML missing phone / extractable block → src templates + CONTENT_SEO_PASS_*; probes: scripts/probe-*-live*.sh
  • Source meta / extractable gates → npm run check:gsc-priority-meta, check:gsc-priority-extractable-lead, check:hub-extractable-lead
  • robots / llms / sitemap 200 → scripts/verify-seo-aeo.sh, public/robots.txt, src/app/sitemap
  • Full gate list → docs/recursive-lead-loop-ydr.md · npm run check:seo-all
  • Manual-only work (GSC indexing, GBP, CTR KPIs) → npm run seo:manual-checklist

HINTS
}

run_verify() {
  case "$SEO_LOOP_MODE" in
    smoke | fast)
      echo "Running smoke (SEO_LOOP_MODE=smoke) against ${BASE} ..."
      bash "$ROOT/scripts/smoke-seo.sh"
      ;;
    full | all)
      echo "Running full check:seo-all ..."
      npm run check:seo-all
      ;;
    *)
      echo "Unknown SEO_LOOP_MODE=${SEO_LOOP_MODE} (use smoke|full)" >&2
      exit 2
      ;;
  esac
}

pass=1
while [ "$pass" -le "$MAX_PASSES" ]; do
  echo ""
  echo "======== seo:improve-loop pass ${pass}/${MAX_PASSES} (mode=${SEO_LOOP_MODE}) ========"

  if run_verify; then
    echo ""
    echo "seo:improve-loop: green on pass ${pass}/${MAX_PASSES}"
    echo "Note: automated green does not close GSC performance goals — docs/seo-loop-terminal-state.md"
    exit 0
  fi

  echo ""
  echo "seo:improve-loop: failures on pass ${pass}/${MAX_PASSES}" >&2
  print_hints

  if [ "$pass" -ge "$MAX_PASSES" ]; then
    echo "Max passes (${MAX_PASSES}) reached — exit 1" >&2
    exit 1
  fi

  if [ "$SEO_LOOP_WAIT" = "1" ]; then
    echo ""
    echo "Apply fixes, deploy if needed, then press Enter to re-verify (pass $((pass + 1))/${MAX_PASSES}) ..."
    read -r _
  else
    echo ""
    echo "SEO_LOOP_WAIT=0 — stopping after first failing pass (set SEO_LOOP_WAIT=1 for interactive retries)" >&2
    exit 1
  fi

  pass=$((pass + 1))
done

exit 1