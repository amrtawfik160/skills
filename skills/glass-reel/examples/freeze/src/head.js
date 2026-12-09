// FREEZE reel runtime: HTML + CSS-3D layers over the explainer-reel pipeline.
// The lib's boot() and buildCaptions() are swapped (assignment, not redeclaration) so the reel's own fonts
// load before the scene is built, and the caption is ONE small word at the top, like the reference.
const FONTS_CSS = `
@font-face { font-family: "Anton"; src: url("fonts/Anton-400.woff2") format("woff2"); font-weight: 400; }
@font-face { font-family: "Bebas"; src: url("fonts/BebasNeue-400.woff2") format("woff2"); font-weight: 400; }
@font-face { font-family: "Mont"; src: url("fonts/Montserrat-500.woff2") format("woff2"); font-weight: 500; }
@font-face { font-family: "Mont"; src: url("fonts/Montserrat-600.woff2") format("woff2"); font-weight: 600; }
@font-face { font-family: "Mont"; src: url("fonts/Montserrat-700.woff2") format("woff2"); font-weight: 700; }
#fxwrap, #vignette { display: none; }
#bg { position: absolute; inset: 0; overflow: hidden; }
#bg > div { position: absolute; left: 0; right: 0; top: ${960 - 1360 * T.safe}px; height: ${2720 * T.safe}px; opacity: 0; }
#hsafe { position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; transform: scale(${T.safe}); transform-origin: 540px 960px; }
.sc { position: absolute; left: -400px; top: -400px; width: 1880px; height: 2720px; opacity: 0; }
.ow { position: absolute; left: 0; top: 0; width: 1880px; height: 2720px; }
.cam { position: absolute; left: 400px; top: 400px; width: 1080px; height: 1920px; transform-origin: 540px 960px; }
.ab { position: absolute; left: 0; top: 0; }
.p3 { position: absolute; left: 0; top: 0; perspective: 1500px; perspective-origin: 50% 50%; }
.o3 { position: absolute; left: 0; top: 0; transform-style: preserve-3d; }
.f3 { position: absolute; box-sizing: border-box; backface-visibility: visible; }
.chrome { background: linear-gradient(180deg, #ffffff 0%, #e9e9e9 30%, #8d8d8d 52%, #f4f4f4 66%, #b9b9b9 84%, #6f6f6f 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent; }
.chromeD { background: linear-gradient(180deg, #3a3a3a 0%, #111 40%, #5a5a5a 60%, #151515 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent; }
.head { font-family: "Anton", "Bebas", sans-serif; line-height: 1; white-space: nowrap; letter-spacing: -0.01em; }
.sans { font-family: "Mont", sans-serif; }
#cap { position: absolute; left: 0; right: 0; top: 0; height: 0; z-index: 30; }
#cap > div { position: absolute; left: 0; right: 0; top: 168px; text-align: center; font-family: "Mont", sans-serif; font-weight: 500;
  font-size: 36px; letter-spacing: 0.005em; opacity: 0; white-space: nowrap; }
`;
const libBoot = boot;
boot = function (sc) {
  const st = document.createElement("style");
  st.textContent = FONTS_CSS;
  document.head.appendChild(st);
  const fl = ["400 100px Anton", "400 100px Bebas", "500 36px Mont", "600 36px Mont", "700 36px Mont"];
  Promise.all(fl.map((f) => document.fonts.load(f))).then(() => libBoot(sc));
};

// ---------- caption: one spoken word at the top, colour by the section's background ----------
let THEME = [[0, "d"]]; // [time, "d" | "l"], filled by scene()
const themeAt = (t) => { let m = "d"; for (const [a, v] of THEME) if (t >= a - 0.01) m = v; return m; };
buildCaptions = function (svg, tl) {
  const cap = document.createElement("div");
  cap.id = "cap";
  document.getElementById("root").appendChild(cap);
  const words = [];
  T.captions.forEach((c) => c.words.forEach((w) => words.push({ w: w.w, t: w.t })));
  for (const l of T.lines) {
    const ls = T.cues[l]._start, k = words.findIndex((w) => w.t >= ls - 0.2);
    if (k >= 0 && words[k].t > ls) words[k].t = ls;
  }
  const col = (m) => (m === "d" ? "#f2f2f2" : "#111111");
  words.forEach((w, i) => {
    const d = document.createElement("div");
    d.textContent = w.w.replace(/[.,:;!]+$/, "");
    d.style.color = col(themeAt(w.t));
    cap.appendChild(d);
    // hold each word until the next one starts (never blank mid-speech), at most 1.6 s
    const nx = i + 1 < words.length ? Math.max(0, words[i + 1].t - 0.03) : w.t + 1.2;
    const t0 = Math.max(0, w.t - 0.03), t1 = Math.max(t0 + 0.05, Math.min(nx, w.t + 1.6) - 0.017);
    // a background change (wipe) during the word flips its colour when the wipe reaches the top
    for (const [ts, m] of THEME) if (ts > t0 + 0.02 && ts < t1) tl.fromTo(d, { color: col(themeAt(ts - 0.05)) }, { color: col(m), duration: 0.01, immediateRender: false }, ts);
    tl.fromTo(d, { opacity: t0 <= 0.01 ? 1 : 0 }, { opacity: 1, duration: 0.012 }, t0);
    tl.fromTo(d, { opacity: 1 }, { opacity: 0, duration: 0.012, immediateRender: false }, t1);
  });
};

