# The four files of a check

Keep one folder per check. All four are CSV files in UTF-8 with a header row. Put quotes around any text that holds a comma. Extra columns are allowed, such as a page title or your notes.

## questions.csv

| Column | What goes in |
|---|---|
| `id` | A short name that never changes, such as `W1` |
| `topic` | The reason to buy, spelled the same way each time |
| `lang` | The language, such as `en` or `ar` |
| `question` | The exact words asked |

## answers.csv

One row per question, tool and run, including answers without links.

| Column | What goes in |
|---|---|
| `question` | The question's `id` |
| `tool` | The tool and country, such as `chat-app-de` |
| `run` | `1`, `2` and so on |
| `status` | `ok`, or `failed` when no answer came |
| `named` | `yes` or `no`: does the answer name the product? Leave it empty when the try failed |

A failed try is reported but never counted as an answer. If you ask again and it works, give that answer the next run number.

## links.csv

One row per link. `question`, `tool` and `run` match a row in `answers.csv`.

| Column | What goes in |
|---|---|
| `quoted` | `yes` when the answer shows the link, `no` when the tool only read the page. For a search tool, every result is `yes` |
| `url` | The full address |

## leave-out.csv

| Column | What goes in |
|---|---|
| `site` | A domain without a path. It covers its subdomains too |
| `reason` | `own site`, `rival`, `app store`, `sells unmarked links`, `already asked` or your own words |

Use the store's own host, such as `play.google.com`, so the rest of the company's sites still count. The file may hold only its header row.

## How the share is worked out

For one tool and topic: answers that quote the site, divided by answers with status `ok`. With one run per question, that is the share of questions. The bar is 20%, and a site exactly on it stays. `--bar 30` changes it.

Subdomains count as separate sites, except `www`. The script stops and names the line when a file has a slip, such as an answer listed twice.
