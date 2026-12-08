# Worked example

Larder is a fictional recipe and meal-planning app. Its last notes covered 3.1.0. Version 3.1.1 shipped without notes, and 3.2.0 ships on Dec 8, 2026.

## Input

`git log v3.1.0..v3.2.0 --oneline`:

```text
f1a2b3c feat(planner): drag recipes onto days in week view (#412)
0c9d8e7 feat(shopping): share list via read-only link (#418)
5b6a7c8 feat(import): import recipe from web page URL (#420)
9e8f7a6 fix(timer): timers kept running after cook mode closed (#415)
3d4c5b6 fix(search): "creme" doesn't match "crème" (#421)
7a8b9c0 perf(recipes): virtualize recipe list (#409)
1f2e3d4 chore(deps): bump react-native to 0.76 (#410)
6c5b4a3 refactor(store): move planner state to new store (#411)
2b3c4d5 ci: cache gradle (#413)
8d7e6f5 feat(settings): metric/imperial toggle (#416)
4a5b6c7 fix(android): back button closes app from recipe editor (#419)
0f9e8d7 feat!: drop legacy .larder backup restore (#422)
5c6d7e8 fix(shopping): checked items reappear after sync (#423)
9a0b1c2 feat(cook): keep screen awake in cook mode (#414)
3e4f5a6 revert: "feat(cook): keep screen awake in cook mode" (#417)
7b8c9d0 style: run formatter (#424)
1d2e3f4 feat(planner): week start day setting (#425)
5f6a7b8 test: planner e2e (#426)
```

The labels below come from the app's English strings file: Import from web page, Share list, Week starts on, Units, Metric, Imperial, Cook mode, Restore backup, Export as JSON.

## What was left out, and why

| Commit | Why it is not in the notes |
| --- | --- |
| bump react-native | Nobody using the app sees a difference. |
| move planner state | A refactor. |
| cache gradle, run formatter, planner e2e | Build, style and tests. |
| keep screen awake, and its revert | Added and taken back in the same release, so it never shipped. |

## Output

```markdown
## December 2026

1 release

<a id="v3.2.0"></a>
### Larder 3.2.0 · Recipe import, shared lists and drag-to-plan

Dec 8 · Includes 3.1.1

#### New

- Import from web page turns a link to a recipe page into a Larder recipe, with its ingredients, steps and photo filled in for you to check before you save.
- Share list on a shopping list creates a link that anyone can open to see the list, without being able to change it.
- In the planner's week view, you can drag a recipe onto a day to plan it, and drag it to another day to move it.
- In Settings under Units, Metric and Imperial switch the amounts and oven temperatures in every recipe.
- In Settings under Planner, Week starts on lets you begin the planner's week on Monday or Sunday.

#### Improved

- The recipe list scrolls smoothly, even with thousands of recipes.

#### Fixed

- Closing Cook mode stops its timers, so a timer no longer rings after you have left the recipe.
- Search ignores accents, so searching for creme finds Crème brûlée.
- On Android, the Back button in the recipe editor goes back to the recipe instead of closing the app.
- Items you check off a shopping list stay checked after the list syncs.

#### Removed

- Restore backup no longer accepts the old .larder backup files. To keep one, open it in Larder 3.1 and choose Export as JSON before you update.
```

## Why it reads this way

- **Headline.** It names the three changes most people will notice, all from New.
- **Settings under New.** Units and Week starts on are things people could not do before, so they are new, led by where to find them.
- **Improved has one line.** The scrolling change is the only existing behavior that got better. The commit had no measured number that holds for most devices, so the line says what people notice instead.
- **Fixed lines say what works now.** None starts with "Fixed" or describes the code.
- **Removed says what to do.** People with old backups have one step to take, and it comes before they update.
- **Includes 3.1.1.** That version shipped without notes, so this entry covers it.

## A later patch

Two days later, 3.2.1 fixes one bug. The entry goes above 3.2.0, and the month's count becomes 2 releases.

```markdown
<a id="v3.2.1"></a>
### Larder 3.2.1 · Live updates on shared lists

Dec 10

#### Fixed

- A shared shopping list shows items you add on another device within a few seconds, without reopening the link.
```
