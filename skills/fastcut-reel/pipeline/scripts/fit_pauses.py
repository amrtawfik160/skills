# Shorten the pauses inside each voice line. Every inner pause (silencedetect -40 dB, 0.16 s or longer) is cut to CAP
# seconds, except the beats in lines.py's PAUSE_KEEP ({line id: {pause index: seconds}}), the deliberate beats before a
# punchline. Reads vo_raw/<id>.wav (the first run copies vo/ there), writes vo/<id>.wav and clears that line's cache.
# Run from the project folder: PY fit_pauses.py [CAP=0.22]
import os, re, subprocess, sys, shutil
import numpy as np, soundfile as sf

L = {}; exec(open("lines.py").read(), L)
CAP = float(sys.argv[1]) if len(sys.argv) > 1 else 0.22
KEEP = L.get("PAUSE_KEEP", {})
os.makedirs("vo_raw", exist_ok=True)
tot = 0
for lid, text, _ in L["LINES"]:
    raw = f"vo_raw/{lid}.wav"
    if not os.path.exists(raw):
        shutil.copy(f"vo/{lid}.wav", raw)
    y, sr = sf.read(raw)
    d = len(y) / sr
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", raw, "-af", "silencedetect=noise=-40dB:d=0.16", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", log)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    inner = [(s, e) for s, e in zip(st, en) if s > 0.05 and e < d - 0.05]
    tg = [CAP] * len(inner)
    for k, v in KEEP.get(lid, {}).items():
        if k < len(tg): tg[k] = v
    out, pos = [], 0
    for (a, b), t in zip(inner, tg):
        if b - a <= t: continue
        c0, c1 = int((a + t / 2) * sr), int((b - t / 2) * sr)
        out.append(y[pos:c0]); pos = c1
    out.append(y[pos:])
    z = np.concatenate(out)
    sf.write(f"vo/{lid}.wav", z, sr)
    for f in os.listdir("vo"):
        if f.startswith(f"{lid}_") or f == f"{lid}.json": os.remove(f"vo/{f}")
    tot += len(z) / sr
    print(lid, round(d, 2), "->", round(len(z) / sr, 2), "| pauses", " ".join(f"{e - s:.2f}>{t}" for (s, e), t in zip(inner, tg)))
print("voice total", round(tot, 1), "s raw; at SPEED", L.get("SPEED", 1.0), "about", round(tot / L.get("SPEED", 1.0), 1), "s")
