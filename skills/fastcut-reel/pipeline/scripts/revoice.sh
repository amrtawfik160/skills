#!/bin/bash
# Re-voice lines until the word check passes, 4 tries each at most; every try is kept in vo_orig/.
# It also drops the line's vo_raw/ take, so run fit_pauses.py again afterwards.
# Run from the project folder: bash $SKILL/pipeline/scripts/revoice.sh L4 [L9 ...]
set -uo pipefail
D="$(cd "$(dirname "$0")" && pwd)"
PY="${MER_PYTHON:-$HOME/.venvs/mer/bin/python}"
export PYTHONDONTWRITEBYTECODE=1
mkdir -p vo_orig
for id in "$@"; do
  for k in 1 2 3 4; do
    rm -f "vo_raw/$id.wav" "vo/$id.wav" "vo/$id.json" "vo/${id}_t.wav" vo/${id}_f*.wav
    "$PY" "$D/make_reel.py" . --tts-only 2>&1 | grep -E "retrying|would not|Error|not set" | cut -c1-220
    r=$("$PY" "$D/check_vo.py" "$id" 2>&1 | grep -E "^(OK|DIFF)")
    echo "try $k: $r" | cut -c1-260
    [ -f "vo/$id.wav" ] || { echo "try $k: no take recorded (see the error above)"; continue; }
    cp "vo/$id.wav" "vo_orig/${id}_try$k.wav"
    [[ $r == OK* ]] && break
  done
done
