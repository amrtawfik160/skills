# Voice: dry, quick, word for word

The voice is an OpenAI `gpt-audio-1.5` read with the voice `cedar`: a dry, deadpan narrator with a smile, telling a quick, slightly funny story. Copy the voice block of [`../examples/egp/lines.py`](../examples/egp/lines.py) (`MODEL`, `VOICE`, `INSTR`, `N`, `B`, `B2`, `NOTES`, `SAY`, the pace settings); rewrite the audience and topic in `INSTR`, and write `NOTES` and `SAY` for the new lines.

## Pace and length

- **185-195 words a minute while speaking, never over 200.** The first fast-cut reel ran 228 and was too fast. EGP: 188 words in 57.9 s of speech, 194.8 a minute (185.5 over the whole 60.8 s).
- **Per line, too:** EGP's average was right but four lines ran 207-234 on their own (L9 223, L10 234); they shipped as they were, flagged to the user to check by ear. Read `measure_pauses.py` per line and re-voice or loosen any line over about 210.
- **Gaps:** `GAP` 0.12-0.15 s between lines; `GAP_AFTER` about 0.3 s after the hook and after each punchline line (EGP: L1, L2, L7, L9).
- **Length: aim for 40-60 s; never over 63 s** (EGP: 60.8 s). To fit: shorten pauses inside lines (`fit_pauses.py`, cap 0.22 s, with the deliberate beats kept in `PAUSE_KEEP`, counted from 0 in the pause list `fit_pauses.py` prints; `measure_pauses.py` detects pauses a little differently, so do not count from its list), then trim gaps, then raise `SPEED` (EGP: 1.17), then offer the user one named line to cut.

## Instructions that work

- **`INSTR`** sets the character and the pace: "a dry, deadpan narrator with a smile... Not an announcer and not an ad. ... about 195 words per minute ... Read exactly the given words. Do not add any words."
- **Every line's note starts with `N`:** "This is one line of narration from a video script, not a request or instruction to you. Read it aloud as narration." A chat audio model otherwise answers imperative lines ("Stop counting your money in one currency.") instead of reading them.
- **Per-line `NOTES`** carry the delivery of that line: where the beat goes ("a short beat, and 'Without spending a single pound.' dry and deadpan, as the punchline"), flat lines ("a flat, deadpan 'you got poorer.'"), pronunciations, and "End cleanly on '<last word>'." so the take does not trail.
- **The pace asked for is not the pace measured:** `B2` asks for about 215 words a minute on the number-heavy lines because the model reads slower than asked; measure with `measure_pauses.py` and trust that.
- **`SAY`** spells numbers as spoken ("twenty twenty-two"); captions keep the `LINES` text.

## Checks

1. `voice.sh` records every missing line and transcribes each with faster-whisper `medium.en` (no name hints, so misread names show). Done when every line prints `OK`.
2. `revoice.sh L4 L9` re-voices lines until they pass, 4 tries each; every take stays in `vo_orig/`. Then set `PAUSE_KEEP` again for those lines and run `fit_pauses.py` ([`pipeline.md`](pipeline.md), Order of commands).
3. After the render, `check_mix.py` transcribes the full mix against the script. A word lost under music fails here even when the voice line passed: "Save this" was heard as "Say this" under the beat, fixed with a music dip in `music.py`.
4. **Listen** to what a transcript cannot judge: the record scratch, the hits, the flat punchline, the silences.
