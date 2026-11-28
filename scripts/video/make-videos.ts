/**
 * Video maker (owner, 2026-11-19): vertical 1080×1920 tip videos for YouTube Shorts, Instagram Reels and WhatsApp
 * Status, made on this Mac for free. Each video takes one "common slip" from the writing checker
 * (src/courses/english-usage/checker-rules.ts: the wrong sentence, the better one, and why), so videos always match the
 * lessons. The name, colours and logo come from site.ts and logo.mjs.
 *
 *   npm run videos                      every tip (65)
 *   npm run videos -- --limit 3         the first 3
 *   npm run videos -- --only take-bath,prepone
 *   npm run videos -- --voice Veena     another installed voice (System Settings → Accessibility → Spoken Content)
 *
 * Needs ffmpeg (brew install ffmpeg) and Google Chrome. Output: videos/<nn>-<id>.mp4 and a caption file
 * videos/<nn>-<id>.txt to paste when posting. Nothing is uploaded anywhere.
 *
 * Teaching rule kept from the site: the voice never says the mistake aloud. The wrong sentence is only shown (crossed
 * out); the voice reads the better sentence, twice.
 */
import { chromium, type Page } from "playwright-core";
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { habitRules } from "../../src/courses/english-usage/checker-rules";
import { site } from "../../src/content/site";
import { LOGO, logoMarkup, underlineSvg } from "../../src/content/logo.mjs";

const W = 1080;
const H = 1920;
const FPS = 24;
const OUT = join(process.cwd(), "videos");
/** Words a minute for the voice: a little slower than normal, for learners. */
const RATE = 150;
/** Pause between spoken parts, seconds. */
const GAP = 0.7;

const args = process.argv.slice(2);
const arg = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const VOICE = arg("voice") ?? "Rishi";
const only = arg("only")?.split(",").map((s) => s.trim());
const limit = Number(arg("limit") ?? 0) || undefined;

/** The address as it's written and as it's spoken. */
const HOST = site.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const HOST_SPOKEN = HOST.replace(/\./g, " dot ").replace(/sayitwell/i, "say it well");
/** The page colour (light background). */
const PAGE = site.themeColor;

interface Tip {
  id: string;
  wrong: string;
  right: string;
  why: string;
}

/** First sentence of the corrected example (some examples add extra test sentences after it). */
const firstSentence = (s: string) => (s.match(/^.*?[.?!](?=\s|$)/)?.[0] ?? s).trim();
const plain = (s: string) => s.replace(/\*/g, "");
const html = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\*([^*]+)\*/g, "<em>$1</em>");

/** Cleaner "better" sentences where the checker's example carries extra test words. */
const RIGHT: Record<string, string> = {
  "myself-name": "Good morning. I'm Anu, from Kochi.",
  "open-light": "Please switch off the light.",
  "since-duration": "I have been ill for two days.",
  "yesterday-night": "It rained last night.",
};

function tips(): Tip[] {
  let list = habitRules.map((r) => ({ id: r.id, wrong: r.examples.hit, right: RIGHT[r.id] ?? firstSentence(r.examples.ok), why: r.why }));
  if (only) list = list.filter((t) => only.includes(t.id));
  if (limit) list = list.slice(0, limit);
  return list;
}

/* ---------- Voice ---------- */

function speak(text: string, file: string): number {
  execFileSync("say", ["-v", VOICE, "-r", String(RATE), "-o", file, "--data-format=LEI16@44100", text]);
  const out = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString();
  return Number(out.trim());
}

/* ---------- Picture ---------- */

