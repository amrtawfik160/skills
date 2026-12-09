# Egyptian pound reel (fast-cut style, real clips): the builder brief (4 Nov 2026)

The brief the build agent worked from, with local paths removed. Build a vertical reel (1080x1920, 60 fps), about 55-60 s, in English. The user approved the script ("perfect"), hook A and the fast-cut style with real video clips. It quietly promotes the Safi budget app (safimoney.com): Safi appears only in L10, on screen, never said by the voice, and there is no "download".

## Inputs
- The skill's rules: real full-screen video clips, humour from timing, no emoji stickers, no clips in white boxes, no AI still backgrounds.
- Script: `script.md`, L1-L11, every word exactly. Facts: `research.md`.
- Media: `media.py pixabay "<words>"` (real footage only). Mute clip audio. No visible brand logos. Log every clip.
- Safi assets: the site's "Many currencies, one total" card at 3x in the dark theme, once with the base currency on US dollars and once on Egyptian pounds, plus the app icon. Crop out the card's bottom footnote line ("Rates used here: ... 1 USD = 48.50 EGP"): it clashes with the 55 in the voice.
- Downloads send a generic User-Agent and no personal data.

## Voice
gpt-audio-1.5, voice cedar, dry with a smile, 185-195 words a minute while speaking, never over 200. Length 55-60 s, never over 63 s. Gaps 0.12-0.15 s; about 0.3 s after L1, L2 and L7. Pronunciation: "2022" twenty twenty-two; "2024" twenty twenty-four; "2023" twenty twenty-three; "fifteen pounds seventy" as written; L1 "Without spending a single pound." dry, a beat before it; L2 three short flat beats; L9 "you got poorer" flat. Each line is narration, not a request to the model.

## Running visual
No mascot. The running gag is a "dollar meter": a big "100,000 EGP" with its dollar value under it that drops at each devaluation in the story ($6,353 → about $1,806), each drop with a hit sound. It comes back between real clips.

## Shots (a new picture every 1-2 s, every cut on its word)
| # | Shots |
|---|---|
| 1 | Frame one is the cover: "100,000 EGP" big, "$6,353 → $1,806" under it with the dollar figure falling, headline "YOU LOST 70%" (readable on a phone). Then a real clip of someone proudly counting cash; on "Without spending a single pound" a freeze frame and punch-in on their face, record-scratch stop. |
| 2 | A bank-app balance "100,000.00 EGP" drawn in HTML; "Same number." "Same zeros." each as a big word; on "a lot less money" the money shrinks (a real clip). |
| 3 | A rate card "1 USD = 15.70 EGP · March 2022". |
| 4 | A chart of the dollar in pounds, built point by point on the words: 15.74 (Mar 2022), 18.5 (Mar 2022), about 32 (Jan 2023), 50.6 (Mar 2024). "devalued" and "Then again" are hard cuts with a hit; "float" shows the line jumping; a real clip of a shocked face on "past fifty". |
| 5 | "1 USD = 55.37 EGP · today", then the dollar meter falls from $6,353 to $1,806 on the words, with a real clip reaction. |
| 6 | Real clips of a market or shop and prices; "38%" huge on "thirty-eight percent", with "inflation, Sept 2023" small. |
| 7 | Split screen: "vs DOLLAR ↓" and "vs PRICES ↓" on "twice". |
| 8 | "ONE HABIT"; a real clip of someone writing in a notebook. |
| 9 | A simple table: month, total in EGP, total in USD; EGP goes up, USD goes down, the row turns red on "you got poorer". |
| 10 | The Safi card in USD, then a switch to EGP (as if tapping EGP), as a clean card on black, with the small Safi icon and "Safi" name on screen. No voice mention, no "download". |
| 11 | "SAVE THIS", a share arrow toward "the friend who counts in pounds", a cursor presses a Follow button on its centre on "Follow". |

Find clips with searches like: counting money, cash wallet, shocked face, market prices, grocery shopping, writing notebook, cairo, egypt, nile, calculator. Egypt-specific footage on Pixabay is thin; generic real clips are fine. Do not show non-Egyptian landmarks as if they were Egypt.

## Run
1. Set up, record the voice (word check on every line), fit the length.
2. Build, render, and review with a NEW reviewer subagent each round until no P1 or P2, at most 8 rounds; then report what is left. The reviewer scores: is it gripping and a little funny; does every number match research.md; does each cut land on its word; real clips, not stills; looks premium, not cheap; Safi only in L10 and it reads as a tool, not an ad. After the last fix, a new reviewer sees the exact delivered file.
3. Deliver the MP4 and a cover PNG. Report: length, words per minute, clips used with Pixabay ids, review rounds and verdict, open issues with timestamps, what to check by ear. Delete temporary frames when done. Upload or post nothing.

## How it went
8 review rounds, each by a new reviewer. Round 1 found 8 P2s; rounds 2-7 found 1-3 each; round 8, on the exact delivered file, found 0 P1 and 0 P2. The delivered reel ran 60.8 s at 194.8 words a minute. The open P3s are listed in the skill's `reference/review.md`.
