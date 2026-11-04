"""The beat bed: a hard cut to silence on the freeze frame (to L2), and on "you got poorer" (to L10)."""
import json, os
import numpy as np


def music(N, SR, C, TOTAL, X):
    m = np.zeros((N, 2))
    chords = [[146.83, 220.0, 277.18, 329.63], [123.47, 185.0, 246.94, 293.66], [110.0, 164.81, 220.0, 277.18], [130.81, 196.0, 246.94, 329.63]]
    for b in range(int(TOTAL / 4.0) + 1):
        ch = chords[b % 4]
        X.add(m, X.pad(ch, 5.2) * 2.2, b * 4.0, 1.0)
        X.add(m, X.sub(ch[0] / 2, 4.0) * 0.12, b * 4.0, 1.0)
        for k in range(8):
            X.add(m, X.pluck(ch[(k * 2 + b) % 4] * 4, 0.5) * 1.0, b * 4.0 + k * 0.5, 1.0, pan=0.35 if k % 2 else -0.35)
    for k in range(int(TOTAL * 2)):
        bt = k * 0.5
        X.add(m, X.kick() * 0.4, bt, 1.0)
        if k % 2 == 1:
            X.add(m, X.clap() * 0.55, bt, 1.0)
        X.add(m, X.hat() * 1.1, bt + 0.25, 1.0, pan=0.2)
        X.add(m, X.hat() * 0.6, bt, 1.0, pan=-0.2)
    x = np.arange(N) / SR
    m *= (np.clip(x / 0.3, 0, 1) * np.clip((TOTAL - x) / 1.0, 0, 1))[:, None]
    def cut(a, b):                                    # silence from a to b, with 8 ms edges so nothing clicks
        i, j, e = int(a * SR), int(b * SR), int(0.008 * SR)
        m[i:j] = 0
        m[max(0, i - e):i] *= np.linspace(1, 0, i - max(0, i - e))[:, None]
        if j < N: m[j:j + e] *= np.linspace(0, 1, min(e, N - j))[:, None]
    if os.path.exists("cuts.json"):                    # written by plate.py
        FR = json.load(open("cuts.json"))["FREEZE"]
        cut(FR, C["L2"]["_start"] - 0.02)              # the record-scratch stop
    cut(C["L9"]["you"] - 0.08, C["L10"]["_start"] - 0.05)   # "you got poorer": silence
    def dip(a, b, g, e=0.06):                         # a soft dip so a word's consonants stay clear
        i, j, k = int(a * SR), int(b * SR), int(e * SR)
        env = np.ones(N); env[i:j] = g
        env[max(0, i - k):i] = np.linspace(1, g, i - max(0, i - k)); env[j:j + k] = np.linspace(g, 1, len(env[j:j + k]))
        m[:] *= env[:, None]
    dip(C["L11"]["_start"] - 0.08, C["L11"]["and"], 0.3)  # "Save this" read as "Say this" under the beat
    return m
