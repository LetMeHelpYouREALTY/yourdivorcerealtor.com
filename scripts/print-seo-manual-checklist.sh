#!/usr/bin/env bash
# Prints the manual-only SEO loop steps (repo work is exhausted — docs/seo-loop-terminal-state.md).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BASE="${1:-https://www.yourdivorcerealtor.com}"

echo "=== yourdivorcerealtor.com — manual SEO loop (no more repo moves) ==="
echo ""
echo "1. Deploy: curl ${BASE}/api/build-info vs origin/main"
git -C "$ROOT" fetch origin main --quiet 2>/dev/null || true
echo "   origin/main: $(git -C "$ROOT" rev-parse --short origin/main 2>/dev/null || echo unknown)"
live=$(curl -sL "${BASE}/api/build-info" | node -e "let s='';process.stdin.on('data',d=>s+=d);process.stdin.on('end',()=>{try{console.log(JSON.parse(s).sha?.slice(0,7)||'?')}catch{console.log('?')}})" 2>/dev/null || echo "?")
echo "   production:  ${live}"
echo ""
echo "2. GBP + listings: docs/gbp-entity-audit-checklist.md"
echo "3. GSC indexing (14 URLs): npm run gsc:indexing-batch"
echo "4. GSC drilldowns → docs/seo-evidence/gsc-drilldown-*.csv + Validate fix"
echo "5. Performance export ~14d post-deploy → docs/gsc-performance-log.md"
echo "6. AEO rubric: 9/9 in repo (docs/seo-aeo-status.md) — no further schema unless Google policy changes"
echo ""
echo "Full context: docs/seo-loop-terminal-state.md"
echo "Automated verify when deploy current: npm run check:seo-all"