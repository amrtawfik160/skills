# Media: sources, licences, the log

Every picture in a fast-cut reel is either real footage from a library that allows commercial use, or drawn in HTML. Each item is cut, cropped and timed to a word; never post a library clip whole. All commands run from the project folder with `$PY $S/media.py`; keys are in [`pipeline.md`](pipeline.md) (Setup).

## Sources (checked 4 Nov 2026)

| Need | Source | Command | Rules |
|---|---|---|---|
| Real video of real people (reactions, hands, money, markets, offices), the default | Pixabay | `pixabay "<words>"`, `pixabay-sheet "<words>" tmp/s.jpg`, `pixabay-get <id>` | Pixabay Content License: free, commercial use, no credit needed. No recognisable brands or logos, no standalone resale, no misleading use of recognisable people. **Real footage only:** the commands drop clips Pixabay flags `isAiGenerated` or tags "ai generated", and `pixabay-get` refuses them. |
| More real video and photos | Pexels | `pexels "<words>" [video\|photo]`, `pexels-get <id>` | Pexels License: free, commercial, no credit required. Same no-logo rule. |
| Old 1940s-60s film, only when "old times" is the joke | Internet Archive, Prelinger collection | `ia-search "<words>"`, `ia-get <id>` | Public domain films only; `ia-get` refuses the rest. **Mute their audio:** songs inside old films can have their own copyright. Avoid logos in shot. 480p: full screen as "old film", never in a box. |
| The product's own screens | the product's public site or app | a capture script, like [`../examples/egp/tools/capture_safi.mjs`](../examples/egp/tools/capture_safi.mjs) | Only a product you own or may show. Crop anything that clashes with the voice. |
| A picture no library has | an image model | — | Last resort, never as a background. No text, logos or real people in the prompt. |

Also licence-checked, but not wired into this pipeline (a GIF or a Lottie file plays on its own clock, so it needs converting to frames swapped on the timeline first): Google Noto animated emoji (small accents only; licence not confirmed on Google's page, credit Google) and LottieFiles free animations (Lottie Simple License; check each creator's terms).

Pixabay tips: Egypt-specific footage is thin, so generic real clips are fine, but never show another country's landmark as the place the voice names. A reaction search ("shocked face", "covers face") returns many AI-made clips; read `pixabay-sheet` before downloading.

## Not usable

- **Meme GIFs from GIPHY or KLIPY:** most are film and TV clips owned by studios. Their APIs let apps show GIFs; they give no right to put them inside your own posted video.
- **YouTube green-screen meme clips:** copyrighted, and downloads are blocked.
- **Tenor:** its API shut down on 30 Jun 2026 (as checked on 4 Nov 2026).
- **Sora 2 video:** shut down on 24 Sep 2026 (as checked on 4 Nov 2026).
- **xkcd:** non-commercial licence only. Draw your own panels.
- **Anything copied from a reference video** the user shows.
- **Paid viral-clip licensing** (Jukin Media, Storyful) exists but costs per clip; use it only when the user asks.

## The log

- **`media/LOG.tsv`:** `media.py` appends one line per download: the file, its source page, its licence, the Pixabay id, the AI flag, the creator and the source size. Log product captures too (the example's `fetch.sh` does). A clip with no line here is a P1 in review.
- **`media/USED.tsv`:** one row per shot that uses a clip, written by you when the cut is final, tab-separated under this exact header (`fetch-used` reads `pixabay_id` and `source_size`): `shot  time_s  pixabay_id  page  real_or_ai  source_size  creator  what is on screen`. [`../examples/egp/media/USED.tsv`](../examples/egp/media/USED.tsv) is the shape; `media.py fetch-used` downloads every id in it again, which is how the example ships without its clips.
- **Delete unused clips** at the end and note them in `LOG.tsv` as removed.
- **Never commit clips, voice audio or renders** to a public repository; commit `USED.tsv` instead.
