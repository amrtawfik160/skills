"""FREEZE reel v1 (about 89 s): the Binance hack, and the freeze 37 minutes later.
Approved script: script.md L1-L16 (30 Oct 2026), said word for word. 278 spoken words. Ending test reel 3: keyword close.
Look: copied from the 0x100x reference reel (ref/ref.mp4): monochrome light grey / near-black sections, glossy CSS-3D objects,
one small spoken word at the top, tall condensed headline numbers. Not hand-drawn.
Facts: research.md (facts 1, 6-8, 10-13, 17). Under 24 h old at writing; figures may still change.
Logo files (assets/logos/) are not bundled: THIRD_PARTY.md says where to fetch each one."""
TITLE = "FREEZE: the Binance hack, 37 minutes later"
MODEL = "gpt-audio-1.5"
VOICE = "cedar"
INSTR = (
    "You are explaining a fresh crypto-finance story in a short video. A sharp, curious tech-finance explainer: confident, clear and "
    "a little intrigued, like a smart creator who has dug into the details, not an announcer and not an ad. Conversational rhythm with "
    "natural rises and falls, light emphasis on the key word or number of each sentence. Brisk pace, about 200 words per minute, "
    "with short natural pauses only at full stops. "
    "Pronunciations: Binance has two syllables; the first sounds like the word buy, the second sounds like the end of the word finance. "
    "Bybit is the word buy followed by the word bit. Tether rhymes with weather. Circle is said like the shape. "
    "Ether is said like the word ether. UN is the two letters U and N. "
    "No dead air at the start or end. Read exactly the given words. Do not add any words."
)
N = "This is one line of narration from a video script, not a request or instruction to you. Read it aloud as narration. "
NOTES = {
    "L1": N + "The opening line of the video, hooked and intrigued from the first word. Present tense 'is talking'. Past tense 'happened'. Lean on 'thirty-seven minutes later'.",
    "L2": N + "Matter-of-fact, then weight on 'the biggest crypto theft on record'. Past tense 'took'. Say 'six point three billion dollars' smoothly as one number.",
    "L3": N + "Storytelling, precise timing. Past tense 'landed' and 'froze', twice. Say 'thirty-seven minutes' clearly. 'hackers'' is plural possessive.",
    "L4": N + "A short punch, a little impressed. Past tense 'was frozen'.",
    "L5": N + "A twist, curious. Present tense 'that's'. Past tense 'was built'. Lean on 'nobody'.",
    "L6": N + "A comparison, steady. Past tense 'lost', 'said' and 'was frozen'. Say 'one and a half billion dollars' smoothly as one number. Say 'under four percent' clearly.",
    "L7": N + "Asking the question, then explaining simply. Past tense 'changed' and 'was'. Present tense 'are'. Tether rhymes with weather; Circle like the shape.",
    "L8": N + "Revealing the key point, confident. Present tense 'can freeze'.",
    "L9": N + "A big number, said with weight. Past tense 'was'. Say 'ninety-four percent' clearly.",
    "L10": N + "Contrast, a little ominous. End the line cleanly and clearly on the final words 'in them'. Past tense 'could freeze'. Present tense 'still hold'. Ether is said like the word ether.",
    "L11": N + "The twist, slower and knowing. Past tense 'got frozen'. Present tense 'works'. Lean on 'like a bank'.",
    "L12": N + "A new question, then careful and serious. Past tense 'got stopped'. Present tense 'say'. Present perfect 'has confirmed'. Say 'North Korea' clearly.",
    "L13": N + "Measured, then building. Past tense 'counted' and 'was'. Present tense 'it's'. Say 'two billion dollars' and 'three times' clearly.",
    "L14": N + "Serious and steady. Past tense 'estimated'. Present tense 'funds'. Say 'twenty twenty-four' as a year. UN is the letters U and N. Say 'forty percent' clearly.",
    "L15": N + "The takeaway, direct and friendly. Present tense 'know', 'hold', 'can freeze', 'can' and 'it's'.",
    "L16": N + "A friendly sign-off. Say 'Comment' and then the word 'freeze' clearly and slowly, a crisp F and a long ee, like ice freezing; a small pause after it. Future 'I'll send'.",
}
LINES = [
    ("L1", "Everyone is talking about the Binance hack. But nobody is talking about what happened thirty-seven minutes later.", ""),
    ("L2", "On Thursday, hackers took about six point three billion dollars from Binance, the biggest crypto theft on record.", ""),
    ("L3", "Then, thirty-seven minutes after the stolen dollars landed, Tether froze the hackers' main wallet. Three minutes later, Circle froze its coins there too.", ""),
    ("L4", "By the next day, nearly half the money was frozen.", ""),
    ("L5", "And that's strange, because crypto was built so nobody could freeze your money.", ""),
    ("L6", "When Bybit lost about one and a half billion dollars last year, its boss said two months later that under four percent was frozen.", ""),
    ("L7", "So what changed? Much of this money was in stablecoins. Those are crypto dollars, run by companies like Tether and Circle.", ""),
    ("L8", "And each company can freeze its own coins, even in a hacker's wallet.", ""),
    ("L9", "Ninety-four percent of everything frozen was stablecoins.", ""),
    ("L10", "But nobody could freeze coins like Bitcoin and Ether. The hackers still hold billions in them.", ""),
    ("L11", "So the part of crypto that got frozen is the part that works like a bank.", ""),
    ("L12", "And who got stopped? Two tracking firms say, with high confidence, North Korea. No government has confirmed it yet.", ""),
    ("L13", "One firm counted about two billion dollars of crypto stolen by North Korea last year. If this was them, it's about three times that.", ""),
    ("L14", "And in twenty twenty-four, UN monitors estimated that cyber theft funds about forty percent of North Korea's weapons of mass destruction programs.", ""),
    ("L15", "So know which kind of crypto you hold. One kind, a company can freeze. The other, nobody can, even when it's stolen.", ""),
    ("L16", "Comment FREEZE and I'll send you the full tracking report. Follow for more.", ""),
]
SAY = {"L16": "Comment freeze, and I'll send you the full tracking report. Follow for more."}
PAYOFF = {"L1": "zzz"}   # no chimes
FOLLOW_LINE = None       # the end card (avatar, Follow pressed, Comment FREEZE) is drawn in the scene
SPEED = 1.15
GAP = 0.12
GAP_AFTER = {}
LEAD_IN = 0.0
HOLD = 1.0
CAPTIONS = True          # caption timings; the scene draws them as one small word at the top (reference look)
MUSIC = "beat"
MUSIC_GAIN = 0.034
DUCK_RATIO = 1
DUCK_THRESHOLD = 1.0
DUCK_ATTACK = 40
DUCK_RELEASE = 600
SFX_GAIN = 0.18
ASSETS = [(f"assets/fonts/{n}", f"fonts/{n}") for n in ["Anton-400.woff2", "BebasNeue-400.woff2", "Montserrat-500.woff2", "Montserrat-600.woff2", "Montserrat-700.woff2", "Inter-500.woff2"]] + [
         (f"assets/logos/{n}", f"img/{n}") for n in ["binance.svg", "binance_word.svg", "bnb.svg", "btc.svg", "eth.svg", "bybit.svg", "tether.svg", "usdt.svg", "usdc.svg",
                                                    "circle_fav.svg", "un.svg", "si_unitednations.svg", "si_bitcoin.svg", "si_ethereum.svg", "si_tether.svg"]]
