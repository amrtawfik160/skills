#!/usr/bin/env python3
"""Count which sites AI apps and search tools quote, topic by topic.

    python3 count_sites.py CHECK_FOLDER [--bar 20] [--before EARLIER_FOLDER]

A check folder holds four CSV files, described in references/files.md:
questions.csv, answers.csv, links.csv and leave-out.csv.
The report is Markdown on standard output. Nothing is sent anywhere.
"""

import argparse
import csv
import sys
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlsplit

COLUMNS = {
    "questions.csv": ("id", "topic", "lang", "question"),
    "answers.csv": ("question", "tool", "run", "status", "named"),
    "links.csv": ("question", "tool", "run", "quoted", "url"),
    "leave-out.csv": ("site", "reason"),
}
MIN_QUESTIONS = 10


class CheckError(Exception):
    pass


def read_rows(folder, name):
    path = Path(folder) / name
    try:
        # utf-8-sig: spreadsheet apps put a byte order mark before the first column name.
        with path.open(encoding="utf-8-sig", newline="") as file:
            reader = csv.DictReader(file)
            missing = [c for c in COLUMNS[name] if c not in (reader.fieldnames or [])]
            if missing:
                raise CheckError(f"{path}: missing column {', '.join(missing)}")
            rows = []
            for row in reader:
                where = f"{path}, line {reader.line_num}"
                if None in row or None in row.values():
                    raise CheckError(f"{where}: wrong number of columns; quote any text that holds a comma")
                rows.append((where, {key: value.strip() for key, value in row.items()}))
            return rows
    except FileNotFoundError:
        raise CheckError(f"{path}: file not found") from None


def choice(where, row, column, allowed):
    if row[column] not in allowed:
        raise CheckError(f"{where}: {column} must be {' or '.join(allowed)}, not {row[column]!r}")
    return row[column]


def site_of(where, address):
    try:
        host = urlsplit(address if "//" in address else f"//{address}").hostname
    except ValueError:
        host = None
    if not host or "." not in host:
        raise CheckError(f"{where}: {address!r} is not a web address")
    return host.rstrip(".").removeprefix("www.")


def load(folder):
    questions = {}
    for where, row in read_rows(folder, "questions.csv"):
        if not all(row[c] for c in COLUMNS["questions.csv"]):
            raise CheckError(f"{where}: every column needs a value")
        if row["id"] in questions:
            raise CheckError(f"{where}: question {row['id']} is listed twice")
        questions[row["id"]] = row

    answers, failed = {}, []
    seen = set()
    for where, row in read_rows(folder, "answers.csv"):
        key = (row["question"], row["tool"], row["run"])
        if row["question"] not in questions:
            raise CheckError(f"{where}: question {row['question']!r} is not in questions.csv")
        if not row["tool"] or not row["run"]:
            raise CheckError(f"{where}: tool and run need a value")
        if key in seen:
            raise CheckError(f"{where}: this answer is listed twice")
        seen.add(key)
        if choice(where, row, "status", ("ok", "failed")) == "failed":
            failed.append(key)
        else:
            answers[key] = choice(where, row, "named", ("yes", "no")) == "yes"

    links = []
    for where, row in read_rows(folder, "links.csv"):
        key = (row["question"], row["tool"], row["run"])
        if key not in answers:
            raise CheckError(f"{where}: no answer with status ok in answers.csv for {', '.join(key)}")
        site = site_of(where, row["url"])
        if choice(where, row, "quoted", ("yes", "no")) == "yes":
            links.append((key, site, row["url"]))

    leave_out = {}
    for where, row in read_rows(folder, "leave-out.csv"):
        if not row["reason"]:
            raise CheckError(f"{where}: say why {row['site']} is left out")
        leave_out[site_of(where, row["site"])] = row["reason"]
    return {"questions": questions, "answers": answers, "failed": failed, "links": links, "leave_out": leave_out}


def reason_for(site, leave_out):
    """The reason for a site or the nearest parent domain on the leave-out list."""
    parts = site.split(".")
    for start in range(len(parts)):
        reason = leave_out.get(".".join(parts[start:]))
        if reason:
            return reason
    return None


def count(check, bar=20):
    """One row per site, tool and topic, most quoted first."""
    questions = check["questions"]
    totals = Counter((tool, questions[q]["topic"]) for q, tool, _ in check["answers"])
    quoting, pages = defaultdict(set), defaultdict(Counter)
    for key, site, url in check["links"]:
        group = (key[1], questions[key[0]]["topic"], site)
        quoting[group].add(key)
        pages[group][url] += 1
    rows = []
    for (tool, topic, site), keys in quoting.items():
        total = totals[tool, topic]
        rows.append({
            "tool": tool,
            "topic": topic,
            "site": site,
            "quoted": len(keys),
            "answers": total,
            "questions": len({key[0] for key in keys}),
            # Whole numbers, so a site exactly on the bar never falls to rounding.
            "reached": len(keys) * 100 >= bar * total,
            "reason": reason_for(site, check["leave_out"]),
            "page": min(pages[tool, topic, site].items(), key=lambda item: (-item[1], item[0]))[0],
        })
    rows.sort(key=lambda r: (r["tool"], r["topic"], -r["quoted"], r["site"]))
    return rows


def percent(part, whole):
    return f"{100 * part / whole:.0f}%" if whole else "none"


def table(head, rows):
    if not rows:
        return ["None.", ""]
    cells = [[str(cell).replace("|", "\\|") for cell in row] for row in rows]
    return ["| " + " | ".join(line) + " |" for line in [head, ["---"] * len(head), *cells]] + [""]


def tools_of(check):
    return sorted({key[1] for key in [*check["answers"], *check["failed"]]})


