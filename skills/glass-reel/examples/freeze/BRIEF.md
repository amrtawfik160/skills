# FREEZE reel: builder brief (30 Oct 2026)

You build a ~89 s vertical reel (1080x1920, 60 fps) in a NEW look copied from a reference reel. The user approved the script and said "go do it".

## Inputs
- Approved script: `script.md`, lines L1-L16. Say every word exactly. Spoken word count 278.
- Facts, sources, photo and logo URLs: `research.md`.
- Reference reel (the look to copy, not its words): `ref/ref.mp4` (130 s, by 0x100x). Frame sheets at 1 fps: `ref/f/sheet_01..03.png`. Its transcript: `ref/tr.json`. Pull more frames from the mp4 with ffmpeg whenever you need a closer look.

## Pipeline
Use the explainer-reel pipeline: read `explainer-reel/SKILL.md` and `scripts/make_reel.py`. Copy the settings block of the sketch-reel iceberg example's `lines.py` (MODEL gpt-audio-1.5, VOICE cedar, SPEED <= 1.15, GAP 0.12, HOLD 1.0, LEAD_IN 0, MUSIC "beat" with its gain/duck values, CAPTIONS True, voice starts at 0.0 s). Also follow `sketch-reel/SKILL.md` steps 4 and 6 (voice re-tries until each transcript is word for word; independent review every render by a NEWLY spawned reviewer subagent each round; check 8 frames yourself). Ignore the sketch look itself (rough.js, Excalifont): this reel is not hand-drawn.
- OpenAI key: load at runtime from the key file the user names. Never print it.
- Project dir: this folder. Final length 85-89.5 s, never over 89.5 s (Facebook Reels limit). To fit: pauses inside lines about 0.26 s, gaps 0.12 s, end hold about 1 s.
- Voice notes: describe pronunciation in words, never respell. Binance: first syllable like the word "buy", second like the end of "finance". Bybit: the word "buy" then the word "bit". Tether rhymes with weather. Circle as the shape. Say the tense in each line note. Tone: a sharp, curious tech-finance explainer, confident, like the reference narrator; not an announcer.

## The look (from the reference)
- Calm premium motion design. Mostly monochrome: soft light grey (#e4e4e4 to #d6d6d6 gradients) and near-black (#0b0b0b) backgrounds that switch per section. Soft vignettes and gentle radial glows.
- One accent per brand: Binance gold #F0B90B, Tether green #26A17B, Circle/USDC blue #2775CA, Bitcoin orange #F7931A, Ether grey-violet #627EEA, hacker/alarm red. "Frozen" = an icy white-cyan frost (#cfe9f5 to white) with a crystalline sheen.
- Glossy 3D-looking objects: chrome/glass extruded blocks, coins with thickness, buildings, a wallet block. Build them with CSS 3D (preserve-3d, gradient faces, soft contact shadows) first; use three.js only if CSS cannot get there and it renders deterministically.
- Captions: ONE small word at the top centre (about y=190 at 1080 wide, ~34 px, clean sans like Montserrat/Inter Medium), showing the word being spoken, exactly like the reference. Not the big bottom captions.
- Headlines: big tall condensed bold type (Anton or Bebas Neue, OFL fonts, fetch the woff2), sometimes with a chrome gradient fill, for key numbers and words ($6.3B, 37:00, 44%, 94%, 40%, FROZEN).
- Sentence cards: some lines show the sentence itself in small clean sans, words fading in one by one (reference: "Wall Street called it a gimmick").
- Real logos (Binance, Tether, Circle/USDC, Bybit, Bitcoin, Ether, UN emblem) and the real photo card of Richard Teng if a beat needs a person (name + title under it, like the Larry Fink card). Credit lines from research.md go in the post caption, not on screen. No news footage (copyright risk).
- Thin line charts with a glowing end dot; a dotted globe for the North Korea beat.
- Motion: slow camera push-ins, objects that settle with soft easing, glows that pulse on the key word. Something moves in every frame. The hook frame shows the result already happening (motion from frame one).
- Phone-safe: keep key content inside the explainer-reel SAFE frame; nothing important in the bottom 20 % (Instagram UI).

## Beats (visual per line; time each beat to its word cue)
1. Dark. A wall of blurred news headlines/notifications about the Binance hack, the word "everyone" lands; on "but nobody" they dim and a chrome "37:00" timer starts.
2. Light grey. Binance logo card; "$6.3B" in big condensed type counting up; small label "biggest crypto theft on record".
3. A glass wallet block marked "hacker wallet". A clock at 37 min: Tether logo hits it, frost spreads over its Tether part. At 40 min: Circle logo, more frost.
4. A bar fills to about 44 % and turns icy; label "nearly half".
5. Black. A Bitcoin coin; sentence card "crypto was built so nobody could freeze your money".
6. Bybit logo card; "$1.5B" and a thin sliver labelled "3.8 % frozen".
7. A stablecoin (a dollar coin) with company buildings behind it (Tether, Circle logos on them); text "stablecoins = crypto dollars".
8. A lock snaps onto the coin inside a hacker wallet.
9. Big "94 %" with "of everything frozen was stablecoins".
10. Bitcoin and Ether coins slide past the lock, untouched; "still with the hackers: billions".
11. Split: a classic bank column building next to the stablecoin; "works like a bank".
12. Dotted globe turns to North Korea; text "2 tracking firms: high confidence" and a small "not confirmed by any government".
13. Line chart: 2025 "about $2B" bar/point, then this hack about 3x taller, labelled "if this was them".
14. UN emblem, "40 %" big, "of weapons of mass destruction programs (UN monitors, 2024)".
15. Two coins side by side: "a company can freeze" vs "nobody can freeze".
16. End card like the reference: light grey, round profile avatar with the account name, Follow button pressed; "Comment FREEZE" big.

## Phase 1 (do this, then STOP and report)
1. Set up the project, fonts, logos (download into `assets/`, check each renders), lines.py with the script.
2. Voice all lines, retry until word for word, measure the total length (must fit 85-89.5 s; fix with gaps first).
3. Render 3 still style frames at full size from real scene code: beat 1 (hook, at about 1.5 s), beat 3 (the freeze), beat 11 (works like a bank). Save them as `<outputs>/freeze_style_1.png`, `_2.png`, `_3.png`.
4. Report: the voice length, any line that needed re-tries, the 3 PNG paths, and anything unsure. Then stop.

## Phase 2 (only when told to continue)
Build every beat, sfx.py, render, run the checks and a fresh reviewer each round, fix, and deliver `<outputs>/freeze_v1.mp4` and `freeze_v1_cover.png` (the cover = the first frame where the hook's idea is visible).
