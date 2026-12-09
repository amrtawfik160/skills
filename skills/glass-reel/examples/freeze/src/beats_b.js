// ---------- shared props for beats 2, 4-10, 12-16 ----------
// big condensed type; cls "chrome" (on dark) or "chromeD" (on light)
function headline(parent, text, x, y, size, cls = "chrome", css = "") {
  const d = E("div", `ab head ${cls}`, `font-size:${size}px;${css}`, parent, text);
  place(d, x, y);
  return d;
}
// a number that counts up on B (seek-safe: the text is a function of the tweened value)
function countUp(el, a, b, t, d, fmt, ease = "power2.out") {
  const o = { v: a };
  el.textContent = fmt(a);
  BT.fromTo(o, { v: a }, { v: b, duration: d, ease, immediateRender: false, onUpdate: () => { el.textContent = fmt(o.v); } }, t);
}
const label = (parent, text, x, y, size, col, at, css = "") => {
  size = Math.max(size, 36);
  const d = E("div", "ab sans", `font-size:${size}px;font-weight:600;color:${col};white-space:nowrap;opacity:0;${css}`, parent, text);
  place(d, x, y);
  tw(d, { opacity: 0, y: y + 14 }, { opacity: 1, y }, at, 0.45, "power3.out", true);
  return d;
};
const popIn = (el, at, d = 0.55, from = 0.7) => tw(el, { opacity: 0, scale: from }, { opacity: 1, scale: 1 }, at, d, "back.out(1.6)", true);
const fadeOut = (el, at, d = 0.3) => tw(el, { opacity: 1 }, { opacity: 0 }, at, d, "power2.in");

// a coin with a logo face (BTC, ETH, USDT, USDC)
function logoCoin(parent, r, th, src, rgb) {
  return coin3(parent, r, th, `<img src="img/${src}" style="width:100%;height:100%;display:block">`, `rgb(${rgb.join(",")})`, (a) => metal(a, rgb, 70));
}
// the dollar stablecoin: silver-green with a $; returns the coin (coin.front holds the face)
function dollarCoin(parent, r, th) {
  const k = r / 170;
  const face = `<div style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 35% 30%, #ffffff 0%, #dfe6e3 35%, #9fb3ac 75%, #6f857e 100%)"></div>
    <div style="position:absolute;inset:${22 * k}px;border-radius:50%;border:${5 * k}px solid rgba(255,255,255,0.75);box-shadow:inset 0 0 ${18 * k}px rgba(0,0,0,0.25)"></div>
    <div class="head" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:${190 * k}px;color:#26A17B;text-shadow:0 2px 0 rgba(255,255,255,0.7), 0 -2px 0 rgba(0,0,0,0.25)">$</div>`;
  const back = `<div style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 35% 30%, #ffffff 0%, #dfe6e3 35%, #9fb3ac 75%, #6f857e 100%)"></div>`;
  return coin3(parent, r, th, face, "#cfd8d5", (a) => metal(a, [190, 205, 200], 80), back);
}
// frost over a coin face, spreading from the upper left at t
function frostCoin(coin, r, t, seed) {
  const fz = E("div", "ab", `left:0;top:0;width:${2 * r}px;height:${2 * r}px;border-radius:50%;overflow:hidden;background:${FROST_BG};opacity:0`, coin.front, frostSVG(seed, 2 * r, 2 * r, 2.2, 2));
  tw(fz, { opacity: 0, clipPath: "circle(0% at 30% 25%)" }, { opacity: 0.95, clipPath: "circle(100% at 30% 25%)" }, t, 0.9, "power2.out", true);
  sheen(coin.front, 2 * r, 2 * r, t + 0.8, 0.9);
  return fz;
}
// a 3D stage centred at (x, y) inside cam
function stage3(cam, x, y, persp = 1500) {
  const p3 = E("div", "p3", `width:1080px;height:1920px;perspective:${persp}px;perspective-origin:${(x / 1080) * 100}% ${(y / 1920) * 100}%`, cam);
  return E("div", "o3", `left:${x}px;top:${y}px`, p3);
}
const shadow = (cam, x, y, w, a = 0.85) => { const s = E("div", "ab", `width:${w}px;height:${w * 0.16}px;border-radius:50%;background:radial-gradient(ellipse, rgba(0,0,0,${a}), rgba(0,0,0,0) 70%)`, cam); place(s, x, y); return s; };
const glowAt = (cam, x, y, w, rgba) => { const g = E("div", "ab", `width:${w}px;height:${w}px;border-radius:50%;background:radial-gradient(circle, ${rgba} 0%, rgba(0,0,0,0) 65%)`, cam); place(g, x, y); return g; };
// a chrome padlock (SVG). returns the element; its .shk child is the shackle
function padlock(parent, w) {
  const d = E("div", "ab", `width:${w}px;height:${w * 1.2}px`, parent, `<svg width="${w}" height="${w * 1.2}" viewBox="0 0 200 240" style="overflow:visible">
    <defs><linearGradient id="lkB${w}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.35" stop-color="#cfd3d6"/><stop offset="0.55" stop-color="#7d8388"/><stop offset="0.8" stop-color="#e9ecee"/><stop offset="1" stop-color="#8a9095"/></linearGradient>
    <linearGradient id="lkS${w}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d9398"/><stop offset="0.3" stop-color="#ffffff"/><stop offset="0.6" stop-color="#9aa0a5"/><stop offset="1" stop-color="#e4e7e9"/></linearGradient></defs>
    <g class="shk"><path d="M52 112 V70 a48 48 0 0 1 96 0 V112" fill="none" stroke="url(#lkS${w})" stroke-width="22" stroke-linecap="round"/></g>
    <rect x="22" y="100" width="156" height="128" rx="26" fill="url(#lkB${w})" stroke="rgba(255,255,255,0.7)" stroke-width="2"/>
    <circle cx="100" cy="152" r="15" fill="#2b2f33"/><rect x="93" y="160" width="14" height="34" rx="6" fill="#2b2f33"/></svg>`);
  d.shk = d.querySelector(".shk");
  return d;
}
// a lock that drops onto (x, y) at t and snaps shut; an icy ring bursts on the snap
function lockOn(cam, x, y, w, t) {
  const lk = padlock(cam, w);
  gsap.set(lk, { x: x - w / 2, y: y - w * 0.6 });
  tw(lk, { opacity: 0, y: y - w * 0.6 - 160, scale: 1.25 }, { opacity: 1, y: y - w * 0.6, scale: 1 }, t - 0.32, 0.32, "power3.in", true);
  tw(lk.shk, { y: -38 }, { y: 0 }, t + 0.02, 0.14, "power4.in", true);
  const ring = E("div", "ab", `width:${w}px;height:${w}px;border-radius:50%;border:4px solid rgba(207,233,245,0.95);opacity:0`, cam);
  place(ring, x, y);
  tw(ring, { scale: 0.5, opacity: 1 }, { scale: 2.6, opacity: 0 }, t + 0.12, 0.7, "power2.out");
  return lk;
}
// an ice ring that closes in on a coin and shatters (nobody can freeze it)
function failedFreeze(cam, x, y, r, t) {
  const ring = E("div", "ab", `width:${2 * r}px;height:${2 * r}px;border-radius:50%;border:5px dashed rgba(207,233,245,0.85);opacity:0`, cam);
  place(ring, x, y);
  tw(ring, { opacity: 0, scale: 1.8, rotation: 0 }, { opacity: 1, scale: 1.08, rotation: 40 }, t - 0.35, 0.35, "power2.in", true);
  tw(ring, { opacity: 1, scale: 1.08 }, { opacity: 0, scale: 1.7 }, t, 0.45, "power2.out");
  const r0 = R0(Math.round(x + y));
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + r0();
    const sh = E("div", "ab", `width:${10 + r0() * 12}px;height:${4 + r0() * 6}px;background:rgba(220,242,252,0.9);opacity:0;border-radius:2px`, cam);
    gsap.set(sh, { x: x + Math.cos(a) * r * 1.08, y: y + Math.sin(a) * r * 1.08, rotation: (a * 180) / Math.PI });
    tw(sh, { opacity: 1 }, { opacity: 0, x: x + Math.cos(a) * r * 1.9, y: y + Math.sin(a) * r * 1.9 }, t, 0.55, "power2.out");
  }
  return ring;
}
const glassCard = (parent, w, h, x, y, css = "") => { const c = E("div", "ab", `width:${w}px;height:${h}px;border-radius:34px;background:linear-gradient(160deg, #2b2c30 0%, #121315 70%);border:1.5px solid rgba(255,255,255,0.10);box-shadow:0 40px 80px rgba(0,0,0,0.28), 0 8px 18px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.14);display:flex;align-items:center;justify-content:center;${css}`, parent); place(c, x, y); return c; };

