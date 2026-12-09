# Transcribe the full mix of a render and compare it with the script, word for word.
# Run from the project folder: PY check_mix.py renders/draft.mp4
import os, sys, subprocess, difflib
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "check_vo.py")).read().split("if __name__")[0])
os.makedirs("tmp", exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", sys.argv[1], "-vn", "-ac", "2", "tmp/mix.wav"], check=True)
a, sr = sf.read("tmp/mix.wav"); a = a.mean(1)
os.remove("tmp/mix.wav")
x = resample_poly(a, 16000, sr).astype(np.float32)
segs, _ = WhisperModel("medium.en", device="cpu", compute_type="int8").transcribe(x, language="en", beam_size=5, initial_prompt=PROMPT)
A = norm(" ".join(s.text.strip() for s in segs)); B = norm(" ".join(L["SAY"].get(l[0], l[1]) for l in L["LINES"]))
print("MATCH" if A == B else "DIFF", len(A), "words heard,", len(B), "in the script")
for o, i, j, k, l in difflib.SequenceMatcher(None, A, B).get_opcodes():
    if o != "equal": print(o, " ".join(A[i:j]), "->", " ".join(B[k:l]))
