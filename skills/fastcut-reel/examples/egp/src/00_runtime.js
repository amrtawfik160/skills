// Fast-cut runtime: hard-cut HTML shots over the video plate, on top of the pipeline's page (pipeline/assets/lib.js).
// The lib's boot() and buildCaptions() are swapped (assignment, not redeclaration): the reel's own fonts load before
// the scene is built, and the caption is ONE spoken word near the bottom.
// Layout rule (1080x1920): important content stays in x 110-970 and y 230-1430; the caption sits at y 1462-1530.
// Seek safety: every state comes from the B timeline at an absolute time (tw = a fromTo on B). No timers, no Math.random.
const CAPTION_TOP = 1462, CAPTION_SIZE = 54;
const FONTS_CSS = `
@font-face { font-family: "Anton"; src: url("fonts/Anton-400.woff2") format("woff2"); font-weight: 400; }
@font-face { font-family: "Bebas"; src: url("fonts/BebasNeue-400.woff2") format("woff2"); font-weight: 400; }
@font-face { font-family: "Mont"; src: url("fonts/Montserrat-500.woff2") format("woff2"); font-weight: 500; }
@font-face { font-family: "Mont"; src: url("fonts/Montserrat-600.woff2") format("woff2"); font-weight: 600; }
@font-face { font-family: "Mont"; src: url("fonts/Montserrat-700.woff2") format("woff2"); font-weight: 700; }
#fxwrap, #vignette { display: none; }
.ab { position: absolute; left: 0; top: 0; }
.head { font-family: "Anton", "Bebas", sans-serif; line-height: 1; white-space: nowrap; letter-spacing: -0.01em; }
.sans { font-family: "Mont", sans-serif; }
.shot { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; overflow: hidden; }
#cap { position: absolute; left: 0; right: 0; top: 0; height: 0; z-index: 30; }
#cap > div { position: absolute; left: 0; right: 0; top: ${CAPTION_TOP}px; text-align: center; font-family: "Mont", sans-serif; font-weight: 600;
  font-size: ${CAPTION_SIZE}px; color: #ffffff; letter-spacing: 0.005em; opacity: 0; white-space: nowrap;
  text-shadow: 0 0 6px #000, 0 0 12px #000, 0 0 18px #000, 0 0 26px #000, 0 0 34px #000; }
`;
const libBoot = boot;
boot = function (sc) {
  const st = document.createElement("style");
  st.textContent = FONTS_CSS;
  document.head.appendChild(st);
  const fl = ["400 100px Anton", "400 100px Bebas", "500 36px Mont", "600 36px Mont", "700 36px Mont"];
  Promise.all(fl.map((f) => document.fonts.load(f))).then(() => libBoot(sc));
};

