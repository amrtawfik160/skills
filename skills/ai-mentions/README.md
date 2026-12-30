# AI mentions skill

An agent skill that helps a product get named by AI apps and search without buying links. Your agent writes the questions your buyers ask, records which sites AI apps and search tools quote, counts them by topic, and drafts one honest request for each independent site worth asking. It sends nothing and spends nothing until you say yes.

It cannot promise a mention. For some products, a better store page or clearer pages on your own site will do more, and the skill tells you when that is so.

## Install

```sh
npx skills add amrtawfik160/skills --skill ai-mentions
```

Or copy this folder into your agent's skills folder, for example `~/.claude/skills/ai-mentions`.

The counting script needs Python 3.10 or later and no packages.

## Use

> Use the ai-mentions skill for my app. Its site is … and my buyers are in Germany. Find which sites AI quotes and draft the requests. Send nothing yet.

## What is in it

- `SKILL.md`: the steps, from questions to the repeat check
- `references/files.md`: the four files a check is kept in
- `references/requests.md`: how to write a request
- `scripts/count_sites.py`: counts quoted sites and compares two checks
- `example/`: a made-up plant app taken through the whole method
- `tests/`: run them with `python3 -m unittest discover -s tests`

## Why mentions and not links

In a [May 2025 Ahrefs study of 75,000 brands](https://ahrefs.com/blog/ai-overview-brand-correlation/), being mentioned on other sites went with showing up in Google's AI Overviews (0.664) far more than the number of backlinks did (0.218). That is a correlation, and the study says it does not show cause.

## License

MIT
