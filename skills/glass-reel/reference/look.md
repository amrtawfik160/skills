# Look: calm, monochrome, glossy

The look is copied from the 0x100x reference reel: mostly monochrome sections, one glossy object at a time, tall condensed numbers, tiny clean captions. [`look.png`](look.png) shows 8 frames of FREEZE. Every value below is in `examples/freeze/src/head.js` (`BGS`, `.chrome`, `#cap`) or `src/beats_b.js`.

## Sections and colour

- **Two grounds, switched per line:** soft light grey (`light`: a radial `#efefef` → `#e2e2e2` → `#cfcfcf`, the #e4e4e4-#d6d6d6 family) and near black (`dark` `#1b1c1e` → `#050505`, `black`, and `ice`, a cold blue-black for frozen beats). Each has a soft radial glow, brighter just above centre. Alternate them so the reel has a rhythm; two of the same kind in a row cross-fade, a light/dark change wipes (see `motion.md`).
- **Ink:** `#0e0e0f` on light, `#f2f2f2` on dark; secondary text at 78 % (`INK2`).
- **One accent per brand,** used only for that brand's object, glow or label: Binance gold `#F0B90B`, Tether green `#26A17B`, USDC blue `#2775CA`, Bitcoin orange `#F7931A`, Ether `#627EEA`, alarm red `#ff4a3d` for the attacker. A new reel picks its brands' own colours the same way.
- **One state colour for the story's key idea.** FREEZE used frost: icy white-cyan `#cfe9f5` → white, with seeded SVG ice crystals (`frostSVG`, `dendrite`) and a sweeping sheen (`sheen`). A new story picks its own state (a lock, a glow, a crack) and uses it for nothing else.

## Objects

- **Glossy CSS-3D objects, one hero per frame:** chrome or glass blocks (`box3` with gradient faces and a 1.5-2 px white edge), coins with thickness (`coin3`: 40 shaded edge slats, `metal()` shading from an upper-left key light), stacks (`cyl3`), buildings (the bank in `beat11`: columns, a pediment prism). Glass is a 4-18 % white gradient with a light border; chrome is a white-grey-dark-white gradient.
- **Every object sits on a soft contact shadow** (`shadow`) and, on dark, a faint glow of its accent behind it (`glowAt`).
- **A `stage3` per object,** with its own perspective origin at the object, so it never skews when it is off-centre.
- **Readable text never lives inside a 3D transform.** CSS 3D rasterises its layer and blurs the text on a phone. Put the card the viewer must read as a flat 2D layer in front of the 3D field (`heroW` in `beat1`).
- **Use CSS 3D first;** reach for three.js only when CSS cannot get there and the render stays deterministic.

## Type

- **Headlines:** Anton (or Bebas Neue), tall and condensed, 120-330 px, for the key numbers and words (`$6.3B`, `37:00`, `94%`, `≈3×`, `WHAT CHANGED?`, `FREEZE`). `.chrome` fills it with a chrome gradient on dark, `.chromeD` with a dark metal gradient on light.
- **The caption is one small word at the top:** the word being spoken, Montserrat 500, 36 px, centred at y = 168, `#f2f2f2` on dark and `#111111` on light. No big bottom captions. Each word holds until the next one starts, at most 1.6 s, so the top is never blank mid-speech.
- **Sentence cards:** the line's key phrase in Montserrat 600 at 44-54 px, each word fading up from a 6 px blur at its spoken time (`sentence`). One per line at most; the caption already shows the word, so the card carries the phrase that matters ("biggest crypto theft on record").
- **Labels:** Montserrat 600, never under 36 px (`label` clamps it); small tracked caps (`letter-spacing: 0.18-0.32em`) for kickers like "THURSDAY, 29 OCT 2026" or "MINUTES LATER".

## Brands, people and data

- **Real logos only:** Simple Icons, cryptocurrency-icons or the brand's own kit, on a dark glass card (`glassCard`) or as a coin face (`logoCoin`). Check each logo renders before use.
- **People appear as a licensed photo card** (Wikimedia Commons CC BY / CC BY-SA, or the person's own press kit) with name and title under it, like the reference's Larry Fink card. The credit line goes in the post caption, not on screen.
- **No news footage and no copied headlines** (copyright risk). A news wall is our own cards with an icon tile, a tag ("BREAKING", "MARKETS"), "now", and a line written from the facts.
- **Charts are thin:** a 5 px line, dotted 2 px gridlines, tick labels at 36 px, a glowing end dot (a blurred circle under a solid one), and a red dashed line for a projection or a "what if" (`beat13`).
- **A dotted globe for geography:** canvas dots from `assets/land_dots.json` (a coarse longitude/latitude grid of land points) on an orthographic projection, rotating to the place; the place's dots turn the alarm colour and a ring pulses (`beat12`).
- **Rings and bars for shares:** a thick arc that fills to the percentage with the number counting inside it (`beat9`), or a glass bar that fills with frost (`beat4`).

## End card

Light grey. The keyword big in Anton ("COMMENT" over "FREEZE", the keyword revealed in the state colour with a sheen on its spoken word), the promise as a sentence card ("I'll send you the full tracking report"), and a dark "Follow for more" pill that a cursor presses into "Following ✓" on "follow". A round profile avatar with the account name, as in the reference, fits above the keyword when the user supplies one.

## Phone-safe framing

Keep key content inside the pipeline's `SAFE` frame and out of the bottom 20 % (Instagram's UI). `#hsafe` scales the HTML layers by `T.safe` around the centre, the same as the SVG `SAFE`.
