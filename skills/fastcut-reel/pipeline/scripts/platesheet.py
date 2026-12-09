# A contact sheet of a video at given times (default: the middle of every cut in cuts.json), each frame labelled.
# Run from the project folder: PY platesheet.py media/plate.mp4 tmp/plate.jpg [t ...]
import json, subprocess, sys, io
from PIL import Image, ImageDraw
v, out = sys.argv[1], sys.argv[2]
ts = [float(x) for x in sys.argv[3:]]
if not ts:
    K = json.load(open("cuts.json"))["K"]
    end = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v], capture_output=True, text=True).stdout)
    ts = [(K[i][1] + (K[i + 1][1] if i + 1 < len(K) else end)) / 2 for i in range(len(K))]
ims = []
for t in ts:
    b = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", v, "-frames:v", "1", "-vf", "scale=216:384", "-f", "image2pipe", "-c:v", "png", "-"], capture_output=True).stdout
    im = Image.open(io.BytesIO(b)).convert("RGB"); ImageDraw.Draw(im).text((4, 4), f"{t:.2f}", fill="yellow"); ims.append(im)
c = 10; r = (len(ims) + c - 1) // c
S = Image.new("RGB", (216 * c, 384 * r))
for i, im in enumerate(ims): S.paste(im, ((i % c) * 216, (i // c) * 384))
S.save(out, quality=82)
print(out, len(ims), "frames")
