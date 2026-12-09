# Pipeline: setup, project, commands, contracts

The tools in `pipeline/scripts/` turn a project folder into an MP4. Below, `$S` is `$SKILL/pipeline/scripts` (`$SKILL` is this repository's folder) and `$PY` is `"${MER_PYTHON:-$HOME/.venvs/mer/bin/python}"`. **Every command runs from the project folder.** Make the project folder outside the skill folder (for example `~/reels/<name>/`).

## Setup (once per machine)

1. Install Node.js 18+, Python 3.10+, ffmpeg and curl.
2. Run `bash $S/setup.sh`. It installs KaTeX and a font into `~/.cache/explainer-reel` (the page template loads them), makes a venv at `~/.venvs/mer` with numpy, scipy, soundfile, faster-whisper and Pillow, and fetches HyperFrames' headless Chrome. Both names are shared with the author's other reel skills (an explainer style first used them; `mer` is that venv's short name), so one setup serves all of them. Set `MER_PYTHON` first to use a Python that already has those packages. Done when it prints `ready`.
3. **Keys** come from the environment or from the optional file `~/.config/fastcut-reel/.env` (`FASTCUT_ENV` points to another file), one `NAME=value` per line, read at run time and never printed:
   - `OPENAI_API_KEY`: the voice, read only when a line has no `vo/<id>.wav` yet;
   - `PIXABAY_API_KEY`: clips (a free key from pixabay.com/api/docs);
   - `PEXELS_API_KEY`: optional, more clips.

## The project folder

Copy from [`../examples/egp/`](../examples/egp/):

| File | What it is | Copy |
|---|---|---|
| `lines.py` | the script (`LINES`: `(id, text, "")`; the third field is a formula row this style leaves empty), the voice, pace, sound and asset settings | keep `MODEL`, `VOICE`, `N`, `B`, `B2`, `SPEED`, `GAP`, `LEAD_IN`, `HOLD`, `CAPTIONS`, `MUSIC*`, `DUCK_*`, `SFX_GAIN`, `SAFE`, `PAYOFF`, `FOLLOW_LINE` (the pipeline's own defaults are for a calmer style); write new `TITLE`, `LINES`, `SAY`, `NOTES`, `GAP_AFTER` (your punchline lines); start `PAUSE_KEEP = {}` (`{line id: {pause index: seconds}}`; count pauses from 0 in the list `fit_pauses.py` prints); rewrite the audience and topic in `INSTR`; in `ASSETS` keep the fonts and list your own images |
| `src/00_runtime.js` | the runtime: fonts, the caption, `shot()`, `head()`, `stamp()`, `countUp()`, `arrow()`, `popAt`/`slamAt`/`showAt`/`riseAt`, `wordAt()` | as is |
| `src/10_shots.js` | `buildShots(cue)`: one block per cut, the reel's own pictures | rewrite; copy and adapt its local helpers (`topFade`, `botFade`, `flash` are generic; `meter`, `chart`, `table` hold EGP data) |
| `src/90_main.js` | `scene()` | as is |
| `plate_spec.py` | the cut table and what clip plays in each cut | rewrite |
| `sfx.py`, `music.py` | scene sounds; the beat with its silences | adapt in step 5 (until then they warn and skip, or fall back to the default bed) |
| `media/USED.tsv` | the clips used | write at the end |
| `assets/fonts/` | a copy of `$SKILL/assets/fonts/` | as is |

## Order of commands

1. **Voice:** `bash $S/voice.sh`, then `bash $S/revoice.sh <ids>` for any line that prints `DIFF`, then `$PY $S/measure_pauses.py vo/` and `$PY $S/fit_pauses.py` to fit ([`voice.md`](voice.md)). Re-run `fit_pauses.py` after every re-voice, and first set `PAUSE_KEEP` again from the pause list it prints: indices from an older take point at the wrong pauses.
2. **Timing build:** `bash $S/build.sh` writes `build/cues.txt`: every line's cue names (each spoken word lowercased without punctuation, numbers as digits, a misheard word under its misheard name, plus `_start` and `_end`). A number can split: "eighteen hundred" came out as `1` and `800`, "six thousand three hundred" as `6` and `300`. On this first build sfx.py warns that there is no `cuts.json`, and the check fails on `cutTable is not defined`; both are expected.
3. **Clips:** `$PY $S/media.py pixabay` / `pixabay-sheet` / `pixabay-get` ([`media.md`](media.md)).
4. **Plate:** `$PY $S/plate.py` reads `plate_spec.py` and writes `media/plate.mp4`, `cuts.json` and `src/05_cuts.js`. Rerun it after every change to the cut table. **After any re-voice,** recheck `PAUSE_KEEP`, run `fit_pauses.py`, then `build.sh` (new timings), then `plate.py`, then `build.sh` again: `plate.py` reads the timings of the last build. **Then check the cue names:** a new take can name a word differently, and then `plate.py` stops with `no cue` (it lists the line's names), `sfx.py` skips its sounds with a WARNING, and the check reports a page error from `cue()` or `wordAt()`. Rename the cue in `plate_spec.py`, `sfx.py`, `music.py` and `10_shots.js`.
5. **Build and look:** `bash $S/build.sh` (done when it prints `Check passed` and no WARNING), then `bash $S/snaps.sh 0,5.9,29.5` for full-size frames without a render, `$PY $S/platesheet.py media/plate.mp4 tmp/plate.jpg` for one frame per cut of the plate, and `$PY $S/edge_check.py` for the safe-area rule on every cut.
6. **Render:** `Q=draft bash $S/render.sh draft` for a quick look, `bash $S/render.sh <name>` for delivery (`renders/<name>.mp4`, -14 LUFS; it stops if the check fails, and clears `renders/` first). `bash $S/review_sheet.sh renders/<name>.mp4 tmp/review` writes one frame every 0.5 s; `$PY $S/check_mix.py renders/<name>.mp4` checks the words; `bash $S/cover.sh <out.png>` writes frame one without the caption (write it outside `renders/`).

## `plate_spec.py`

It runs inside `plate.py` with `c`, `q`, `cut_table`, `T0` (after `cut_table`), `nx`, `seg`, `black`, `P` and `TOTAL` defined; `plate.py`'s docstring lists the segment options (`src`, `ss`, `rate`, `ch`, `cx`, `cy`, `y0`, `dark`, `blur`, `still`, `shake_at`).
- `cut_table([...])` names every cut, clip or card. A cut's name is how `10_shots.js` (`K[name]`, `NX[name]`), `sfx.py` and `music.py` find it.
- `P(id)` is a Pixabay clip's path; give other clips by path (`src="media/pexels_<id>.mp4"`, `src="media/ia/<id>.mp4"`).
- **Crops are in source pixels.** `ch` is the crop height; `cx`, `cy` its centre. A 4K clip with `ch=2160` shows the full height; `ch=1300` is a punch-in. `media.py fetch-used` warns when Pixabay serves a clip at a different size than `USED.tsv` records, because the crops would then be off.
- `EXPORT = {"FREEZE": FREEZE}` passes named times to `cuts.json` and to the HTML layer.

## Scene contract

`scenes.js` is `src/*.js` joined in name order. `scene(ctx)` runs once, after the fonts load; `ctx.B` is the build timeline and `ctx.cue(line, word = "_start")` returns seconds and throws on a missing name. `wordAt(line, word, n)` finds the n-th time a word is spoken. `T.total`, `T.cues` and `T.captions` hold the timings.

- **A clip shot** is `shot(K.name, NX.name, "transparent")`: the plate shows through. **A card shot** has a `"#000"` background and covers it.
- **Seek safety:** HyperFrames renders frames out of order. Every state comes from the `B` timeline at an absolute time (`tw()` is a `fromTo` on `B`); a counter's text is a function of a tweened value (`countUp`). No timers, no `Math.random()`, no state carried between frames.
- Mark full-screen layers (fades, dims) with the class `bleed` so `edge_check.py` hides them.

## Leftovers from the shared pipeline

`make_reel.py`, `pipeline/assets/template.html` and `lib.js` also serve a calmer explainer style: a formula row, a rewind effect, a built-in Follow card and an SVG kit. This style turns them off (`""` formulas, `FOLLOW_LINE = None`) and hides the formula row and vignette in `00_runtime.js`. The cache name `~/.cache/explainer-reel` comes from the same place.

## Sounds and music

- `sfx.py`: `extra(add, X, C)`. `X` is `pipeline/scripts/sfxlib.py` (`tick`, `pop`, `whoosh`, `stamp`, `shimmer`, `noise`, `bp`, `hp`, ...); EGP adds its own `hit`, `knock` and `scratch`. `C[line][word]` is a cue time and `add(sound, t, gain)` places a sound. A missing cue name stops `extra()` there with a WARNING: the sounds after it are skipped.
- `music.py`: `music(N, SR, C, TOTAL, X)` returns the bed. EGP's is a 120 bpm beat with hard cuts to silence (the freeze, "you got poorer") and a dip under a word the beat hid.
- `lines.py`: `MUSIC_GAIN` 0.16, `SFX_GAIN` 0.3, and `DUCK_RATIO = 1` (the beat does not duck under the voice; the mix is set by the gains). `PAYOFF = None` turns off the pipeline's chime. A `music.py` that names a missing cue falls back to the default bed with a WARNING.
