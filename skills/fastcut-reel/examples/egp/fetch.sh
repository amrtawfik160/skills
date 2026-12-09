#!/bin/bash
# Get what the EGP example needs and this repository does not ship. Run from examples/egp: bash fetch.sh
#   1. the fonts: a copy of the repo's assets/fonts in assets/fonts
#   2. the 16 Pixabay clips listed in media/USED.tsv, by id, with your own PIXABAY_API_KEY (about 300 MB)
#   3. the Safi card and icon from safimoney.com (the product the reel shows in L10), into assets/img/
# Step 3 installs puppeteer-core into ~/.cache/fastcut-reel/node on first use and drives HyperFrames' own Chrome.
set -euo pipefail
cd "$(dirname "$0")"
SKILL="${FASTCUT_SKILL:-$(cd ../.. && pwd)}"
PY="${MER_PYTHON:-$HOME/.venvs/mer/bin/python}"

mkdir -p assets/fonts assets/img media
cp "$SKILL"/assets/fonts/* assets/fonts/

"$PY" "$SKILL/pipeline/scripts/media.py" fetch-used media/USED.tsv

NODE_DIR="$HOME/.cache/fastcut-reel/node"
if [ ! -d "$NODE_DIR/node_modules/puppeteer-core" ]; then
  mkdir -p "$NODE_DIR" && (cd "$NODE_DIR" && npm init -y >/dev/null && npm i -s puppeteer-core@24 >/dev/null)
fi
CHROME="$(npx --yes "${HYPERFRAMES:-hyperframes@0.9.13}" browser path 2>/dev/null | tail -1)"
node tools/capture_safi.mjs . "$CHROME" "$NODE_DIR"
for k in usd egp; do   # crop the card's footnote (its demo rate clashes with the rate the voice says)
  ffmpeg -v error -y -i "assets/img/fx_${k}_full.png" -vf "crop=iw:965:0:0" "assets/img/fx_${k}.png" && rm "assets/img/fx_${k}_full.png"
  printf 'assets/img/fx_%s.png\thttps://safimoney.com\tthe product owner'"'"'s own site (captured by tools/capture_safi.mjs)\n' "$k" >> media/LOG.tsv
done
printf 'assets/img/safi_icon.png\thttps://safimoney.com/apple-touch-icon.png\tthe product owner'"'"'s own app icon\n' >> media/LOG.tsv
awk '!seen[$0]++' media/LOG.tsv > media/LOG.tmp && mv media/LOG.tmp media/LOG.tsv   # a re-run adds no duplicate lines
ls -la assets/img
