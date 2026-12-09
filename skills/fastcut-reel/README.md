# fastcut-reel

A [Claude Code](https://claude.com/claude-code) skill that makes vertical 9:16 reels (Instagram Reels, TikTok, Shorts) in a fast-cut style: real full-screen video clips cut on the spoken words every 1-2 seconds, big condensed words and cards on black, a running number that drops as the story goes, and jokes that come from timing, not stickers.

![Twelve frames from the Egyptian pound reel](reference/look.png)

Everything the skill needs is in this skill folder: the method, the runtime, the build pipeline, and one finished example (the Egyptian pound reel, 60.8 s). You supply an OpenAI API key for the voice and a free Pixabay API key for the clips.

## What it does

- **The script:** one useful idea in 40-60 s. The hook states the result, a dry punchline follows, the story runs in dated steps, one habit fixes it, and the close asks the viewer to save the reel and send it to a named kind of person.
- **The claims:** every number has a date and a source; a number that moves daily is dated on screen.
- **The look:** real video of real people under big Anton words, a hard cut on almost every phrase, a chart or a table that fills in on the words, and one running number (the "dollar meter") that drops at each event.
- **The humour:** a reaction clip on the joke word, a freeze frame with a punch-in and a record scratch, a cut to silence after a flat punchline, a callback at the close.
- **A product without an ad:** when a reel promotes something, the voice says "I do mine in an app that...", and the product shows once, on screen only.
- **The media:** real footage from Pixabay and Pexels, with AI-made clips filtered out, public-domain films from the Internet Archive, and a licence log for every file.
- **The review:** a fresh, independent reviewer on every render, and a checklist built from 8 real review rounds.
- **The pipeline:** an OpenAI voice checked word for word against the script, word timings, a video plate cut on the frame grid, synthesised sound effects and music, a [HyperFrames](https://www.npmjs.com/package/hyperframes) build, and an MP4 render.

## Requirements

- [Claude Code](https://claude.com/claude-code), or another agent that can load a skill folder and run shell commands.
- Node.js 18 or newer. HyperFrames runs through `npx` and downloads a headless Chrome on first use.
- Linux (tested; the scripts use GNU `df` and `cp` options), Python 3.10 or newer, ffmpeg with the `drawtext` filter, and curl.
- Network access while building: `npx` fetches HyperFrames, and the page loads GSAP from jsDelivr.
- An OpenAI API key with access to `gpt-audio-1.5`, for the voice.
- A Pixabay API key (free at [pixabay.com/api/docs](https://pixabay.com/api/docs/)), for the clips. A Pexels key is optional.
- About 2 GB of disk for the transcription models and the browser, and 1-2 GB per reel project while it builds.

## Install

1. Install the skill into your Claude Code skills folder. With the Skills CLI, run `npx skills add amrtawfik160/skills --skill fastcut-reel`, or copy the folder from a clone of the skills repository:

   ```bash
   git clone https://github.com/amrtawfik160/skills.git ~/skills-repo
   mkdir -p ~/.claude/skills
   cp -r ~/skills-repo/skills/fastcut-reel ~/.claude/skills/fastcut-reel
   ```

2. Run the one-time setup. It installs KaTeX and a font into `~/.cache/explainer-reel`, makes a Python venv at `~/.venvs/mer` (numpy, scipy, soundfile, faster-whisper, Pillow), and fetches HyperFrames' Chrome. To use a Python you already have, set `MER_PYTHON` to it first.

   ```bash
   bash ~/.claude/skills/fastcut-reel/pipeline/scripts/setup.sh
   ```

3. Give it your keys. Export them, or put them in `~/.config/fastcut-reel/.env` (one `NAME=value` per line; keep the file private, for example `chmod 600`):

   ```
   OPENAI_API_KEY=...
   PIXABAY_API_KEY=...
   PEXELS_API_KEY=...
   ```

## Use

Ask Claude Code for a reel, for example:

> Make a fast-cut reel about why your savings lose value

The skill works in this order:
1. It researches the facts, then shows you 3 hooks and a script table to approve.
2. It writes a build brief, voices the script and checks every word.
3. It finds real clips and logs their licences.
4. It builds, renders and reviews the reel with a fresh reviewer each round.

It delivers an MP4 and a cover image. It posts nothing.

## Build the example

The example ships without its clips, voice or renders. It takes about 1 GB while it builds, so copy it out of the skill folder first:

```bash
mkdir -p ~/reels && cp -r ~/.claude/skills/fastcut-reel/examples/egp ~/reels/egp && cd ~/reels/egp
export FASTCUT_SKILL=~/.claude/skills/fastcut-reel
bash fetch.sh                                          # fonts, the 16 Pixabay clips by id (about 300 MB), the Safi card
S=$FASTCUT_SKILL/pipeline/scripts
PY="${MER_PYTHON:-$HOME/.venvs/mer/bin/python}"
bash $S/voice.sh                                       # records the 11 lines (uses your OpenAI key) and checks each word
bash $S/revoice.sh L4                                  # only for lines that printed DIFF
$PY $S/fit_pauses.py                                   # shortens pauses inside lines, keeps the beats in PAUSE_KEEP (recheck its indices: see below)
bash $S/build.sh                                       # timing pass; "no cuts.json" and a failed check are expected here
$PY $S/plate.py                                        # the video plate, cut on the words
bash $S/render.sh egp                                  # renders/egp.mp4
```

`fetch.sh` takes the Safi card from the public safimoney.com page with a headless browser (it installs `puppeteer-core` into `~/.cache/fastcut-reel/node` on first use). If the site has changed, take the two screenshots by hand: the "Many currencies, one total" card at 3x in the dark theme, base currency USD and then EGP, saved as `assets/img/fx_usd.png` and `fx_egp.png` (1941 px wide, cropped to 965 px high), and the 180 px app icon as `assets/img/safi_icon.png`. A new voice reads a little differently from the original, so cut times move slightly; the cut table follows the words. **`PAUSE_KEEP` in `lines.py` holds pause indices from the original recording.** A new take numbers its pauses differently: after any new voice or re-voice, read the pause list `fit_pauses.py` prints and set the indices again, so the kept beats land on the right pauses. A new take can also name a number differently in `build/cues.txt` (the original has `6` and `300` for "six thousand three hundred", `800` for "eighteen hundred"). If `plate.py` stops with `no cue`, or the check reports a missing word, rename that cue in `plate_spec.py`, `sfx.py`, `music.py` and `src/10_shots.js` (see `reference/pipeline.md`, Order of commands).

## Files

| Path | What it holds |
|---|---|
| `SKILL.md` | The steps, from the script to delivery. |
| `reference/script.md` | The idea, hooks, the shape of a reel, length, claims, and showing a product without selling it. |
| `reference/look.md` | Why the style looks this way (the lessons), the frame, shots, type, colours, devices, the cover and the end. |
| `reference/humour.md` | The timing jokes: reaction cuts, freeze and punch-in, hits on the event, silence, callbacks. |
| `reference/voice.md` | Voice settings, pace, instructions that work, the checks. |
| `reference/media.md` | Media sources and licences, what not to use, the licence log. |
| `reference/pipeline.md` | Setup, keys, the project folder, every command, the plate and scene contracts, sounds. |
| `reference/review.md` | The severity scale, the reviewer's brief, real findings from 8 rounds, known defects and fixes. |
| `pipeline/scripts/` | `make_reel.py` (voice, timing, captions, music, page; it calls `render_tex.js`), `plate.py` (the video plate), `inject_plate.py` (puts it under the page), `media.py` (search, download, log), `build.sh`, `render.sh`, `voice.sh`, `revoice.sh`, the checks (`check_vo.py`, `check_mix.py`, `edge_check.py`), the look tools (`snaps.sh`, `platesheet.py`, `review_sheet.sh`, `cover.sh`), the pace tools (`measure_pauses.py`, `fit_pauses.py`), `sfxlib.py`, `keys.py`, `setup.sh`. |
| `pipeline/assets/` | The HyperFrames page template and its base library. |
| `assets/fonts/` | Anton, Bebas Neue and Montserrat (SIL Open Font License). |
| `examples/egp/` | The Egyptian pound reel: `lines.py`, `src/` (the runtime and the shots), `plate_spec.py`, `sfx.py`, `music.py`, `script.md`, `research.md`, `BRIEF.md`, `media/USED.tsv` (every clip by Pixabay id and time range), `fetch.sh` and `tools/capture_safi.mjs`. |

## Notes

- The EGP reel's facts were checked on 4 Nov 2026. The exchange rate moves daily; `research.md` lists every source.
- Safi, the budget app shown in the example's L10, is the author's own product. Its screens are not in this skill folder (apart from one frame in `reference/look.png`); `fetch.sh` takes them from its public site.
- No clip files, voice audio or rendered videos are in this skill folder. `reference/look.png` holds 12 stills of the finished reel, which show frames of the Pixabay clips and the Safi card; see [THIRD_PARTY.md](THIRD_PARTY.md) for their licences. `media/USED.tsv` lists every clip by its Pixabay id and creator, and `fetch.sh` downloads them with your own key under the Pixabay Content License.
- The reference files record what worked and what failed on real reels. "The user" in them is the person the reels were made for.

## License

MIT for the skill text and code. Third-party assets keep their own licences; see [THIRD_PARTY.md](THIRD_PARTY.md).
