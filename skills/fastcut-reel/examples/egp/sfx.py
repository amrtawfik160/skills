"""Sounds for the EGP reel: a hit on every drop of the dollar meter, a record scratch on the freeze, stamps, a tap, a click.
Every sound is synthesised here or in pipeline/scripts/sfxlib.py (X); none is downloaded. Cut times come from cuts.json
(written by plate.py); before the first plate.py run there is none, and the scene sounds are skipped."""
import json, os
import numpy as np

L = {}
exec(open("lines.py").read(), L)


def scratch(X, sec=0.32):
    # a record-scratch-like stop: a gritty tone swept down then back up, with noise, cut hard
    n = int(sec * X.SR); t = np.arange(n) / X.SR
    f = np.where(t < 0.2, 900 * np.exp(-t * 9) + 140, 140 + (t - 0.2) * 5200)
    ph = 2 * np.pi * np.cumsum(f) / X.SR
    saw = 2 * (ph / (2 * np.pi) % 1) - 1
    nz = X.bp(X.noise(sec)[:n], 600, 5000)
    a = np.minimum(1, t / 0.005) * np.where(t > sec - 0.02, (sec - t) / 0.02, 1)
    return (0.5 * saw + 0.6 * nz * (0.5 + 0.5 * np.sin(2 * np.pi * 31 * t))) * a * 0.8


def knock(X):
    n = int(0.25 * X.SR); t = np.arange(n) / X.SR
    thump = np.sin(2 * np.pi * (140 + 60 * np.exp(-t * 40)) * t) * np.exp(-t * 22)
    click = X.bp(X.noise(0.25)[:n], 1500, 4500) * np.exp(-t * 90)
    return thump * 0.9 + click * 0.7


def hit(X, sec=0.7):
    # a punchy impact a phone speaker can play: a bright snap, a mid-range body thump, a short low tail
    n = int(sec * X.SR); t = np.arange(n) / X.SR
    snap = X.bp(X.noise(sec)[:n], 1800, 7000) * np.exp(-t * 45) * 1.6
    clap = X.bp(X.noise(sec)[:n], 1000, 4000) * (np.exp(-t * 35) + 0.6 * np.exp(-np.maximum(t - 0.012, 0) * 40) * (t > 0.012)) * 1.2
    body = np.sin(2 * np.pi * (320 * np.exp(-t * 18) + 110) * t) * np.exp(-t * 12) * 0.9
    crack = X.bp(X.noise(sec)[:n], 300, 1400) * np.exp(-t * 25) * 0.8
    low = np.sin(2 * np.pi * 55 * t) * np.exp(-t * 7) * 0.35
    return np.tanh((snap + clap + body + crack + low) * 1.6) * 0.9


def word(C, l, w, n=1):
    if n == 1:
        return C[l][w]
    import re
    k = 0
    for x in json.load(open(f"vo/{l}.json"))["words"]:
        if re.sub(r"[^a-z0-9]", "", x["w"].lower()) == re.sub(r"[^a-z0-9]", "", w):   # same rule as make_reel.py
            k += 1
            if k == n:
                return C[l]["_start"] + x["s"] / L["SPEED"]
    raise KeyError(f"{l}/{w}/{n}")


def extra(add, X, C):
    # few sounds, each on a picture beat; the voice always wins on a phone speaker
    if not os.path.exists("cuts.json"):
        print("WARNING sfx.py: no cuts.json yet (run plate.py); scene sounds skipped")
        return
    c = lambda l, w="_start", n=1: word(C, l, w, n)
    CJ = json.load(open("cuts.json"))
    K, FR = dict(CJ["K"]), CJ["FREEZE"]
    add(knock(X), c("L1", "2022") - 0.03, 0.4)                                   # the 2022 stamp
    add(hit(X, 0.6), c("L1", "70") - 0.02, 0.4)                                  # 70%
    add(scratch(X, 0.3), FR - 0.01, 0.55)                                       # the freeze frame
    add(X.pop(), c("L2", "bank") - 0.05, 0.25)
    add(X.hp(X.whoosh(0.3, up=False), 700), K["coin"] - 0.12, 0.25)
    add(X.tick(1500, 0.06), K["coin"] + 0.25, 0.25)
    add(X.hp(X.whoosh(0.35, up=True), 900), K["rate1"] - 0.2, 0.25)
    add(knock(X), c("L3", "15") - 0.03, 0.3)
    add(hit(X, 0.5), c("L4", "devalued") + 0.08, 0.32)                          # the meter drops
    add(hit(X, 0.5), c("L4", "again") + 0.03, 0.32)
    add(knock(X), c("L4", "2024") - 0.03, 0.25)
    add(X.hp(X.whoosh(0.3, up=True), 900), c("L4", "float") - 0.22, 0.35)       # the line shoots up
    add(hit(X, 0.55), c("L4", "float") + 0.1, 0.36)
    add(hit(X, 0.4), c("L4", "50") - 0.02, 0.22)                                # the jaw drop
    add(knock(X), c("L5", "55") - 0.03, 0.3)
    add(X.pop(), c("L5", "6") - 0.04, 0.25)
    for k in range(9):                                                          # the meter counts down
        add(X.tick(2600 - k * 120, 0.03), K["react"] + 0.1 + k * 0.13, 0.12)
    add(hit(X, 0.6), c("L5", "800") - 0.03, 0.4)
    add(hit(X, 0.6), c("L6", "38") - 0.02, 0.38)
    add(hit(X, 0.5), c("L7", "shrank") + 0.0, 0.36)                             # the hammer on the piggy bank
    add(X.pop(), c("L7", "twice") - 0.03, 0.25)
    add(knock(X), K["habit"] + 0.04, 0.3)
    add(X.stamp(), c("L8", "one", 2) - 0.03, 0.4)
    add(X.pop(), c("L9", "up") - 0.04, 0.2)
    add(X.pop(), c("L9", "down") - 0.04, 0.2)
    add(hit(X, 0.55), K["poorer"] + 0.04, 0.36)
    add(X.pop(), K["safi"] + 0.02, 0.2)
    add(X.tick(2200, 0.04), c("L10", "pounds") - 0.02, 0.35)                   # the tap on EGP
    add(knock(X), c("L10", "one") - 0.03, 0.22)
    add(X.stamp(), c("L11", "pounds") - 0.03, 0.3)
    add(X.tick(2200, 0.05), c("L11", "follow") + 0.12, 0.45)                   # the Follow click
    add(X.shimmer(1.0, 1046.5), c("L11", "follow") + 0.2, 0.25)
