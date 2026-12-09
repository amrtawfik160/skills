# Transcribe each voice line with faster-whisper medium.en and compare it word for word with the script (SAY text when set).
# No name hints are given, so a misread name shows up. Run from the project folder: PY check_vo.py [vo_dir/] [line ids...]
import os, sys, re, soundfile as sf, numpy as np
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
L = {}; exec(open("lines.py").read(), L)
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def say(n):
    n = int(n)
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " " + say(n % 100))
    return say(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + say(n % 1000))
def norm(s):
    s = s.lower().replace("%", " percent")
    s = re.sub(r"(^|[\s(])-(\d)", r"\1minus \2", s).replace("-", " ")
    s = re.sub(r"\$([\d,]+) (billion|million)", r"\1 \2 dollars", s)
    s = re.sub(r"\$([\d,]+)", r"\1 dollars", s)
    s = re.sub(r"\b(20[1-9]\d)\b", lambda m: "twenty " + say(m.group(1)[2:]), s)
    s = re.sub(r"\b(1[1-9])(\d\d)\b", lambda m: say(m.group(1)) + " " + say(m.group(2)), s)
    s = re.sub(r"(\d)\s?a\.?\s?m\b\.?", r"\1 a m", s)
    s = re.sub(r"\ba\.m\.?", "a m", s)
    s = re.sub(r"(\d),(\d{3})", r"\1\2", s)
    s = re.sub(r"\.(?=[a-z])", " dot ", s)
    out = []
    for w in re.sub(r"[^a-z0-9 ]", " ", s).split():
        out += (say(w) if w.isdigit() else w).split()
    s = " " + " ".join(out) + " "
    for a, b in [(" a i ", " ai "), (" a hundred ", " hundred "), (" one hundred ", " hundred "), (" o k ", " okay "), (" ok ", " okay "), (" chat gpt ", " chatgpt "), (" co pilot ", " copilot "), (" co worker ", " coworker "), (" chat g p t ", " chatgpt ")]:
        s = s.replace(a, b)
    return s.split()
PROMPT = "Numbers are written out in words, like twenty twenty-one, forty-two, and three thousand."
if __name__ == "__main__":
    m = WhisperModel("medium.en", device="cpu", compute_type="int8")
    src = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1].endswith("/") else "vo/"
    ids = [a for a in sys.argv[1:] if not a.endswith("/")] or [l[0] for l in L["LINES"]]
    for lid, text, _ in L["LINES"]:
        if lid not in ids: continue
        if not os.path.exists(f"{src}{lid}.wav"):
            print("DIFF", lid, "MISSING: no voice file", flush=True); continue
        a, sr = sf.read(f"{src}{lid}.wav")
        if a.ndim > 1: a = a.mean(1)
        x = resample_poly(a, 16000, sr).astype(np.float32)
        segs, _ = m.transcribe(x, language="en", beam_size=5, initial_prompt=PROMPT)
        t = " ".join(s.text.strip() for s in segs)
        ok = norm(t) == norm(L["SAY"].get(lid, text))
        print(("OK  " if ok else "DIFF"), lid, round(len(a)/sr, 2), "|", t, flush=True)
