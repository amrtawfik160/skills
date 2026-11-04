// Capture the Safi card the EGP reel shows in L10, from the public safimoney.com home page.
// It screenshots the "Many currencies, one total" card at 3x in the site's dark theme, once with the base
// currency on USD and once after a click on EGP, and saves the app icon. Writes, inside the project:
//   assets/img/fx_usd_full.png, assets/img/fx_egp_full.png   (the whole card, about 1941 x 1180; fetch.sh crops the footnote off)
//   assets/img/safi_icon.png                                 (180 x 180)
// usage: node capture_safi.mjs <project dir> <chrome path> <dir holding node_modules/puppeteer-core>
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const [proj, chrome, nodeDir] = process.argv.slice(2);
const require = createRequire(path.join(nodeDir, "package.json"));
const puppeteer = require("puppeteer-core");
const out = path.join(proj, "assets", "img");
fs.mkdirSync(out, { recursive: true });

// Chrome's sandbox cannot start as root (a container, a server); only then is it turned off.
const browser = await puppeteer.launch({ executablePath: chrome, args: process.getuid && process.getuid() === 0 ? ["--no-sandbox"] : [] });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 1400, deviceScaleFactor: 3 });
// The site picks its language from the visitor's location; ask for English.
await page.setExtraHTTPHeaders({ "Accept-Language": "en-US,en;q=0.9" });
await page.goto("https://safimoney.com/", { waitUntil: "networkidle2", timeout: 90000 });
const card = await page.evaluateHandle(() => {
  document.documentElement.setAttribute("data-theme", "dark");
  const a = [...document.querySelectorAll("article")].find((x) => x.textContent.includes("Many currencies, one total"));
  if (a) a.scrollIntoView({ block: "center" });
  return a || null;
});
if (!(await card.evaluate((a) => !!a))) {
  console.error("The 'Many currencies, one total' card is not on the page any more. Take the two screenshots by hand: see 'Build the example' in the repository README.");
  process.exit(1);
}
const settle = () => new Promise((r) => setTimeout(r, 1500)); // let the reveal animation and the number change finish
await settle();
const shot = async (name) => {
  const full = path.join(out, `${name}_full.png`);
  await card.screenshot({ path: full });
  return full;
};
const usd = await shot("fx_usd");
await card.evaluate((a) => [...a.querySelectorAll("button")].find((b) => b.textContent.trim() === "EGP").click());
await settle();
const egp = await shot("fx_egp");
const icon = await page.evaluate(async () => {
  const r = await fetch("/apple-touch-icon.png");
  return r.ok ? Array.from(new Uint8Array(await r.arrayBuffer())) : null;
});
if (icon) fs.writeFileSync(path.join(out, "safi_icon.png"), Buffer.from(icon));
await browser.close();
console.log(JSON.stringify({ usd, egp, icon: !!icon }));