const CROSS = `<svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#b4483c"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`;
const TICK = `<svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="${LOGO.green}"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function pageHtml(t: Tip): string {
  const name = site.name.charAt(0) + site.name.slice(1).toLowerCase();
  const first = name.slice(0, name.lastIndexOf(" "));
  const last = name.slice(name.lastIndexOf(" ") + 1);
  const green = LOGO.green;
  return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,700;6..12,800&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; }
  body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; background: ${PAGE}; color: #25302b;
         font-family: "Nunito Sans", sans-serif; }
  /* Content centred between the top 10% and the bottom 22%, where Shorts, Reels and Status put their buttons. */
  .wrap { position: absolute; inset: 0; padding: 190px 80px 420px; display: flex; flex-direction: column; justify-content: center; }
  .brand { display: flex; align-items: center; gap: 22px; font-family: "Cormorant Garamond", serif; font-weight: 700; font-size: 76px; }
  .brand em { position: relative; color: ${green}; }
  .brand em svg { position: absolute; left: -6px; bottom: -14px; }
  .tag { margin: 64px 0 0; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; font-size: 38px; color: ${green}; }
  .card { margin-top: 46px; border-radius: 28px; padding: 44px 48px; background: #fff; box-shadow: 0 10px 40px rgba(37,48,43,.08); }
  .label { display: flex; align-items: center; gap: 16px; font-weight: 800; font-size: 40px; margin-bottom: 24px; }
  .wrong .label { color: #b4483c; }
  .right .label { color: ${green}; }
  .sentence { font-size: 80px; line-height: 1.22; font-weight: 700; }
  .wrong .sentence { color: #6d625f; text-decoration: line-through; text-decoration-color: rgba(180,72,60,.75); text-decoration-thickness: 5px; }
  .right { border: 5px solid ${green}; }
  .right .sentence { color: #1f2a25; }
  .why { margin-top: 56px; font-size: 54px; line-height: 1.35; color: #4a5450; }
  .why b { color: #25302b; }
  em { font-style: italic; }
  .end { position: absolute; inset: 0; background: ${green}; color: ${PAGE}; display: flex; flex-direction: column;
         align-items: center; justify-content: center; text-align: center; padding: 0 90px 240px; }
  .end .big { font-family: "Cormorant Garamond", serif; font-weight: 700; font-size: 116px; line-height: 1.05; margin: 40px 0 30px; }
  .end .url { font-weight: 800; font-size: 88px; margin-top: 40px; }
  .end .small { font-size: 46px; opacity: .9; }
  .fade { opacity: 0; transform: translateY(40px); }
</style></head><body>
<div class="wrap">
  <div class="brand"><svg width="112" height="112" viewBox="${LOGO.viewBox}">${logoMarkup({ bubble: green, dots: PAGE })}</svg>
    <span>${first} <em>${last}${underlineSvg({ color: green, width: 140, height: 26 })}</em></span></div>
  <p class="tag">English tip</p>
  <div class="card wrong fade" id="s1"><div class="label">${CROSS} A common slip</div><div class="sentence">${html(t.wrong)}</div></div>
  <div class="card right fade" id="s2"><div class="label">${TICK} Say it well</div><div class="sentence">${html(t.right)}</div></div>
  <p class="why fade" id="s4"><b>Why?</b> ${html(t.why)}</p>
</div>
<div class="end fade" id="s5">
  <svg width="170" height="170" viewBox="${LOGO.viewBox}">${logoMarkup({ bubble: PAGE, dots: green })}</svg>
  <div class="big">Free, short English lessons</div>
  <div class="small">Grammar · speaking · emails · interviews</div>
  <div class="url">${HOST}</div>
</div>
<script>
  // Shows each part from its start time (seconds), easing in over 0.45 s. Driven frame by frame from Node.
  window.render = (t, starts) => {
    for (const [id, at] of Object.entries(starts)) {
      const el = document.getElementById(id);
      if (!el) continue;
      const k = Math.max(0, Math.min(1, (t - at) / 0.45));
      const e = 1 - Math.pow(1 - k, 3);
      el.style.opacity = String(e);
      el.style.transform = id === "s5" ? "none" : "translateY(" + (1 - e) * 40 + "px)";
    }
    // A gentle pulse on the better sentence while it's repeated.
    const r = document.getElementById("s2");
    const p = starts.pulse != null && t > starts.pulse && t < starts.pulse + 0.6 ? Math.sin(((t - starts.pulse) / 0.6) * Math.PI) : 0;
    if (t >= starts.s2 + 0.45) r.style.transform = "scale(" + (1 + p * 0.03) + ")";
  };
</script></body></html>`;
}

