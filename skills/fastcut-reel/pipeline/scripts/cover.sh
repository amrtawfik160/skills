#!/bin/bash
# The cover image: frame one with no caption word. Run from the project folder after a build:
#   bash $SKILL/pipeline/scripts/cover.sh cover.png     (not inside renders/: render.sh clears it)
set -euo pipefail
OUT="${1:?usage: cover.sh <out.png>}"
rm -rf tmp/nocap tmp/cov; mkdir -p tmp; cp -rl build tmp/nocap 2>/dev/null || cp -r build tmp/nocap
rm -rf tmp/nocap/.hyperframes tmp/nocap/index.html
sed 's#</head>#<style>\#cap{display:none !important}</style></head>#' build/index.html > tmp/nocap/index.html
(cd tmp/nocap && npx --yes "${HYPERFRAMES:-hyperframes@0.9.13}" snapshot . --at 0 --no-end -o ../cov 2>&1 | tail -1 | cut -c1-160)
cp tmp/cov/frame-00-at-0s.png "$OUT"
rm -rf tmp/nocap tmp/cov
ls -la "$OUT"
