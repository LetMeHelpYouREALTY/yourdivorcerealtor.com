#!/usr/bin/env bash
# Pass 24 llms.txt hub lines (about + checklist). Warn until production deploy >= pass 24.
set -euo pipefail

BASE="${1:-https://www.yourdivorcerealtor.com}"
llms_body=$(curl -sL "$BASE/llms.txt")
code=$(curl -s -o /dev/null -w "%{http_code}" "$BASE/llms.txt")
test "$code" = "200"

if ! echo "$llms_body" | grep -q 'divorce-real-estate-checklist'; then
  echo "WARN: llms.txt missing pass-24 lines (production before 148f5f7) — skip" >&2
  exit 0
fi

for needle in about divorce-real-estate-checklist; do
  echo "$llms_body" | grep -q "$needle" || { echo "FAIL llms.txt missing $needle"; exit 1; }
done
if echo "$llms_body" | grep -q 'divorce-real-estate-agent-las-vegas'; then
  echo "OK: llms.txt pass-36 agent landing citation line"
else
  echo "WARN: llms.txt missing divorce-real-estate-agent-las-vegas (deploy pass 36+)" >&2
fi
echo "OK: llms.txt pass-24 hub lines"