#!/usr/bin/env bash
# One-time setup: checks the tools, puts KaTeX and a font in ~/.cache/explainer-reel (the page template loads them),
# makes a Python venv at ~/.venvs/mer with the audio, transcription and image packages, and fetches HyperFrames' Chrome.
# Set MER_PYTHON to use a Python you already have; it must import the packages below.
# The scripts run HyperFrames 0.9.13 (the version this skill was tested with); set HYPERFRAMES=hyperframes@<version> to change it.
set -euo pipefail
for t in node npm npx ffmpeg ffprobe python3 curl; do command -v "$t" >/dev/null || { echo "missing: $t"; exit 1; }; done
CACHE="$HOME/.cache/explainer-reel"
mkdir -p "$CACHE"
if [ ! -d "$CACHE/node_modules/katex" ]; then (cd "$CACHE" && npm init -y >/dev/null && npm i -s katex@0.16.11 >/dev/null); fi
[ -f "$CACHE/PlusJakartaSans.ttf" ] || curl -sfL -o "$CACHE/PlusJakartaSans.ttf" "https://github.com/google/fonts/raw/main/ofl/plusjakartasans/PlusJakartaSans%5Bwght%5D.ttf"
PY="${MER_PYTHON:-$HOME/.venvs/mer/bin/python}"
if ! "$PY" -c "import numpy, scipy, soundfile, faster_whisper, PIL" 2>/dev/null; then
  [ -n "${MER_PYTHON:-}" ] && { echo "MER_PYTHON=$MER_PYTHON cannot import numpy, scipy, soundfile, faster_whisper and PIL; install them or unset MER_PYTHON"; exit 1; }
  [ -x "$HOME/.venvs/mer/bin/python" ] || python3 -m venv "$HOME/.venvs/mer"
  PY="$HOME/.venvs/mer/bin/python"
  "$PY" -m pip install -q numpy scipy soundfile faster-whisper pillow
fi
npx --yes "${HYPERFRAMES:-hyperframes@0.9.13}" browser ensure >/dev/null
echo "ready. python: $PY | hyperframes $(npx --yes "${HYPERFRAMES:-hyperframes@0.9.13}" --version 2>/dev/null | tail -1)"