// ---------- the caption: one spoken word at a time, white with a soft black halo ----------
buildCaptions = function (svg, tl) {
  const cap = document.createElement("div");
  cap.id = "cap";
  document.getElementById("root").appendChild(cap);
  const words = [];
  T.captions.forEach((c) => c.words.forEach((w) => words.push({ w: w.w, t: w.t })));
  for (const l of T.lines) {   // a line's first word shows from the line's start
    const ls = T.cues[l]._start, k = words.findIndex((w) => w.t >= ls - 0.2);
    if (k >= 0 && words[k].t > ls) words[k].t = ls;
  }
  words.forEach((w, i) => {
    const d = document.createElement("div");
    d.textContent = w.w.replace(/["“”]/g, "").replace(/[.,:;!]+$/, "");
    cap.appendChild(d);
    // hold each word until the next one starts (never blank mid-speech), at most 1.6 s
    const nx = i + 1 < words.length ? Math.max(0, words[i + 1].t - 0.03) : w.t + 1.2;
    const t0 = Math.max(0.12, w.t - 0.03), t1 = Math.max(t0 + 0.05, Math.min(nx, w.t + 1.6) - 0.017);
    tl.fromTo(d, { opacity: t0 <= 0.01 ? 1 : 0 }, { opacity: 1, duration: 0.012 }, t0);
    tl.fromTo(d, { opacity: 1 }, { opacity: 0, duration: 0.012, immediateRender: false }, t1);
  });
};

// ---------- small builders ----------
const DY = "#FFD21F";   // the yellow for dates and key words; 10_shots.js adds RED2 and GREEN2
function E(tag, cls, css, parent, html) {
  const d = document.createElement(tag);
  if (cls) d.className = cls;
  if (css) d.style.cssText = css;
  if (html != null) d.innerHTML = html;
  if (parent) parent.appendChild(d);
  return d;
}
// Every move is a fromTo at an absolute time on B (seek-safe). ir = immediateRender: true only for the first tween on a prop.
let BT;
const tw = (el, from, to, t, d = 0.6, ease = "power3.out", ir = false) => BT.fromTo(el, from, { ...to, duration: d, ease, immediateRender: ir }, t);
const place = (el, x, y, extra = {}) => gsap.set(el, { xPercent: -50, yPercent: -50, x, y, ...extra });

// the n-th time a word is spoken in a line (cue() keeps only the first)
function wordAt(line, word, n = 1) {
  const a = T.cues[line]._start - 0.05, b = T.cues[line]._end + 0.05, want = word.toLowerCase();
  let k = 0;
  for (const c of T.captions) for (const w of c.words) if (w.t >= a && w.t <= b && w.w.toLowerCase().replace(/[^a-z0-9%]/g, "") === want && ++k === n) return w.t;
  throw new Error(`no word ${word} ${n} in ${line}`);
}

// ---------- shots: a hard cut in at t0 and out at t1, an optional slow push inside ----------
// bg "transparent" lets the video plate show (a clip shot); "#000" covers it (a card shot drawn in HTML).
let ROOT;
function shot(t0, t1, bg = "#000", push = 0.035, origin = "540px 860px") {
  const s = E("div", "shot", `background:${bg};opacity:0`, ROOT);
  const cam = E("div", "ab", `width:1080px;height:1920px;transform-origin:${origin}`, s);
  // cuts snap to the frame grid and finish just before the frame, so no frame shows two shots (the plate cuts on the same grid)
  const q = (t) => Math.round(t * 60) / 60 - 0.004;
  if (t0 <= 0.01) gsap.set(s, { opacity: 1 });
  else tw(s, { opacity: 0 }, { opacity: 1 }, q(t0), 0.002, "none", true);
  if (t1 < T.total) tw(s, { opacity: 1 }, { opacity: 0 }, q(t1), 0.002, "none");
  if (push) tw(cam, { scale: 1 }, { scale: 1 + push }, t0, t1 - t0, "none", true);
  cam.shot = s;
  return cam;
}
// a hard zoom cut inside an HTML shot (a new framing on a word): the whole shot jumps to scale s around (ox, oy)
function punch(c, t, s, ox, oy) {
  gsap.set(c.shot, { transformOrigin: `${ox}px ${oy}px` });
  tw(c.shot, { scale: 1 }, { scale: s }, t, 0.01, "none");
}
// big condensed words (Anton), centred on (x, y)
function head(parent, html, x, y, size, color = "#fff", css = "") {
  const d = E("div", "ab head", `font-size:${size}px;color:${color};text-align:center;line-height:0.98;white-space:nowrap;text-shadow:0 6px 34px rgba(0,0,0,.6);${css}`, parent, html);
  place(d, x, y);
  return d;
}
// a sans line (Montserrat 700), centred on (x, y)
function sans(parent, html, x, y, size, color = "#fff", css = "") {
  const d = E("div", "ab sans", `font-size:${size}px;font-weight:700;color:${color};text-align:center;white-space:nowrap;${css}`, parent, html);
  place(d, x, y);
  return d;
}
const popAt = (el, t, s0 = 0.82, d = 0.2) => tw(el, { opacity: 0, scale: s0 }, { opacity: 1, scale: 1 }, t, d, "back.out(1.9)", true);
const slamAt = (el, t, s0 = 1.8) => tw(el, { opacity: 0, scale: s0 }, { opacity: 1, scale: 1 }, t, 0.14, "power3.in", true);
const showAt = (el, t) => tw(el, { opacity: 0 }, { opacity: 1 }, t, 0.01, "none", true);
const riseAt = (el, t, dy = 26) => { const y0 = gsap.getProperty(el, "y"); tw(el, { opacity: 0, y: y0 + dy }, { opacity: 1, y: y0 }, t, 0.22, "power3.out", true); };

// a hand-drawn arrow (two strokes) that draws itself at t
const SVGNS = "http://www.w3.org/2000/svg";
function arrow(parent, d, headD, t, dur = 0.3, col = "#fff", sw = 10) {
  const svg = document.createElementNS(SVGNS, "svg");
  svg.setAttribute("width", 1080); svg.setAttribute("height", 1920);
  svg.style.cssText = "position:absolute;left:0;top:0;overflow:visible";
  parent.appendChild(svg);
  const mk = (dd) => { const p = document.createElementNS(SVGNS, "path"); p.setAttribute("d", dd); p.setAttribute("fill", "none"); p.setAttribute("stroke", col); p.setAttribute("stroke-width", sw); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round"); svg.appendChild(p); return p; };
  const a = mk(d), h = mk(headD);
  for (const [p, t0, d0] of [[a, t, dur], [h, t + dur - 0.02, 0.12]]) {
    const len = p.getTotalLength() + 2;
    p.style.strokeDasharray = `${len} ${len}`;
    tw(p, { strokeDashoffset: len }, { strokeDashoffset: 0 }, t0, d0, "power2.out", true);
    tw(p, { opacity: 0 }, { opacity: 1 }, t0, 0.01, "none", true);   // a round cap would show a dot before the stroke starts
  }
  return svg;
}
// a stamp: a bordered word, slammed on at t
function stamp(parent, text, x, y, size, col, rot, t) {
  const d = E("div", "ab head", `font-size:${size}px;color:${col};border:${Math.round(size * 0.08)}px solid ${col};border-radius:${Math.round(size * 0.12)}px;padding:${Math.round(size * 0.04)}px ${Math.round(size * 0.18)}px ${Math.round(size * 0.02)}px;line-height:1.05;white-space:nowrap;background:rgba(10,10,12,.55);letter-spacing:0.04em`, parent, text);
  d.setAttribute("data-layout-allow-occlusion", ""); d.setAttribute("data-layout-allow-overlap", "");
  place(d, x, y, { rotation: rot });
  slamAt(d, t);
  return d;
}
// a number that counts on B (seek-safe: the text is a function of the tweened value)
function countUp(el, a, b, t, d, fmt, ease = "power2.out") {
  const o = { v: a };
  el.textContent = fmt(a);
  BT.fromTo(o, { v: a }, { v: b, duration: d, ease, immediateRender: false, onUpdate: () => { el.textContent = fmt(o.v); } }, t);
}
