// Offline support (owner, 2026-11-18). Registered by src/lib/offline.ts on the live site only (not in `npm run dev`).
//
// - The page itself: from the network first, so every visit online gets the latest version; if the network fails or
//   takes longer than PAGE_WAIT, the saved copy.
// - Built files (/assets/…, content hash in the name, so they never change): saved the first time they're used, then
//   read from the saved copy. That's how lessons that have been opened keep working offline; offline.ts also fetches
//   the next few lessons on the path in advance.
// - Icons and the app manifest: network first, saved copy offline.
// - Google Fonts: saved copy first.
// - Never touched: anything that isn't a GET, the AI helpers (/.netlify/…), sign-in and accounts (Supabase), payments
//   (Razorpay) and visit counts. Those need the network and fail as they would without this file.
//
// Only site files are saved here, never progress or anything the learner types (that stays in localStorage / the
// account, as before). Rename a cache (e.g. files-v2) to throw the old one away.

const PAGES = "pages-v1";
const FILES = "files-v1";
const FONTS = "fonts-v1";
const KEEP = [PAGES, FILES, FONTS];
/** Most built files kept (a lesson is about 20 kB, so this is about 15–20 MB at most). Oldest go first. */
const MAX_FILES = 900;
/** How long to wait for the page from the network before using the saved copy (slow connections). */
const PAGE_WAIT = 5000;

self.addEventListener("install", (event) => {
  event.waitUntil(saveShell().catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => !KEEP.includes(n)).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

/** Saves the page and the files it loads at the start, so the site opens offline after the first visit. */
async function saveShell() {
  const res = await fetch("/", { cache: "no-cache" });
  if (!res.ok) return;
  const html = await res.clone().text();
  await (await caches.open(PAGES)).put("/", res);
  const built = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
  const files = await caches.open(FILES);
  await Promise.all(
    [...new Set(built), "/manifest.webmanifest", "/icon.svg", "/icon-192.png"].map((u) => files.add(u).catch(() => {})),
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith("/.netlify/") || url.pathname === "/sw.js") return;
    if (req.mode === "navigate") return event.respondWith(page(req, url));
    if (url.pathname.startsWith("/assets/")) return event.respondWith(kept(req));
    return event.respondWith(fresh(req));
  }
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    return event.respondWith(font(req));
  }
});

/** The page: network first (saved as "/", whatever ?code= or path it was opened with), saved copy when offline. */
async function page(req, url) {
  const cache = await caches.open(PAGES);
  const key = url.pathname === "/" || url.pathname === "/index.html" ? "/" : url.pathname;
  const network = fetch(req).then((res) => {
    if (res.ok && res.type === "basic") cache.put(key, res.clone());
    return res;
  });
  const saved = (await cache.match(key)) ?? (await cache.match("/"));
  if (!saved) return network;
  const late = new Promise((resolve) => setTimeout(() => resolve(saved), PAGE_WAIT));
  return Promise.race([network.catch(() => saved), late]);
}

/** Built files: saved copy first; otherwise download, save and trim. */
async function kept(req) {
  const cache = await caches.open(FILES);
  const saved = await cache.match(req);
  if (saved) return saved;
  const res = await fetch(req);
  if (res.ok) {
    await cache.put(req, res.clone());
    trim(cache);
  }
  return res;
}

async function trim(cache) {
  const keys = await cache.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - MAX_FILES))) await cache.delete(k);
}

/** Icons, manifest and other plain files: network first, saved copy offline. */
async function fresh(req) {
  const cache = await caches.open(FILES);
  try {
    const res = await fetch(req);
    if (res.ok) await cache.put(req, res.clone());
    return res;
  } catch (e) {
    const saved = await cache.match(req);
    if (saved) return saved;
    throw e;
  }
}

/** Google Fonts: the stylesheet and font files never change for the same address. */
async function font(req) {
  const cache = await caches.open(FONTS);
  const saved = await cache.match(req);
  if (saved) return saved;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") await cache.put(req, res.clone());
  return res;
}
