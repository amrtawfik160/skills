// ---------- Beat 1 (L1): a wall of news about the hack; "but nobody" dims it and a chrome 37:00 timer runs ----------
function beat1(cue, t1) {
  const cam = section(0, t1, "dark", 0.05);
  const W = (l, w) => cue(l, w);
  // the frost already creeping in at the frame edges from frame one (the result, before the story explains it)
  const bgl = BG.lastChild; // this section's full-bleed background
  // subtle frost only along the frame edges (about 130 px), small flakes
  const edge = E("div", "ab", `top:${1360 * T.safe - 960}px;width:1080px;height:1920px;opacity:0;background:radial-gradient(ellipse 78% 64% at 50% 50%, rgba(200,232,246,0) 68%, rgba(200,232,246,0.10) 86%, rgba(214,238,250,0.22) 100%)`, bgl);
  const mask = "radial-gradient(ellipse 78% 64% at 50% 50%, transparent 74%, #000 100%)";
  const edgeF = E("div", "ab", `top:${1360 * T.safe - 960}px;width:1080px;height:1920px;opacity:0;-webkit-mask-image:${mask};mask-image:${mask}`, bgl, frostSVG(11, 1080, 1920, 3.0, 0, 0.6));
  tw(edge, { opacity: 0.4 }, { opacity: 0.6 }, 0, 5.6, "power1.in", true);
  tw(edgeF, { opacity: 0.15 }, { opacity: 0.22 }, 0, 5.6, "power1.in", true);

  const p3 = E("div", "p3", "width:1080px;height:1920px;perspective:1100px", cam);
  const field = E("div", "o3", "left:540px;top:930px", p3);
  gsap.set(field, { scale: 1.12 });
  const ICON = {
    bnb: `<img src="img/binance.svg" style="width:44px;filter:invert(73%) sepia(60%) saturate(800%) hue-rotate(5deg) brightness(102%)">`,
    alert: `<div style="font:700 44px Mont;color:#fff">!</div>`,
    chart: `<svg width="48" height="34" viewBox="0 0 48 34"><path d="M2 6 L14 12 L22 9 L32 22 L46 30" stroke="#ff5a4f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  };
  const TILE = { bnb: "#1e1e1e", alert: "#d63a32", chart: "#1e1e1e" };
  // facts: research.md 1, 21, 24, 25 (no outlet names, no copied headlines)
  const N = [
    ["alert", "BREAKING", "Binance hit by the biggest crypto hack on record", 0, 20, 60, 1.3],
    ["bnb", "CRYPTO", "Hackers took about $6.3 billion from Binance", -215, -310, -160],
    ["chart", "MARKETS", "Bitcoin falls 5% after the Binance hack", 265, -540, -300],
    ["bnb", "CRYPTO", "Binance pauses withdrawals after the breach", -235, 300, -200],
    ["alert", "LIVE", "Binance hack: what we know so far", 275, 530, -320],
    ["chart", "MARKETS", "BNB drops 8% overnight", 300, -170, -420],
    ["alert", "BREAKING", "$6.3B drained in about 20 minutes", -290, -740, -480],
    ["bnb", "CRYPTO", "Binance says user funds are safe", -290, 740, -460],
    ["alert", "WORLD", "Investigators point to North Korea", 310, 820, -560],
    ["chart", "MARKETS", "Crypto market slides as the hack spreads", 330, -900, -620],
    ["bnb", "CRYPTO", "Withdrawals paused. Users wait.", -340, 1010, -700],
    ["alert", "BREAKING", "Largest crypto theft on record", -330, -1030, -720],
  ];
  // the front card is flat 2D (not inside the 3D field) so it stays pixel-sharp on a phone
  const heroW = E("div", "ab", "left:540px;top:950px", cam);
  const cards = N.map(([ic, tag, text, x, y, z, sc = 1], i) => {
    const c = E("div", "f3 sans", `left:-300px;top:-80px;width:600px;min-height:150px;border-radius:30px;padding:24px 26px 24px 120px;
      background:linear-gradient(180deg, rgba(58,58,62,0.92), rgba(30,30,33,0.94));border:1.5px solid rgba(255,255,255,0.12);
      box-shadow:0 30px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12);color:#f3f3f3`, i === 0 ? heroW : field,
      `<div style="position:absolute;left:24px;top:26px;width:76px;height:76px;border-radius:20px;background:${TILE[ic]};display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,0.1)">${ICON[ic]}</div>
       <div style="display:flex;justify-content:space-between;font-size:28px;font-weight:600;color:rgba(255,255,255,0.55);letter-spacing:0.06em"><span>${tag}</span><span style="letter-spacing:0">now</span></div>
       <div style="font-size:33px;font-weight:600;line-height:1.22;margin-top:6px">${text}</div>`);
    const blur = i === 0 ? 0 : Math.min(3.2, Math.abs(z) / 190);
    if (i > 0) c.setAttribute("data-layout-ignore", "");
    if (i === 0) { gsap.set(c, { scale: sc }); tw(heroW, { scale: 1 }, { scale: 1.06 }, 0, 2.3, "none", true); return c; }
    gsap.set(c, { x, y, z, scale: sc, rotation: i === 0 ? 0 : (i % 3 - 1) * 1.5, filter: `blur(${blur.toFixed(1)}px) brightness(${(1 - Math.min(0.45, Math.abs(z) / 1400)).toFixed(2)})` });
    // the first cards are there on frame one; the rest drop in through the opening words
    const at = i < 4 ? 0 : 0.12 + (i - 4) * 0.14;
    if (at > 0) tw(c, { opacity: 0, y: y - 60 }, { opacity: 1, y }, at, 0.5, "power3.out", true);
    return c;
  });
  // the whole field drifts toward the camera, slowly turning (motion from frame one)
  tw(field, { z: -60, rotationY: -3, rotationX: 2 }, { z: 140, rotationY: 3, rotationX: -1 }, 0, 5.8, "none", true);
  // "everyone" pulses the hero card
  tw(cards[0], { boxShadow: "0 0 0px rgba(214,58,50,0)" }, { boxShadow: "0 0 70px rgba(214,58,50,0.55)" }, 0, 0.5, "power2.out", true);
  tw(cards[0], { boxShadow: "0 0 70px rgba(214,58,50,0.55)" }, { boxShadow: "0 30px 60px rgba(0,0,0,0.55)" }, 1.0, 0.8, "power2.inOut");
  // "but nobody": the noise dims and goes out of focus
  const tB = W("L1", "but");
  // dim the wall with a dark layer over it (an opacity change on the 3D field would flatten and clip it)
  const dim = E("div", "ab", "left:-300px;top:-300px;width:1680px;height:2520px;background:rgba(9,10,11,0.86);opacity:0", cam);
  tw(dim, { opacity: 0 }, { opacity: 1 }, tB, 0.55, "power2.inOut", true);
  tw(heroW, { filter: "blur(0px)" }, { filter: "blur(6px)" }, tB, 0.55, "power2.inOut");
  // the chrome timer: a thin ring and 00:00 counting up to 37:00 by "minutes"
  const tm = E("div", "ab", "width:760px;height:760px;opacity:0", cam);
  place(tm, 540, 960);
  tm.innerHTML = `<svg width="760" height="760" viewBox="0 0 760 760" style="position:absolute;left:0;top:0">
    <defs><linearGradient id="ringG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="0.5" stop-color="#8c8c8c"/><stop offset="1" stop-color="#e8e8e8"/></linearGradient></defs>
    <circle cx="380" cy="380" r="330" stroke="rgba(255,255,255,0.08)" stroke-width="10" fill="none"/>
    <circle id="tring" cx="380" cy="380" r="330" stroke="url(#ringG)" stroke-width="10" fill="none" stroke-linecap="round" transform="rotate(-90 380 380)" stroke-dasharray="2073.5" stroke-dashoffset="2073.5"/>
    ${Array.from({ length: 60 }, (_, i) => { const a = (i * 6 * Math.PI) / 180, r1 = 300, r2 = i % 5 ? 290 : 278; return `<line x1="${380 + Math.sin(a) * r1}" y1="${380 - Math.cos(a) * r1}" x2="${380 + Math.sin(a) * r2}" y2="${380 - Math.cos(a) * r2}" stroke="rgba(255,255,255,${i % 5 ? 0.18 : 0.45})" stroke-width="3"/>`; }).join("")}
  </svg>
  <div class="head chrome" id="tnum" style="position:absolute;left:0;right:0;top:248px;text-align:center;font-size:230px">00:00</div>
  <div class="sans" style="position:absolute;left:0;right:0;top:520px;text-align:center;font-size:36px;font-weight:600;letter-spacing:0.32em;color:rgba(255,255,255,0.6)">MINUTES LATER</div>`;
  const tnum = tm.querySelector("#tnum"), ring = tm.querySelector("#tring");
  tw(tm, { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1 }, tB + 0.08, 0.6, "power3.out", true);
  const tEnd = W("L1", "37");
  const pr = { v: 0 };
  BT.fromTo(pr, { v: 0 }, { v: 37, duration: tEnd - (tB + 0.25), ease: "power1.inOut", immediateRender: true,
    onUpdate: () => { const v = pr.v; tnum.textContent = String(Math.floor(v)).padStart(2, "0") + ":" + String(Math.floor((v % 1) * 60)).padStart(2, "0"); ring.setAttribute("stroke-dashoffset", (2073.5 * (1 - v / 60)).toFixed(1)); } }, tB + 0.25);
  // on "later" the number locks and glows
  tw(tnum, { textShadow: "0 0 0px rgba(207,233,245,0)" }, { textShadow: "0 0 40px rgba(207,233,245,0.6)" }, W("L1", "later"), 0.3, "power2.out");
  tw(tm, { scale: 1 }, { scale: 1.04 }, tEnd, t1 - tEnd, "none");
}