// ---------- Beat 2 (L2, light): Binance card, $6.3B counting up, "biggest crypto theft on record" ----------
function beat2(cue, t0, t1) {
  const W = (w) => cue("L2", w);
  const cam = section(t0, t1, "light", 0.05);
  const card = glassCard(cam, 600, 210, 540, 600);
  card.innerHTML = `<img src="img/binance_word.svg" style="width:440px">`;
  popIn(card, t0 + 0.05, 0.6, 0.85);
  tw(card, { y: 600 }, { y: 585 }, t0, t1 - t0, "sine.inOut", true);
  label(cam, "THURSDAY, 29 OCT 2026", 540, 760, 30, INK2, W("thursday"), "letter-spacing:0.2em");
  const big = headline(cam, "$0.0B", 540, 990, 330, "chromeD");
  tw(big, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1 }, W("took") - 0.2, 0.4, "power3.out", true);
  countUp(big, 0, 6.3, W("took") - 0.1, W("6") - W("took") + 0.15, (v) => "$" + v.toFixed(1) + "B");
  // a soft gold glow pulses behind the number on "billion"
  const g = glowAt(cam, 540, 990, 900, "rgba(240,185,11,0.30)");
  cam.insertBefore(g, cam.firstChild);
  tw(g, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }, W("billion"), 0.6, "power2.out", true);
  tw(g, { opacity: 1 }, { opacity: 0.45 }, W("billion") + 0.8, 1.2, "sine.inOut");
  label(cam, "stolen from Binance", 540, 1180, 40, INK2, W("from"));
  sentence(cam, "biggest crypto theft on record", [W("biggest"), W("crypto"), W("theft"), W("theft") + 0.3, W("record")], 540, 1330, `font-size:54px;color:${INK}`, 960);
}

