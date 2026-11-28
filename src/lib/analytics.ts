import { site } from "../content/site";

/**
 * Visit counting with GoatCounter (free for non-commercial sites; no cookies, no personal data).
 * Switched on only when `site.goatcounter` holds the site code from goatcounter.com. Each hash route counts as a
 * page, e.g. "/c/english-usage/topic/commas", so we can see which lessons people open.
 */
type GC = { count: (o: { path: string; title?: string }) => void };
declare global {
  interface Window {
    goatcounter?: GC & { no_onload?: boolean };
  }
}

let started = false;

export function startAnalytics() {
  if (started || !site.goatcounter || location.hostname === "localhost") return;
  started = true;
  window.goatcounter = { no_onload: true } as Window["goatcounter"];
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${site.goatcounter}.goatcounter.com/count`;
  s.onload = () => countPage();
  document.head.appendChild(s);
}

/** Counts the current page (call on every route change). */
export function countPage() {
  if (!started) return;
  const path = (location.hash.replace(/^#/, "") || "/").split("?")[0];
  window.goatcounter?.count?.({ path, title: document.title });
}
