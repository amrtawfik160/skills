---
name: changelog-writer
description: Write clean, user-facing changelogs and release notes - one dated entry per release with a short headline and New, Improved, Fixed and Removed groups written as plain present-tense sentences. Use when asked to write, update or tidy a changelog, release notes or a what's-new page, or to turn commits, pull requests or rough notes into notes people can read.
---

# Changelog writer

Turn what shipped into notes a person using the product can scan in seconds: what they can do now, what works better, what was broken and works now, and what is gone. Every line describes the product as it behaves after the release, in the words the product shows on screen.

## Output shape

```markdown
# What's new in Acme

Updated Dec 8, 2026. Release notes for Acme, newest first.

## December 2026

2 releases

<a id="v2.4.0"></a>
### Acme 2.4.0 · Shared folders, quick capture and offline search

Dec 8 · Includes 2.3.1

#### New

- One change, written as a full sentence.

#### Improved

- One change, written as a full sentence.

#### Fixed

- One change, written as a full sentence.

#### Removed

- One change, written as a full sentence.
```

- **Order.** Newest first. Month headings carry the month and year, with a release count under each.
- **One entry per published release.** The entry date is the short month and day, such as Dec 8. The year lives in the month heading.
- **Heading.** Product name, version, then a headline of 3 to 7 words naming the two or three changes people will care about most, such as "Shared folders, quick capture and offline search" or "Calmer notifications and faster startup". Sentence case, no period, no marketing words.
- **Includes line.** When the entry rolls up versions that never got notes of their own, add `Includes 2.3.1` or `Includes 2.3.1 and 2.3.2` after the date.
- **Groups.** Always New, Improved, Fixed, Removed, in that order. Leave out a group with nothing in it. Add no other groups: no Chores, Refactors, Changed or Breaking. A change people must act on goes first in its group and says what to do.
- **Audience limits.** A change only some plans get ends with the plan as a tag, such as `` `Teams` ``. A change on one platform starts with it: "On Windows, ...".
- **Size.** A large release can run to 30 bullets. A patch can be one bullet. Do not pad.

Copy-ready skeletons, including HTML, are in [references/template.md](references/template.md).

## Writing each line

1. **One change per bullet**, or a few changes to the same screen joined in one sentence. One or two sentences, usually under 40 words, ending with a period.
2. **Present tense, as the product is now.** "Search finds notes by their tags." Never "Added tag search", "We added" or "Users can now".
3. **Say where, when it helps someone find it.** "In Settings under Sync, ...", "On a shared folder, ...", "While you are offline, ...", "When an upload fails, ...".
4. **Name controls exactly as the product shows them**, with its capitalization, in plain text: Export as PDF, Try again, Settings under Account. No quotes, bold or code formatting for UI labels. Use code formatting only for what a person types or reads literally: commands, flags, file names, settings keys, API fields.
5. **Talk to the reader as "you".** Call the product by its name or "the app".
6. **A Fixed line states what works now**, with the old symptom only when readers will recognize it: "Pasting a link into a heading keeps the heading's style instead of turning it into body text." Never "Fixed a bug where..." or "Fixed an issue with...".
7. **A Removed line says what is gone and what to use instead**: "The Classic theme is gone, and notes that used it switch to Light." A restriction that is lifted also goes here: "Uploads are no longer limited to 25 MB."
8. **Plain and specific.** No hype (excited, powerful, seamless, blazing, delightful), no exclamation points, no emoji, no "various bug fixes and improvements".
9. **Numbers only when they are real and measured.** Otherwise state what the person sees: "A long note opens without a pause."
10. **Nothing internal.** No people's names, ticket or pull request numbers, commit hashes, branch names, code names, class names or source file paths.

Commit-style lines rewritten into changelog lines, one for each kind of change, are in [references/rewrites.md](references/rewrites.md).

## Which group

| Group | Use it when | Example opening |
| --- | --- | --- |
| New | People can do something they could not do before: a feature, screen, setting, integration or platform. | "Share list creates a link..." |
| Improved | Something that existed works better, looks different, accepts more, explains itself better, or has a new default. | "A long recipe list scrolls..." |
| Fixed | Something that did not work as people expected now does. | "On Android, the Back button..." |
| Removed | Something people could see or use is gone, or a limit or restriction no longer applies. | "Restore backup no longer accepts..." |

## What to leave out

- Changes nobody using the product can notice: refactors, tests, CI, build scripts, code style, internal docs and tooling.
- Dependency bumps, unless people notice the result, such as a security fix or a newly supported platform. Then describe the result.
- Work that was added and reverted, or added and removed again, within the same release.
- Fixes for bugs that never shipped in a published version.

For a security fix, say what is safer and whom it protects, never how to exploit the old behavior.

## Steps

1. **Collect.** Get the product name, version and release date, and what shipped: `git log <last-tag>..HEAD`, merged pull requests, issue titles, or the user's own notes. Read the existing changelog if there is one.
2. **Filter.** Drop everything in "What to leave out". When a commit message is unclear, read its diff before deciding.
3. **Find what a person sees.** For each remaining change, read the diff, UI strings, locale files, help text or CLI `--help`, and copy labels exactly. If you cannot find the real label, describe the control in plain words rather than invent one.
4. **Merge and classify.** Join changes to the same surface into one bullet, then put each bullet in its group.
5. **Order.** In each group, put the change most people will notice first, and keep bullets about the same area next to each other.
6. **Headline.** Name the top two or three items from New and Improved in 3 to 7 words.
7. **Place it.** Add the entry at the top of its month, adding the month heading if it is missing. Update the month's release count and the Updated line at the top of the file. Roll versions with no entry of their own into an Includes line.
8. **Check.** Go through the checklist below, fix what fails, then show the result.

Never invent a version number, a date or a feature. If one is missing, ask, or leave a visible placeholder such as `X.Y.Z`.

If the project already has a changelog in another format, keep its headings and dates unless the user asks to switch, and still write every bullet by these rules.

## Checklist

- [ ] Every bullet is a full sentence in present tense that ends with a period.
- [ ] No bullet starts with Added, Fixed, Updated, Improved, Removed, We or Various.
- [ ] Every UI label matches the product's own wording and capitalization.
- [ ] Groups appear in the order New, Improved, Fixed, Removed, and none is empty.
- [ ] The headline is 3 to 7 words, in sentence case, with no period.
- [ ] No internal-only change, ticket or pull request number, hash, person or code name appears.
- [ ] No hype word, exclamation point or emoji appears.
- [ ] Entry dates read like Dec 8, month headings like December 2026, and the top line like Updated Dec 8, 2026.
- [ ] Release counts and the Updated line match the entries.

A full worked example, from a raw commit log to a finished entry, is in [references/example.md](references/example.md).