// ---------- Beat 3 (L3): the hacker wallet; at 37 min Tether freezes its part, at 40 min Circle freezes its part ----------
function beat3(cue, t0, t1) {
  const W = (w) => cue("L3", w);
  const cam = section(t0, t1, "ice", 0.05);
  // a cold glow behind the wallet that grows as it freezes
  const glow = E("div", "ab", "width:1100px;height:1100px;border-radius:50%;background:radial-gradient(circle, rgba(140,200,230,0.32) 0%, rgba(140,200,230,0) 65%);opacity:0", cam);
  place(glow, 540, 1020);
  tw(glow, { opacity: 0.25, scale: 0.8 }, { opacity: 0.6, scale: 1 }, t0, 2, "power2.out", true);
  tw(glow, { opacity: 0.6 }, { opacity: 1 }, W("froze"), 1.2, "power2.out");

  // clock (top): a chrome dial with a minute hand; label 37 MIN -> 40 MIN
  const clk = E("div", "ab", "width:300px;height:300px", cam);
  place(clk, 360, 560);
  clk.innerHTML = `<svg width="300" height="300" viewBox="0 0 300 300" style="position:absolute;left:0;top:0">
    <defs><radialGradient id="dialG" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stop-color="#3a3d40"/><stop offset="1" stop-color="#121314"/></radialGradient>
    <linearGradient id="rimG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="0.45" stop-color="#777"/><stop offset="0.7" stop-color="#eee"/><stop offset="1" stop-color="#555"/></linearGradient></defs>
    <circle cx="150" cy="150" r="140" fill="url(#rimG)"/><circle cx="150" cy="150" r="128" fill="url(#dialG)"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180; return `<line x1="${150 + Math.sin(a) * 112}" y1="${150 - Math.cos(a) * 112}" x2="${150 + Math.sin(a) * 98}" y2="${150 - Math.cos(a) * 98}" stroke="rgba(255,255,255,0.7)" stroke-width="5" stroke-linecap="round"/>`; }).join("")}
    <path id="cArc" d="" fill="rgba(207,233,245,0.22)"/>
    <g id="cHand"><line x1="150" y1="150" x2="150" y2="44" stroke="#f4f4f4" stroke-width="7" stroke-linecap="round"/></g>
    <circle cx="150" cy="150" r="10" fill="#e8e8e8"/></svg>`;
  const lab = E("div", "ab", "width:360px", cam, `<div class="head chrome" id="cmin" style="font-size:150px">0</div><div class="sans" style="font-size:36px;font-weight:600;letter-spacing:0.28em;color:rgba(235,245,250,0.7);margin-top:6px">MINUTES IN</div>`);
  gsap.set(lab, { x: 560, y: 470 });
  const hand = clk.querySelector("#cHand"), arc = clk.querySelector("#cArc"), cmin = lab.querySelector("#cmin");
  const arcD = (m) => { const a = (m / 60) * 2 * Math.PI, x = 150 + Math.sin(a) * 128, y = 150 - Math.cos(a) * 128; return m <= 0 ? "" : `M150 150 L150 22 A128 128 0 ${m > 30 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z`; };
  const mm = { v: 0 };
  const upd = () => { hand.setAttribute("transform", `rotate(${(mm.v * 6).toFixed(2)} 150 150)`); arc.setAttribute("d", arcD(mm.v)); cmin.textContent = Math.round(mm.v); };
  tw(clk, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1 }, t0, 0.5, "back.out(1.6)", true);
  tw(lab, { opacity: 0, x: 600 }, { opacity: 1, x: 560 }, t0 + 0.1, 0.5, "power3.out", true);
  BT.fromTo(mm, { v: 0 }, { v: 37, duration: W("37") - t0 + 0.05, ease: "power2.inOut", immediateRender: true, onUpdate: upd }, t0);
  BT.fromTo(mm, { v: 37 }, { v: 40, duration: W("later") - W("three") + 0.3, ease: "power2.inOut", immediateRender: false, onUpdate: upd }, W("three"));

  // the glass wallet: a wide glass block, split in two compartments (USDT left, USDC right), coins inside
  const p3 = E("div", "p3", "width:1080px;height:1920px;perspective:1600px;perspective-origin:50% 40%", cam);
  const rig = E("div", "o3", "left:540px;top:1080px", p3);
  const WW = 720, WH = 400, WD = 300;
  const glass = "linear-gradient(160deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.05) 40%, rgba(255,255,255,0.10) 100%)";
  const gcss = "border:2px solid rgba(255,255,255,0.38);box-shadow:inset 0 0 40px rgba(255,255,255,0.06)";
  const wal = box3(rig, WW, WH, WD, { back: glass, left: glass, right: glass, bottom: "rgba(255,255,255,0.06)", top: glass }, gcss);
  // divider
  E("div", "f3", `left:${-WD / 2}px;top:${-WH / 2}px;width:${WD}px;height:${WH}px;transform:rotateY(90deg);background:rgba(255,255,255,0.08);border:1.5px solid rgba(255,255,255,0.3)`, wal);
  // coin stacks: ridged metal cylinders with the issuer's logo on the top coin
  const stack = (x, z, rgb, n, logo) => {
    const h = n * 16;
    const c = cyl3(wal, 56, h, 22, (a) => `repeating-linear-gradient(180deg, rgba(0,0,0,0.28) 0 2px, rgba(0,0,0,0) 2px 16px), ${metalY(a, rgb, 70)}`,
      `url(img/${logo}) center/104% no-repeat, rgb(${rgb.join(",")})`);
    gsap.set(c, { x, y: WH / 2 - h / 2 - 1, z });
  };
  const G = [38, 161, 123], Bl = [39, 117, 202];
  stack(-250, -60, G, 9, "usdt.svg"); stack(-120, -40, G, 7, "usdt.svg"); stack(-215, 75, G, 5, "usdt.svg"); stack(-95, 90, G, 3, "usdt.svg");
  stack(110, -50, Bl, 6, "usdc.svg"); stack(235, -30, Bl, 8, "usdc.svg"); stack(170, 85, Bl, 4, "usdc.svg");
  // front glass last so it sits on top
  E("div", "f3", `left:${-WW / 2}px;top:${-WH / 2}px;width:${WW}px;height:${WH}px;transform:translateZ(${WD / 2}px);background:${glass};${gcss}`, wal);
  const wl = E("div", "ab sans", "display:flex;align-items:center;gap:14px;padding:14px 26px;border-radius:40px;background:rgba(255,74,61,0.12);border:2px solid rgba(255,90,80,0.55);font-size:36px;font-weight:700;letter-spacing:0.14em;color:#ff7468;white-space:nowrap;opacity:0", cam,
    `<span style="width:16px;height:16px;border-radius:50%;background:#ff4a3d;box-shadow:0 0 14px #ff4a3d"></span>HACKER WALLET`);
  place(wl, 540, 800);
  tw(wl, { opacity: 0, y: 820 }, { opacity: 1, y: 800 }, t0 + 0.35, 0.5, "power3.out", true);
  gsap.set(wal, { rotationX: -16, rotationY: 24 });
  tw(wal, { rotationY: 30 }, { rotationY: 16 }, t0, t1 - t0, "none", true);
  tw(rig, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, t0 - 0.1, 0.7, "power3.out", true);
  // contact shadow
  const sh = E("div", "ab", "width:900px;height:160px;border-radius:50%;background:radial-gradient(ellipse, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 70%)", cam);
  place(sh, 540, 1330);
  tw(sh, { opacity: 0 }, { opacity: 1 }, t0 - 0.1, 0.7, "power2.out", true);

  // frost: an ice block grows over one half (faces fade in through a circle growing from the hit point) + crystals on the front
  const freeze = (x0, x1, tHit, seed, logo, logoCol, label) => {
    const fw = x1 - x0, cx = (x0 + x1) / 2;
    const ice = box3(wal, fw - 6, WH - 6, WD - 6, { front: FROST_BG, back: FROST_BG, left: FROST_BG, right: FROST_BG, top: FROST_BG }, "border:1.5px solid rgba(255,255,255,0.7)");
    gsap.set(ice, { x: cx });
    Object.values(ice.faces).forEach((f, k) => {
      f.innerHTML = frostSVG(seed + k, parseFloat(f.style.width), parseFloat(f.style.height), 1.3, 2);
      f.style.overflow = "hidden";
      tw(f, { clipPath: "circle(0% at 50% 30%)", opacity: 0.0 }, { clipPath: "circle(80% at 50% 30%)", opacity: 0.8 }, tHit + 0.05 + k * 0.06, 1.0, "power2.out", true);
    });
    sheen(ice.faces.front, fw, WH, tHit + 0.9, 1.0);
    // the issuer's logo flies in and hits the block
    const lg = E("div", "ab", `width:150px;height:150px;border-radius:50%;background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,0.25), 0 20px 40px rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center`, cam,
      `<img src="img/${logo}" style="width:132px;height:132px">`);
    const hitX = 540 + cx * 0.9, hitY = 980;
    tw(lg, { x: hitX - 75 + (cx < 0 ? -200 : 200), y: 640 - 75, scale: 0.6, opacity: 0, rotation: cx < 0 ? -40 : 40 }, { x: hitX - 75, y: hitY - 75, scale: 1, opacity: 1, rotation: 0 }, tHit - 0.45, 0.45, "power3.in", true);
    // impact ring
    const ring = E("div", "ab", `width:150px;height:150px;border-radius:50%;border:4px solid rgba(220,242,252,0.9);opacity:0`, cam);
    gsap.set(ring, { x: hitX - 75, y: hitY - 75 });
    tw(ring, { scale: 0.6, opacity: 0.95 }, { scale: 3.2, opacity: 0 }, tHit, 0.7, "power2.out");
    // then the logo settles above its half as a small badge, with its label
    tw(lg, { x: hitX - 75, y: hitY - 75, scale: 1 }, { x: hitX - 75, y: 1318, scale: 0.6 }, tHit + 0.25, 0.6, "power3.inOut");
    const tag = E("div", "ab sans", `width:300px;text-align:center;font-size:36px;font-weight:700;letter-spacing:0.12em;color:${logoCol};opacity:0`, cam, label);
    gsap.set(tag, { x: hitX - 150, y: 1478 });
    tw(tag, { opacity: 0, y: 1498 }, { opacity: 1, y: 1478 }, tHit + 0.55, 0.45, "power3.out", true);
    const tagF = E("div", "ab sans", `width:300px;text-align:center;font-size:36px;font-weight:600;letter-spacing:0.2em;color:#cfe9f5;opacity:0`, cam, "FROZEN");
    gsap.set(tagF, { x: hitX - 150, y: 1526 });
    tw(tagF, { opacity: 0 }, { opacity: 1 }, tHit + 0.75, 0.4, "power2.out", true);
    return ice;
  };
  freeze(-WW / 2 + 3, -3, W("froze"), 21, "usdt.svg", "#3ccf9d", "TETHER");
  freeze(3, WW / 2 - 3, W("circle") + 0.3, 41, "circle_fav.svg", "#5aa7ff", "CIRCLE");
  // a small shake of the wallet on each hit
  for (const th of [W("froze"), W("circle") + 0.3]) {
    tw(rig, { x: 0 }, { x: 10 }, th, 0.05, "none");
    tw(rig, { x: 10 }, { x: 0 }, th + 0.05, 0.35, "elastic.out(1, 0.3)");
  }
}