// ---------- Beat 4 (L4, ice): a glass bar fills to 44 % with frost: "nearly half" ----------
function beat4(cue, t0, t1) {
  const W = (w) => cue("L4", w);
  const cam = section(t0, t1, "ice", 0.05);
  label(cam, "BY THE NEXT DAY", 540, 560, 44, "rgba(235,246,252,0.92)", t0 + 0.05, "letter-spacing:0.2em");
  const big = headline(cam, "0%", 540, 780, 300, "chrome");
  tw(big, { opacity: 0 }, { opacity: 1 }, t0 + 0.1, 0.3, "power2.out", true);
  countUp(big, 0, 44, t0 + 0.2, W("half") - t0, (v) => Math.round(v) + "%");
  const BW = 820, BH = 96;
  const bar = E("div", "ab", `width:${BW}px;height:${BH}px;border-radius:48px;background:linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));border:2px solid rgba(255,255,255,0.32);box-shadow:inset 0 2px 12px rgba(0,0,0,0.5);overflow:hidden`, cam);
  place(bar, 540, 1020);
  popIn(bar, t0 + 0.1, 0.5, 0.9);
  const fill = E("div", "ab", `width:${BW}px;height:${BH}px;background:${FROST_BG};border-right:3px solid #fff`, bar, frostSVG(9, BW, BH, 3, 1));
  tw(fill, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: `inset(0% 56% 0% 0%)` }, t0 + 0.2, W("half") - t0, "power2.out", true);
  sheen(fill, BW * 0.44, BH, W("frozen") - 0.1, 0.7);
  const gl = glowAt(cam, 540 - BW / 2 + BW * 0.22, 1020, 520, "rgba(207,233,245,0.35)");
  tw(gl, { opacity: 0 }, { opacity: 1 }, W("half"), 0.6, "power2.out", true);
  sentence(cam, "nearly half", [W("nearly"), W("half")], 540, 1200, "font-size:62px;color:#eef7fb");
  label(cam, "FROZEN", 540 - BW / 2 + BW * 0.22, 1095, 28, "#cfe9f5", W("frozen"), "letter-spacing:0.24em");
}

// ---------- Beat 5 (L5, black): a Bitcoin coin; "crypto was built so nobody could freeze your money" ----------
function beat5(cue, t0, t1) {
  const W = (w) => cue("L5", w);
  const cam = section(t0, t1, "black", 0.06);
  const g = glowAt(cam, 540, 820, 820, "rgba(247,147,26,0.22)");
  tw(g, { opacity: 0.5 }, { opacity: 1 }, W("nobody"), 0.6, "power2.out", true);
  const rig = stage3(cam, 540, 820);
  const c = logoCoin(rig, 165, 38, "btc.svg", [247, 147, 26]);
  tw(c, { rotationY: -38, rotationX: 10 }, { rotationY: 26, rotationX: 4 }, t0, t1 - t0 + 0.3, "sine.inOut", true);
  tw(rig, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, t0 + 0.05, 0.6, "power3.out", true);
  shadow(cam, 540, 1050, 430);
  label(cam, "BITCOIN", 540, 1110, 38, "rgba(247,170,80,0.9)", t0 + 0.25, "letter-spacing:0.26em");
  sentence(cam, "crypto was built so nobody could freeze your money", [W("crypto"), W("was"), W("built"), W("so"), W("nobody"), W("could"), W("freeze"), W("your"), W("money")], 540, 1300, "font-size:52px;color:#f2f2f2", 760);
  failedFreeze(cam, 540, 820, 180, W("freeze") + 0.05);
}

// ---------- Beat 6 (L6, light): Bybit 2025: $1.5B stolen, a thin sliver "3.8 % frozen" ----------
function beat6(cue, t0, t1) {
  const W = (w) => cue("L6", w);
  const cam = section(t0, t1, "light", 0.05);
  const lg = E("img", "ab", "width:400px", cam); lg.src = "img/bybit.svg";
  place(lg, 540, 560);
  popIn(lg, t0 + 0.05, 0.6, 0.85);
  label(cam, "LAST YEAR, 2025", 540, 690, 30, INK2, W("last"), "letter-spacing:0.22em");
  const big = headline(cam, "$0.0B", 540, 880, 260, "chromeD");
  tw(big, { opacity: 0 }, { opacity: 1 }, W("lost") - 0.15, 0.3, "power2.out", true);
  countUp(big, 0, 1.5, W("lost"), W("1") - W("lost") + 0.1, (v) => "~$" + v.toFixed(1) + "B");
  label(cam, "stolen", 540, 1040, 40, INK2, W("billion"));
  const BW = 820, BH = 90;
  const bar = E("div", "ab", `width:${BW}px;height:${BH}px;border-radius:45px;background:linear-gradient(180deg, #2c2d31, #121315);box-shadow:0 20px 40px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.12);overflow:hidden`, cam);
  place(bar, 540, 1200);
  tw(bar, { opacity: 0, scaleX: 0.6 }, { opacity: 1, scaleX: 1 }, W("said"), 0.5, "power3.out", true);
  const sl = E("div", "ab", `width:${BW * 0.038}px;height:${BH}px;background:linear-gradient(180deg, #ffffff, #bfe3f3);box-shadow:0 0 18px rgba(160,215,240,0.9)`, bar);
  tw(sl, { opacity: 0, scaleY: 0.2 }, { opacity: 1, scaleY: 1 }, W("under"), 0.35, "back.out(2)", true);
  // a leader line from the sliver to its label
  const ln = E("div", "ab", `width:2px;height:90px;background:${INK};opacity:0`, cam);
  gsap.set(ln, { x: 540 - BW / 2 + BW * 0.019, y: 1245 });
  tw(ln, { opacity: 0, scaleY: 0, transformOrigin: "50% 0%" }, { opacity: 0.7, scaleY: 1 }, W("under") + 0.15, 0.3, "power2.out", true);
  const lb = E("div", "ab", `white-space:nowrap;opacity:0;display:flex;align-items:baseline;gap:16px`, cam, `<span class="head chromeD" style="font-size:96px">3.8%</span><span class="sans" style="font-size:40px;font-weight:600;color:${INK}">frozen</span>`);
  gsap.set(lb, { x: 540 - BW / 2 - 10, y: 1345 });
  tw(lb, { opacity: 0, y: 1365 }, { opacity: 1, y: 1345 }, W("4") - 0.05, 0.45, "power3.out", true);
}

