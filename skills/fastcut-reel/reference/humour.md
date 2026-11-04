# Humour: timing, not stickers

The jokes come from **when** a picture or a sound lands, never from decoration. A sample with big emoji stickers and boxed old films was rejected as "cheap not funny" ([`look.md`](look.md), Why). Every reviewer of the EGP reel named the same strongest moments, and all are timing: the freeze on "a single pound", the meter falling over the woman who covers her face, and the callback at the close.

## The moves

- **The reaction cut.** A real clip of a face reacting lands on the joke word: a man's jaw drops on "past **fifty**"; a woman slowly covers her face as the dollar meter counts down and her hands reach her cheeks on "eighteen **hundred**". Search for the reaction ("shocked face", "covers face", "jaw drop"), then pick the in-point (`ss`) so the reaction's peak falls on the word.
- **Freeze + punch-in + record scratch + silence.** On the punchline word the clip freezes (`still=True`), the crop tightens on the face (a smaller `ch`: up to about 2.5× on a 4K source), a short shake starts (`shake_at=0.0`), a white flash and a record-scratch sound hit, and the music cuts to silence until the next line (`music.py`). EGP: the proud cash counter freezes into a squint on "a **single** pound" (5.82 s). On a 1080p source stay under about 2× or it goes soft.
- **The hit on the event.** An action in a clip lands exactly on its word: the hammer meets the piggy bank on "**shrank**". Measure the impact time in the clip once (`SMASH = 5.75` s) and set the in-point from it: `ss = SMASH - (word time - cut time) * rate`.
- **The contrast cut.** A thick stack of notes on "Just a lot...", then one lonely spinning coin, slowed to half speed, on "...less money."
- **The flat line and the silence.** A deadpan line ("you got poorer") gets a stamp, and the music stops under it until the next line. Silence after a punchline sells it; a reviewer flagged that it must sound intended, so cut it cleanly (8 ms edges) and end it on the next line (EGP: about 1.3 s after the freeze).
- **The callback.** The hook's clip returns at the close as the person to send it to: the cash-counting man from L1 is "THIS FRIEND" with a "STILL IN POUNDS" stamp.
- **The running number.** Each drop of the dollar meter is a small joke that repeats: red, a quick count, a hit sound.
- **Stamps on the key word.** "DEVALUED", then "AGAIN" slammed beside it on "Then again."

## Rules

- **One joke per beat, on its word.** A joke 0.3 s early or late is not a joke; check it frame by frame.
- **The joke must survive a mute viewer:** the picture alone (the frozen squint, the covered face) carries it.
- **Real people react, not illustrations** ([`look.md`](look.md), Why; [`media.md`](media.md), Not usable).
- **Fit the audience.** A clip that is fine in one place can put viewers off in another: reviewers flagged pork in a market clip, a piggy bank, a drink can that reads as beer, and foreign banknotes under a "pounds" joke for an Egyptian audience ([`review.md`](review.md)).
