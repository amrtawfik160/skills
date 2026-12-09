# Changelog writer skill

An agent skill that writes clean, user-facing changelogs and release notes. Give it a commit range, a list of merged pull requests or rough notes, and it writes one dated entry per release: a short headline, then New, Improved, Fixed and Removed groups in plain present-tense sentences that name what people see on screen. It leaves out refactors, dependency bumps, CI and anything else nobody using the product can notice.

## What an entry looks like

This is part of the worked example in [`references/example.md`](references/example.md), rendered as it appears in a changelog:

### Larder 3.2.0 · Recipe import, shared lists and drag-to-plan

Dec 8 · Includes 3.1.1

#### New

- Import from web page turns a link to a recipe page into a Larder recipe, with its ingredients, steps and photo filled in for you to check before you save.
- Share list on a shopping list creates a link that anyone can open to see the list, without being able to change it.
- In the planner's week view, you can drag a recipe onto a day to plan it, and drag it to another day to move it.

#### Improved

- The recipe list scrolls smoothly, even with thousands of recipes.

#### Fixed

- Search ignores accents, so searching for creme finds Crème brûlée.
- On Android, the Back button in the recipe editor goes back to the recipe instead of closing the app.

#### Removed

- Restore backup no longer accepts the old .larder backup files. To keep one, open it in Larder 3.1 and choose Export as JSON before you update.

## Install

Copy the `skills/changelog-writer` folder of the [skills repository](https://github.com/amrtawfik160/skills) into your agent's skills folder, for example `~/.claude/skills/changelog-writer` for Claude Code, or into `.claude/skills/` inside a project to share it with everyone working there.

## Use

Ask your agent for release notes, for example:

- "Write the changelog entry for 2.4.0 from the commits since v2.3.0."
- "Add this week's release to CHANGELOG.md."
- "Turn these merged pull requests into release notes."
- "Clean up our changelog so every line reads the same way."

The rules, steps and checklist are in [`SKILL.md`](SKILL.md). The `references/` folder holds copy-ready templates (Markdown and HTML), commit-to-changelog rewrites for each kind of change, and a full worked example.

## License

MIT
