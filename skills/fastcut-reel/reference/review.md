# Review: the checklist, real findings, known defects

Every render gets a review by a **newly spawned reviewer** that has not seen your reasoning (a resumed reviewer once re-sent its old report without looking). After the last fix, one more new reviewer reviews the **exact delivered file**. The EGP reel took 8 rounds: round 1 found 8 P2s, rounds 2-7 found 1-3 each, round 8 found 0 P1 and 0 P2.

## Severity

- **P1, must fix:** a wrong or undated number; a word in the voice that differs from the script; the product named in the voice or a "download"; a clip with no `LOG.tsv` line, an AI-made clip, a visible brand logo in stock footage, old-film audio left on; anything in the top 12 % or over the caption; a broken render (blank frames, a missing asset).
- **P2, should fix:** a key word on screen under 0.8 s; a hold over 2 s with nothing new; text over a face; a shot that looks dead or broken; a cut or a joke more than 0.15 s off its word; a long stretch of small, static cards with no real video; a clip that will put the audience off; anything that looks cheap.
- **P3, polish:** the rest. List them; fix the cheap ones.

## The reviewer's brief

Give the reviewer the render path, the project folder (`script.md`, `research.md`, `media/LOG.tsv`, `cuts.json`, `build/cues.txt`), the skill's `pipeline/scripts/` folder and the Python to use (`$PY`), and ask it to:
1. Read the review sheets (`review_sheet.sh`, a frame every 0.5 s), then seek full-size frames at every cut and every joke word (`ffmpeg -ss <t> -i <file> -frames:v 1 f.png`; a `select` filter followed by `fps` repeats frames and fakes a freeze).
2. Transcribe the audio with `check_mix.py` and compare it with `script.md`; measure loudness (target -14 LUFS, true peak -1 dB).
3. Score: gripping and a little funny; every number matches `research.md`; every cut on its word; real clips, not stills or stickers; premium, not cheap; the product only in its line and read as a tool; frame one works as a cover.
4. Report P1/P2/P3 with timestamps, what it sees, why it matters and the fix; the 3 strongest moments; what to check by ear (it cannot hear the sound effects).
5. Change no project file, delete its own frames, and upload nothing.

## Real findings from the EGP rounds

P2s, all fixed before delivery:
- **16.95-17.45 s:** the "DEVALUED" stamp showed 0.5 s before a flash replaced it. Fix: keep it on screen and slam "AGAIN" beside it.
- **17.75-18.15 s:** "AGAIN" showed 0.4 s, then vanished under "MARCH 2024". Fix: hold it until the next chart point lands.
- **36.19-36.53 s:** "SHRANK" showed 0.33 s before the split screen. Fix: bring it in earlier, carry it into the split as "SHRANK ×2".
- **9.08-9.83 s:** "SAME ZEROS." showed 0.75 s, 3 frames under 0.8 s. Fix: move the next cut onto the next word ("just", 0.05 s later).
- **48.95-49.50 s and 49.85-50.50 s:** "EGP ↑ USD ↓" and the "YOU GOT POORER" punchline under 0.8 s. Fix: show them from their words and add 0.35 s after L9.
- **12.2-14.5 s:** "UNTIL MARCH 2022 / 1 USD =" sat still 2.3 s before the number. Fix: show only the date first, slam "1 USD =" on "one dollar", the number on "fifteen".
- **12.10-13.70 s and 22.77-24.40 s:** both rate cards sat on the same dark, heavily blurred clip with only a small label: "murky and cheap", "feels recycled". Fix: less blur, a different clip for the second card.
- **44.7-56.8 s:** 12 s of small cards on black with no real video. Fix: the notebook clip, dark and soft, behind the table; bigger cards.
- **50.5-54.0 s:** the product card's account tiles were 19 px high, unreadable. Fix: crop to the total and the currency switch, scale up, blur the tiles on purpose.
- **1.9-3.0 s and 30.30-31.55 s:** a "2022" stamp on a man's forehead; a red "↑" over a stall-keeper's eyes. Fix: move the text off the face or move the crop.
- **31.55-33.08 s:** a meat-market clip looked like pork, for an Egyptian audience. Fix: swap in a tomato stall.
- **32.1-33.08 s:** the hand and tomatoes slid out of frame, leaving 0.9 s of beige blur. Fix: an earlier in-point so the subject stays in frame to the next cut.

P3s left open in the delivered reel (judged acceptable):
- The product card's own demo numbers imply 48.50 pounds per dollar, not 55.37 (only a viewer who divides will notice).
- The cash-counting man holds dollars and euros, not pounds; the "less money" coin is a Bulgarian lev.
- The piggy bank may mildly put off some conservative viewers; a drink can in one clip can read as beer.
- The end card was plain: a dim "FOR MORE" over a small Follow button (marked in `10_shots.js`).

## Known defects and fixes

Check for each of these before you show a render:
1. **Key words too short** (the 0.8 s rule above): the most common P2. Compute each from `cuts.json`.
2. **Holds over 2 s.** Something new arrives every 1-2 s: a cut, a stamp, a number, a punch-in.
3. **Murky backgrounds.** A clip darkened and blurred behind a card still has to read as a scene (`dark` ≤ 0.75, `blur` ≤ 6), and the same clip never sits behind two cards.
4. **Text over faces.** Check every clip shot with words on it; move the crop (`cy`, `y0`) or the words.
5. **Dead in-points.** A clip whose subject leaves the frame, or opens on a blur, before the next cut. Scrub each segment with `platesheet.py` and `snaps.sh`.
6. **Soft punch-ins.** A freeze punched in past about 2× on a 1080p source looks upscaled; punch in less or use a 4K clip.
7. **Clashing numbers in product screens.** Crop or blur any number that disagrees with the voice.
8. **A word lost under the music.** Transcribe the full mix (`check_mix.py`); dip the music under the word.
9. **Off-centre taps.** The cursor's tip lands on the button's label, centred.
10. **Cards too small.** Cards span the safe width and their text meets the type sizes in [`look.md`](look.md).
