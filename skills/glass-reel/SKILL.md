---
name: glass-reel
description: Make a vertical 9:16 news-explainer reel in the glass style - soft light-grey and near-black sections that wipe, glossy CSS-3D chrome and glass objects, frost, tall condensed headline numbers, one small spoken word as the top caption, sentence cards that fade in word by word, real logos, thin glowing line charts, a dotted globe, about 85-89.5 s. Use when the user asks for the glass style, a reel like the FREEZE or Binance reel, the 0x100x look, a finance, crypto or tech-news reel, or to fix such a reel.
---

# Glass reel

A 1080×1920, 60 fps news explainer in calm, premium motion design, modelled on a reel by 0x100x (a finance creator) and first built as the FREEZE reel (the Binance hack, 88.4 s, Oct 2026). Everything it needs is in this folder: `pipeline/` handles voice, timing, captions, music, build and checks; this skill adds the news arc, the look, the motion rules and the review checks.

[`examples/freeze/`](examples/freeze/) is the reference build: `src/head.js` is the runtime (fonts, the one-word caption, `section()` with the light/dark wipe, `box3`/`cyl3`/`coin3`, frost, `sheen`, `sentence`), `src/beats_a.js` and `src/beats_b.js` hold one function per line, `src/main.js` calls them in order, and `build_scenes.sh` joins them into `scenes.js`. [`reference/look.png`](reference/look.png) shows 8 frames of it.

Read each reference before the step that needs it:
- [`reference/script.md`](reference/script.md), [`reference/story.md`](reference/story.md) and [`reference/writing.md`](reference/writing.md) before the script: the hook, the news arc, the claims rules for fresh news, the writing rules, the voice.
- [`reference/look.md`](reference/look.md) and [`reference/motion.md`](reference/motion.md) before writing scenes: the palette, the objects, the type, the sections and wipes, the timing rules, the defects four review rounds already found, and the review checks.
- [`reference/pipeline.md`](reference/pipeline.md) before step 3: setup, every command, the scene contract.

## Steps

1. **Research.** Read the newest primary and wire sources on the story, then find the angle nobody covers (FREEZE: everyone covered the hack; the angle was the freeze 37 minutes later). When the user names a reference reel, download it (`uvx yt-dlp`), transcribe it, and match its style, not its script. Done when `research.md` holds 10+ ranked facts, each with a quote, a source, a date, a second source and a self-reported flag; a "warnings before you script" list (figures that differ by source, claims nobody has confirmed); and a licensed photo or real logo for every person and brand the script names, with its licence and credit line.

2. **Script** → `script.md` and `lines.py`, written with [`reference/script.md`](reference/script.md) and [`reference/story.md`](reference/story.md). Formulas stay `""`. Run an editorial pass in a fresh-context subagent, briefed with the "Natural first" rules in [`reference/writing.md`](reference/writing.md). Show the user 3 hooks (A-C with your pick) and the table: line, voice, visual, the fact number behind each claim. Done when the user approves.

3. **Project.** Make `<proj>/`, copy `assets/fonts/` to `<proj>/assets/fonts/` and `assets/land_dots.json` to `<proj>/assets/`, and put the brand logos in `<proj>/assets/logos/` (logos are not bundled; `THIRD_PARTY.md` lists where FREEZE's came from). Copy `examples/freeze/src/head.js`, `src/main.js` and `build_scenes.sh`, and the settings block of `examples/freeze/lines.py`. Done when `make_reel.py` builds with a one-section stub scene and a frame shows the section background, the top caption word and a headline in Anton.

4. **Voice and timing**, by [`reference/pipeline.md`](reference/pipeline.md) (Voice, Timing) and the voice rules in [`reference/story.md`](reference/story.md). `examples/freeze/tools/revoice.sh` re-voices a line up to 3 times until `tools/check_vo.py` passes it. Done when every line transcribes word for word at `SPEED` ≤ 1.15 and the voice fits 85-89.5 s, never over 89.5 s (Facebook Reels refuse anything over 90 s). To fit, tighten pauses inside lines to about 0.26 s (`pipeline/scripts/tighten.py`), gaps to 0.12 s and the end hold to about 1 s before cutting words.

5. **Style frames.** Render 3 stills at full size from real scene code: the hook, the main mechanism beat, and the twist. Show them to the user before building the rest. Done when the user approves the look.

6. **Scenes** → one `beatN(cue, t0, t1)` per line in `src/beats_*.js`, each opening with `section(t0, t1, bg)`, plus `sfx.py`. Reuse the props in `examples/freeze/src/beats_b.js` (`headline`, `countUp`, `label`, `logoCoin`, `dollarCoin`, `frostCoin`, `stage3`, `padlock`/`lockOn`, `failedFreeze`, `glassCard`) and the beat that matches yours (a news wall in `beat1`, a glass container in `beat3`, a bank in `beat11`, a globe in `beat12`, a chart in `beat13`, the end card in `beat16`). Follow [`reference/look.md`](reference/look.md) and [`reference/motion.md`](reference/motion.md). Done when every beat in the approved table exists and fires on its word, and every cue in `sfx.py` exists in `build/cues.txt`.

7. **Build, review, render, deliver**, by [`reference/pipeline.md`](reference/pipeline.md) (Build and check, Render) and the review checks in [`reference/motion.md`](reference/motion.md), including a newly spawned reviewer subagent on every render. The cover is the first frame where the hook's idea is visible. Before delivering, look at 8 frames spread across the reel yourself and name any near-empty frame, wrong-colour caption or weak first frame to the user. Deliver the MP4 and the cover PNG to the folder the user names; upload or post only when the user asks. Done when the check, the side check, the transcript and a reviewer round with no P1 or P2 are clean.
