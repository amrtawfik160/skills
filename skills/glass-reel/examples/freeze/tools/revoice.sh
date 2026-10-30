#!/bin/bash
# usage: tools/revoice.sh L10 [L16 ...]  -- re-voice lines until the independent transcript matches (max 3 rounds each)
# Needs OPENAI_API_KEY in the environment, or ENV_FILE pointing at a dotenv file that holds it.
cd "$(dirname "$0")/.."
[ -n "$ENV_FILE" ] && { set -a; . "$ENV_FILE"; set +a; }
PY="${MER_PYTHON:-$HOME/.venvs/mer/bin/python}"
MAKE="${MAKE_REEL:?set MAKE_REEL to <skill>/pipeline/scripts/make_reel.py}"
mkdir -p vo_orig
for id in "$@"; do
  for k in 1 2 3; do
    rm -f vo/$id.wav vo/$id.json vo/${id}_t.wav vo/${id}_f*.wav
    "$PY" "$MAKE" . --tts-only 2>&1 | grep -v "^$"
    r=$("$PY" tools/check_vo.py $id 2>&1 | grep -E "^(OK|DIFF)")
    echo "try $k: $r"; cp vo/$id.wav vo_orig/${id}_try$k.wav
    [[ $r == OK* ]] && break
  done
done
