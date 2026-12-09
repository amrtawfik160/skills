# glass-reel

A [Claude Code](https://claude.com/claude-code) skill that makes vertical 9:16 news-explainer reels (Instagram Reels, TikTok, Shorts) in a calm, glossy motion-design look: light-grey and near-black sections, chrome and glass 3D objects, frost, tall condensed numbers, and one small spoken word as the caption.

![Eight frames from the FREEZE reel](reference/look.png)

Everything the skill needs is in this skill folder: the method, the runtime, the build pipeline, and one finished example reel (FREEZE, about the Binance hack, 88.4 s). You supply an OpenAI API key for the voice.

## What it does

- **The story:** a news arc for a story everyone has heard. The hook names the news, then turns to the angle nobody covers. Then come why that's strange, a history comparison, an explanation with one metaphor, the twist, who is behind it, the scale numbers, a takeaway for the viewer, and the close.
- **The claims:** rules for fresh news. Every figure is dated and sourced, sources that disagree are rounded to what they share, and unconfirmed attribution is said as unconfirmed.
- **The look:** soft light-grey (#e4e4e4 to #d6d6d6) and near-black sections, one accent colour per brand, and glossy CSS-3D objects: coins with thickness, glass containers, chrome buildings. It adds frost, Anton headlines, sentence cards that fade in word by word, real logos, thin line charts with a glowing dot, a dotted globe, and an end card with a Follow button.
- **The motion:** a slow push-in on every section, and a clean wipe between light and dark sections. Every object and every counter lands on its spoken word.
- **The review:** checks for the defects four review rounds found on FREEZE: wipe ghosts, captions that vanish or change colour at section changes, late counters, empty frames, blurred 3D text, symbols hidden by props, early objects and off-centre taps. A fresh, independent review follows every render.
- **The pipeline:** an OpenAI voice whose every line is checked against the script, word timings, music, sound effects, a HyperFrames build, and an MP4 render.

## Requirements

- [Claude Code](https://claude.com/claude-code), or another agent that can load a skill folder and run shell commands.
- Node.js 18 or newer. [HyperFrames](https://www.npmjs.com/package/hyperframes) runs through `npx` and downloads a headless Chrome on first use.
- Python 3.10 or newer, and ffmpeg.
- An OpenAI API key with access to `gpt-audio-1.5`, in `OPENAI_API_KEY`.
- About 2 GB of disk for the faster-whisper models and the browser, and about 1-2 GB per reel project while it builds.

## Install

1. Install the skill into your Claude Code skills folder. With the Skills CLI, run `npx skills add amrtawfik160/skills --skill glass-reel`, or copy the folder from a clone of the skills repository:

   ```bash
   git clone https://github.com/amrtawfik160/skills.git ~/skills-repo
   mkdir -p ~/.claude/skills
   cp -r ~/skills-repo/skills/glass-reel ~/.claude/skills/glass-reel
   ```

2. Run the one-time setup. It installs KaTeX and a font into `~/.cache/explainer-reel`, and makes a Python venv at `~/.venvs/mer` with numpy, scipy, soundfile and faster-whisper:

   ```bash
   bash ~/.claude/skills/glass-reel/pipeline/scripts/setup.sh
   ```

   To use a Python you already have, set `MER_PYTHON` to it first.

3. Export your key: `export OPENAI_API_KEY=...`

## Use

Ask Claude Code for a reel, for example:

> Make a glass-style reel about this week's biggest tech news story

The skill then works in this order:
1. It researches the story and finds the angle.
2. It shows you 3 hooks and a script table to approve.
3. It voices the script and shows you 3 style frames to approve.
4. It animates, builds, reviews and renders the reel.

It delivers an MP4 and a cover image, and it posts nothing unless you ask.

## Files

| Path | What it holds |
|---|---|
| `SKILL.md` | The steps, from research to delivery. |
| `reference/script.md` | Hooks, the shape of a reel, length, and the claims rules. |
| `reference/story.md` | The news arc, the claims rules for fresh news, and the voice settings. |
| `reference/writing.md` | Rules that make a script sound like a person talking. |
| `reference/look.md` | Sections and colour, the 3D objects, type, captions, logos, charts, the globe, the end card. |
| `reference/motion.md` | Sections and wipes, timing, easing, sound, the known defects and their fixes, and the review. |
| `reference/pipeline.md` | Setup, every command, `lines.py` settings, the scene contract. |
| `pipeline/` | `make_reel.py` (voice, word timings, captions, music, build), `sfxlib.py` (sound effects), `check_vo.py`, `tighten.py`, `measure_words.py`, `review_sheet.sh`, `safe_check.py`, `setup.sh`, and the HyperFrames page template. |
| `assets/` | The fonts (Anton, Bebas Neue, Montserrat, Inter; OFL) and the dotted-globe land points. |
| `examples/freeze/` | The FREEZE reel: `lines.py` (script and voice settings), `src/` (the runtime and one function per line, joined by `build_scenes.sh`), `sfx.py`, `script.md` (the script with its fact check), `research.md` (sources), `BRIEF.md` (the original build brief), and `tools/`. |

## Notes

- FREEZE covers the Binance hack of 29 Oct 2026. Its facts were checked against reports less than 24 hours old, and figures may have changed since. `research.md` lists every source.
- The look is modelled on a reel by the creator 0x100x. Their video is not included, and no wording is reused.
- The logo files are not in this skill folder; [THIRD_PARTY.md](THIRD_PARTY.md) says where to fetch each one.
- `BRIEF.md` mentions the `explainer-reel` and `sketch-reel` skills. The pipeline from `explainer-reel` ships here in `pipeline/`.
- The reference files record what worked and what failed on a real reel. "The user" in them is the person the reel was made for.

## License

MIT for the skill text and code. Third-party assets keep their own licenses; see [THIRD_PARTY.md](THIRD_PARTY.md).
