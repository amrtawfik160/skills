# Motion: calm, glossy, on the word

The seek-safety rules in [`pipeline.md`](pipeline.md) apply in full: frames render out of order, so every state comes from the B timeline at absolute times. In the FREEZE runtime every move is `tw(el, from, to, t, d, ease, immediateRender)`, a `fromTo` on B; a number or a canvas is a function of a tweened value (`countUp`, the globe's `draw`).

## Sections

- **One `section(t0, t1, bg)` per line.** It makes the full-bleed background, a scene layer and a camera that pushes in slowly (scale 1 → 1.04-1.06 over the line). The push is the "something moves in every frame" floor.
- **Same kind of ground in a row: a 0.3 s cross-fade.** Light to dark or dark to light: **a wipe** that sweeps up from the bottom, starting 0.35 s before the line and taking 0.62 s with a soft 12 % edge.
- **Motion from frame one.** The hook frame already shows the result happening (frost creeping in at the frame edges, a news wall drifting toward the camera).

## Timing

- **Every object enters on its word.** An arrival starts at the word, or up to 0.1-0.2 s before it when it travels in; a reaction (a pulse, a glow, a lock snap) lands on the word. Check the picture plan before showing it: an object that the table puts on the line's first word but the voice names at its end is a defect.
- **A counter lands on its spoken number.** Start the count 0.1-0.3 s before the number's first word and end it on that word plus at most 0.15 s (`countUp(big, 0, 6.3, W("took") - 0.1, W("6") - W("took") + 0.15, ...)`). When the number opens the line, start it at `t0 - 0.3` (the 94 % ring).
- **Hold still between bursts** for about 0.4-0.8 s so a frame can be read; the slow push keeps it alive.
- **Easing by role:** arrivals `power3.out`; exits `power2.in`; `back.out(1.5-2)` only for small pops (a badge, a dot, a pill); `sine.inOut` for slow drifts and turns; `elastic.out` once, for a jolt that fails (the lock that cannot reach).
- **Sounds land on the event, about 0.05-0.1 s before the word.** Gains 0.25-0.55 at `SFX_GAIN = 0.18`: a soft whoosh before each new section, ticks under a running timer, a riser into a count and an impact as it lands, a shimmer on frost, a clank on a lock, a glitch on a freeze that fails, a pop and a tick on the Follow tap.

## Defects four review rounds found (FREEZE)

Each of these reached a render. Check for every one before you show a render.

1. **Wipe ghosts between light and dark sections.** A cross-fade or a half-masked old layer left a grey ghost of the previous section through the wipe. The fix in `section()`: mask both sections with the same moving edge (`MASK_IN` on the new one, `MASK_OUT` on the old one's wrapper `ow`), then hard-hide the old section 0.02 s after the wipe ends. Seek 3 frames across each wipe and confirm only one section shows above and below the edge.
2. **Captions missing or in the wrong colour at section changes.** The caption's colour follows `THEME`, which flips when the wipe edge passes the caption (`t0 + 0.06`). The first word of each line is pulled back to the line's start, and each word holds until the next one starts, so no section change leaves the top blank. Seek `t0 - 0.1`, `t0` and `t0 + 0.15` of every line and confirm the caption is there and readable on its ground.
3. **Counters landing late.** A number still counting after the voice said it reads as lag. Time the end of every count to its spoken number (Timing above).
4. **Sparse frames before a counter.** A frame with only a "$0.0B" waiting for the count looked empty. Bring the number's context in with it: the brand card, the ring, the label, the kicker, all on or before the count starts.
5. **A blurred front card.** The hero card inside the 3D news wall rendered soft. Keep text cards as flat 2D layers in front of the 3D field. To dim a 3D field, fade a dark layer over it; an opacity change on a `preserve-3d` parent flattens it and clips it.
6. **A padlock covering the $.** The coin's symbol is the meaning; a lock, badge or ring on a coin sits on its lower rim or beside it, and the symbol stays readable. In the delivered FREEZE the lock still hides the lower half of the $ in L8 and L15: place a lock with its body's top below the coin's centre plus 0.45 r, and do not copy those two `lockOn` calls as they are.
7. **Objects appearing before their word.** An object that shows up a word or a line early gives away the beat and breaks the link between voice and picture. Seek every object's entry and compare it with its cue.
8. **A cursor tap off-centre.** The arrow's tip, not its box corner, must land inside the button's label area. The SVG tip sits at (6, 4) of the cursor box; place the box so the tip lands on the label, and check a frame of the press. The delivered FREEZE still taps the pill's right edge.
9. **Text behind a headline** (seen in the delivered FREEZE at 2.5 s, not a reviewer finding). Dimmed or blurred cards behind a big number must not stay readable as words; fade the dim layer to at least 0.85 before the headline lands.

## Review

On top of the Render steps in [`pipeline.md`](pipeline.md):

1. **Read every review sheet** (one frame every 0.5 s), then crop a few frames at full size: chrome edges, frost and small labels only show there.
2. **Seek exactly** (`ffmpeg -ss <t> -i <draft>.mp4 -frames:v 1`) at every line start, every wipe, every counter's spoken number and every object's cue. Run the 9 defect checks above on those frames.
3. **Hunt template motion:** uniform pop-ins, effects that carry no meaning (sparkles, glows, confetti), empty frames, motion with no cause, small moving specks that read as render glitches.
4. **Run `pipeline/scripts/safe_check.py`;** held content stays at least 110 px from the sides.
5. **Get an independent review every round.** After each render, a newly spawned general-purpose subagent that has not seen your reasoning reviews it: it reads every sheet, seeks every line start and every wipe, checks the 9 defects, and reports P1/P2/P3 with timestamps and evidence frames. A resumed reviewer once re-sent its old report without looking, so spawn a new one each round. FREEZE took 4 rounds; each found defects the builder's own pass missed.
6. **Transcribe the full mix** and check the length: 85-89.5 s.