// ---------- Beat 11 (L11): a frozen stablecoin beside a chrome bank: "works like a bank" ----------
function beat11(cue, t0, t1) {
  const W = (w) => cue("L11", w);
  const cam = section(t0, t1, "black", 0.06);
  const glowL = E("div", "ab", "width:760px;height:760px;border-radius:50%;background:radial-gradient(circle, rgba(150,210,235,0.28) 0%, rgba(150,210,235,0) 65%)", cam);
  place(glowL, 300, 900);
  const glowR = E("div", "ab", "width:820px;height:820px;border-radius:50%;background:radial-gradient(circle, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 65%)", cam);
  place(glowR, 770, 900);
  tw(glowL, { opacity: 0.4 }, { opacity: 1 }, W("frozen"), 0.8, "power2.out", true);

  const p3 = E("div", "p3", "width:1080px;height:1920px;perspective:1500px;perspective-origin:50% 45%", cam);
  // the stablecoin (left): a thick silver-green coin with a dollar sign, frost spreading on "frozen"
  const cRig = E("div", "o3", "left:300px;top:900px", p3);
  const face = `<div style="position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 35% 30%, #ffffff 0%, #dfe6e3 35%, #9fb3ac 75%, #6f857e 100%)"></div>
    <div style="position:absolute;inset:22px;border-radius:50%;border:5px solid rgba(255,255,255,0.75);box-shadow:inset 0 0 18px rgba(0,0,0,0.25)"></div>
    <div class="head" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:190px;color:#26A17B;text-shadow:0 2px 0 rgba(255,255,255,0.7), 0 -2px 0 rgba(0,0,0,0.25)">$</div>`;
  const coin = coin3(cRig, 170, 40, face, "#cfd8d5", (a) => metal(a, [190, 205, 200], 80), "<div></div>");
  const fz = E("div", "ab", `left:0;top:0;width:340px;height:340px;border-radius:50%;overflow:hidden;background:${FROST_BG};opacity:0`, coin.front, frostSVG(77, 340, 340, 2.2, 2));
  tw(fz, { opacity: 0, clipPath: "circle(0% at 30% 25%)" }, { opacity: 0.95, clipPath: "circle(100% at 30% 25%)" }, W("frozen"), 0.9, "power2.out", true);
  sheen(coin.front, 340, 340, W("frozen") + 0.8, 0.9);
  tw(coin, { rotationY: -34, rotationX: 8 }, { rotationY: -14, rotationX: 4 }, t0, t1 - t0, "none", true);
  tw(cRig, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, t0 + 0.05, 0.6, "power3.out", true);
  const cSh = E("div", "ab", "width:420px;height:70px;border-radius:50%;background:radial-gradient(ellipse, rgba(0,0,0,0.9), rgba(0,0,0,0) 70%)", cam);
  place(cSh, 300, 1115);

  // the bank (right): a chrome classical building in CSS 3D
  const bRig = E("div", "o3", "left:775px;top:905px", p3);
  const bank = E("div", "o3", "", bRig);
  const C1 = "linear-gradient(180deg, #ffffff 0%, #d9dcdc 45%, #8e9494 100%)", C2 = "linear-gradient(180deg, #a9aeae, #5d6262)", C3 = "linear-gradient(90deg, #6d7272, #3b3f3f)";
  const slab = (w, h, d, y, top = "#f2f2f2") => { const b = box3(bank, w, h, d, { front: C1, right: C3, left: C2, top: `linear-gradient(180deg, ${top}, #c9cccc)`, back: C2 }); gsap.set(b, { y }); return b; };
  slab(400, 26, 210, 168); slab(370, 24, 190, 144); slab(340, 22, 170, 122);           // steps
  for (let i = 0; i < 4; i++) {
    const c = cyl3(bank, 18, 196, 14, (a) => metalY(a, [225, 228, 228], 110), "#cfd2d2");
    gsap.set(c, { x: -126 + i * 84, y: 12, z: 40 });
  }
  slab(352, 36, 176, -104); slab(372, 18, 190, -131);                                    // entablature
  // pediment: a triangular prism (front/back triangles + two roof planes)
  const ped = E("div", "o3", "", bank);
  gsap.set(ped, { y: -140 });
  const triW = 372, triH = 70, triD = 190;
  for (const z of [triD / 2, -triD / 2]) E("div", "f3", `left:${-triW / 2}px;top:${-triH}px;width:${triW}px;height:${triH}px;transform:translateZ(${z}px);clip-path:polygon(50% 0, 100% 100%, 0 100%);background:linear-gradient(180deg, #ffffff, #b9bdbd)`, ped);
  const slope = Math.hypot(triW / 2, triH), ang = (Math.atan2(triH, triW / 2) * 180) / Math.PI;
  E("div", "f3", `left:${-slope / 2}px;top:${-triD / 2}px;width:${slope}px;height:${triD}px;transform:translate(${-triW / 4}px, ${-triH / 2}px) rotateZ(${-ang}deg) rotateX(90deg);background:linear-gradient(90deg, #8f9595, #d9dddd)`, ped);
  E("div", "f3", `left:${-slope / 2}px;top:${-triD / 2}px;width:${slope}px;height:${triD}px;transform:translate(${triW / 4}px, ${-triH / 2}px) rotateZ(${ang}deg) rotateX(90deg);background:linear-gradient(90deg, #f0f2f2, #7f8585)`, ped);
  gsap.set(bank, { rotationX: -10 });
  tw(bank, { rotationY: 34 }, { rotationY: 18 }, t0, t1 - t0, "none", true);
  tw(bRig, { opacity: 0, y: 40 }, { opacity: 1, y: 0 }, t0 + 0.25, 0.6, "power3.out", true);
  const bSh = E("div", "ab", "width:520px;height:80px;border-radius:50%;background:radial-gradient(ellipse, rgba(0,0,0,0.9), rgba(0,0,0,0) 70%)", cam);
  place(bSh, 775, 1100);
  tw(bSh, { opacity: 0 }, { opacity: 1 }, t0 + 0.25, 0.6, "power2.out", true);
  // a rim light sweeps across the bank on "bank"
  const rim = E("div", "ab", "width:520px;height:520px;border-radius:50%;background:radial-gradient(circle, rgba(207,233,245,0.35) 0%, rgba(207,233,245,0) 60%);mix-blend-mode:screen;opacity:0", cam);
  place(rim, 775, 880);
  tw(rim, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1.1 }, W("bank"), 0.5, "power2.out", true);

  // a thin divider with "=" between them
  const eq = E("div", "ab head chrome", "font-size:170px;opacity:0", cam, "=");
  place(eq, 540, 905);
  tw(eq, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, W("works") - 0.05, 0.4, "back.out(2)", true);
  // labels and the sentence card
  const lb = (x, s, col, at) => { const d = E("div", "ab sans", `font-size:36px;font-weight:600;letter-spacing:0.16em;color:${col};opacity:0;white-space:nowrap`, cam, s); place(d, x, 1190); tw(d, { opacity: 0 }, { opacity: 1 }, at, 0.4, "power2.out", true); };
  const floor = E("div", "ab", "width:900px;height:2px;background:linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.22), rgba(255,255,255,0));opacity:0", cam);
  place(floor, 540, 1108);
  tw(floor, { opacity: 0 }, { opacity: 1 }, t0 + 0.1, 0.6, "power2.out", true);
  lb(300, "STABLECOINS", "#cfe9f5", W("crypto"));
  sentence(cam, "works like a bank", [W("works"), W("like"), W("a"), W("bank")], 540, 1380, "font-size:58px;color:#f2f2f2");
  const hd = E("div", "ab sans", "width:860px;text-align:center;font-size:46px;font-weight:600;color:rgba(255,255,255,0.82);opacity:0", cam, "the part that got frozen");
  place(hd, 540, 560);
  tw(hd, { opacity: 0, y: 575 }, { opacity: 1, y: 560 }, W("part"), 0.5, "power2.out", true);
}
