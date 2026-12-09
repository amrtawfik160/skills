# Templates

Replace `Acme`, versions, dates and bullets. Keep the order and spacing.

## A new changelog file

```markdown
# What's new in Acme

Updated Dec 8, 2026. Release notes for Acme, newest first.

## December 2026

1 release

<a id="v1.0.0"></a>
### Acme 1.0.0 · Headline of three to seven words

Dec 8

#### New

- Sentence.
```

When one changelog covers several products or apps, name them in the top line: "Release notes for the Acme app, the Acme CLI and the Acme API, newest first." Each entry heading still starts with the product it belongs to.

## A full release entry

```markdown
<a id="v2.4.0"></a>
### Acme 2.4.0 · Shared folders, quick capture and offline search

Dec 8 · Includes 2.3.1 and 2.3.2

#### New

- Sentence.

#### Improved

- Sentence.

#### Fixed

- Sentence.

#### Removed

- Sentence.
```

## A patch entry

```markdown
<a id="v2.4.1"></a>
### Acme 2.4.1 · Faster, more reliable sync

Dec 10

#### Fixed

- Sentence.
```

## A developer entry

API, SDK, webhook payload and other machine-interface changes get their own entry beside the app's, with the same groups and wording rules. It carries the API's own version, or the app's version when the API has none, and counts toward the month's releases.

```markdown
<a id="api-v2.4.0"></a>
### Acme API 2.4.0 · Archived notes in note lists

Dec 8

#### Improved

- `GET /notes` returns archived notes too. To keep the old list, add `archived=false` to the request.
```

## A new month

Add the month heading above the previous month, and start its count at 1.

```markdown
## January 2027

1 release

<a id="v2.5.0"></a>
### Acme 2.5.0 · Headline of three to seven words

Jan 6

#### New

- Sentence.

## December 2026

3 releases
```

## Optional status line

Under the top line, for a page that lists many releases:

```markdown
Latest 2.4.1, Dec 10, 2026 · 42 releases.
```

## HTML

For a web page, keep the same order and words.

```html
<section class="changelog-month">
  <h2>December 2026</h2>
  <p class="changelog-count">3 releases</p>

  <article class="changelog-entry" id="v2.4.0">
    <time datetime="2026-12-08">Dec 8</time>
    <h3><a href="#v2.4.0">Acme 2.4.0</a> <span class="changelog-headline">Shared folders, quick capture and offline search</span></h3>
    <p class="changelog-includes">Includes 2.3.1 and 2.3.2</p>

    <h4>New</h4>
    <ul>
      <li>Sentence.</li>
      <li>Sentence. <span class="changelog-plan">Teams</span></li>
    </ul>

    <h4>Fixed</h4>
    <ul>
      <li>Sentence.</li>
    </ul>
  </article>
</section>
```