// ---------- Beat 7 (L7, dark): "what changed?"; a dollar coin in front of two company towers; "stablecoins = crypto dollars" ----------
function tower(rig, w, h, d, x, z) {
  const C1 = "linear-gradient(180deg, #f6f6f6 0%, #c9cccc 50%, #7e8484 100%)", C2 = "linear-gradient(180deg, #9ca1a1, #4e5353)", C3 = "linear-gradient(90deg, #5d6262, #2f3333)";
  const b = box3(rig, w, h, d, { front: C1, right: C3, left: C2, top: "linear-gradient(180deg,#ffffff,#d5d8d8)", back: C2 });
  gsap.set(b, { x, y: -h / 2, z });
  return b;
}
function beat7(cue, t0, t1) {
  const W = (w) => cue("L7", w);
  const cam = section(t0, t1, "dark", 0.06);
  const q = headline(cam, "WHAT CHANGED?", 540, 900, 170, "chrome");
  tw(q, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1 }, t0 - 0.15, 0.4, "power3.out", true);
  tw(q, { opacity: 1, scale: 1 }, { opacity: 0, scale: 1.06 }, W("much") - 0.1, 0.3, "power2.in");
  // towers behind (enter on "companies"), the coin in front (enters on "stablecoins")
  const trig = stage3(cam, 540, 1180, 1700);
  const towers = E("div", "o3", "", trig);
  gsap.set(towers, { rotationX: -8, rotationY: 14 });
  const tA = tower(towers, 190, 440, 190, -250, -160), tB = tower(towers, 190, 500, 190, 250, -200);
  tw(trig, { opacity: 0, y: 80 }, { opacity: 1, y: 0 }, W("companies") - 0.15, 0.6, "power3.out", true);
  tw(towers, { rotationY: 20 }, { rotationY: 8 }, W("companies"), t1 - W("companies") + 0.3, "none", true);
  const badge = (tb, src, at) => { const d = E("div", "f3", `left:-62px;top:-62px;width:124px;height:124px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 6px rgba(255,255,255,0.35)`, tb.faces.front, `<img src="img/${src}" style="width:112px;height:112px">`); gsap.set(d, { x: 95, y: 150 }); popIn(d, at, 0.5, 0.4); };
  badge(tA, "usdt.svg", W("tether") - 0.05);
  badge(tB, "circle_fav.svg", W("circle") - 0.05);
  label(cam, "TETHER", 290, 1240, 30, "#3ccf9d", W("tether"), "letter-spacing:0.18em");
  label(cam, "CIRCLE", 800, 1240, 30, "#5aa7ff", W("circle"), "letter-spacing:0.18em");
  const g = glowAt(cam, 540, 1000, 700, "rgba(38,161,123,0.25)");
  tw(g, { opacity: 0 }, { opacity: 1 }, W("stablecoins"), 0.6, "power2.out", true);
  const crig = stage3(cam, 540, 1000);
  const c = dollarCoin(crig, 150, 36);
  tw(c, { rotationY: -30, rotationX: 6 }, { rotationY: 16, rotationX: 2 }, W("much"), t1 - W("much") + 0.3, "sine.inOut", true);
  tw(crig, { opacity: 0, y: 60, scale: 0.8 }, { opacity: 1, y: 0, scale: 1 }, W("much") + 0.05, 0.55, "back.out(1.4)", true);
  // "stablecoins = crypto dollars"
  const row = E("div", "ab", "white-space:nowrap;display:flex;align-items:center;gap:26px", cam);
  place(row, 540, 470);
  const p1 = E("span", "sans", "font-size:56px;font-weight:600;color:#f2f2f2;opacity:0", row, "stablecoins");
  const p2 = E("span", "head chrome", "font-size:96px;opacity:0", row, "=");
  const p3 = E("span", "sans", "font-size:56px;font-weight:600;color:#7fe0b8;opacity:0", row, "crypto dollars");
  tw(p1, { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, W("stablecoins"), 0.4, "power2.out", true);
  tw(p2, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1 }, W("those"), 0.35, "back.out(2)", true);
  tw(p3, { opacity: 0, y: 14 }, { opacity: 1, y: 0 }, W("crypto"), 0.4, "power2.out", true);
}

// ---------- Beat 8 (L8, dark): a lock snaps onto the coin inside a hacker wallet ----------
function beat8(cue, t0, t1) {
  const W = (w) => cue("L8", w);
  const cam = section(t0, t1, "ice", 0.06);
  sentence(cam, "each company can freeze its own coins", [W("each"), W("company"), W("can"), W("freeze"), W("its"), W("own"), W("coins")], 540, 520, "font-size:50px;color:#f2f2f2", 800);
  const rig = stage3(cam, 540, 1000, 1600);
  const WW = 560, WH = 380, WD = 240;
  const glass = "linear-gradient(160deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0.09) 100%)";
  const gcss = "border:2px solid rgba(255,255,255,0.36)";
  const wal = box3(rig, WW, WH, WD, { back: glass, left: glass, right: glass, bottom: "rgba(255,255,255,0.05)", top: glass }, gcss);
  const c = dollarCoin(wal, 125, 30);
  gsap.set(c, { y: 10 });
  E("div", "f3", `left:${-WW / 2}px;top:${-WH / 2}px;width:${WW}px;height:${WH}px;transform:translateZ(${WD / 2}px);background:${glass};${gcss}`, wal);
  gsap.set(wal, { rotationX: -10 });
  tw(wal, { rotationY: -18 }, { rotationY: 8 }, t0, t1 - t0 + 0.3, "none", true);
  tw(rig, { opacity: 0, y: 50 }, { opacity: 1, y: 0 }, t0 + 0.05, 0.6, "power3.out", true);
  shadow(cam, 540, 1240, 760, 0.7);
  frostCoin(c, 125, W("freeze") + 0.15, 61);
  lockOn(cam, 540, 1040, 150, W("freeze"));
  const wl = E("div", "ab sans", "display:flex;align-items:center;gap:14px;padding:14px 26px;border-radius:40px;background:rgba(255,74,61,0.12);border:2px solid rgba(255,90,80,0.55);font-size:36px;font-weight:700;letter-spacing:0.14em;color:#ff7468;white-space:nowrap;opacity:0", cam,
    `<span style="width:16px;height:16px;border-radius:50%;background:#ff4a3d;box-shadow:0 0 14px #ff4a3d"></span>HACKER WALLET`);
  place(wl, 540, 1330);
  tw(wl, { opacity: 0, y: 1350 }, { opacity: 1, y: 1330 }, W("even"), 0.45, "power3.out", true);
  tw(wl, { scale: 1 }, { scale: 1.08 }, W("hackers"), 0.15, "power2.out");
  tw(wl, { scale: 1.08 }, { scale: 1 }, W("hackers") + 0.15, 0.3, "power2.inOut");
}

