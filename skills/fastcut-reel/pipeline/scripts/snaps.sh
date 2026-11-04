#!/bin/bash
# Snapshot the build at given times into a labelled contact sheet, tmp/snap.jpg (8 per row), without rendering.
# Run from the project folder: bash $SKILL/pipeline/scripts/snaps.sh 0,1.5,5.9,12.3
set -euo pipefail
PY="${MER_PYTHON:-$HOME/.venvs/mer/bin/python}"
rm -rf tmp/snap; mkdir -p tmp
(cd build && npx --yes "${HYPERFRAMES:-hyperframes@0.9.13}" snapshot . --at "${1:?usage: snaps.sh t1,t2,...}" --no-end -o ../tmp/snap 2>&1 | tail -1 | cut -c1-160)
"$PY" - <<'Q'
import glob, re
from PIL import Image, ImageDraw
at = lambda f: float(re.search(r"at-([\d.]+)s", f).group(1))
fs = sorted(glob.glob("tmp/snap/frame-*.png"), key=at)
ims = []
for f in fs:
    im = Image.open(f).convert("RGB").resize((270, 480)); ImageDraw.Draw(im).text((4, 4), f"{at(f):.2f}", fill="yellow"); ims.append(im)
c = 8; r = (len(ims) + c - 1) // c
S = Image.new("RGB", (270 * c, 480 * r))
for i, im in enumerate(ims): S.paste(im, ((i % c) * 270, (i // c) * 480))
S.save("tmp/snap.jpg", quality=80)
print(len(ims), "frames in tmp/snap.jpg; full-size frames in tmp/snap/")
Q