// ---------- small builders ----------
const R0 = (s) => rng(s);
function E(tag, cls, css, parent, html) {
  const d = document.createElement(tag);
  if (cls) d.className = cls;
  if (css) d.style.cssText = css;
  if (html != null) d.innerHTML = html;
  if (parent) parent.appendChild(d);
  return d;
}
// Every move is a fromTo at an absolute time on B (seek-safe). First tween on a prop may render immediately.
let BT;
const tw = (el, from, to, t, d = 0.6, ease = "power3.out", ir = false) => BT.fromTo(el, from, { ...to, duration: d, ease, immediateRender: ir }, t);
const place = (el, x, y, extra = {}) => gsap.set(el, { xPercent: -50, yPercent: -50, x, y, ...extra });

// A box (w x h x d) centred on its origin. faces: {front, back, left, right, top, bottom} -> CSS background strings.
function box3(parent, w, h, d, faces, faceCss = "") {
  const o = E("div", "o3", "", parent);
  const F = {
    front: [w, h, `translateZ(${d / 2}px)`], back: [w, h, `rotateY(180deg) translateZ(${d / 2}px)`],
    right: [d, h, `rotateY(90deg) translateZ(${w / 2}px)`], left: [d, h, `rotateY(-90deg) translateZ(${w / 2}px)`],
    top: [w, d, `rotateX(90deg) translateZ(${h / 2}px)`], bottom: [w, d, `rotateX(-90deg) translateZ(${h / 2}px)`],
  };
  o.faces = {};
  for (const k in F) {
    if (faces[k] == null) continue;
    const [fw, fh, tr] = F[k];
    o.faces[k] = E("div", "f3", `left:${-fw / 2}px;top:${-fh / 2}px;width:${fw}px;height:${fh}px;transform:${tr};background:${faces[k]};${faceCss}`, o);
  }
  return o;
}
// A vertical cylinder (radius r, height h) of n shaded slats, centred on its origin. light: angle of the key light.
function cyl3(parent, r, h, n, shade, capBg) {
  const o = E("div", "o3", "", parent);
  const s = 2 * r * Math.tan(Math.PI / n) + 1;
  for (let i = 0; i < n; i++) {
    const a = (i * 360) / n;
    E("div", "f3", `left:${-s / 2}px;top:${-h / 2}px;width:${s}px;height:${h}px;transform:rotateY(${a}deg) translateZ(${r}px);background:${shade(a)}`, o);
  }
  if (capBg) {
    E("div", "f3", `left:${-r}px;top:${-r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;transform:rotateX(90deg) translateZ(${h / 2}px);background:${capBg}`, o);
    E("div", "f3", `left:${-r}px;top:${-r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;transform:rotateX(-90deg) translateZ(${h / 2}px);background:${capBg}`, o);
  }
  return o;
}
// A coin facing the viewer (axis = z): radius r, thickness th. face: HTML of the front; edge(a): CSS colour per slat angle.
function coin3(parent, r, th, faceHTML, faceBg, edge, backHTML) {
  const o = E("div", "o3", "", parent);
  const n = 40, s = 2 * r * Math.tan(Math.PI / n) + 1.2;
  for (let i = 0; i < n; i++) {
    const a = (i * 360) / n;
    E("div", "f3", `left:${-s / 2}px;top:${-th / 2}px;width:${s}px;height:${th}px;transform:rotateZ(${a}deg) translateY(${r - 0.5}px) rotateX(90deg);background:${edge(a)}`, o);
  }
  o.back = E("div", "f3", `left:${-r}px;top:${-r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;transform:rotateY(180deg) translateZ(${th / 2}px);background:${faceBg};overflow:hidden`, o, backHTML || faceHTML);
  o.front = E("div", "f3", `left:${-r}px;top:${-r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;transform:translateZ(${th / 2}px);background:${faceBg};overflow:hidden`, o, faceHTML);
  return o;
}
const metal = (a, base = [205, 205, 205], amp = 70) => {
  // brightness of a slat whose outward normal is at angle a (deg); key light from the upper left / front.
  const k = Math.cos(((a - 200) * Math.PI) / 180) * 0.5 + 0.5;
  const v = (c) => Math.round(Math.max(0, Math.min(255, c - amp + k * amp * 1.6)));
  return `rgb(${v(base[0])},${v(base[1])},${v(base[2])})`;
};
const metalY = (a, base = [210, 210, 210], amp = 90) => {
  // vertical cylinder slat at angle a around y (0 = facing viewer): light from the front-left.
  const k = Math.cos(((a + 35) * Math.PI) / 180) * 0.5 + 0.5;
  const v = (c) => Math.round(Math.max(0, Math.min(255, c - amp + k * amp * 1.4)));
  return `linear-gradient(180deg, rgb(${v(base[0]) + 20},${v(base[1]) + 20},${v(base[2]) + 20}), rgb(${v(base[0])},${v(base[1])},${v(base[2])}) 40%, rgb(${v(base[0]) - 40},${v(base[1]) - 40},${v(base[2]) - 40}))`;
};

