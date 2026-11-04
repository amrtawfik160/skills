#!/bin/bash
# Build, then render to renders/<name>.mp4 at 60 fps with loudness at -14 LUFS. Run from the project folder:
#   bash $SKILL/pipeline/scripts/render.sh [name=draft]      Q=draft for a fast look, default Q=delivery
# Keeps only the newest render; stops the render if free disk space falls under 2 GB.
set -uo pipefail
D="$(cd "$(dirname "$0")" && pwd)"
NAME="${1:-draft}"
Q="${Q:-delivery}"
bash "$D/build.sh" || exit $?
[ -f media/plate.mp4 ] || { echo "no media/plate.mp4: run plate.py first"; exit 2; }
rm -rf renders; mkdir -p renders tmp
(cd build && npx --yes "${HYPERFRAMES:-hyperframes@0.9.13}" render -o ../renders/raw.mp4 --fps 60 -q "$Q" --quiet > ../tmp/render.log 2>&1) &
P=$!
while kill -0 $P 2>/dev/null; do
  F=$(df --output=avail -BG . | tail -1 | tr -dc 0-9)
  if [ "$F" -lt 2 ]; then echo "LOW DISK ${F}G: stopping the render"; pkill -P $P; kill $P; exit 3; fi
  sleep 5
done
wait $P || { echo "render failed:"; tail -5 tmp/render.log; exit 1; }
ffmpeg -v error -y -i renders/raw.mp4 -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k \
  -af loudnorm=I=-14:TP=-1:LRA=11 -ar 48000 -movflags +faststart "renders/$NAME.mp4" && rm renders/raw.mp4
rm -rf build/.hyperframes/artifacts build/renders
echo "renders/$NAME.mp4 $(ffprobe -v error -show_entries format=duration -of csv=p=0 "renders/$NAME.mp4") s"
