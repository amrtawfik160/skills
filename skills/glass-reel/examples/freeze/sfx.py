"""Scene sounds for the FREEZE reel: quiet, physical, tied to visible events (C = cues from build/cues.txt)."""


def extra(add, X, C):
    c = lambda l, w="_start": C[l][w]
    # section changes: a soft whoosh just before each new section
    starts = [c(l) for l in ["L2", "L3", "L4", "L5", "L6", "L7", "L8", "L9", "L10", "L11", "L13", "L14", "L15", "L16"]]
    starts.append(c("L11", "bank") + 1.45)
    for t in starts:
        add(X.whoosh(0.45), t - 0.3, 0.35)
    # L1: notifications drop in, then the timer ticks up to 37:00
    for k in range(7):
        add(X.pop(), 0.12 + k * 0.14, 0.25, pan=(-0.3 if k % 2 else 0.3))
    t0, t1 = c("L1", "but") + 0.25, c("L1", "minutes") + 0.1
    n = 18
    for k in range(n):
        add(X.tick(2400, 0.02), t0 + (t1 - t0) * k / n, 0.35)
    add(X.ding(1046.5), c("L1", "later"), 0.3)
    # L2: the $6.3B count rises
    add(X.riser(1.0), c("L2", "about"), 0.35)
    add(X.impact(1.2), c("L2", "billion") + 0.2, 0.35)
    # L3: the clock runs; Tether and Circle hit the wallet, frost spreads
    add(X.riser(1.6), c("L3", "37") - 0.2, 0.25)
    for w in ["froze"]:
        add(X.impact(1.0), c("L3", w), 0.55)
        add(X.shimmer(1.4, 1568), c("L3", w) + 0.1, 0.5)
    add(X.impact(1.0), c("L3", "circle") + 0.3, 0.55)
    add(X.shimmer(1.4, 1760), c("L3", "circle") + 0.4, 0.5)
    # L4: the bar fills with frost
    add(X.riser(1.0), c("L4", "nearly"), 0.25)
    add(X.shimmer(1.2, 1318.5), c("L4", "frozen") - 0.1, 0.4)
    # L5: the freeze ring shatters on the Bitcoin coin
    add(X.glitch(0.3), c("L5", "freeze") + 0.05, 0.3)
    # L6: Bybit's count, then the thin frozen sliver
    add(X.riser(0.7), c("L6", "about"), 0.25)
    add(X.tick(3000, 0.03), c("L6", "under"), 0.5)
    add(X.shimmer(0.9, 1568), c("L6", "under") + 0.05, 0.35)
    # L7: the question, the coin, the two towers and their logos
    add(X.impact(0.8), c("L7", "what") - 0.05, 0.3)
    add(X.pop(), c("L7", "stablecoins") - 0.1, 0.4)
    add(X.whoosh(0.5, up=True), c("L7", "companies") - 0.2, 0.3)
    add(X.pop(), c("L7", "tether") - 0.05, 0.35)
    add(X.pop(), c("L7", "circle") - 0.05, 0.35)
    # L8: the lock snaps onto the coin
    add(X.clank(520), c("L8", "freeze") + 0.02, 0.6)
    add(X.shimmer(1.2, 1568), c("L8", "freeze") + 0.15, 0.45)
    # L9: 94 % fills
    add(X.riser(0.9), c("L9", "_start"), 0.3)
    add(X.ding(1318.5), c("L9", "_start") + 0.9, 0.3)
    # L10: Bitcoin and Ether roll past; the lock jolts
    add(X.tick(1800, 0.04), c("L10", "freeze"), 0.4)
    add(X.whoosh(0.7, up=False), c("L10", "bitcoin") - 0.2, 0.35)
    add(X.whoosh(0.7, up=False), c("L10", "ether") - 0.2, 0.35)
    add(X.impact(1.0), c("L10", "billions") - 0.05, 0.35)
    # L11: the coin frosts, the bank lands
    add(X.shimmer(1.2, 1568), c("L11", "frozen"), 0.45)
    add(X.stamp(), c("L11", "is") - 0.2, 0.3)
    # L12: the globe turns; North Korea pulses
    add(X.whoosh(1.2, up=True), c("L12", "two") - 0.6, 0.3)
    add(X.buzz(0.3), c("L12", "korea"), 0.25)
    # L13: the chart line draws; the dashed jump
    add(X.tick(2600, 0.03), c("L13", "2"), 0.4)
    add(X.riser(0.9), c("L13", "if"), 0.3)
    add(X.impact(1.0), c("L13", "three"), 0.35)
    # L14: UN emblem, 40 %
    add(X.pop(), c("L14", "un") - 0.1, 0.3)
    add(X.impact(1.2), c("L14", "40") - 0.1, 0.4)
    # L15: the lock on the stablecoin, the shattered ring on Bitcoin
    add(X.clank(520), c("L15", "freeze") + 0.02, 0.5)
    add(X.glitch(0.3), c("L15", "nobody") + 0.1, 0.3)
    # L16: FREEZE frosts over; the Follow tap
    add(X.shimmer(1.4, 1760), c("L16", "freeze") + 0.15, 0.5)
    add(X.pop(), c("L16", "report") - 0.1, 0.35)
    add(X.tick(2200, 0.05), c("L16", "follow"), 0.7)
    add(X.ding(1046.5), c("L16", "follow") + 0.1, 0.35)
