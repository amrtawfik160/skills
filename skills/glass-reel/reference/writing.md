# Writing: lines that sound like a person

These rules come from the sibling sketch-reel skill, where each one fixed a real script. They apply to every glass reel. "The user" is the person the reels were made for.

## Writing the lines

The script must sound like a person telling a friend what they found, never like ad copy. Write it, check every line against the rules below (adapted for a voice), then run an editorial pass in a fresh-context subagent. Done when no line breaks a rule, or the table names the rule a line breaks on purpose, and every line passes the read-aloud test below.

**Natural first.** The writing rules cut ad copy; they never cut talk. The first Dark Horse Labs script obeyed every rule and still failed as "not natural at all": it was clipped fragments ("Ninety minutes. Twenty dollars."), "Take PocketBase, ..." list openers, and an editorial pass that stripped every connector and opinion to keep claims narrow. The rewrite the creator called great kept the narrator's spoken glue:
- **Connectors and opinions a person uses:** "There's actually a whole site...", "He literally wrote...", "My favourite one is...", "Then there's...", "which is basically AirDrop for...", "and I went through the list".
- **The read-aloud test:** say the line out loud as if to a friend across a table. If no one would say it that way, rewrite it. Fragments that only work as a headline go on screen instead.
- **Brief the editorial subagent with this section.** Tell it to cut ad copy and AI tells, and to keep spoken connectors, the narrator's opinions and first person. A claim gets narrowed by changing its words, not by deleting the voice around it.

**Voice and rhythm**
- **Spoken and warm**, with contractions ("he's", "can't", "that's") and varied sentence length.
- **One idea per sentence.** Split any sentence a listener would have to rewind.
- **Whole sentences carry the explanation.** Fragments are for the hook and the callback, at most two in a row ("No pull request. No human click."). Three in a row read as staccato.
- **First person where the narrator is curious:** "So I wanted to know how that could ever be safe." It opens a loop and makes the voice a person.

**Plain words**
- **Say what it does, with a mechanism or a number,** not how it feels: "It runs every test again itself", not "it's incredibly thorough". Cut any sentence that could sit unchanged in another product's reel.
- **The plain word wins:** use, help, many, if, is, has. Never leverage, utilize, facilitate, numerous, serves as, boasts, features.
- **No AI vocabulary:** additionally, crucial, delve, enhance, fostering, garner, intricate, landscape, pivotal, showcase, tapestry, testament, underscore, vibrant, game-changer, seamless.
- **No metaphor nouns:** paradigm, north star, flywheel, bedrock, harness, wedge, surface, vector. Name the concrete thing.
- **Active voice with the actor named:** "A brand new AI session tries to prove the plan wrong", not "the plan gets reviewed".
- **A strong verb instead of an adverb:** "shuts down", not "quickly stops".
- **Literal over figurative.** "Tries to prove the plan wrong" replaced "tears the plan apart". The one exception is a single teaching analogy the viewer already owns ("like a notebook written in pen"); use it once.
- **One name per thing for the whole reel.** The ledger stays "the ledger"; never cycle ledger, record, log and database.
- **A plain twin for every term a non-engineer can't picture,** in the voice and on screen: "pull request" sits beside "human click", and "append-only" becomes "Rows can be added. None can be erased."

**Patterns to cut**
- **Set-up phrases:** "The catch?", "Here's why", "Here's the thing", "Let's dive in". The creator rejected the first two. Lead straight into the fact.
- **"Not just X, but Y"** and forced groups of three. Use the real number of things.
- **"-ing" tails** ("..., showing how it works") and **vague sources** ("experts say"). Name the source or cut it.
- **Stacked hedges** ("could potentially"), **generic conclusions** ("the future is here") and **engagement bait** ("what do you think?").
- **Punctuation the voice can't say:** no em dashes, no colons joining two clauses, no parentheses. Use full stops and commas; the voice reads a colon as an odd pause.

**Lines that worked**
- **A limit as a plain sentence, with "though":** "A message he already sent can't be pulled back, though." / "Jev can't write Maya's replies, though. The chatbot still does that job."
- **Plain verbs:** "fits your business", not "leverage".
- **Quotes stay quotes:** keep a source's own words when you quote it ("I can't hold it from here, so that's yours").

## Claims

The claims rules in [`script.md`](script.md) apply. In addition:

- **Choose verbs the evidence supports.** A project list shows that Valor "works for" six companies; it does not show that they "hired" him.
- **Say which facts are self-reported.** When every fact comes from the subject's own repo or site, say so above the table.
- **List the illustrative parts above the table:** chat contents, code, scores, latencies, invented people.
- **Ask before showing a real person's or client's mistake** on screen, even unnamed.

## Endings

- **While you test endings** ([`script.md`](script.md), Close), the close follows the test's turn: the keyword close, or "Send this to <a named person>. Follow for more."
- **Choose one call to action:**
  - an address, said slowly ("Meet him at valorengels.com.");
  - an offer ("Book a call at example.com, and we'll take it from there.");
  - a comment keyword;
  - a yes-or-no debate question. This counts as engagement bait under the cut list, so flag it to the user when you use it.
- **Close with "Follow for more."** It is always the last line.
- **Say domains in `SAY`:** "valor engels dot com", "example dot A I". Give their pronunciation in `INSTR`.
- **When the voice can't say a domain, don't make it.** "valorengels.com" came back as "valor angels" in 14+ takes. The fix was to write the address big on screen, keep it there to the last frame, and say "His whole design is public. The link is on screen."
- **A share prompt names a person:** "send it to a developer who still reads every line" beats "share this".
