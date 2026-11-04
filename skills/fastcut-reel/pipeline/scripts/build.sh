#!/bin/bash
# Build the composition. Run from the project folder: bash $SKILL/pipeline/scripts/build.sh
# 1. joins src/*.js into scenes.js; 2. make_reel.py: voice timing, captions, music, sounds, build/index.html;
# 3. inject_plate.py: the video plate under the page; 4. hyperframes check. Logs: tmp/build.log, tmp/check.log.
# Exits non-zero when the check fails (expected on the first timing build, before plate.py has run).
set -uo pipefail
D="$(cd "$(dirname "$0")" && pwd)"
PY="${MER_PYTHON:-$HOME/.venvs/mer/bin/python}"
[ -f lines.py ] || { echo "run this from the project folder (no lines.py here)"; exit 2; }
mkdir -p tmp
cat src/*.js > scenes.js
"$PY" "$D/make_reel.py" . > tmp/build.log 2>&1
rc=$?
grep -iE "warn|error|lint|^total" tmp/build.log | cut -c1-220
[ $rc -eq 0 ] || { echo "make_reel.py failed; see tmp/build.log"; tail -5 tmp/build.log; exit $rc; }
"$PY" "$D/inject_plate.py"
(cd build && npx --yes "${HYPERFRAMES:-hyperframes@0.9.13}" check > ../tmp/check.log 2>&1)
grep -E "✗|page_error|Check (failed|passed)" tmp/check.log | cut -c1-220
grep -q "Check passed" tmp/check.log
