// ---------- scene(): build the sections in order ----------
function scene(ctx) {
  const { B, cue } = ctx;
  BT = B;
  THEME = [];
  PREV = null;
  const world = document.getElementById("world");
  BG = E("div", "", "", null); BG.id = "bg";
  world.insertBefore(BG, world.firstChild);
  HS = E("div", "", "", world); HS.id = "hsafe";
  const S = (l) => cue(l, "_start");
  const T11 = cue("L11", "bank") + 1.45; // "works like a bank" fully in by bank+0.45, then held about 1 s
  beat1(cue, S("L2"));
  beat2(cue, S("L2"), S("L3"));
  beat3(cue, S("L3"), S("L4"));
  beat4(cue, S("L4"), S("L5"));
  beat5(cue, S("L5"), S("L6"));
  beat6(cue, S("L6"), S("L7"));
  beat7(cue, S("L7"), S("L8"));
  beat8(cue, S("L8"), S("L9"));
  beat9(cue, S("L9"), S("L10"));
  beat10(cue, S("L10"), S("L11"));
  beat11(cue, S("L11"), T11);
  beat12(cue, T11, S("L13"));
  beat13(cue, S("L13"), S("L14"));
  beat14(cue, S("L14"), S("L15"));
  beat15(cue, S("L15"), S("L16"));
  beat16(cue, S("L16"), T.total + 0.3);
  THEME.sort((a, b) => a[0] - b[0]);
  return {};
}
