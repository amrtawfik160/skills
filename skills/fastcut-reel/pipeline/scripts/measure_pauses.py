# Per voice take: raw length, inner silences, the length once inner pauses shrink to TARGET, and words a minute at
# lines.py's SPEED. Use it to choose SPEED and the pause cap before fit_pauses.py.
# Run from the project folder: PY measure_pauses.py vo/ [TARGET=0.26]
import sys, re, subprocess
import soundfile as sf
L = {}; exec(open("lines.py").read(), L)
src = sys.argv[1] if len(sys.argv) > 1 else "vo/"
tgt = float(sys.argv[2]) if len(sys.argv) > 2 else 0.26
SP = L.get("SPEED", 1.0)
tot = totr = words = 0
for lid, text, _ in L["LINES"]:
    f = f"{src}{lid}.wav"; a, sr = sf.read(f); d = len(a) / sr
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "silencedetect=noise=-38dB:d=0.16", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", log)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
    head = en[0] if st and en and st[0] <= 0.02 else 0
    tail = d - st[-1] if st and len(st) > len(en) else 0
    inner = [(s, e) for s, e in zip(st, en) if s > 0.02 and e < d - 0.03]
    tight = d - head - tail - sum(max(0, e - s - tgt) for s, e in inner)
    tot += tight; totr += d; w = len(L.get("SAY", {}).get(lid, text).split()); words += w   # spoken words: SAY spells numbers out
    print(f"{lid:4} raw {d:6.2f} edges {head + tail:4.2f} tight {tight:6.2f} wpm@{SP} {w / (tight / SP) * 60:5.0f} | pauses", " ".join(f"{e - s:.2f}" for s, e in inner))
print("raw", round(totr, 1), "s | tight", round(tot, 1), "s | tight at SPEED", round(tot / SP, 1), "s |", round(words / (tot / SP) * 60), "words a minute")
