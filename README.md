# Skills

Agent skills for Claude Code, Codex, Cursor and other agents that read the [Agent Skills](https://agentskills.io/specification) format. Each skill lives in its own folder under `skills/`, with its own README, license and third-party notices.

## Skills

| Skill | What it does | Install |
| --- | --- | --- |
| [ai-mentions](skills/ai-mentions) | Finds the sites AI apps quote for your buyers' questions and drafts honest requests to them. | `npx skills add amrtawfik160/skills --skill ai-mentions` |
| [changelog-writer](skills/changelog-writer) | Writes user-facing changelogs and release notes, one dated entry per release. | `npx skills add amrtawfik160/skills --skill changelog-writer` |
| [codebase-steward](skills/codebase-steward) | Improves code safely and turns repeated agent mistakes into checks. | `npx skills add amrtawfik160/skills --skill codebase-steward` |
| [qa-testing](skills/qa-testing) | Hands-on product QA run as a real user, with screenshots and recordings as evidence. | `npx skills add amrtawfik160/skills --skill qa-testing` |
| [ux-review](skills/ux-review) | Reviews the UX of a screen or flow on the running product, backed by evidence. | `npx skills add amrtawfik160/skills --skill ux-review` |
| [product-demo-video](skills/product-demo-video) | Turns a real web app into a short demo video with mock data, cursor, zooms and captions. | `npx skills add amrtawfik160/skills --skill product-demo-video` |
| [fastcut-reel](skills/fastcut-reel) | Makes a vertical fast-cut reel from real video clips cut on the spoken words. | `npx skills add amrtawfik160/skills --skill fastcut-reel` |
| [game-dashboard](skills/game-dashboard) | Turns your work into a small pixel-art building where robots carry the real jobs. | `npx skills add amrtawfik160/skills --skill game-dashboard` |
| [glass-reel](skills/glass-reel) | Makes a vertical news-explainer reel in a glass-and-chrome style. | `npx skills add amrtawfik160/skills --skill glass-reel` |
| [sketch-reel](skills/sketch-reel) | Makes a vertical reel in a hand-drawn Excalidraw sketch style. | `npx skills add amrtawfik160/skills --skill sketch-reel` |

## Install

Install every skill with the [Skills CLI](https://skills.sh/docs/cli):

```sh
npx skills add amrtawfik160/skills --skill '*'
```

Install one skill by name with `--skill <name>`, as in the table. Add `-a claude-code -g` to install it globally for Claude Code. List what the repository offers with `npx skills add amrtawfik160/skills --list`.

To install by hand, copy a skill folder into your agent's skills folder. For Claude Code:

```sh
git clone https://github.com/amrtawfik160/skills.git
mkdir -p ~/.claude/skills
cp -r skills/skills/<name> ~/.claude/skills/<name>
```

Each skill's README lists what it needs to run, such as Node.js, Python or ffmpeg.

## Layout

```
skills/<name>/SKILL.md     the skill, plus its references, scripts and assets
skills/<name>/README.md    what it does and how to use it
skills/<name>/LICENSE      its license
.github/workflows/         checks for the skills that have tests
```

## License

[MIT](LICENSE). Third-party assets inside a skill keep their own licenses; see the notices in that skill's folder.