def warnings(check):
    out = []
    questions = check["questions"]
    for topic, size in Counter(q["topic"] for q in questions.values()).items():
        if size < MIN_QUESTIONS:
            out.append(f"{topic}: only {size} questions. Use at least {MIN_QUESTIONS}, or one answer weighs too much.")
    for tool in tools_of(check):
        keys = [key for key in check["answers"] if key[1] == tool]
        missing = [q for q in questions if q not in {key[0] for key in keys}]
        if missing:
            out.append(f"{tool}: no answer for {', '.join(missing)}. They are not in the shares.")
        failed = sum(key[1] == tool for key in check["failed"])
        if failed:
            out.append(f"{tool}: {failed} failed tries, not counted as answers.")
        if len({key[2] for key in keys}) == 1:
            out.append(f"{tool}: asked once. Answers change between runs, so this is a first look.")
    return out


def report(check, bar=20):
    rows = count(check, bar)
    lines = ["# Sites quoted by AI apps and search", "", "## What each tool did", ""]
    summary = []
    for tool in tools_of(check):
        keys = [key for key in check["answers"] if key[1] == tool]
        links = [link for link in check["links"] if link[0][1] == tool]
        left = Counter(reason_for(site, check["leave_out"]) for _, site, _ in links)
        left.pop(None, None)
        runs = Counter({key[2]: 0 for key in keys})
        for key in keys:
            runs[key[2]] += check["answers"][key]
        summary.append([
            tool,
            len(keys),
            sum(runs.values()),
            ", ".join(f"{run}: {named}" for run, named in sorted(runs.items())),
            len(links),
            ", ".join(f"{reason} {n} ({percent(n, len(links))})" for reason, n in left.most_common()) or "none",
        ])
    lines += table(["Tool", "Answers", "Naming the product", "Named, by run", "Links quoted", "Links to left-out sites"], summary)

    head = ["Tool", "Topic", "Site", "Answers quoting it", "Share", "Different questions", "Page quoted most"]

    def cells(row):
        return [row["tool"], row["topic"], row["site"], f"{row['quoted']} of {row['answers']}",
                percent(row["quoted"], row["answers"]), row["questions"], row["page"]]

    lines += [f"## Sites to read: quoted in at least {bar}% of a topic's answers", ""]
    lines += table(head, [cells(r) for r in rows if r["reached"] and not r["reason"]])
    lines += ["## Left out, though they reached the bar", ""]
    lines += table([*head, "Why"], [[*cells(r), r["reason"]] for r in rows if r["reached"] and r["reason"]])
    lines += ["## Below the bar", ""]
    lines += table(head, [cells(r) for r in rows if not r["reached"]])
    lines += ["## Read with care", ""] + [f"- {w}" for w in warnings(check) or ["No warnings."]] + [""]
    return "\n".join(lines)


def only(check, pairs):
    """The check cut down to the given question and tool pairs."""
    return {
        **check,
        "answers": {key: named for key, named in check["answers"].items() if key[:2] in pairs},
        "links": [link for link in check["links"] if link[0][:2] in pairs],
    }


def compare(before, after):
    """Before and after, over the questions the same tool answered both times."""
    for q in before["questions"].keys() & after["questions"].keys():
        for column in ("topic", "question"):
            if before["questions"][q][column] != after["questions"][q][column]:
                raise CheckError(f"question {q}: the {column} changed, so the two checks cannot be compared")
    pairs = {key[:2] for key in before["answers"]} & {key[:2] for key in after["answers"]}
    before, after = only(before, pairs), only(after, pairs)
    lines = ["# Before and after", ""]
    if not pairs:
        return "\n".join([*lines, "No question was answered by the same tool in both checks.", ""])

    def named(check, tool):
        values = [value for key, value in check["answers"].items() if key[1] == tool]
        return f"{sum(values)} of {len(values)} ({percent(sum(values), len(values))})"

    tools = sorted({tool for _, tool in pairs})
    lines += ["## Answers naming the product", ""]
    lines += table(["Tool", "Questions in both", "Before", "After"],
                   [[t, sum(tool == t for _, tool in pairs), named(before, t), named(after, t)] for t in tools])

    def shares(check):
        return {(r["tool"], r["topic"], r["site"]): f"{r['quoted']} of {r['answers']}" for r in count(check)}

    old, new = shares(before), shares(after)
    lines += ["## Answers quoting each site", ""]
    lines += table(["Tool", "Topic", "Site", "Before", "After"],
                   [[*key, old.get(key, "0"), new.get(key, "0")] for key in sorted(old.keys() | new.keys())])
    lines += ["Answers change between runs. Compare a move with the spread between runs before calling it progress.", ""]
    return "\n".join(lines)


def bar_value(text):
    value = int(text)
    if not 1 <= value <= 100:
        raise ValueError(text)
    return value


def main(argv=None):
    parser = argparse.ArgumentParser(description="Count which sites AI apps and search tools quote, topic by topic.")
    parser.add_argument("folder", help="folder with questions.csv, answers.csv, links.csv and leave-out.csv")
    parser.add_argument("--bar", type=bar_value, default=20, help="percent of a topic's answers a site must be quoted in, 1 to 100 (default 20)")
    parser.add_argument("--before", metavar="FOLDER", help="an earlier check to compare with")
    args = parser.parse_args(argv)
    # Questions come in every language; a Windows console may default to a code page that cannot print them.
    sys.stdout.reconfigure(encoding="utf-8")
    try:
        check = load(args.folder)
        text = report(check, args.bar)
        if args.before:
            text += "\n" + compare(load(args.before), check)
    except CheckError as error:
        print(f"error: {error}", file=sys.stderr)
        return 1
    print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