async function renderVideo(page: Page, tip: Tip, n: number, work: string) {
  // Spoken parts, in order: [text, which part of the picture appears with it].
  const parts: [string, string | null][] = [
    ["Here's a common slip.", "s1"],
    [`Say this instead. ${plain(tip.right)}`, "s2"],
    [`Once more. ${plain(tip.right)}`, "pulse"],
    [`Why? ${plain(tip.why)}`, "s4"],
    [`Free, short English lessons, at ${HOST_SPOKEN}.`, "s5"],
  ];
  const starts: Record<string, number> = {};
  const audio: { file: string; at: number }[] = [];
  let t = 0.6;
  parts.forEach(([text, show], i) => {
    const file = join(work, `part${i}.wav`);
    const dur = speak(text, file);
    if (show) starts[show] = show === "s5" ? t - 0.3 : t;
    audio.push({ file, at: t });
    t += dur + (show === "s4" ? GAP * 2 : GAP);
  });
  const total = t + 1.0;

  await page.setContent(pageHtml(tip), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  const name = `${String(n).padStart(2, "0")}-${tip.id}`;
  const out = join(OUT, `${name}.mp4`);
  const inputs = audio.flatMap((a) => ["-i", a.file]);
  const delays = audio.map((a, i) => `[${i + 1}:a]adelay=${Math.round(a.at * 1000)}:all=1[a${i}]`).join(";");
  const mix = `${delays};${audio.map((_, i) => `[a${i}]`).join("")}amix=inputs=${audio.length}:normalize=0,apad[aout]`;
  const ff = spawn(
    "ffmpeg",
    [
      "-y", "-loglevel", "error",
      "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
      ...inputs,
      "-filter_complex", mix,
      "-map", "0:v", "-map", "[aout]",
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-preset", "medium",
      "-c:a", "aac", "-b:a", "128k",
      "-t", total.toFixed(2), "-movflags", "+faststart",
      out,
    ],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  const done = new Promise<void>((res, rej) => ff.on("close", (c) => (c === 0 ? res() : rej(new Error(`ffmpeg ${c}`)))));
  const frames = Math.ceil(total * FPS);
  for (let f = 0; f < frames; f++) {
    await page.evaluate(([tt, st]) => (window as unknown as { render: (a: number, b: unknown) => void }).render(tt as number, st), [f / FPS, starts] as const);
    const shot = await page.screenshot({ type: "jpeg", quality: 90 });
    if (!ff.stdin.write(shot)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end();
  await done;

  // In captions, words shown in italics on screen are put in quotes instead.
  const quoted = (s: string) => s.replace(/\*([^*]+)\*/g, "\u201c$1\u201d");
  const caption = [
    `A common slip: "${plain(tip.wrong)}"`,
    `Say it well: "${plain(tip.right)}"`,
    `Why? ${quoted(tip.why)}`,
    "",
    `Free, short English lessons: ${site.url}/?ref=video`,
    "",
    "#English #SpokenEnglish #EnglishTips #LearnEnglish #EnglishGrammar",
  ].join("\n");
  writeFileSync(join(OUT, `${name}.txt`), caption + "\n");
  console.log(`made videos/${name}.mp4 (${total.toFixed(1)} s)`);
}

const list = tips();
if (!list.length) {
  console.error("No tips matched.");
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CHROME ? undefined : "chrome", executablePath: process.env.CHROME });
const page = await browser.newPage({ viewport: { width: W, height: H } });
const work = mkdtempSync(join(OUT, ".work-"));
try {
  const all = habitRules.map((r) => r.id);
  for (const tip of list) await renderVideo(page, tip, all.indexOf(tip.id) + 1, work);
} finally {
  rmSync(work, { recursive: true, force: true });
  await browser.close();
}
