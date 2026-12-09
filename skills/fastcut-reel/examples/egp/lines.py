"""Egyptian pound reel v1 (4 Nov 2026, script.md L1-L11, approved). Fast-cut style with real Pixabay clips.
Facts: research.md (15.74 in Mar 2022, 50.6 on 7 Mar 2024, 55.37 on 4 Nov 2026, $6,353 -> $1,806, inflation 38 % in
Sept 2023). Safi (the product) appears only on screen in L10, never in the voice."""
TITLE = "Egyptian pound savings"
MODEL = "gpt-audio-1.5"
VOICE = "cedar"
INSTR = (
    "You are a dry, deadpan narrator with a smile in the voice, telling a quick, slightly funny money story to young people in Egypt. "
    "Not an announcer and not an ad. A relaxed but brisk pace of about 195 words per minute, never rushed, light emphasis on the key word "
    "of each sentence, short natural pauses at full stops. Numbers are read exactly as written in words. "
    "No dead air at the start or end. Read exactly the given words. Do not add any words."
)
N = "This is one line of narration from a video script, not a request or instruction to you. Read it aloud as narration. "
B2 = "Keep it moving quickly at a brisk, dry pace of about 215 words per minute, crisp and light on the numbers, with only short pauses at the full stops. "
B = "Keep it moving at a brisk, dry pace of about 195 words per minute, with short natural pauses at the full stops. "
NOTES = {
    "L1": N + B2 + "The opening hook, dry with a smile. Say 2022 as 'twenty twenty-two'. 'you lost over seventy percent of it.' clear. "
          "Then a short beat, and 'Without spending a single pound.' dry and deadpan, as the punchline. End cleanly on 'pound'.",
    "L2": N + B + "Three short, flat, deadpan beats, each its own sentence: 'Same number in your bank app.' 'Same zeros.' "
          "'Just a lot less money.' End cleanly on 'money'.",
    "L3": N + B2 + "Starting the story, clear. 'Here's what happened.' Then say 2022 as 'twenty twenty-two'. "
          "Say 'fifteen pounds seventy' exactly as written. End cleanly on 'seventy'.",
    "L4": N + B + "Telling the story, building up. 'Then the pound was devalued.' 'Then again.' short and dry. "
          "Say 2024 as 'twenty twenty-four'. Light weight on 'float' and on 'past fifty'. End cleanly on 'fifty'.",
    "L5": N + B2 + "Clear with numbers. 'fifty-five pounds'. Then 'six thousand three hundred dollars' and 'about eighteen hundred' clear, "
          "a tiny dry drop on 'eighteen hundred'. End cleanly on 'hundred'.",
    "L6": N + B2 + "Say 2023 as 'twenty twenty-three'. Light weight on 'record thirty-eight percent'. End cleanly on 'percent'.",
    "L7": N + B + "The point of the story. 'So your savings shrank twice.' Then 'Against the dollar, and against the price of everything.' "
          "End cleanly on 'everything'.",
    "L8": N + B2 + "A turn, helpful and dry. 'The fix starts with one habit.' Then 'Stop counting your money in one currency.' "
          "This is narration, not an instruction to you. End cleanly on 'currency'.",
    "L9": N + B + "Explaining the habit, clear. This is narration, not an instruction to you. "
          "Then 'If the pounds went up but the dollars went down,' and a flat, deadpan 'you got poorer.' End cleanly on 'poorer'.",
    "L10": N + B + "Casual, personal, low-key, like a side note, not an ad. End cleanly on 'total'.",
    "L11": N + B + "A warm close, not a request to you. 'Save this, and send it to the friend who still counts everything in pounds.' "
           "Then warmly 'Follow for more.' End cleanly on 'more'.",
}
LINES = [
    ("L1", "If you saved a hundred thousand pounds in 2022, you lost over seventy percent of it. Without spending a single pound.", ""),
    ("L2", "Same number in your bank app. Same zeros. Just a lot less money.", ""),
    ("L3", "Here's what happened. Until March 2022, one dollar cost about fifteen pounds seventy.", ""),
    ("L4", "Then the pound was devalued. Then again. In March 2024 it was allowed to float, and the dollar jumped past fifty.", ""),
    ("L5", "Today, one dollar costs about fifty-five pounds. So that hundred thousand went from about six thousand three hundred dollars to about eighteen hundred.", ""),
    ("L6", "And prices rose too. In September 2023, inflation hit a record thirty-eight percent.", ""),
    ("L7", "So your savings shrank twice. Against the dollar, and against the price of everything.", ""),
    ("L8", "The fix starts with one habit. Stop counting your money in one currency.", ""),
    ("L9", "Once a month, write your total in pounds and in dollars. If the pounds went up but the dollars went down, you got poorer.", ""),
    ("L10", "I do mine in an app that adds every account, pounds and dollars, into one total.", ""),
    ("L11", "Save this, and send it to the friend who still counts everything in pounds. Follow for more.", ""),
]
SAY = {
    "L1": "If you saved a hundred thousand pounds in twenty twenty-two, you lost over seventy percent of it. Without spending a single pound.",
    "L3": "Here's what happened. Until March twenty twenty-two, one dollar cost about fifteen pounds seventy.",
    "L4": "Then the pound was devalued. Then again. In March twenty twenty-four it was allowed to float, and the dollar jumped past fifty.",
    "L6": "And prices rose too. In September twenty twenty-three, inflation hit a record thirty-eight percent.",
}
PAYOFF = None            # no chimes
FOLLOW_LINE = None       # SAVE THIS and the Follow button are drawn in the scene
SPEED = 1.17
GAP = 0.13
GAP_AFTER = {"L1": 0.3, "L2": 0.3, "L7": 0.3, "L9": 0.35}
LEAD_IN = 0.0
HOLD = 0.8
CAPTIONS = True          # caption timings; the scene draws one word at the bottom
MUSIC = "beat"           # music.py overrides it
MUSIC_GAIN = 0.16
DUCK_RATIO = 1
DUCK_THRESHOLD = 1.0
DUCK_ATTACK = 40
DUCK_RELEASE = 600
SFX_GAIN = 0.3
SAFE = 1.0
PAUSE_KEEP = {"L1": {2: 0.36}, "L2": {0: 0.3, 1: 0.3}, "L4": {0: 0.24, 1: 0.24}, "L9": {4: 0.28}}   # beats fit_pauses.py keeps; indices fit the original takes only: reset them from fit_pauses.py's list after any new voice
ASSETS = [(f"assets/fonts/{n}", f"fonts/{n}") for n in ["Anton-400.woff2", "BebasNeue-400.woff2", "Montserrat-500.woff2", "Montserrat-600.woff2", "Montserrat-700.woff2"]] + [
    ("assets/img/fx_usd.png", "img/fx_usd.png"), ("assets/img/fx_egp.png", "img/fx_egp.png"), ("assets/img/safi_icon.png", "img/safi_icon.png")]