// ---------- Beat 9 (L9, light): 94 % in a frost ring: "of everything frozen was stablecoins" ----------
function beat9(cue, t0, t1) {
  const W = (w) => cue("L9", w);
  const cam = section(t0, t1, "light", 0.05);
  const R = 300, C = 2 * Math.PI * R;
  const ring = E("div", "ab", "width:700px;height:700px", cam, `<svg width="700" height="700" viewBox="0 0 700 700">
    <defs><linearGradient id="r94" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fd6ee"/><stop offset="0.5" stop-color="#3f9fcc"/><stop offset="1" stop-color="#bfe6f6"/></linearGradient></defs>
    <circle cx="350" cy="350" r="${R}" fill="none" stroke="rgba(14,14,15,0.10)" stroke-width="34"/>
    <circle class="arc" cx="350" cy="350" r="${R}" fill="none" stroke="url(#r94)" stroke-width="34" stroke-linecap="round" transform="rotate(-90 350 350)" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>`);
  place(ring, 540, 860);
  popIn(ring, t0 - 0.3, 0.4, 0.9);
  const arc = ring.querySelector(".arc");
  tw(arc, { attr: { "stroke-dashoffset": C } }, { attr: { "stroke-dashoffset": C * 0.06 } }, t0 - 0.3, 0.6, "power2.out", true);
  const big = headline(cam, "0%", 540, 860, 230, "chromeD");
  countUp(big, 0, 94, t0 - 0.3, 0.45, (v) => Math.round(v) + "%");
  sentence(cam, "of everything frozen was stablecoins", [W("of"), W("everything"), W("frozen"), W("was"), W("stablecoins")], 540, 1320, `font-size:54px;color:${INK}`, 760);
}

// ---------- Beat 10 (L10, black): Bitcoin and Ether slide past the lock, untouched; "still with the hackers: billions" ----------
function beat10(cue, t0, t1) {
  const W = (w) => cue("L10", w);
  const cam = section(t0, t1, "black", 0.05);
  // the locked, frosted stablecoin at the top
  const g = glowAt(cam, 540, 700, 560, "rgba(150,210,235,0.3)");
  const srig = stage3(cam, 540, 700);
  const sc = dollarCoin(srig, 110, 26);
  gsap.set(sc, { rotationY: -18 });
  const fz = E("div", "ab", `left:0;top:0;width:220px;height:220px;border-radius:50%;overflow:hidden;background:${FROST_BG};opacity:0.95`, sc.front, frostSVG(63, 220, 220, 2.2, 2));
  tw(srig, { opacity: 0 }, { opacity: 1 }, t0 - 0.1, 0.3, "power2.out", true);
  const lk = padlock(cam, 120);
  gsap.set(lk, { x: 540 - 60, y: 730 - 72 });
  tw(lk, { opacity: 0 }, { opacity: 1 }, t0 - 0.1, 0.3, "power2.out", true);
  // on "freeze" the lock jolts toward the coins below, and cannot reach
  tw(lk, { y: 730 - 72 }, { y: 730 - 50 }, W("freeze"), 0.12, "power2.out");
  tw(lk, { y: 730 - 50 }, { y: 730 - 72 }, W("freeze") + 0.12, 0.4, "elastic.out(1, 0.4)");
  // BTC and ETH roll in from the left, past the lock, and come to rest
  // Bitcoin and Ether slide in under the lock, untouched, and come to rest side by side; each pulses on its name
  const roll = (src, rgb, endX, tin, at) => {
    const rig = stage3(cam, 540, 1060);
    const c = logoCoin(rig, 105, 26, src, rgb);
    gsap.set(c, { rotationY: -16 });
    tw(rig, { x: -780 }, { x: endX - 540 }, tin, 1.1, "power3.out", true);
    tw(c, { rotationZ: -420 }, { rotationZ: 0 }, tin, 1.1, "power3.out", true);
    tw(rig, { scale: 1 }, { scale: 1.12 }, at, 0.15, "power2.out");
    tw(rig, { scale: 1.12 }, { scale: 1 }, at + 0.15, 0.35, "power2.inOut");
    tw(c, { rotationY: -16 }, { rotationY: 14 }, tin + 1.1, t1 - tin, "sine.inOut");
    return rig;
  };
  roll("btc.svg", [247, 147, 26], 410, t0 + 0.45, W("bitcoin"));
  roll("eth.svg", [98, 126, 234], 670, t0 + 0.1, W("ether"));
  shadow(cam, 540, 1200, 700, 0.75);
  label(cam, "UNTOUCHED", 540, 1250, 38, "rgba(255,255,255,0.85)", W("ether") + 0.4, "letter-spacing:0.26em");
  label(cam, "still with the hackers", 540, 1360, 46, "#f2f2f2", W("hackers"));
  const bl = headline(cam, "BILLIONS", 540, 1470, 150, "chrome");
  tw(bl, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1 }, W("billions") - 0.05, 0.4, "power3.out", true);
  const red = glowAt(cam, 540, 1060, 900, "rgba(255,70,60,0.16)");
  cam.insertBefore(red, cam.firstChild);
  tw(red, { opacity: 0 }, { opacity: 1 }, W("hackers"), 0.6, "power2.out", true);
}

