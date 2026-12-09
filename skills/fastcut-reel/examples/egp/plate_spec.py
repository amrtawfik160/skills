# The EGP reel's video plate: what plays under the HTML layer, cut by cut. Read by pipeline/scripts/plate.py,
# which defines c, q, cut_table, nx, seg, black, P and TOTAL (see its docstring). Clips: media/USED.tsv.
# A hard cut lands 0.05 s before its word. Cuts named here but drawn only in HTML are black().

K = cut_table([
    ("cover", 0.0),
    ("c2022", c("L1", "in") - 0.05), ("lost", c("L1", "lost") - 0.05), ("without", c("L1", "without") - 0.05),
    ("bank", c("L2") - 0.05), ("zeros", c("L2", "zeros") - 0.05), ("stack", c("L2", "just")), ("coin", c("L2", "less") - 0.05),
    ("nile", c("L3") - 0.05), ("rate1", c("L3", "until") - 0.05),
    ("chart", c("L4") - 0.05), ("dev", c("L4", "devalued") - 0.05), ("again", c("L4", "then", 2) - 0.05), ("m24", c("L4", "in") - 0.05),
    ("float", c("L4", "allowed") - 0.05), ("past", c("L4", "past") - 0.05),
    ("today", c("L5") - 0.05), ("meter", c("L5", "so") - 0.05), ("m6353", c("L5", "6") - 0.05), ("react", c("L5", "to") - 0.05),
    ("prices", c("L6") - 0.05), ("sept", c("L6", "in") - 0.05), ("infl", c("L6", "inflation") - 0.05), ("p38", c("L6", "38") - 0.05),
    ("piggy", c("L7") - 0.05), ("twice", c("L7", "twice") - 0.05),
    ("fix", c("L8") - 0.05), ("habit", c("L8", "one") - 0.05), ("counting", c("L8", "stop") - 0.05),
    ("month", c("L9") - 0.05), ("table", c("L9", "write") - 0.05), ("tif", c("L9", "if") - 0.05), ("poorer", c("L9", "you") - 0.05),
    ("safi", c("L10") - 0.05), ("accts", c("L10", "adds") - 0.05), ("tap", c("L10", "pounds") - 0.05), ("total", c("L10", "one") - 0.05),
    ("save", c("L11") - 0.05), ("send", c("L11", "send") - 0.05), ("friend", c("L11", "counts") - 0.05), ("follow", c("L11", "follow") - 0.05),
])
FREEZE = q(c("L1", "single") - 0.03)     # the freeze frame + punch-in + record scratch on "single pound"
SMASH = 5.75                             # the hammer hits the piggy bank 5.75 s into clip 138317
EXPORT = {"FREEZE": FREEZE}

MAN = dict(src=P(144452), ch=2160, cx=2150, cy=1080)                       # a man proudly counting cash in front of a wall of notes
seg(0, nx("cover"), ss=0.6, **{**MAN, "dark": 0.75, "blur": 6})             # the cover: the same set, dark and soft behind the meter
seg(T0["c2022"], nx("c2022"), ss=0.8, **MAN, y0=420)
black("lost")
seg(T0["without"], FREEZE, ss=1.6, **MAN)
seg(FREEZE, nx("without"), ss=1.6 + FREEZE - T0["without"], still=True, src=P(144452), ch=1450, cx=2150, cy=760, shake_at=0.0)   # freeze + punch-in
black("bank"); black("zeros")
seg(T0["stack"], nx("stack"), src=P(50622), ss=2.0, ch=1080, cx=880, cy=540, rate=1.3)              # a thick stack of notes...
seg(T0["coin"], nx("coin"), src=P(12564), ss=10.65, rate=0.5, ch=1000, cx=820, cy=420)              # ...then one lonely coin, slowed
seg(T0["nile"], nx("nile"), src=P(223546), ss=0.2, rate=3.0, ch=1920, cx=540, cy=960)               # Cairo: the sun sets over the Nile (time-lapse)
seg(T0["rate1"], nx("rate1"), src=P(153460), ss=0.5, ch=1080, cx=980, cy=540, dark=0.6, blur=2)     # a dollar note, dark, behind the rate card
for n in ["chart", "dev", "again", "m24", "float"]:
    black(n)
tj = q(c("L4", "50") - 0.02)
seg(T0["past"], tj, src=P(209854), ss=13.2, ch=2160, cx=1450, cy=1080)                              # he reads the number...
seg(tj, nx("past"), src=P(209854), ss=13.2 + tj - T0["past"], ch=1300, cx=1550, cy=800, shake_at=0.0)   # ...jaw drop, punch-in on "fifty"
seg(T0["today"], nx("today"), src=P(50622), ss=9.0, ch=1080, cx=880, cy=540, dark=0.65, blur=2)
black("meter"); black("m6353")
seg(T0["react"], nx("react"), src=P(44637), ss=1.75, ch=2160, cx=1800, cy=1080, y0=560)             # she sees the dollar figure and covers her face
seg(T0["prices"], nx("prices"), src=P(151), ss=2.4, ch=1080, cx=1250, cy=540, y0=400)
seg(T0["sept"], nx("sept"), src=P(147), ss=0.5, ch=1080, cx=760, cy=600)                            # a pile of tomatoes at a market stall
seg(T0["infl"], nx("infl"), src=P(272633), ss=1.0, ch=1920, cx=540, cy=960)
black("p38")
seg(T0["piggy"], nx("piggy"), src=P(138317), ss=SMASH - (c("L7", "shrank") + 0.02 - T0["piggy"]), ch=1080, cx=850, cy=540, y0=640)   # the hammer lands on "shrank"
seg(T0["twice"], nx("twice"), src=P(107), ss=5.0, ch=1080, cx=960, cy=540, y0=960)                  # bottom half of the split: a busy market
black("fix")
seg(T0["habit"], nx("habit"), src=P(12040), ss=2.0, ch=1080, cx=640, cy=540, dark=0.45, blur=1)     # a notebook, dark, behind "ONE HABIT"
seg(T0["counting"], nx("counting"), src=P(172894), ss=3.0, ch=1080, cx=1250, cy=540)
seg(T0["month"], nx("month"), src=P(4952), ss=4.0, ch=1080, cx=1180, cy=540)
seg(T0["table"], nx("poorer"), src=P(4952), ss=6.0, ch=1080, cx=1180, cy=540, dark=0.72, blur=6)    # the notebook, dark and soft behind the table
for n in ["safi", "accts", "tap", "total", "save"]:
    black(n)
seg(T0["send"], nx("send"), src=P(142641), ss=1.0, ch=2160, cx=2300, cy=1080, dark=0.5, blur=3)    # hands on a phone, dark, behind "SEND IT TO"
seg(T0["friend"], nx("friend"), src=P(144452), ss=3.6, ch=2160, cx=2150, cy=1080, y0=420)           # the callback: the cash-counting man is "THIS FRIEND"
black("follow")
