"""Build media/plate.mp4, the full-screen video layer of a fast-cut reel (1080x1920, 60 fps, no sound), cut on the word times.

usage (from the project folder, after a build has written build/cues.txt):  PY plate.py

The project's plate_spec.py says what plays when. It runs with these names already defined:
  c(line, word="_start", n=1)  time of the n-th spoken `word` in `line` (cue names as in build/cues.txt)
  q(t)                         t snapped to the 60 fps frame grid
  cut_table([(name, t), ...])  sets the cut table (snapped); afterwards T0[name] is a cut's start and nx(name) the next cut
  seg(t0, t1, **spec)          one plate segment; with no spec it is black (an HTML card shot draws over it)
  black(name)                  the cut `name` is black from its start to the next cut
  P(id)                        "media/px_<id>.mp4", a Pixabay clip fetched with media.py
  TOTAL                        the reel's length in seconds
A segment spec: src (clip path), ss (in-point in the clip, s), rate (speed, 1 = real time), ch (source crop height
in px; the crop keeps the frame's aspect), cx, cy (crop centre in source px), y0 (the picture starts this many px
down the frame, black above), dark (0-1), blur (px), still=True (a freeze frame of the clip at ss),
shake_at (s into the segment: a short decaying shake starts, for a punch-in hit).
EXPORT = {"NAME": value} in the spec adds named times to cuts.json and src/05_cuts.js (for example the freeze time).

Writes media/plate.mp4, cuts.json (the cut table for sfx.py and music.py) and src/05_cuts.js (the same table for the
HTML layer: cutTable() plus each EXPORT name). Clip audio is never used."""
import json
import os
import re
import subprocess
import sys

FPS, W, H = 60, 1080, 1920
L = {}
exec(open("lines.py").read(), L)
SP = L.get("SPEED", 1.0)
C = {}
for line in open("build/cues.txt"):
    p = line.split()
    C[p[0]] = {k: float(v) for k, v in (x.split("=") for x in p[1:]) if k}
TOTAL = float(re.search(r'data-duration="([\d.]+)"', open("build/index.html").read()).group(1))
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())   # same rule as make_reel.py: "70%" is cue "70"


def c(l, w="_start", n=1):
    if n == 1:
        if w not in C[l]:
            sys.exit(f"no cue {l}/{w}. {l} has: {' '.join(k for k in C[l] if not k.startswith('_'))}")
        return C[l][w]
    k = 0
    for x in json.load(open(f"vo/{l}.json"))["words"]:
        if norm(x["w"]) == w:
            k += 1
            if k == n:
                return round(C[l]["_start"] + x["s"] / SP, 3)
    sys.exit(f"no word {w} number {n} in {l}")


q = lambda t: round(t * FPS) / FPS
S, NS = [], {}


def cut_table(K):
    K = [(n, q(t)) for n, t in K]
    NS["K"], NS["T0"] = K, dict(K)
    return K


def nx(n):
    return ([t for m, t in NS["K"] if t > NS["T0"][n]] + [TOTAL])[0]


def seg(t0, t1, **k):
    S.append((t0, t1, k or None))


def black(n):
    seg(NS["T0"][n], nx(n))


NS.update(c=c, q=q, cut_table=cut_table, nx=nx, seg=seg, black=black, P=lambda i: f"media/px_{i}.mp4", TOTAL=TOTAL, EXPORT={})
exec(compile(open("plate_spec.py").read(), "plate_spec.py", "exec"), NS)
if "K" not in NS:
    sys.exit("plate_spec.py must call cut_table([...])")

