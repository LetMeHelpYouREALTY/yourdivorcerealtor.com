#!/usr/bin/env bash
# Printable batch for manual URL Inspection → Request indexing (GSC priority URLs — sync gsc-priority-paths.sh).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

echo "# GSC indexing batch — ${BASE}"
echo "# $(date -u +%Y-%m-%dT%H:%MZ) UTC"
echo ""

for path in "${GSC_PRIORITY_PATHS[@]}"; do
  url="${BASE%/}${path}"
  code=$(curl -s -o /dev/null -w "%{http_code}" -L --max-redirs 5 "$url")
  echo "- [ ] ${url} (live HTTP ${code})"
done

echo ""
echo "Search Console → URL Inspection → paste each URL → Request indexing if eligible."