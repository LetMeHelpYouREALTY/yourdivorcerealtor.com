#!/usr/bin/env bash
# Manual GSC actions after repo SEO loop (indexing + drilldown upload instructions).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BATCH="$ROOT/docs/seo-evidence/gsc-indexing-batch-2027-01-09.txt"

echo "=== GSC manual handoff — yourdivorcerealtor.com ==="
echo ""
npm run seo:manual-checklist --silent 2>/dev/null || bash "$ROOT/scripts/print-seo-manual-checklist.sh"
echo ""
echo "--- Indexing batch (paste into URL Inspection) ---"
if [ -f "$BATCH" ]; then
  grep -E '^- \[ \] https://' "$BATCH" || cat "$BATCH"
else
  echo "(run: npm run gsc:indexing-batch)"
fi
echo ""
echo "--- Drilldown CSV upload ---"
echo "1. Search Console → Coverage → export issue URLs"
echo "2. Save as:"
echo "   docs/seo-evidence/gsc-drilldown-5xx-YYYY-MM-DD.csv"
echo "   docs/seo-evidence/gsc-drilldown-duplicate-canonical-YYYY-MM-DD.csv"
echo "   (see *.csv.example templates; first column must be url)"
echo "3. Verify: npm run probe:gsc-drilldown"
echo "4. GSC → Validate fix (attach sitemap-health-2027-01-09-post-pass38-prod.csv for 5xx)"
echo ""
echo "CTR baseline 0.07% — next export ≥ 2027-01-23 (PT) → docs/gsc-performance-log.md"