os.makedirs("tmp/plate", exist_ok=True)
fr = lambda t: int(round(t * FPS))
enc = ["-c:v", "libx264", "-crf", "16", "-preset", "medium", "-pix_fmt", "yuv420p", "-r", str(FPS), "-an"]
parts = []
for i, (t0, t1, k) in enumerate(S):
    n = fr(t1) - fr(t0)
    if n <= 0:
        continue
    out = f"tmp/plate/s{i:03d}.mp4"
    if not k:
        cmd = ["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"color=black:s={W}x{H}:r={FPS}", "-frames:v", str(n)] + enc + [out]
    else:
        if not os.path.exists(k["src"]):
            sys.exit(f"segment {i}: {k['src']} is missing; fetch it with media.py pixabay-get")
        y0 = k.get("y0", 0)
        ah = H - y0
        ch = k["ch"]
        cw = round(ch * W / ah / 2) * 2
        ch = round(ch / 2) * 2
        cx, cy = k["cx"], k["cy"]
        x = f"max(0,min(iw-{cw},{cx}-{cw}/2))"
        y = f"max(0,min(ih-{ch},{cy}-{ch}/2))"
        if k.get("shake_at") is not None:
            sa = k["shake_at"]
            x = f"max(0,min(iw-{cw},{cx}-{cw}/2+if(gt(t,{sa}),30*sin(2*PI*21*t)*exp(-9*(t-{sa})),0)))"
            y = f"max(0,min(ih-{ch},{cy}-{ch}/2+if(gt(t,{sa}),24*cos(2*PI*17*t)*exp(-9*(t-{sa})),0)))"
        rate = k.get("rate", 1.0)
        f = [] if k.get("still") else [f"setpts=(PTS-STARTPTS)/{rate}"]
        f += [f"fps={FPS}", f"crop={cw}:{ch}:'{x}':'{y}'", f"scale={W}:{ah}:flags=lanczos",
              "eq=contrast=1.06:saturation=0.9:brightness=-0.01,vignette=PI/5"]
        if k.get("blur"):
            f.append(f"boxblur={k['blur']}:2")
        if k.get("dark"):
            f.append(f"eq=brightness={-k['dark'] * 0.35}:saturation={1 - k['dark'] * 0.4}")
        if y0:
            f.append(f"pad={W}:{H}:0:{y0}:black")
        f.append("format=yuv420p")
        if k.get("still"):
            png = f"tmp/plate/still{i}.png"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{k['ss']:.3f}", "-i", k["src"], "-frames:v", "1", "-f", "image2", "-c:v", "png", png], check=True)
            cmd = ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-r", str(FPS), "-i", png, "-vf", ",".join(f[1:]), "-frames:v", str(n)] + enc + [out]
        else:
            need = (t1 - t0) * rate + 0.5
            cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{k['ss']:.3f}", "-t", f"{need:.3f}", "-i", k["src"], "-vf", ",".join(f), "-frames:v", str(n)] + enc + [out]
    subprocess.run(cmd, check=True)
    got = int(subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", out],
                             capture_output=True, text=True).stdout.strip())
    if got != n:
        sys.exit(f"segment {i}: {got} frames, wanted {n} (the clip is too short after its in-point ss)")
    parts.append(out)
    print(f"s{i:03d} {t0:6.3f}-{t1:6.3f} {n:4d} fr  {os.path.basename(k['src']) if k else 'black'}")
open("tmp/plate/list.txt", "w").write("".join(f"file '{os.path.abspath(p)}'\n" for p in parts))
os.makedirs("media", exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", "tmp/plate/list.txt", "-c", "copy", "media/plate.mp4"], check=True)
for p in os.listdir("tmp/plate"):
    os.remove(os.path.join("tmp/plate", p))
os.rmdir("tmp/plate")
d = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", "media/plate.mp4"], capture_output=True, text=True).stdout
K, EX = NS["K"], NS.get("EXPORT", {})
print("plate", d.strip(), "s, reel", TOTAL, "s,", len(K), "cuts")
json.dump({"K": K, **EX}, open("cuts.json", "w"))
os.makedirs("src", exist_ok=True)
with open("src/05_cuts.js", "w") as f:
    f.write("// written by plate.py from plate_spec.py: the cut table [name, time] shared with the video plate\n")
    for name, v in EX.items():
        f.write(f"const {name} = {json.dumps(v)};\n")
    f.write("function cutTable() {\n  return " + json.dumps(K) + ";\n}\n")
