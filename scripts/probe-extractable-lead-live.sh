#!/usr/bin/env bash
# Production: visible extractable lead blocks render in HTML (pass 31).
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gsc-priority-paths.sh
source "$ROOT/scripts/gsc-priority-paths.sh"

tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT

fail=0

check_page() {
  local path=$1
  local needle=$2
  curl -sL "${BASE}${path}" -o "$tmp"
  if ! grep -qF "$needle" "$tmp"; then
    echo "FAIL missing extractable lead marker on ${path} (expected: ${needle:0:50}...)" >&2
    fail=1
    return
  fi
  if ! grep -q 'not-prose mb-10' "$tmp"; then
    echo "FAIL missing ExtractableAnswerBlock wrapper on ${path}" >&2
    fail=1
    return
  fi
  echo "OK ${path}"
}

check_page "/" "What does a Las Vegas divorce real estate specialist do?"
check_page "/certified-divorce-real-estate-expert" "Who is a divorce real estate agent in Las Vegas?"
check_page "/divorce-real-estate-agent-las-vegas" "Who is the best divorce real estate agent in Las Vegas"
check_page "/communities" "Does Dr. Jan Duffy serve all Las Vegas Valley communities"
check_page "/homes" "Where do I search homes during a Las Vegas divorce?"
check_page "/sell" "How do I list a home during divorce in Las Vegas?"

for path in "${GSC_PRIORITY_PATHS[@]}"; do
  curl -sL "${BASE}${path}" -o "$tmp"
  if ! grep -q 'not-prose mb-10' "$tmp"; then
    echo "FAIL missing extractable wrapper on ${path}" >&2
    fail=1
  else
    echo "OK ${path} (extractable block)"
  fi
done

test "$fail" -eq 0
echo "OK: live HTML extractable lead blocks"