// ---------- Beat 12 (L12, dark): a dotted globe turns to North Korea; "2 tracking firms: high confidence" ----------
function beat12(cue, t0, t1) {
  const W = (w) => cue("L12", w);
  const cam = section(t0, t1, "dark", 0.05);
  const S = 860, R = 390;
  const cv = E("canvas", "ab", `width:${S}px;height:${S}px`, cam);
  cv.width = S; cv.height = S;
  place(cv, 540, 980);
  const ctx = cv.getContext("2d");
  const rad = Math.PI / 180;
  const NK = (lon, lat) => lon > 124.2 && lon < 130.8 && lat > 37.6 && lat < 43;
  const st = { lon: -10, lat: 8, hi: 0 };
  const draw = () => {
    ctx.clearRect(0, 0, S, S);
    const c = S / 2;
    const gr = ctx.createRadialGradient(c - R * 0.35, c - R * 0.4, R * 0.1, c, c, R);
    gr.addColorStop(0, "rgba(60,64,70,0.55)"); gr.addColorStop(1, "rgba(14,15,17,0.9)");
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c, c, R, 0, 7); ctx.stroke();
    const l0 = st.lon * rad, p0 = st.lat * rad, sp = Math.sin(p0), cp = Math.cos(p0);
    for (const [lo, la] of LAND) {
      const l = lo * rad, p = la * rad, cl = Math.cos(p), dl = l - l0;
      const cosc = sp * Math.sin(p) + cp * cl * Math.cos(dl);
      if (cosc <= 0.02) continue;
      const x = c + R * cl * Math.sin(dl), y = c - R * (cp * Math.sin(p) - sp * cl * Math.cos(dl));
      const nk = NK(lo, la);
      ctx.fillStyle = nk && st.hi > 0 ? `rgba(255,${Math.round(90 - 40 * st.hi)},${Math.round(80 - 30 * st.hi)},${0.35 + 0.65 * st.hi})` : `rgba(230,236,240,${(0.18 + 0.62 * cosc).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(x, y, (nk && st.hi > 0 ? 3.4 + 1.6 * st.hi : 2.6) * (0.55 + 0.45 * cosc), 0, 7); ctx.fill();
    }
  };
  draw();
  BT.fromTo(st, { lon: -10, lat: 8 }, { lon: 127, lat: 36, duration: W("north") - t0 + 0.1, ease: "power2.inOut", immediateRender: false, onUpdate: draw }, t0);
  BT.fromTo(st, { lon: 127, lat: 36 }, { lon: 133, lat: 38, duration: t1 - W("north") + 0.2, ease: "none", immediateRender: false, onUpdate: draw }, W("north") + 0.1);
  BT.fromTo(st, { hi: 0 }, { hi: 1, duration: 0.4, ease: "power2.out", immediateRender: false, onUpdate: draw }, W("north"));
  tw(cv, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1 }, t0 - 0.1, 0.6, "power3.out", true);
  // the NK point: a pulse ring and a label (the globe's centre faces it from "north" on)
  const pr = E("div", "ab", "width:90px;height:90px;border-radius:50%;border:4px solid rgba(255,80,70,0.95);opacity:0", cam);
  place(pr, 540, 980);
  tw(pr, { opacity: 1, scale: 0.4 }, { opacity: 0, scale: 2.4 }, W("korea"), 0.9, "power2.out");
  tw(pr, { opacity: 1, scale: 0.4 }, { opacity: 0, scale: 2.4 }, W("korea") + 1.0, 0.9, "power2.out");
  const nk = E("div", "ab sans", "padding:12px 24px;border-radius:30px;background:rgba(255,74,61,0.16);border:2px solid rgba(255,90,80,0.7);color:#ff8a80;font-size:36px;font-weight:700;letter-spacing:0.12em;white-space:nowrap;opacity:0", cam, "NORTH KOREA");
  place(nk, 540, 860);
  tw(nk, { opacity: 0, y: 880 }, { opacity: 1, y: 860 }, W("korea"), 0.45, "power3.out", true);
  const h = headline(cam, "2 TRACKING FIRMS", 540, 480, 120, "chrome");
  tw(h, { opacity: 0, y: 500 }, { opacity: 1, y: 480 }, W("two") - 0.05, 0.45, "power3.out", true);
  label(cam, "high confidence", 540, 590, 46, "#f2f2f2", W("high"));
  label(cam, "not confirmed by any government", 540, 1450, 40, "rgba(255,255,255,0.85)", W("no"));
}

// ---------- Beat 13 (L13, light): line chart: 2025 about $2B, this hack about 3x: "if this was them" ----------
function beat13(cue, t0, t1) {
  const W = (w) => cue("L13", w);
  const cam = section(t0, t1, "light", 0.04);
  label(cam, "CRYPTO STOLEN BY NORTH KOREA", 540, 470, 32, INK2, t0 + 0.05, "letter-spacing:0.18em");
  const X0 = 150, Y0 = 1380, PX = 112; // $1B = 112 px
  const yv = (b) => Y0 - b * PX;
  const P = [[260, 1.3], [520, 2.0], [860, 6.3]];
  const svgW = 1080, svgH = 1920;
  const sv = E("div", "ab", `width:${svgW}px;height:${svgH}px`, cam, `<svg width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}" style="overflow:visible">
    <defs><filter id="dg" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="10"/></filter></defs>
    ${[2, 4, 6].map((b) => `<line x1="${X0}" y1="${yv(b)}" x2="940" y2="${yv(b)}" stroke="rgba(14,14,15,0.28)" stroke-width="2" stroke-dasharray="3 9"/><text x="950" y="${yv(b) + 10}" font-family="Mont" font-weight="600" font-size="36" fill="rgba(14,14,15,0.78)">$${b}B</text>`).join("")}
    <line x1="${X0}" y1="${Y0}" x2="940" y2="${Y0}" stroke="rgba(14,14,15,0.4)" stroke-width="2"/>
    <path class="l1" d="M${P[0][0]} ${yv(P[0][1])} L${P[1][0]} ${yv(P[1][1])}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
    <path class="l2" d="M${P[1][0]} ${yv(P[1][1])} L${P[2][0]} ${yv(P[2][1])}" stroke="#c0392b" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="14 12"/>
    <circle class="d0" cx="${P[0][0]}" cy="${yv(P[0][1])}" r="11" fill="${INK}"/>
    <circle class="g1" cx="${P[1][0]}" cy="${yv(P[1][1])}" r="22" fill="#2a8fd0" filter="url(#dg)"/><circle class="d1" cx="${P[1][0]}" cy="${yv(P[1][1])}" r="12" fill="${INK}"/>
    <circle class="g2" cx="${P[2][0]}" cy="${yv(P[2][1])}" r="26" fill="#ff4a3d" filter="url(#dg)"/><circle class="d2" cx="${P[2][0]}" cy="${yv(P[2][1])}" r="13" fill="#c0392b"/>
  </svg>`);
  const q = (s) => sv.querySelector(s);
  tw(q(".d0"), { opacity: 0 }, { opacity: 1 }, W("counted") - 0.1, 0.3, "power2.out", true);
  tw(q(".l1"), { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 } }, W("counted"), W("2") - W("counted") + 0.1, "power2.inOut", true);
  for (const s of [".d1", ".g1"]) tw(q(s), { opacity: 0, scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1 }, W("2"), 0.4, "back.out(2)", true);
  tw(q(".g1"), { opacity: 1 }, { opacity: 0.35 }, W("2") + 0.5, 0.8, "sine.inOut");
  const lab = (t, x, y, at, css = "") => { const d = E("div", "ab sans", `font-size:36px;font-weight:600;color:${INK};white-space:nowrap;opacity:0;${css}`, cam, t); place(d, x, y); tw(d, { opacity: 0 }, { opacity: 1 }, at, 0.4, "power2.out", true); return d; };
  lab("2024", P[0][0], Y0 + 50, W("counted"), "color:rgba(14,14,15,0.6)");
  lab("2025", P[1][0], Y0 + 50, W("last"), "color:rgba(14,14,15,0.6)");
  lab("about $2B", P[1][0], yv(2.0) - 60, W("billion"));
  // the dashed jump: drawn up from 2025 on "if this was them"
  const l2 = q(".l2"), jp = { p: 0 };
  const setL2 = () => l2.setAttribute("d", `M${P[1][0]} ${yv(P[1][1])} L${P[1][0] + (P[2][0] - P[1][0]) * jp.p} ${yv(P[1][1] + (P[2][1] - P[1][1]) * jp.p)}`);
  setL2();
  tw(l2, { opacity: 0 }, { opacity: 1 }, W("if"), 0.01, "none", true);
  BT.fromTo(jp, { p: 0 }, { p: 1, duration: 0.9, ease: "power2.inOut", immediateRender: false, onUpdate: setL2 }, W("if"));
  for (const s of [".d2", ".g2"]) tw(q(s), { opacity: 0, scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1 }, W("if") + 0.8, 0.4, "back.out(2)", true);
  tw(q(".g2"), { opacity: 1 }, { opacity: 0.4 }, W("if") + 1.3, 0.8, "sine.inOut");
  lab("this hack: about $6.3B", 700, yv(6.3) - 70, W("if") + 0.8, "color:#a5281d");
  lab("this hack", P[2][0], Y0 + 50, W("if") + 0.8, "color:rgba(14,14,15,0.6)");
  lab("if this was them", 470, yv(4.2), W("if"), "font-style:italic;color:rgba(14,14,15,0.7);font-size:36px");
  const x3 = headline(cam, "≈3×", 330, 780, 220, "chromeD");
  tw(x3, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1 }, W("three") - 0.05, 0.4, "back.out(1.6)", true);
}

// ---------- Beat 14 (L14, dark): UN emblem, 40 %: "of North Korea's weapons of mass destruction programs" ----------
function beat14(cue, t0, t1) {
  const W = (w) => cue("L14", w);
  const cam = section(t0, t1, "dark", 0.05);
  label(cam, "2024", 540, 450, 40, "rgba(255,255,255,0.7)", W("2024") - 0.1, "letter-spacing:0.3em");
  const un = E("img", "ab", "width:250px", cam); un.src = "img/un.svg";
  place(un, 540, 630);
  popIn(un, t0 - 0.2, 0.6, 0.8);
  const g = glowAt(cam, 540, 630, 520, "rgba(0,158,219,0.22)");
  cam.insertBefore(g, cam.firstChild);
  tw(g, { opacity: 0 }, { opacity: 1 }, t0 + 0.1, 0.6, "power2.out", true);
  label(cam, "UN monitors' estimate", 540, 800, 38, "rgba(255,255,255,0.85)", W("monitors"));
  label(cam, "cyber theft funds about", 540, 880, 40, "#f2f2f2", W("cyber"));
  const big = headline(cam, "0%", 540, 1060, 280, "chrome");
  tw(big, { opacity: 0 }, { opacity: 1 }, W("40") - 0.5, 0.25, "power2.out", true);
  countUp(big, 0, 40, W("40") - 0.45, 0.5, (v) => Math.round(v) + "%");
  sentence(cam, "of North Korea's weapons of mass destruction programs", [W("of"), W("north"), W("koreas"), W("weapons"), W("weapons") + 0.25, W("mass"), W("destruction"), W("programs")], 540, 1340, "font-size:50px;color:#f2f2f2", 800);
}

// ---------- Beat 15 (L15, black): two coins: "a company can freeze" vs "nobody can freeze" ----------
function beat15(cue, t0, t1) {
  const W = (w) => cue("L15", w);
  const cam = section(t0, t1, "black", 0.05);
  sentence(cam, "know which kind you hold", [W("know"), W("which"), W("kind"), W("you"), W("hold")], 540, 500, "font-size:54px;color:#f2f2f2");
  const gL = glowAt(cam, 320, 900, 560, "rgba(150,210,235,0.28)");
  tw(gL, { opacity: 0 }, { opacity: 1 }, W("freeze"), 0.6, "power2.out", true);
  const lr = stage3(cam, 320, 900);
  const sc = dollarCoin(lr, 140, 32);
  tw(sc, { rotationY: -24 }, { rotationY: -6 }, t0, t1 - t0 + 0.3, "sine.inOut", true);
  tw(lr, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, t0 + 0.1, 0.6, "power3.out", true);
  const rr = stage3(cam, 760, 900);
  const bc = logoCoin(rr, 140, 32, "btc.svg", [247, 147, 26]);
  tw(bc, { rotationY: 24 }, { rotationY: 6 }, t0, t1 - t0 + 0.3, "sine.inOut", true);
  tw(rr, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, t0 + 0.2, 0.6, "power3.out", true);
  shadow(cam, 320, 1090, 360); shadow(cam, 760, 1090, 360);
  frostCoin(sc, 140, W("freeze") + 0.1, 71);
  lockOn(cam, 320, 950, 120, W("freeze"));
  label(cam, "a company", 320, 1170, 40, "#cfe9f5", W("company"));
  label(cam, "can freeze", 320, 1225, 40, "#cfe9f5", W("can"));
  failedFreeze(cam, 760, 900, 155, W("nobody") + 0.1);
  label(cam, "nobody", 760, 1170, 40, "#f7b866", W("nobody"));
  label(cam, "can freeze", 760, 1225, 40, "#f7b866", W("nobody") + 0.2);
  label(cam, "even when it's stolen", 540, 1390, 44, "rgba(255,255,255,0.75)", W("even"), "font-style:italic");
}

// ---------- Beat 16 (L16, light): end card: "Comment FREEZE", a "Follow for more" pill that gets pressed ----------
function beat16(cue, t0, t1) {
  const W = (w) => cue("L16", w);
  const cam = section(t0, t1, "light", 0.04);
  const c1 = headline(cam, "COMMENT", 540, 620, 150, "chromeD");
  tw(c1, { opacity: 0, y: 640 }, { opacity: 1, y: 620 }, t0 + 0.02, 0.45, "power3.out", true);
  const fz = E("div", "ab", "white-space:nowrap", cam);
  place(fz, 540, 900);
  const f1 = E("div", "head chromeD", "font-size:300px;line-height:1", fz, "FREEZE");
  // an icy copy of the word, revealed left to right on "freeze", with a sheen
  const f2 = E("div", "head", "position:absolute;inset:0;font-size:300px;line-height:1;white-space:nowrap;background:linear-gradient(180deg,#bfe2f2 0%,#5fa9d3 38%,#1f6f9e 58%,#8ccbe8 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 rgba(10,45,70,0.55)) drop-shadow(0 0 16px rgba(120,190,225,0.5))", fz, "FREEZE");
  tw(fz, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1 }, W("freeze") - 0.12, 0.45, "back.out(1.5)", true);
  tw(f2, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, W("freeze") + 0.15, 0.7, "power2.inOut", true);
  sentence(cam, "I'll send you the full tracking report", [W("ill"), W("send"), W("you"), W("the"), W("full"), W("tracking"), W("report")], 540, 1110, `font-size:44px;color:${INK2}`, 820);
  // the Follow pill and a cursor tap
  const pill = E("div", "ab sans", `padding:30px 64px;border-radius:70px;background:linear-gradient(180deg,#2c2d31,#111214);color:#fff;font-size:50px;font-weight:700;white-space:nowrap;box-shadow:0 24px 50px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.18);opacity:0`, cam, `<span class="a">Follow for more</span>`);
  place(pill, 540, 1320);
  const tF = W("follow");
  tw(pill, { opacity: 0, y: 1345, scale: 0.9 }, { opacity: 1, y: 1320, scale: 1 }, tF - 0.6, 0.4, "back.out(1.6)", true);
  const done = E("div", "ab sans", `padding:30px 64px;border-radius:70px;background:linear-gradient(180deg,#f7f7f7,#dedede);border:3px solid ${INK};color:${INK};font-size:50px;font-weight:700;white-space:nowrap;opacity:0`, cam, "Following ✓");
  place(done, 540, 1320);
  const cur = E("div", "ab", "width:84px;height:112px;opacity:0", cam, `<svg width="84" height="112" viewBox="0 0 90 120"><path d="M6 4 L6 96 L30 74 L48 112 L66 103 L48 66 L82 64Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></svg>`);
  tw(cur, { opacity: 0, x: 860, y: 1640 }, { opacity: 1, x: 742, y: 1352 }, tF - 0.4, 0.5, "power3.out", true);
  tw(cur, { scale: 1 }, { scale: 0.85 }, tF, 0.08, "power2.out");
  tw(cur, { scale: 0.85 }, { scale: 1 }, tF + 0.08, 0.15, "power2.out");
  tw(pill, { scale: 1 }, { scale: 0.92 }, tF, 0.08, "power2.out");
  tw(pill, { opacity: 1 }, { opacity: 0 }, tF + 0.08, 0.12, "none");
  tw(done, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1 }, tF + 0.08, 0.3, "back.out(2)", true);
  const ring = E("div", "ab", `width:560px;height:140px;border-radius:70px;border:4px solid ${INK};opacity:0`, cam);
  place(ring, 540, 1320);
  tw(ring, { opacity: 0.7, scale: 0.95 }, { opacity: 0, scale: 1.25 }, tF + 0.08, 0.6, "power2.out");
}
