// ---------- scene(): the HTML shots over the video plate; the one-word caption is drawn by buildCaptions ----------
function scene(ctx) {
  const { B, cue } = ctx;
  BT = B;
  ROOT = E("div", "", "position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;background:transparent", null);
  ROOT.id = "shots";
  const w = document.getElementById("world");
  w.insertBefore(ROOT, w.firstChild);
  buildShots(cue);
  return {};
}
