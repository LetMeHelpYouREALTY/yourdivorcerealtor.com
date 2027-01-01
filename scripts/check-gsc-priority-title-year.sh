#!/usr/bin/env bash
# Source check: GSC priority pages expose (2027) in metadata title (CTR steering).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
NEEDLE='(2027)'

# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

fail=0
for path in "${GSC_PRIORITY_PATHS[@]}"; do
  slug="${path#/}"
  f="$ROOT/src/app/[locale]/(marketing)/${slug}/page.tsx"
  if [ ! -f "$f" ]; then
    echo "FAIL missing page file: $f" >&2
    fail=1
    continue
  fi
  if ! grep -E "title:\s*['\"].*\(2027\)" "$f" | head -n 1 | grep -q .; then
    echo "FAIL missing (2027) in title metadata: $f" >&2
    fail=1
  fi
done

home="$ROOT/src/app/[locale]/(marketing)/page.tsx"
if ! grep -E "title:\s*['\"].*\(2027\)" "$home" | head -n 1 | grep -q .; then
  echo "FAIL missing (2027) in homepage title: $home" >&2
  fail=1
fi

guide="$ROOT/src/app/[locale]/(marketing)/divorce-real-estate-guide/page.tsx"
if ! grep -E "title:\s*['\"].*\(2027\)" "$guide" | head -n 1 | grep -q .; then
  echo "FAIL missing (2027) in guide title: $guide" >&2
  fail=1
fi

test "$fail" -eq 0
echo "OK: GSC priority + homepage titles include (2027)"