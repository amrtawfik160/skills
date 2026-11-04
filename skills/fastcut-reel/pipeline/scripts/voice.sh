#!/bin/bash
# Record every line that has no voice file yet, keep each first take in vo_orig/, then check every line word for word.
# Run from the project folder: bash $SKILL/pipeline/scripts/voice.sh     (needs OPENAI_API_KEY, see keys.py)
set -uo pipefail
D="$(cd "$(dirname "$0")" && pwd)"
PY="${MER_PYTHON:-$HOME/.venvs/mer/bin/python}"
export PYTHONDONTWRITEBYTECODE=1
"$PY" "$D/make_reel.py" . --tts-only 2>&1 | cut -c1-220
mkdir -p vo_orig
for f in vo/L*.wav; do b=$(basename "$f" .wav); case "$b" in *_*) continue;; esac; [ -f "vo_orig/${b}_try0.wav" ] || cp "$f" "vo_orig/${b}_try0.wav"; done
"$PY" "$D/check_vo.py" 2>&1 | grep -E "^(OK|DIFF)"
