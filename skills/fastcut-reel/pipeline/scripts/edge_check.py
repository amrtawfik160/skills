# The edge rule on real frames, before a render. A copy of the build with the caption, the video plate and every
# full-bleed layer (class "bleed": fades, dims) hidden is snapshotted 3 times in every cut of cuts.json. Lit pixels within
# 110 px of a side, above y 230 (the top 12 %) or below y 1440 (the caption and the app's buttons) are reported.
# Run from the project folder after build.sh: PY edge_check.py
import glob, json, os, re, shutil, subprocess
import numpy as np
from PIL import Image

LIT, SIDE, TOP, BOT = 45, 110, 230, 1440
K = json.load(open("cuts.json"))["K"]
total = float(re.search(r'data-duration="([\d.]+)"', open("build/index.html").read()).group(1))
cuts = [(n, t, K[i + 1][1] if i + 1 < len(K) else total) for i, (n, t) in enumerate(K)]
times = lambda t0, t1: (round(min(t0 + 0.3, (t0 + t1) / 2), 2), round((t0 + t1) / 2, 2), round(t1 - 0.06, 2))
shutil.rmtree("tmp/nobleed", ignore_errors=True); shutil.rmtree("tmp/edge", ignore_errors=True)
shutil.copytree("build", "tmp/nobleed", copy_function=os.link, ignore=shutil.ignore_patterns(".hyperframes"))
os.remove("tmp/nobleed/index.html")
s = open("build/index.html").read()
open("tmp/nobleed/index.html", "w").write(s.replace("</head>", "<style>#cap,.bleed,#plate{display:none !important}</style></head>", 1))
at = ",".join(f"{x:.2f}" for n, a, b in cuts for x in times(a, b))
subprocess.run(["npx", "--yes", os.environ.get("HYPERFRAMES", "hyperframes@0.9.13"), "snapshot", ".", "--at", at, "--no-end", "-o", "../edge"], cwd="tmp/nobleed", capture_output=True)
frames = {round(float(re.search(r"at-([\d.]+)s", f).group(1)), 2): f for f in glob.glob("tmp/edge/frame-*.png")}
bad = 0
for n, t0, t1 in cuts:
    out = []
    for t in times(t0, t1):
        f = frames.get(t)
        if not f:
            out.append(f"{t:.2f}: NO FRAME"); continue
        lit = np.asarray(Image.open(f).convert("L"), dtype=np.uint8) > LIT
        hits = [f"{name} {int(z.sum())}px" for name, z in (("left", lit[:, :SIDE]), ("right", lit[:, -SIDE:]), ("top", lit[:TOP]), ("bottom", lit[BOT:])) if z.sum() > 30]
        if hits: out.append(f"{t:.2f}: " + ", ".join(hits))
    bad += bool(out)
    print(("OK   " if not out else "FLAG ") + n.ljust(10), "; ".join(out))
shutil.rmtree("tmp/nobleed", ignore_errors=True); shutil.rmtree("tmp/edge", ignore_errors=True)
print("ALL CUTS CLEAN" if not bad else f"{bad} cut(s) flagged")
