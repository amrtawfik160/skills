// ---------- EGP reel: HTML over the video plate. Clip shots are transparent (the plate shows), card shots are black ----------
// Layout rule (1080x1920): content in x 110-970 and y 230-1430; the one-word caption sits at y 1462-1530.
const GREEN2 = "#3DDC84", RED2 = "#FF4A3D", GREY = "#9A9CA3";
const usd = (v) => "$" + Math.round(v).toLocaleString("en-US");
const DOWN = (s, col = RED2) => `<svg width="${s * 0.62}" height="${s * 0.8}" viewBox="0 0 62 80" style="display:inline-block;vertical-align:${-s * 0.02}px;margin-left:${s * 0.12}px"><path d="M31 6 V66 M8 44 L31 70 L54 44" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const UP = (s, col = GREEN2) => `<svg width="${s * 0.62}" height="${s * 0.8}" viewBox="0 0 62 80" style="display:inline-block;vertical-align:${-s * 0.02}px;margin-left:${s * 0.12}px"><path d="M31 74 V14 M8 36 L31 10 L54 36" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CURSOR = `<svg width="70" height="90" viewBox="0 0 70 90"><path d="M8 4 L8 70 L24 56 L36 84 L48 79 L36 52 L58 52 Z" fill="#fff" stroke="#111" stroke-width="5" stroke-linejoin="round"/></svg>`;

