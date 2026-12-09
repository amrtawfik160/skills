# Look: real clips, hard cuts, big words on black

[`look.png`](look.png) shows 12 frames of the EGP reel. Every value below is in [`../examples/egp/src/00_runtime.js`](../examples/egp/src/00_runtime.js), [`../examples/egp/src/10_shots.js`](../examples/egp/src/10_shots.js), [`../examples/egp/plate_spec.py`](../examples/egp/plate_spec.py) or `pipeline/scripts/plate.py` (the clip grade).

## Why it looks like this

Each rule below came from a rejected or approved version. "The user" is the person the reels were made for.

1. **The model** was a 41 s Fireship-style Short the user shared: a new picture every 1-2 s, a running visual gag, big condensed words, ✓/✗ lists. Our first reel in the style ran its voice at 228 words a minute, which was too fast ([`voice.md`](voice.md)).
2. **"Sometimes cool to use videos or gifs and add a bit of humor..."** Video and jokes became part of the style.
3. **"It feels cheap not funny and not good. also the background images are not good, videos are better."** That sample put big moving emoji stickers and old films in white boxes over AI still images. Since then: real full-screen video clips of real people, humour from timing ([`humour.md`](humour.md)), no stickers, no boxed clips, and AI stills only for something no footage can show.
4. **A pasted AI mascot on a reused, blurred set still read as a still image.** One set never carries many seconds, and a running gag works better as a data device (the EGP dollar meter) than as a pasted cut-out. A mascot, when a reel needs one, is filmed or real footage.
5. **The EGP reel, "this video is perfect":** real Pixabay clips marked real, muted; a running number that drops on each event; a chart built point by point on the words; every number dated and sourced; the product shown once, on screen only.

## The frame

- **1080×1920, 60 fps, black ground.** Two layers: the video plate (full-screen clips, cut on the frame grid) and the HTML layer over it (words, cards, charts, the caption).
- **Safe area:** important content stays in x 110-970 and y 230-1430. `edge_check.py` allows 10 px of slack at the bottom: it flags anything lit outside x 110-970 or y 230-1440. The top 12 % holds the app's header; the bottom holds the caption and the app's buttons.
- **The caption is one spoken word at a time:** Montserrat 600, 54 px, white, centred across the frame with its top at y 1462 and a soft black halo. Each word holds until the next starts (at most 1.6 s).

## Shots

- **A hard cut every 1-2 s, each on its spoken word:** the cut lands 0.05 s before the word (`c(line, word) - 0.05` in `plate_spec.py`). No transitions, no continuous camera.
- **Two kinds of shot:** a **clip shot** (the plate shows through, words on top) and a **card shot** (black, drawn in HTML: a big number, a chart, a table, the product). Alternate them. A run of card shots holds only while a new event lands every 1-2 s: EGP's 5.9 s chart adds a point, a stamp or a meter drop on each phrase, and reviewers accepted it, but a 12 s run of small, static cards was the biggest round-1 complaint.
- **Clips fill the frame** or the frame below a headline: `y0` starts the picture lower so a headline sits on black above it. A split screen is two halves with a 8 px white bar.
- **Clip grade:** contrast 1.06, saturation 0.9, a light vignette. Behind a card or a rate, a clip is darkened (`dark` 0.45-0.75) and softened (`blur` 1-6) so it moves but never competes.
- **Fades keep words readable on clips:** a black gradient from the top (`topFade`, about 600 px) under a headline and from y 1300 down (`botFade`) under the caption.
- **A slow push** (scale 1 → 1.03-1.04 over the shot) on card shots, so nothing is ever still.

## Type and colour

- **Headlines:** Anton, tall and condensed, 110-250 px; a hero number up to 400 px ("70%", "38%"). White, with one word in a state colour.
- **State colours:** yellow `#FFD21F` for dates and the key word, red `#FF4A3D` for loss, green `#3DDC84` for gain, grey `#9A9CA3` for small labels. Labels are Montserrat 600 in tracked caps, at least 36 px (the example's chart axis labels, 28-32 px, were flagged as too small to read).
- **Stamps:** a bordered Anton word, rotated -6° to 5°, slammed on its word ("DEVALUED", "AGAIN", "YOU GOT POORER", "STILL IN POUNDS").
- **Arrows:** small ↑ ↓ glyphs in the state colour next to a word ("PRICES ↑", "vs DOLLAR ↓"); a hand-drawn arrow that draws itself toward the person to send to.

## Devices

- **The running number (the EGP "dollar meter"):** "100,000 EGP" with its dollar value under it. It returns between clips and drops at each event in the story ($6,353 → $5,405 → $3,125 → $1,976 → $1,806), each drop red with a hit sound. A new reel picks its own running number: the price of one thing, a balance, a count.
- **A chart built point by point on the words:** one new point and segment per phrase, a white dot that pops in, a label with its date. The jump that is the story ("float") is red.
- **A table that fills on the words:** each cell pops in on its spoken word; the row turns red on the punchline.
- **Product cards** are the product's own screens, cropped to the part the voice is about, on black, with its icon and name above (EGP L10).
- **UI drawn in HTML,** when no real screen is needed: a bank-app balance card, a Follow button.

## Frame one and the end

- **Frame one is the cover:** the hook's result as big words over a dark, soft frame of the reel's main clip ("YOU LOST 70%", "100,000 EGP", "$6,353 → $1,806", with the dollar figure already falling). It must read on a phone grid, inside the 4:5 crop (start the headline below about y 300).
- **The end:** "SAVE THIS" with a bookmark, "SEND IT TO" with an arrow to the named person, the hook's clip back as that person (the callback), then a Follow button that a cursor presses on its centre into "Following ✓". The cursor's tip, not its box corner, lands on the label. Round 8 rated a dim grey "FOR MORE" over a small button the weakest screen: make the end card as big and bright as the rest.
