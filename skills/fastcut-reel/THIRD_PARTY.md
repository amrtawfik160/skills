# Third-party assets and services

## Bundled

| File | Project | Licence |
|---|---|---|
| `assets/fonts/Anton-400.woff2` | [Anton](https://github.com/googlefonts/AntonFont) by Vernon Adams | SIL Open Font License 1.1 |
| `assets/fonts/BebasNeue-400.woff2` | [Bebas Neue](https://github.com/dharmatype/Bebas-Neue) by Dharma Type | SIL Open Font License 1.1 |
| `assets/fonts/Montserrat-*.woff2` | [Montserrat](https://github.com/JulietaUla/Montserrat) by Julieta Ulanovsky and contributors | SIL Open Font License 1.1 |
| `pipeline/` | The reel build pipeline, shared with [glass-reel](https://github.com/amrtawfik160/glass-reel) and [sketch-reel](https://github.com/amrtawfik160/sketch-reel) | MIT (this repository's licence) |
| `reference/look.png` | A frame sheet of the example reel: stills of Pixabay clips listed in `examples/egp/media/USED.tsv` (Pixabay Content License) and one frame of the Safi card (the author's own product), under our own words and cards | The stills keep their own licences; the MIT licence does not cover them |

The font licence and copyright lines are in [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).

## Fetched at setup or build time (not bundled)

| What | Where it comes from | Licence |
|---|---|---|
| HyperFrames and its headless Chrome | `npx hyperframes` ([npm](https://www.npmjs.com/package/hyperframes)) | Apache-2.0 (HyperFrames); Chrome's own terms |
| GSAP | loaded by the page template from jsDelivr | GSAP's standard licence ([gsap.com](https://gsap.com/licensing/)) |
| KaTeX and Plus Jakarta Sans | `setup.sh`, into `~/.cache/explainer-reel` | MIT; SIL Open Font License 1.1 |
| faster-whisper and its models | `setup.sh`, then downloaded on first use | MIT |
| puppeteer-core | `examples/egp/fetch.sh`, into `~/.cache/fastcut-reel/node` | Apache-2.0 |
| The voice | the OpenAI API, with your key | OpenAI's terms for generated audio |

## Clips in the example (not bundled)

`examples/egp/` uses 16 Pixabay videos under the [Pixabay Content License](https://pixabay.com/service/license-summary/) (free for commercial use, no credit required; no standalone redistribution). Apart from the stills in `reference/look.png`, they are not in this repository. [`examples/egp/media/USED.tsv`](examples/egp/media/USED.tsv) lists each by id, page, creator and time range, and `fetch.sh` downloads them with your own API key.

All sound effects and music are synthesised by `pipeline/scripts/sfxlib.py`, `examples/egp/sfx.py` and `examples/egp/music.py`; none is downloaded.

## Product screens (not bundled)

The example's L10 shows the Safi app (safimoney.com), the author's own product: its "Many currencies, one total" card and its app icon. Apart from one frame in `reference/look.png`, they are not in this repository, and they are not covered by its licence. `examples/egp/fetch.sh` takes them from the public site.