// ---------- frost: seeded ice crystals (dendrites) as SVG ----------
function dendrite(r, cx, cy, R, arms = 6, rot = 0) {
  let d = "";
  for (let k = 0; k < arms; k++) {
    const a = rot + (k * 2 * Math.PI) / arms + (r() - 0.5) * 0.25;
    const L = R * (0.7 + r() * 0.3);
    const ex = cx + Math.cos(a) * L, ey = cy + Math.sin(a) * L;
    d += `M${cx.toFixed(1)} ${cy.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
    const nb = 3 + Math.floor(r() * 3);
    for (let b = 1; b <= nb; b++) {
      const f = b / (nb + 1), bx = cx + Math.cos(a) * L * f, by = cy + Math.sin(a) * L * f;
      const bl = L * (1 - f) * (0.35 + r() * 0.3);
      for (const sg of [-1, 1]) {
        const ba = a + sg * (Math.PI / 3);
        d += `M${bx.toFixed(1)} ${by.toFixed(1)}L${(bx + Math.cos(ba) * bl).toFixed(1)} ${(by + Math.sin(ba) * bl).toFixed(1)}`;
      }
    }
  }
  return d;
}
// A frost sheet w x h: a cold milky base, many small crystals, a few big ones. Returns an SVG string.
function frostSVG(seed, w, h, density = 1, big = 3, sz = 1) {
  const r = R0(seed);
  let small = "", large = "";
  const n = Math.round(((w * h) / 9000) * density);
  for (let i = 0; i < n; i++) small += dendrite(r, r() * w, r() * h, (6 + r() * 16) * sz, 6, r() * 6);
  for (let i = 0; i < big; i++) large += dendrite(r, w * (0.15 + r() * 0.7), h * (0.15 + r() * 0.7), Math.min(w, h) * (0.22 + r() * 0.2), 6, r() * 6);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0">
    <path d="${small}" stroke="rgba(255,255,255,0.55)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="${large}" stroke="rgba(255,255,255,0.9)" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
}
const FROST_BG = "linear-gradient(160deg, rgba(240,250,255,0.62) 0%, rgba(207,233,245,0.42) 45%, rgba(255,255,255,0.66) 100%)";

// a crystalline sheen that sweeps across an element (a child stripe), timed on B
function sheen(parent, w, h, t, d = 1.1, angle = 20) {
  const s = E("div", "ab", `width:${w * 0.35}px;height:${h * 2}px;top:${-h / 2}px;left:0;background:linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0) 100%);mix-blend-mode:screen;transform:rotate(${angle}deg);opacity:0`, parent);
  tw(s, { x: -w * 0.5, opacity: 0.9 }, { x: w * 1.2, opacity: 0.9 }, t, d, "power2.inOut");
  tw(s, { opacity: 0.9 }, { opacity: 0 }, t + d, 0.05, "none");
  return s;
}

// ---------- sections: background, scene container, camera push ----------
let BG, HS;
const BGS = {
  dark: "radial-gradient(ellipse 90% 60% at 50% 42%, #1b1c1e 0%, #0d0d0e 55%, #050505 100%)",
  black: "radial-gradient(ellipse 80% 55% at 50% 40%, #141414 0%, #070707 60%, #000 100%)",
  ice: "radial-gradient(ellipse 85% 55% at 50% 46%, #12202a 0%, #0a0f13 55%, #040506 100%)",
  light: "radial-gradient(ellipse 90% 65% at 50% 38%, #efefef 0%, #e2e2e2 50%, #cfcfcf 100%)",
};
// section(t0, t1, bgKey): a scene div shown from t0 to t1, with a slow camera push. Between a dark and a light
// section the new one wipes up from the bottom (a clean hard edge); between two of the same kind they cross-fade.
let PREV = null;
const MASK_IN = "linear-gradient(to top, #000 0%, #000 calc(var(--w) - 12%), transparent var(--w))";
const MASK_OUT = "linear-gradient(to top, transparent 0%, transparent var(--w), #000 calc(var(--w) + 4%))";
const WIPE0 = 0.35, WIPED = 0.62; // the wipe runs from t0 - 0.35 for 0.62 s, a soft 12 % edge sweeping up
function section(t0, t1, bgKey, push = 0.06) {
  const theme = bgKey === "light" ? "l" : "d";
  const bg = E("div", "", `background:${BGS[bgKey] || bgKey}`, BG);
  const sc = E("div", "sc", "", HS);
  const ow = E("div", "ow", "", sc); // carries the "out" mask when the next section wipes in
  const cam = E("div", "cam", "", ow);
  const wipe = PREV && PREV.theme !== theme;
  for (const el of [bg, sc]) {
    if (t0 <= 0.01) gsap.set(el, { opacity: 1 });
    else if (wipe) {
      el.style.setProperty("--w", "0%");
      el.style.webkitMaskImage = MASK_IN; el.style.maskImage = MASK_IN;
      tw(el, { "--w": "0%" }, { "--w": "118%" }, t0 - WIPE0, WIPED, "power2.inOut", true);
      tw(el, { opacity: 0 }, { opacity: 1 }, t0 - WIPE0 - 0.01, 0.01, "none", true);
    } else tw(el, { opacity: 0 }, { opacity: 1 }, t0 - 0.15, 0.3, "power1.inOut", true);
  }
  if (PREV) {
    if (wipe) {
      PREV.ow.style.setProperty("--w", "0%");
      PREV.ow.style.webkitMaskImage = MASK_OUT; PREV.ow.style.maskImage = MASK_OUT;
      tw(PREV.ow, { "--w": "0%" }, { "--w": "118%" }, t0 - WIPE0, WIPED, "power2.inOut", true);
      for (const el of [PREV.bg, PREV.sc]) tw(el, { opacity: 1 }, { opacity: 0 }, t0 - WIPE0 + WIPED + 0.02, 0.01, "none");
    } else for (const el of [PREV.bg, PREV.sc]) tw(el, { opacity: 1 }, { opacity: 0 }, t0 - 0.12, 0.3, "power1.inOut");
  }
  tw(cam, { scale: 1 }, { scale: 1 + push }, t0, t1 - t0 + 0.3, "none", true);
  // the caption sits near the top: the wipe edge passes it about 0.06 s after t0
  THEME.push([t0 + (wipe ? 0.06 : 0), theme]);
  PREV = { bg, sc, ow, theme };
  return cam;
}
const INK = "#0e0e0f", INK2 = "rgba(14,14,15,0.78)";
// words of a sentence fade in one by one at their spoken times (reference: "Wall Street called it a gimmick")
function sentence(parent, text, times, x, y, css = "", maxW = 820) {
  const box = E("div", "ab sans", `width:${maxW}px;text-align:center;font-weight:600;font-size:46px;line-height:1.25;${css}`, parent);
  place(box, x, y);
  text.split(" ").forEach((w, i) => {
    const s = E("span", "", "display:inline-block;margin:0 0.13em;opacity:0", box, w);
    tw(s, { opacity: 0, y: 14, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)" }, times[i], 0.45, "power2.out", true);
  });
  return box;
}
const img = (src, w, parent, css = "") => E("img", "ab", `width:${w}px;${css}`, parent).setAttribute("src", src) || parent.lastChild;