function buildShots(cue) {
  const W = (l, w, n) => (n ? wordAt(l, w, n) : cue(l, w));
  const END = T.total;
  const KL = cutTable();
  const K = {}, NX = {};
  KL.forEach(([n, t], i) => { K[n] = t; NX[n] = i + 1 < KL.length ? KL[i + 1][1] : END + 0.3; });
  window.KUTS = K;
  const S = (n, bg = "transparent", push = 0) => shot(K[n], NX[n], bg, push);
  const topFade = (c, h = 640, a = 0.85) => E("div", "ab bleed", `left:0;top:0;width:1080px;height:${h}px;background:linear-gradient(rgba(0,0,0,${a}) 0%, rgba(0,0,0,${a * 0.65}) 50%, rgba(0,0,0,0) 100%)`, c);
  const botFade = (c) => E("div", "ab bleed", "left:0;top:1300px;width:1080px;height:620px;background:linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,.62) 40%, rgba(0,0,0,.62) 70%, rgba(0,0,0,.4) 100%)", c);
  const flash = (c, t, col = "#fff", a = 0.85, d = 0.08) => { const f = E("div", "ab bleed", `left:0;top:0;width:1080px;height:1920px;background:${col};opacity:0`, c); tw(f, { opacity: a }, { opacity: 0 }, t, d, "power2.out"); return f; };
  const small = (c, html, x, y, size = 40, col = GREY, css = "") => sans(c, html, x, y, size, col, `font-weight:600;letter-spacing:0.06em;${css}`);
  // the running gag: the dollar meter. A big "100,000 EGP" with its dollar value under it.
  function meter(c, x, y, sz, v0, o = {}) {
    const box = E("div", "ab", `left:${x - 480}px;top:${y}px;width:960px;text-align:center`, c);
    const egp = E("div", "head", `font-size:${sz}px;color:#fff;line-height:1.02;text-shadow:0 6px 30px rgba(0,0,0,.7)`, box, `100,000 <span style="color:#d9d9de">EGP</span>`);
    const u = E("div", "head", `font-size:${sz * (o.ur || 0.92)}px;line-height:1.05;color:${o.col || GREEN2};text-shadow:0 6px 30px rgba(0,0,0,.7)`, box, usd(v0));
    if (o.label) E("div", "sans", `font-size:${o.lsz || 38}px;font-weight:600;color:${GREY};letter-spacing:0.06em;margin-top:6px`, box, o.label);
    box.egp = egp; box.u = u;
    return box;
  }
  const drop = (el, a, b, t, d = 0.35, col = RED2) => {
    countUp(el, a, b, t, d, usd, "power2.out");
    tw(el, { color: a < 6000 ? col : GREEN2 }, { color: col }, t, 0.06, "none");
    tw(el, { scale: 1.18 }, { scale: 1 }, t + d - 0.02, 0.22, "power3.out");
  };
  const V = { a: 100000 / 15.74, b: 100000 / 18.5, c: 100000 / 32, d: 100000 / 50.6, e: 100000 / 55.37 };

  // ===== L1 =====
  {
    // the cover (frame one): the meter and the hook on a dark, soft shot of the cash-counting man
    const c = S("cover");
    topFade(c, 700, 0.6); botFade(c);
    head(c, "YOU LOST", 540, 460, 170);
    head(c, `<span style="color:${RED2}">70%</span>`, 540, 690, 250);
    const m = E("div", "ab", "left:90px;top:880px;width:900px;text-align:center", c);
    E("div", "head", "font-size:150px;color:#fff;line-height:1.05;text-shadow:0 6px 30px rgba(0,0,0,.8)", m, `100,000 <span style="color:#d9d9de">EGP</span>`);
    const row = E("div", "head", "font-size:118px;line-height:1.1;color:#fff;white-space:nowrap;text-shadow:0 6px 30px rgba(0,0,0,.8)", m,
      `<span style="color:#b9bcc4;position:relative">$6,353<span style="position:absolute;left:-4%;top:50%;width:108%;height:9px;background:${RED2};transform:rotate(-8deg)"></span></span>` +
      `<span style="color:#fff;font-size:90px;margin:0 22px;vertical-align:8px">→</span><span class="fall" style="color:${RED2};display:inline-block">$1,806</span>`);
    const fall = row.querySelector(".fall");
    tw(fall, { y: 0 }, { y: 16 }, 0.0, 1.5, "power1.in");
    small(c, "IN DOLLARS: 2022 VS TODAY", 540, 1200, 38);
  }
  {
    // "a hundred thousand pounds in 2022": the man counts it, proud
    const c = S("c2022");
    E("div", "ab bleed", "left:0;top:400px;width:1080px;height:260px;background:linear-gradient(#000 0%, rgba(0,0,0,.55) 40%, rgba(0,0,0,0) 100%)", c); botFade(c);
    head(c, `100,000 <span style="color:#d9d9de">EGP</span>`, 540, 320, 150);
    stamp(c, "2022", 800, 500, 100, DY, -6, W("L1", "2022") - 0.03);
  }
  {
    // "you lost over seventy percent of it"
    const c = S("lost", "#000", 0.03);
    head(c, "YOU LOST OVER", 540, 560, 130);
    const p = head(c, "70%", 540, 860, 400, RED2, "text-shadow:0 0 60px rgba(255,74,61,.45)");
    slamAt(p, W("L1", "70") - 0.03);
    flash(c, W("L1", "70") + 0.08, RED2, 0.35, 0.18);
    const r = sans(c, `<span style="color:#b9bcc4">$6,353</span> <span style="color:#888">→</span> <span style="color:${RED2}">$1,806</span>`, 540, 1170, 76, "#fff", "font-family:Anton;font-weight:400");
    riseAt(r, W("L1", "of") - 0.05);
  }
  {
    // "Without spending a single pound." The proud man, then a freeze frame and a punch-in on his face (in the plate)
    const c = S("without");
    topFade(c, 600, 0.75); botFade(c);
    const a = head(c, "WITHOUT SPENDING", 540, 340, 110);
    showAt(a, K.without + 0.02);
    flash(c, FREEZE, "#fff", 0.7, 0.1);
    const z = head(c, `A SINGLE <span style="color:${DY}">POUND</span>`, 540, 470, 110);
    showAt(z, FREEZE);
  }

  // ===== L2 =====
  const bankCard = (c, y) => {
    const card = E("div", "ab", `left:150px;top:${y}px;width:780px;height:560px;border-radius:44px;background:linear-gradient(160deg,#1c1f26,#121419);border:2px solid #2b2f39;box-shadow:0 40px 100px rgba(0,0,0,.7)`, c);
    E("div", "ab sans", "left:56px;top:52px;font-size:38px;font-weight:600;color:#9aa0ad", card, "Savings account");
    E("div", "ab sans", "left:56px;top:104px;font-size:30px;font-weight:500;color:#646a77;letter-spacing:.04em", card, "•••• 2022");
    E("div", "ab sans", "left:56px;top:220px;font-size:36px;font-weight:600;color:#9aa0ad", card, "Available balance");
    E("div", "ab sans", "left:52px;top:268px;font-size:118px;font-weight:700;color:#fff;letter-spacing:-0.02em;white-space:nowrap", card, `100,000<span style="color:#8c92a0">.00</span>`);
    E("div", "ab sans", "left:58px;top:420px;font-size:46px;font-weight:700;color:#cfd3dc", card, "EGP");
    E("div", "ab", "left:600px;top:52px;width:124px;height:76px;border-radius:14px;background:linear-gradient(135deg,#d8b45a,#a0782d)", card);
    return card;
  };
  {
    const c = S("bank", "#000", 0.03);
    const h = head(c, "SAME NUMBER.", 540, 400, 150);
    showAt(h, K.bank + 0.03);
    const card = bankCard(c, 600);
    popAt(card, W("L2", "bank") - 0.05, 0.94, 0.22);
  }
  {
    // "Same zeros." the zeros light up
    const c = S("zeros", "#000", 0.04);
    head(c, "SAME ZEROS.", 540, 430, 150);
    const n = E("div", "ab head", `font-size:250px;color:#fff;white-space:nowrap;line-height:1`, c, `1<span class="z">0</span><span class="z">0</span>,<span class="z">0</span><span class="z">0</span><span class="z">0</span>`);
    place(n, 540, 820);
    n.querySelectorAll(".z").forEach((z, i) => tw(z, { color: "#ffffff" }, { color: DY }, W("L2", "zeros") + i * 0.05, 0.08, "none"));
    small(c, "EGP", 540, 1020, 60, "#d9d9de");
  }
  {
    // "Just a lot..." a thick stack of notes (clip, plate)
    const c = S("stack");
    botFade(c);
  }
  {
    // "...less money." one lonely coin (clip, plate)
    const c = S("coin");
    topFade(c, 600, 0.8); botFade(c);
    head(c, "A LOT LESS MONEY.", 540, 380, 120);
  }

  // ===== L3 =====
  {
    // Cairo: the sun goes down over the Nile (time-lapse)
    const c = S("nile");
    botFade(c);
    small(c, "CAIRO", 540, 1330, 40, "#fff", "text-shadow:0 2px 12px #000");
  }
  {
    // the rate card: "1 USD = 15.70 EGP · March 2022" over a dark close-up of a dollar note
    const c = S("rate1", "transparent", 0.04);
    // "Until March 2022" big first, then it moves up and "1 USD =" slams in on "one dollar"
    const t1 = W("L3", "1") - 0.04;
    const u0 = small(c, "UNTIL", 540, 700, 60, "#fff", "letter-spacing:.2em");
    const m = head(c, "MARCH 2022", 540, 860, 165, DY);
    showAt(u0, K.rate1 + 0.02); popAt(m, W("L3", "march") - 0.04, 0.9);
    tw(u0, { opacity: 1 }, { opacity: 0 }, t1, 0.05, "none");
    tw(m, { y: 860, scale: 1 }, { y: 520, scale: 0.48 }, t1, 0.16, "power3.out");
    const a = head(c, "1 USD =", 540, 760, 190);
    slamAt(a, t1, 1.4);
    const b = head(c, `15.70 <span style="color:#d9d9de">EGP</span>`, 540, 1010, 210);
    slamAt(b, W("L3", "15") - 0.04, 1.4);
    const s = small(c, "ABOUT", 540, 1190, 40);
    showAt(s, W("L3", "15") - 0.04);
  }

  // ===== L4: the chart, built point by point on the words =====
  const X = (m) => 185 + (m / 36) * 755, Y = (v) => 1180 - ((v - 10) / 45) * 640;
  const PTS = [[2.2, 15.74], [2.8, 18.5], [12, 32], [25.5, 30.9], [26.2, 50.6]];
  const LABELS = { 0: ["15.7", "", 0], 1: ["18.5", "MAR 2022", -2], 2: ["≈32", "JAN 2023", -1], 4: ["50.6", "MAR 2024", 1] };
  function chart(c, n, tNew, dNew = 0.25) {
    // n = number of points shown; the last segment (n-2 -> n-1) draws at tNew
    const g = E("div", "ab", "left:0;top:0;width:1080px;height:1920px", c);
    const svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("width", 1080); svg.setAttribute("height", 1920);
    svg.style.cssText = "position:absolute;left:0;top:0;overflow:visible";
    g.appendChild(svg);
    const mk = (tag, at) => { const e = document.createElementNS(SVGNS, tag); for (const k in at) e.setAttribute(k, at[k]); svg.appendChild(e); return e; };
    for (const v of [20, 30, 40, 50]) {
      mk("line", { x1: 195, x2: 940, y1: Y(v), y2: Y(v), stroke: "#2a2c33", "stroke-width": 2 });
      E("div", "ab sans", `left:136px;top:${Y(v) - 22}px;font-size:36px;font-weight:600;color:#8a8e99`, g, String(v));
    }
    mk("line", { x1: 185, x2: 940, y1: 1180, y2: 1180, stroke: "#4a4d57", "stroke-width": 3 });
    [["2022", 0], ["2023", 12], ["2024", 24]].forEach(([y, m]) => E("div", "ab sans", `left:${X(m) - 40}px;width:80px;text-align:center;top:1196px;font-size:32px;font-weight:600;color:#8a8e99`, g, y));
    for (let i = 1; i < n; i++) {
      const [m0, v0] = PTS[i - 1], [m1, v1] = PTS[i];
      const p = mk("path", { d: `M${X(m0)} ${Y(v0)} L${X(m1)} ${Y(v1)}`, stroke: i === 4 ? RED2 : "#ffb02e", "stroke-width": 12, fill: "none", "stroke-linecap": "round" });
      if (i === n - 1 && tNew != null) {
        const Ln = p.getTotalLength() + 2;
        p.style.strokeDasharray = `${Ln} ${Ln}`;
        tw(p, { strokeDashoffset: Ln }, { strokeDashoffset: 0 }, tNew, dNew, "power2.out", true);
      }
    }
    for (let i = 0; i < n; i++) {
      const [m, v] = PTS[i];
      if (i === 3) continue;
      const d = E("div", "ab", `left:${X(m) - 17}px;top:${Y(v) - 17}px;width:34px;height:34px;border-radius:17px;background:#fff;box-shadow:0 0 24px rgba(255,255,255,.6)`, g);
      const lb = LABELS[i];
      let lab = null;
      if (lb) {
        const pos = { "-1": [26, -120, "left", 84], "1": [-330, -30, "right", 84], "0": [-326, -30, "right", 52], "-2": [24, 8, "left", 60] }[lb[2]];
        lab = E("div", "ab", `left:${X(m) + pos[0]}px;top:${Y(v) + pos[1]}px;width:300px;text-align:${pos[2]}`, g,
          `<div class="head" style="font-size:${pos[3]}px;color:${i === 4 ? RED2 : "#fff"};line-height:1">${lb[0]}</div>` + (lb[1] ? `<div class="sans" style="font-size:28px;font-weight:600;color:${GREY};letter-spacing:.05em">${lb[1]}</div>` : ""));
      }
      if (i === n - 1 && tNew != null) { popAt(d, tNew + dNew - 0.05, 0.4, 0.18); if (lab) popAt(lab, tNew + dNew - 0.02, 0.85, 0.2); }
    }
    return g;
  }
  const chartTitle = (c) => head(c, `1 USD IN <span style="color:#d9d9de">EGP</span>`, 540, 330, 110);
  const miniMeter = (c, v0, v1, t) => {
    const r = E("div", "ab head", `left:110px;top:1270px;width:860px;text-align:center;font-size:84px;color:#fff;white-space:nowrap`, c,
      `100,000 <span style="color:#d9d9de">EGP</span> <span style="color:#a0a0a8">=</span> <span class="u" style="display:inline-block;color:${v0 < 6000 ? RED2 : GREEN2}">${usd(v0)}</span>`);
    const u = r.querySelector(".u");
    if (v1 != null) drop(u, v0, v1, t, 0.3);
    return r;
  };
  {
    const c = S("chart", "#000");
    chartTitle(c);
    chart(c, 1, K.chart + 0.05, 0.01);
    miniMeter(c, V.a);
  }
  {
    // "devalued": a hard cut in, the line jumps
    const c = S("dev", "#000");
    flash(c, K.dev, "#fff", 0.5, 0.08);
    chartTitle(c);
    chart(c, 2, W("L4", "devalued") + 0.02, 0.22);
    stamp(c, "DEVALUED", 730, 1040, 80, RED2, -5, W("L4", "devalued") + 0.05);
    miniMeter(c, V.a, V.b, W("L4", "devalued") + 0.1);
  }
  {
    // "Then again."
    const c = S("again", "#000");
    flash(c, K.again, "#fff", 0.5, 0.08);
    chartTitle(c);
    chart(c, 3, K.again + 0.06, 0.3);
    const dv = stamp(c, "DEVALUED", 730, 1040, 80, RED2, -5, K.again - 0.2); gsap.set(dv, { opacity: 1, scale: 1 });
    stamp(c, "AGAIN", 700, 640, 110, RED2, 5, W("L4", "again") - 0.02);
    miniMeter(c, V.b, V.c, W("L4", "again") + 0.05);
  }
  {
    // "In March 2024": the flat year, then the date
    const c = S("m24", "#000");
    chartTitle(c);
    chart(c, 4, K.m24 + 0.05, 0.6);
    stamp(c, "MARCH 2024", 700, 520, 84, DY, 0, W("L4", "march") - 0.04);
    stamp(c, "AGAIN", 790, 690, 76, RED2, 5, K.m24 - 0.3);
    miniMeter(c, V.c);
  }
  {
    // "it was allowed to float": on "float" the line shoots up
    const c = S("float", "#000");
    chartTitle(c);
    const f = small(c, "FLOAT", 700, 520, 64, DY, "letter-spacing:.2em");
    popAt(f, W("L4", "float") - 0.03, 0.7);
    chart(c, 5, W("L4", "float") - 0.02, 0.18);
    flash(c, W("L4", "float") + 0.12, RED2, 0.25, 0.15);
    miniMeter(c, V.c, V.d, W("L4", "float") + 0.1);
  }
  {
    // "the dollar jumped past fifty": the jaw drop (clip, plate)
    const c = S("past");
    topFade(c, 620, 0.85); botFade(c);
    head(c, `PAST <span style="color:${RED2}">50</span>`, 540, 340, 190);
  }

  // ===== L5 =====
  {
    const c = S("today", "transparent", 0.04);
    const m = small(c, "TODAY", 540, 520, 58, DY, "letter-spacing:.2em");
    showAt(m, K.today + 0.02);
    const a = head(c, "1 USD =", 540, 760, 190);
    tw(a, { scale: 1 }, { scale: 1.08 }, W("L5", "1") - 0.04, 0.12, "back.out(2)");
    const b = head(c, `55.37 <span style="color:#d9d9de">EGP</span>`, 540, 1010, 210, RED2);
    slamAt(b, W("L5", "55") - 0.04, 1.4);
    small(c, "4 NOV 2026", 540, 1190, 36);
  }
  {
    // "So that hundred thousand..."
    const c = S("meter", "#000", 0.03);
    const a = head(c, `100,000 <span style="color:#d9d9de">EGP</span>`, 540, 760, 165);
    popAt(a, W("L5", "100") - 0.05, 0.9);
    small(c, "SAVED IN 2022", 540, 920, 44);
  }
  {
    // "...went from about six thousand three hundred dollars"
    const c = S("m6353", "#000", 0.03);
    const m = meter(c, 540, 470, 120, V.a, { ur: 2.0, label: "IN DOLLARS, 2022" });
    popAt(m.u, W("L5", "6") - 0.04, 0.8);
  }
  {
    // "to about eighteen hundred": the meter falls over her reaction (clip below y 560)
    const c = S("react");
    E("div", "ab bleed", "left:0;top:540px;width:1080px;height:260px;background:linear-gradient(#000 0%, rgba(0,0,0,.6) 35%, rgba(0,0,0,0) 100%)", c);
    botFade(c);
    const m = meter(c, 540, 238, 92, V.a, { ur: 1.62 });
    const t8 = W("L5", "800");
    countUp(m.u, V.a, V.e + 120, K.react + 0.08, t8 - K.react - 0.12, usd, "power1.in");
    tw(m.u, { color: GREEN2 }, { color: "#ff9d6b" }, K.react + 0.08, t8 - K.react - 0.12, "none");
    drop(m.u, V.e + 120, V.e, t8 - 0.04, 0.06);
    flash(c, t8 - 0.02, RED2, 0.3, 0.16);
  }

  // ===== L6 =====
  {
    const c = S("prices");
    E("div", "ab bleed", "left:0;top:380px;width:1080px;height:260px;background:linear-gradient(#000 0%, rgba(0,0,0,.55) 40%, rgba(0,0,0,0) 100%)", c); botFade(c);
    head(c, `PRICES ${UP(150, RED2)}`, 540, 320, 150);
  }
  {
    const c = S("sept");
    topFade(c, 620, 0.85); botFade(c);
    const a = head(c, "SEPT 2023", 540, 380, 170, DY);
    showAt(a, W("L6", "september") - 0.03);
  }
  {
    const c = S("infl");
    topFade(c, 600, 0.97); botFade(c);
    head(c, "INFLATION", 540, 300, 120);
  }
  {
    const c = S("p38", "#000", 0.04);
    const r = small(c, "A RECORD", 540, 520, 58, DY, "letter-spacing:.2em");
    showAt(r, K.p38 + 0.01);
    const p = head(c, "38%", 540, 830, 400, "#FF7A3D", "text-shadow:0 0 40px rgba(255,122,61,.35)");
    slamAt(p, W("L6", "38") - 0.03);
    small(c, "inflation, Sept 2023", 540, 1130, 52, "#c9ccd3", "letter-spacing:0.02em");
  }

  // ===== L7 =====
  {
    // "So your savings shrank": the piggy bank gets the hammer on "shrank" (clip below y 640)
    const c = S("piggy");
    E("div", "ab bleed", "left:0;top:620px;width:1080px;height:200px;background:linear-gradient(#000 0%, rgba(0,0,0,0) 100%)", c);
    botFade(c);
    head(c, "YOUR SAVINGS", 540, 330, 130);
    const s = head(c, "SHRANK", 540, 500, 150, RED2);
    slamAt(s, W("L7", "shrank") - 0.03);
  }
  {
    // "twice": a split screen. Top: against the dollar. Bottom (clip from y 960): against prices.
    const c = S("twice");
    E("div", "ab bleed", "left:0;top:956px;width:1080px;height:8px;background:#fff", c);
    E("div", "ab bleed", "left:0;top:960px;width:1080px;height:260px;background:linear-gradient(rgba(0,0,0,.75), rgba(0,0,0,0))", c);
    botFade(c);
    head(c, `vs DOLLAR${DOWN(110)}`, 540, 330, 120);
    E("div", "ab head", "left:110px;top:470px;width:860px;text-align:center;font-size:84px;color:#d9d9de;white-space:nowrap", c, `100,000 EGP`);
    const big = head(c, "$1,806", 540, 700, 200, RED2);
    const t2 = head(c, `vs PRICES${DOWN(110)}`, 540, 1125, 120);
    small(c, "INFLATION HIT 38%", 540, 1230, 40, "#fff", "text-shadow:0 2px 12px #000");
    const x2 = E("div", "ab head", `left:0;top:0;padding:0 44px;height:140px;border-radius:70px;background:${RED2};color:#fff;font-size:100px;line-height:140px;text-align:center;white-space:nowrap;box-shadow:0 10px 40px rgba(0,0,0,.6)`, c, `SHRANK <span style="color:${DY}">×2</span>`);
    place(x2, 540, 960); x2.style.zIndex = 5;
    popAt(x2, W("L7", "twice") - 0.03, 0.4);
    const dimT = E("div", "ab", "left:0;top:0;width:1080px;height:956px;background:rgba(0,0,0,.6);opacity:0", c);
    const dimB = E("div", "ab", "left:0;top:964px;width:1080px;height:956px;background:rgba(0,0,0,.6);opacity:0", c);
    tw(dimB, { opacity: 0 }, { opacity: 1 }, W("L7", "dollar") - 0.25, 0.12, "none");
    tw(dimB, { opacity: 1 }, { opacity: 0 }, W("L7", "price") - 0.08, 0.1, "none");
    tw(dimT, { opacity: 0 }, { opacity: 1 }, W("L7", "price") - 0.08, 0.12, "none");
    tw(big, { scale: 1 }, { scale: 1.1 }, W("L7", "dollar") - 0.05, 0.25, "back.out(2)");
    tw(t2, { scale: 1 }, { scale: 1.1 }, W("L7", "price") - 0.05, 0.25, "back.out(2)");
  }

  // ===== L8 =====
  {
    const c = S("fix", "#000", 0.04);
    const a = head(c, "THE FIX", 540, 860, 230);
    showAt(a, K.fix + 0.03);
  }
  {
    const c = S("habit");
    const a = head(c, "ONE HABIT", 540, 860, 205, DY);
    slamAt(a, K.habit, 1.5);
  }
  {
    // "Stop counting your money in one currency." hands count the notes; a red stamp on "one currency"
    const c = S("counting");
    topFade(c, 620, 0.85); botFade(c);
    const a = head(c, "STOP COUNTING", 540, 360, 140);
    showAt(a, W("L8", "stop") - 0.03);
    stamp(c, "IN ONE CURRENCY", 540, 560, 96, RED2, -4, W("L8", "one", 2) - 0.03);
  }

  // ===== L9 =====
  {
    const c = S("month");
    topFade(c, 620, 0.85); botFade(c);
    head(c, "ONCE A MONTH", 540, 360, 150, DY);
  }
  // the two-column table: month, total in EGP, total in USD (over the dark notebook clip)
  const COLS = [[36, "MONTH"], [270, "EGP"], [590, "USD"]];
  function table(c, o) {
    const t = E("div", "ab", `left:112px;top:${o.top}px;width:852px;height:${2 * 190 + 116}px;border-radius:36px;background:rgba(18,20,26,.93);border:2px solid #2f333d;box-shadow:0 40px 100px rgba(0,0,0,.7);overflow:hidden`, c);
    const hd = COLS.map(([x, h]) => E("div", "ab sans", `left:${x}px;top:34px;font-size:36px;font-weight:700;letter-spacing:.08em;color:${GREY}`, t, h));
    E("div", "ab", "left:0;top:110px;width:852px;height:2px;background:#2f333d", t);
    const R = [["Mar 2024", "100,000", "$1,976"], ["Today", "105,000", "$1,896"]];
    const cells = [];
    for (let r = 0; r < 2; r++) {
      const bg = E("div", "ab", `left:0;top:${112 + r * 190}px;width:852px;height:188px;background:rgba(255,74,61,0)`, t);
      const row = COLS.map(([x], k) => E("div", "ab sans", `left:${x}px;top:${160 + r * 190}px;font-size:${k ? 62 : 44}px;font-weight:700;color:${k ? "#fff" : "#c9ccd3"};white-space:nowrap;line-height:1;${k ? "" : "padding-top:14px"}`, t, R[r][k]));
      row.bg = bg;
      cells.push(row);
    }
    t.hd = hd; t.cells = cells;
    return t;
  }
  const arrowIn = (cell, html) => { const a = E("span", "", "display:inline-block;margin-left:4px", cell, html); return a; };
  {
    // "write your total in pounds and in dollars": row one fills on the words
    const c = S("table");
    const h = head(c, "WRITE YOUR TOTAL", 540, 360, 130);
    showAt(h, K.table + 0.03);
    const t = table(c, { top: 560 });
    for (const k of [0, 1, 2]) t.cells[1][k].style.opacity = 0;
    t.cells[0][1].style.opacity = 0; t.cells[0][2].style.opacity = 0;
    const tp = W("L9", "pounds") - 0.04, td = W("L9", "dollars") - 0.04;
    tw(t.hd[1], { color: GREY }, { color: DY }, tp, 0.05, "none"); popAt(t.cells[0][1], tp);
    tw(t.hd[1], { color: DY }, { color: GREY }, td, 0.05, "none");
    tw(t.hd[2], { color: GREY }, { color: DY }, td, 0.05, "none"); popAt(t.cells[0][2], td);
  }
  {
    // "If the pounds went up but the dollars went down": row two, with arrows (a lower framing: a new picture)
    const c = S("tif");
    const t = table(c, { top: 470 });
    const up = W("L9", "up") - 0.04, dn = W("L9", "down") - 0.04;
    popAt(t.cells[1][1], W("L9", "pounds", 2) - 0.04);
    const ua = arrowIn(t.cells[1][1], UP(48)); popAt(ua, up, 0.4);
    tw(t.cells[1][1], { color: "#fff" }, { color: GREEN2 }, up, 0.05, "none");
    popAt(t.cells[1][2], W("L9", "dollars", 2) - 0.04);
    const da = arrowIn(t.cells[1][2], DOWN(48)); popAt(da, dn, 0.4);
    tw(t.cells[1][2], { color: "#fff" }, { color: RED2 }, dn, 0.05, "none");
    const c1 = head(c, `EGP${UP(110)}`, 330, 1075, 120); showAt(c1, up);
    const c2 = head(c, `USD${DOWN(110)}`, 750, 1075, 120); showAt(c2, dn);
  }
  {
    // "you got poorer": the row turns red and a stamp lands
    const c = S("poorer");
    const t = table(c, { top: 470 });
    t.cells[1][1].style.color = GREEN2; t.cells[1][2].style.color = RED2;
    arrowIn(t.cells[1][1], UP(48)); arrowIn(t.cells[1][2], DOWN(48));
    head(c, `EGP${UP(110)}`, 330, 1075, 120); head(c, `USD${DOWN(110)}`, 750, 1075, 120);
    tw(t.cells[1].bg, { backgroundColor: "rgba(255,74,61,0)" }, { backgroundColor: "rgba(255,74,61,0.38)" }, K.poorer + 0.02, 0.08, "none");
    stamp(c, "YOU GOT POORER", 540, 1300, 100, RED2, -4, K.poorer + 0.04);
  }

  // ===== L10: Safi, on screen only. The site card, recomposed for a phone: the total and the switch big, the accounts soft =====
  const crop = (parent, src, x0, y0, x1, y1, s, css = "") => E("div", "ab", `width:${(x1 - x0) * s}px;height:${(y1 - y0) * s}px;background:url(img/${src}) no-repeat;background-size:${1941 * s}px auto;background-position:${-x0 * s}px ${-y0 * s}px;${css}`, parent);
  function safiHead(c) {
    const h = E("div", "ab", "left:0;top:0;white-space:nowrap", c, `<img src="img/safi_icon.png" style="width:88px;height:88px;border-radius:22px;vertical-align:middle;margin-right:24px"><span class="sans" style="font-size:64px;font-weight:700;color:#fff;vertical-align:middle">Safi</span>`);
    place(h, 540, 400);
    return h;
  }
  const PS = 0.84, TS = 0.448;
  function safiPanel(c, top, cur = "usd") {
    const f = E("div", "ab", `left:112px;top:${top}px;width:852px;height:610px;border-radius:40px;overflow:hidden;background:#1d1f24;border:2px solid rgba(255,255,255,.14);box-shadow:0 40px 120px rgba(0,0,0,.8)`, c);
    const L = {};
    for (const k of ["usd", "egp"]) {
      const g = E("div", "ab", `left:0;top:0;width:852px;height:610px;opacity:${k === cur ? 1 : 0}`, f);
      const a = crop(g, `fx_${k}.png`, 70, 300, 1050, 515, PS); a.style.left = "16px"; a.style.top = "20px";
      const b = crop(g, `fx_${k}.png`, 1308, 362, 1866, 510, PS); b.style.left = "26px"; b.style.top = "210px";
      const tl = crop(g, `fx_${k}.png`, 60, 548, 1886, 956, TS, "filter:blur(8px)"); tl.style.left = "17px"; tl.style.top = "390px";
      L[k] = g;
    }
    f.L = L;
    return f;
  }
  const pill = (f, code) => [26 + ({ usd: 1406, eur: 1586, egp: 1766 }[code] - 1308) * PS, 210 + (435 - 362) * PS];   // centre of a currency pill in the panel
  {
    const c = S("safi", "#000", 0);
    safiHead(c);
    const f = safiPanel(c, 540);
    popAt(f, K.safi + 0.02, 0.94, 0.25);
  }
  {
    // "adds every account": the three accounts light up, one per beat (a lower framing: a new picture)
    const c = S("accts", "#000");
    safiHead(c);
    const f = safiPanel(c, 540);
    gsap.set(f, { y: -60 });
    const tt = [W("L10", "every") - 0.04, W("L10", "account") - 0.04, W("L10", "account") + 0.18];
    [78, 681, 1284].forEach((x, i) => {
      const o = E("div", "ab", `left:${17 + (x - 60) * TS - 4}px;top:${390 + (555 - 548) * TS - 4}px;width:${580 * TS + 8}px;height:${394 * TS + 8}px;border-radius:22px;border:5px solid ${DY};box-sizing:border-box;opacity:0`, f);
      tw(o, { opacity: 0 }, { opacity: 1 }, tt[i], 0.06, "none", true);
    });
    const lab = head(c, `USD + EUR + EGP`, 540, 1180, 96, DY);
    showAt(lab, tt[0]);
  }
  {
    // "pounds and dollars": a cursor taps EGP, the total switches to pounds
    const c = S("tap", "#000");
    safiHead(c);
    const f = safiPanel(c, 540);
    const tap = W("L10", "pounds") - 0.02;
    tw(f.L.egp, { opacity: 0 }, { opacity: 1 }, tap + 0.06, 0.05, "none", true);
    tw(f.L.usd, { opacity: 1 }, { opacity: 0 }, tap + 0.06, 0.05, "none");
    const [qx, qy] = pill(f, "egp");
    const px = 112 + qx, py = 540 + qy;
    const cur = E("div", "ab", "left:0;top:0;width:70px;height:90px", c, CURSOR);
    tw(cur, { x: 900, y: 1300 }, { x: px - 8, y: py - 4 }, K.tap, Math.max(0.1, tap - K.tap - 0.03), "power2.out", true);
    tw(cur, { scale: 1 }, { scale: 0.82 }, tap, 0.06, "power2.out");
    tw(cur, { scale: 0.82 }, { scale: 1 }, tap + 0.1, 0.1, "power2.out");
    tw(cur, { x: px - 8, y: py - 4 }, { x: px + 20, y: py + 300 }, tap + 0.35, 0.4, "power2.inOut");
    const ring = E("div", "ab", `left:${px - 50}px;top:${py - 50}px;width:100px;height:100px;border-radius:50px;border:5px solid ${DY};box-sizing:border-box;opacity:0`, c);
    tw(ring, { opacity: 1, scale: 0.4 }, { opacity: 0, scale: 1.6 }, tap, 0.35, "power2.out");
    small(c, "POUNDS AND DOLLARS", 540, 1225, 46, DY);
  }
  {
    // "into one total": a close framing on the total
    const c = S("total", "#000");
    safiHead(c);
    const box = E("div", "ab", "left:112px;top:600px;width:852px;height:250px;border-radius:40px;overflow:hidden;border:2px solid rgba(255,255,255,.14);background:#1d1f24", c);
    const a = crop(box, "fx_egp.png", 70, 300, 1000, 515, 0.9); a.style.left = "10px"; a.style.top = "22px";
    const u = E("div", "ab", `left:${10 + 10 * 0.9}px;top:212px;width:${900 * 0.9}px;height:8px;border-radius:4px;background:${DY};transform-origin:0 50%`, box);
    tw(u, { scaleX: 0 }, { scaleX: 1 }, W("L10", "total") - 0.05, 0.25, "power2.out", true);
    const h = head(c, "ONE TOTAL", 540, 1060, 150, DY);
    slamAt(h, W("L10", "one") - 0.03, 1.4);
  }

  // ===== L11 =====
  {
    const c = S("save", "#000", 0.04);
    const ic = E("div", "ab", "left:0;top:0", c, `<svg width="150" height="190" viewBox="0 0 150 190"><path d="M18 10 H132 V178 L75 138 L18 178 Z" fill="${DY}"/></svg>`);
    place(ic, 540, 610);
    popAt(ic, K.save + 0.02, 0.5);
    head(c, "SAVE THIS", 540, 880, 220);
  }
  {
    // "send it to the friend who still counts everything in pounds"
    const c = S("send");
    E("div", "ab bleed", "left:0;top:0;width:1080px;height:1920px;background:rgba(0,0,0,.35)", c);
    head(c, "SEND IT TO", 540, 420, 130);
    const pill = E("div", "ab sans", "left:0;top:0;padding:34px 50px;border-radius:40px;background:#1a1c22;border:2px solid #343844;font-size:52px;font-weight:700;color:#fff;white-space:nowrap;text-align:center;line-height:1.25", c,
      `the friend who still counts<br>everything in <span style="color:${DY}">pounds</span>`);
    place(pill, 540, 1000);
    popAt(pill, W("L11", "friend") - 0.05, 0.85);
    arrow(c, "M220 560 C 300 700, 420 760, 520 860", "M470 846 L524 864 L512 810", W("L11", "send") - 0.02, 0.3, DY, 12);
  }
  {
    // the friend: the cash-counting man again
    const c = S("friend");
    E("div", "ab bleed", "left:0;top:400px;width:1080px;height:260px;background:linear-gradient(#000 0%, rgba(0,0,0,.55) 40%, rgba(0,0,0,0) 100%)", c); botFade(c);
    head(c, "THIS FRIEND", 540, 320, 160, DY);
    stamp(c, "STILL IN POUNDS", 600, 500, 76, DY, -4, W("L11", "everything") - 0.03);
  }
  {
    // "Follow for more": a cursor presses the Follow button on its centre, then moves away
    // (the final review rated this end card the weakest screen: dim grey "FOR MORE", a small button. Make it bigger and brighter in a new reel.)
    const c = S("follow", "#000", 0.02);
    head(c, "FOR MORE", 540, 620, 130, GREY);
    const tf = W("L11", "follow") + 0.12;
    const b = E("div", "ab sans", "left:0;top:0;width:520px;height:150px;border-radius:30px;background:#0095F6;color:#fff;font-size:68px;font-weight:700;line-height:150px;text-align:center", c, "Follow");
    place(b, 540, 880);
    const b2 = E("div", "ab sans", "left:0;top:0;width:520px;height:150px;border-radius:30px;background:#2a2c33;color:#fff;font-size:68px;font-weight:700;line-height:150px;text-align:center;opacity:0", c, "Following ✓");
    place(b2, 540, 880);
    tw(b, { scale: 1 }, { scale: 0.93 }, tf, 0.07, "power2.out");
    tw(b, { opacity: 1 }, { opacity: 0 }, tf + 0.08, 0.02, "none");
    tw(b2, { opacity: 0, scale: 0.93 }, { opacity: 1, scale: 1 }, tf + 0.08, 0.16, "back.out(2)", true);
    const cur = E("div", "ab", "left:0;top:0;width:70px;height:90px", c, CURSOR);
    tw(cur, { x: 860, y: 1250 }, { x: 532, y: 872 }, K.follow + 0.02, tf - K.follow - 0.04, "power2.out", true);
    tw(cur, { scale: 1 }, { scale: 0.82 }, tf, 0.06, "power2.out");
    tw(cur, { scale: 0.82 }, { scale: 1 }, tf + 0.1, 0.1, "power2.out");
    tw(cur, { x: 532, y: 872 }, { x: 760, y: 1120 }, tf + 0.3, 0.45, "power2.inOut");
  }
}
