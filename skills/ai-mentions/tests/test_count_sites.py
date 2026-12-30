import csv
import io
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path

SKILL = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(SKILL / "scripts"))

import count_sites  # noqa: E402

EXAMPLE = SKILL / "example"


def write_check(folder, questions, answers, links, leave_out):
    files = {"questions.csv": questions, "answers.csv": answers, "links.csv": links, "leave-out.csv": leave_out}
    for name, rows in files.items():
        with (Path(folder) / name).open("w", encoding="utf-8", newline="") as file:
            writer = csv.writer(file)
            writer.writerow(count_sites.COLUMNS[name])
            writer.writerows(rows)


def run(*args):
    out, err = io.TextIOWrapper(io.BytesIO(), encoding="utf-8"), io.StringIO()
    with redirect_stdout(out), redirect_stderr(err):
        code = count_sites.main([str(a) for a in args])
    out.seek(0)
    return code, out.read(), err.getvalue()


def section(text, title):
    return text.split(f"## {title}")[1].split("\n## ")[0]


class TheBar(unittest.TestCase):
    """Source: the skill keeps a site quoted in at least 20% of a topic's answers and drops the left-out ones."""

    def test_every_mix_of_up_to_11_answers(self):
        limit = 11
        kinds = ("failed", "silent", "read", "once", "twice")
        mixes = [
            (failed, silent, read, once, twice)
            for failed in range(limit + 1)
            for silent in range(limit + 1 - failed)
            for read in range(limit + 1 - failed - silent)
            for once in range(limit + 1 - failed - silent - read)
            for twice in range(limit + 1 - failed - silent - read - once)
        ]
        self.assertEqual(len(mixes), 4368)
        site, page = "potting-notes.example", "https://www.potting-notes.example/apps"
        with tempfile.TemporaryDirectory() as folder:
            for mix in mixes:
                states = [kind for kind, size in zip(kinds, mix) for _ in range(size)]
                # The other topic and the other tool always quote the site; neither may leak into the count.
                questions = [("other", "sick plants", "en", "Why is it yellow?")]
                answers = [("other", "chat", "1", "ok", "no")]
                links = [("other", "chat", "1", "yes", page)]
                for n, state in enumerate(states):
                    questions.append((n, "watering", "en", f"Question {n}"))
                    answers.append((n, "chat", "1", "failed" if state == "failed" else "ok", "" if state == "failed" else "no"))
                    answers.append((n, "search", "1", "ok", "no"))
                    links.append((n, "search", "1", "yes", page))
                    if state == "read":
                        links.append((n, "chat", "1", "no", page))
                    if state in ("once", "twice"):
                        links.append((n, "chat", "1", "yes", page))
                    if state == "twice":
                        links.append((n, "chat", "1", "yes", page + "#more"))
                answered = len(states) - mix[0]
                quoting = mix[3] + mix[4]
                for left_out in (False, True):
                    write_check(folder, questions, answers, links, [(site, "rival")] if left_out else [])
                    text = count_sites.report(count_sites.load(folder))
                    if quoting == 0:
                        expected = None
                    elif quoting * 5 < answered:
                        expected = "Below the bar"
                    else:
                        expected = "Left out" if left_out else "Sites to read"
                    found = [
                        title for title in ("Sites to read", "Left out", "Below the bar")
                        if f"| chat | watering | {site} | {quoting} of {answered} |" in section(text, title)
                    ]
                    rows = text.count(f"| chat | watering | {site} |")
                    self.assertEqual((found, rows), ([expected], 1) if expected else ([], 0), (mix, left_out))


class LeaveOut(unittest.TestCase):
    """Source: the skill drops rivals and app stores, whichever part of their site is quoted."""

    def test_a_listed_site_covers_its_subdomains_and_nothing_else(self):
        for host, reason in (
            ("leafpal.example", "rival"),
            ("blog.leafpal.example", "rival"),
            ("WWW.LeafPal.example", "rival"),
            ("notleafpal.example", None),
            ("leafpal.example.org", None),
        ):
            with self.subTest(host=host):
                site = count_sites.site_of("here", f"https://{host}/page")
                self.assertEqual(count_sites.reason_for(site, {"leafpal.example": "rival"}), reason)


class RepeatCheck(unittest.TestCase):
    """Source: the saved questions are asked again, and only like is compared with like."""

    def test_only_questions_answered_both_times_are_compared(self):
        code, text, _ = run(EXAMPLE / "repeat-check", "--before", EXAMPLE / "first-check")
        self.assertEqual(code, 0)
        # S6 failed in the repeat check, so 19 of the 20 questions remain.
        self.assertIn("| chat-app | 19 | 0 of 19 (0%) | 2 of 19 (11%) |", text)
        self.assertIn("| chat-app | sick plants | toplists.example | 2 of 9 | 2 of 9 |", text)
        self.assertIn("| chat-app | watering reminders | sproutlog.example | 0 | 1 of 10 |", text)

    def test_a_reworded_question_is_refused(self):
        with tempfile.TemporaryDirectory() as before, tempfile.TemporaryDirectory() as after:
            for folder, words in ((before, "Best plant app"), (after, "Best plant app this year")):
                write_check(folder, [("W1", "watering", "en", words)], [("W1", "chat", "1", "ok", "no")], [], [])
            code, text, error = run(after, "--before", before)
        self.assertEqual((code, text), (1, ""))
        self.assertIn("question W1: the question changed", error)


class BadFiles(unittest.TestCase):
    """Source: a slip in a hand-filled file must stop the count, not bend it."""

    def test_each_slip_is_named(self):
        question = ("W1", "watering", "en", "Best plant app")
        answer = ("W1", "chat", "1", "ok", "no")
        link = ("W1", "chat", "1", "yes", "https://potting-notes.example/")
        for expected, answers, links, leave_out in (
            ("listed twice", [answer, answer], [], []),
            ("not in questions.csv", [("W9", "chat", "1", "ok", "no")], [], []),
            ("named must be", [("W1", "chat", "1", "ok", "")], [], []),
            ("no answer with status ok", [("W1", "chat", "1", "failed", "")], [link], []),
            ("quoted must be", [answer], [("W1", "chat", "1", "maybe", "https://potting-notes.example/")], []),
            ("not a web address", [answer], [("W1", "chat", "1", "yes", "potting notes")], []),
            ("say why", [answer], [], [("leafpal.example", "")]),
        ):
            with self.subTest(expected), tempfile.TemporaryDirectory() as folder:
                write_check(folder, [question], answers, links, leave_out)
                code, text, error = run(folder)
                self.assertEqual((code, text), (1, ""))
                self.assertIn(expected, error)


if __name__ == "__main__":
    unittest.main()
