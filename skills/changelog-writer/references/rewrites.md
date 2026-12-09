# Rewrites

Each pair turns a commit message or rough note into a changelog line. The product in these examples is a fictional notes app called Acme.

## New feature

```text
feat(export): add PDF export to note menu (#231)
```

**New:** Export as PDF in a note's More menu saves the note, with its images and checklists, as a PDF file.

Name the control, where it is, and what the person gets. The pull request number goes.

## New setting

```text
feat(settings): allow choosing default font size
```

**New:** In Settings under Appearance, Text size sets the size of note text in every note.

A setting is a new thing people can do, so it goes under New, led by where to find it.

## Several small changes to one screen

```text
feat(sidebar): show note count per folder
feat(sidebar): drag to reorder folders
style(sidebar): tighter spacing
```

**Improved:** Each folder in the sidebar shows how many notes it holds, and you can drag folders to put them in any order.

One bullet per surface reads better than fragments, as long as every change in it belongs to the same group. The spacing tweak is small polish nobody would look for, so it is left out. A fix on the same screen gets its own bullet under Fixed.

## Changed default

```text
chore: default sync interval 5m -> 1m
```

**Improved:** Notes sync every minute instead of every five minutes.

A new default changes what people see, so it belongs in the changelog, under Improved, with the new value.

## Performance

```text
perf(editor): lazy-render blocks outside viewport
```

**Improved:** A long note opens without a pause, and scrolling through it stays smooth.

Say what the person notices. Give a number only when it was measured and holds for most people.

## Bug fix with a known symptom

```text
fix(editor): pasting a URL in an H2 converted the line to paragraph (#244)
```

**Fixed:** Pasting a link into a heading keeps the heading's style instead of turning it into body text.

State what works now. "Instead of" names the old symptom so people recognize it.

## Crash

```text
fix: crash on launch when locale is tr_TR
```

**Fixed:** The app opens on devices set to Turkish.

Describe what now works, not the crash. Leave out locale codes.

## Platform-specific fix

```text
fix(android): back button exits app from editor
```

**Fixed:** On Android, the Back button in the editor returns to the note list instead of closing the app.

Start with the platform so other readers can skip it.

## Plan-limited feature

```text
feat(admin): SAML SSO for business workspaces
```

**New:** Workspace admins can require sign-in through their company's identity provider using SAML. `Business`

The plan tag tells everyone else this is not for them.

## Command-line or API change

```text
feat(cli): add --since flag to export
```

**New:** `acme export --since 2026-11-01` exports only notes changed on or after that date.

For a CLI, the command or flag is the label, so code formatting is right here.

## Developer change

```text
feat(api)!: GET /notes returns archived notes unless archived=false
```

**Improved**, in the Acme API entry: `GET /notes` returns archived notes too. To keep the old list, add `archived=false` to the request.

What an API sends or accepts goes in the developer entry, even when apps built on it will show more notes.

## Removal with a replacement

```text
feat!: remove legacy .acme backup format
```

**Removed:** Restore backup no longer accepts the old .acme backup files. To keep one, open it in Acme 3.1 and choose Export as JSON before you update.

A change people must act on says what to do, and goes first in its group.

## Lifted limit

```text
feat(upload): raise attachment limit from 25MB to 100MB
```

**Improved:** Attachments can be up to 100 MB, up from 25 MB.

A raised limit is better behavior, so it is Improved. A limit that no longer exists at all goes under Removed: "Attachments are no longer limited in size."

## Security fix

```text
fix(share): enforce share link expiry on the server (security)
```

**Fixed:** A shared link stops working at the moment it expires, including for someone who already has the page open.

Say what is safer. Never describe how the old behavior could be abused. Add an advisory identifier only when the project publishes one.

## Left out

```text
refactor(store): migrate to new state library
chore(deps): bump eslint to 9.2
ci: cache node_modules
test: add e2e for export
revert: "feat(editor): typewriter mode"
```

None of these change what a person sees. The reverted feature never shipped, so it does not appear either.
