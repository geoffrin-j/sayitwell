// Draws the phone icons and the link-sharing image into public/, using a browser:
//   node scripts/make-images.mjs
// Needs Playwright's Chromium (npx playwright install chromium) or a CHROME env var pointing to Chrome.
import { chromium } from "playwright-core";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LOGO, logoMarkup, underlineSvg } from "../src/content/logo.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
/** The site name, read from src/content/site.ts (the one place it's written). */
const siteTs = readFileSync(join(root, "src/content/site.ts"), "utf8");
const SITE_NAME = /\bname: "([^"]+)"/.exec(siteTs)[1];
/** The logo's lettering: the name in sentence case, the last word underlined (as WordmarkText does). */
const LOGO_NAME = SITE_NAME.charAt(0) + SITE_NAME.slice(1).toLowerCase();
const LOGO_FIRST = LOGO_NAME.slice(0, LOGO_NAME.lastIndexOf(" "));
const LOGO_LAST = LOGO_NAME.slice(LOGO_NAME.lastIndexOf(" ") + 1);
/** The page colour (site.themeColor). */
const PAGE = /\bthemeColor: "([^"]+)"/.exec(siteTs)[1];
const pub = join(root, "public");
const guess = `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1234/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
const executablePath = process.env.CHROME ?? (existsSync(guess) ? guess : undefined);

const GREEN = LOGO.green;
const CREAM = PAGE;

// Full-bleed square icon. `scale` is the bubble's size: 0.72 for the plain icons (the iPhone icon and "any" in the
// app manifest); 0.6 for the maskable ones, so the whole bubble, tail included, stays well inside the circle that
// Android cuts out of them (the safe zone is the middle 80%).
const icon = (size, scale = 0.72) => `<!doctype html><html><body style="margin:0">
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${GREEN}"/>
  <g transform="translate(32 33.5) scale(${scale}) translate(-32 -33.5)">${logoMarkup({ bubble: CREAM, dots: GREEN })}</g>
</svg></body></html>`;

const og = `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500;1,700&family=Nunito+Sans:wght@400;700&display=swap" rel="stylesheet">
<style>
  body { margin: 0; width: 1200px; height: 630px; background: ${CREAM}; font-family: "Nunito Sans", sans-serif; color: #25302b; display: grid; grid-template-columns: 1.15fr 1fr; align-items: center; overflow: hidden; }
  .text { padding: 0 0 0 80px; }
  .brand { display: flex; align-items: center; gap: 14px; font-family: "Cormorant Garamond", serif; font-size: 38px; font-weight: 700; letter-spacing: -.01em; color: #25302b; }
  .brand em { position: relative; color: ${GREEN}; }
  .brand em svg { position: absolute; left: -4px; bottom: -6px; }
  h1 { font-family: "Cormorant Garamond", serif; font-weight: 500; font-size: 84px; line-height: 1; margin: 34px 0 22px; letter-spacing: -.01em; }
  h1 em { color: ${GREEN}; }
  p { font-size: 30px; line-height: 1.4; margin: 0; color: #4a5450; max-width: 560px; }
  .free { display: inline-block; margin-top: 34px; padding: 10px 22px; border-radius: 6px; background: ${GREEN}; color: ${CREAM}; font-weight: 700; font-size: 24px; }
  .art { position: relative; height: 630px; background: linear-gradient(160deg, #e9ece9, #efefea); }
  .b { position: absolute; padding: 20px 26px; border-radius: 22px; font-size: 26px; font-weight: 700; line-height: 1.3; }
  .b1 { top: 150px; left: 50px; background: #fff; border: 2px solid rgba(37,48,43,.12); }
  .b2 { top: 300px; left: 120px; background: ${GREEN}; color: ${CREAM}; }
  .b3 { top: 450px; left: 90px; background: #fff; border: 2px solid rgba(37,48,43,.12); font-family: "Cormorant Garamond", serif; font-style: italic; font-weight: 500; font-size: 32px; }
</style></head><body>
  <div class="text">
    <div class="brand"><svg width="48" height="48" viewBox="${LOGO.viewBox}">${logoMarkup({ bubble: GREEN, dots: CREAM })}</svg><span>${LOGO_FIRST} <em>${LOGO_LAST}${underlineSvg({ color: GREEN, width: 70, height: 13 })}</em></span></div>
    <h1>English that works <em>in real life</em></h1>
    <p>Short lessons on grammar, pronunciation, emails, calls and interviews.</p>
    <span class="free">Free · no sign-up</span>
  </div>
  <div class="art">
    <div class="b b1">Could you send the report<br>by Friday, please?</div>
    <div class="b b2">Sure! I'll send it by<br>Thursday evening.</div>
    <div class="b b3">Me too ✓ &nbsp;·&nbsp; <s>Me also</s> ✗</div>
  </div>
</body></html>`;

const b = await chromium.launch({ executablePath });
const shot = async (html, w, h, file) => {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.setContent(html, { waitUntil: "networkidle" });
  await p.screenshot({ path: join(pub, file), clip: { x: 0, y: 0, width: w, height: h } });
  await p.close();
  console.log("wrote public/" + file);
};
await shot(icon(180), 180, 180, "apple-touch-icon.png");
await shot(icon(192), 192, 192, "icon-192.png");
await shot(icon(512), 512, 512, "icon-512.png");
await shot(icon(192, 0.6), 192, 192, "icon-maskable-192.png");
await shot(icon(512, 0.6), 512, 512, "icon-maskable-512.png");
await shot(og, 1200, 630, "og-image.png");
await b.close();
