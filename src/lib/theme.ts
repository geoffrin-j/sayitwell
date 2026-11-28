import { storeKey } from "./storage";
export type Theme = "system" | "light" | "dark";

const KEY = storeKey("theme");

export function getTheme(): Theme {
  try {
    const t = localStorage.getItem(KEY);
    if (t === "light" || t === "dark") return t;
  } catch {
    /* ignore */
  }
  // Light by default (owner's choice), even when the device is set to dark; the toggle switches and is remembered.
  return "light";
}

export function applyTheme(t: Theme = getTheme()) {
  if (t === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", t);
}

/** The theme actually showing: the saved choice, or the device setting. */
export function effectiveTheme(): "light" | "dark" {
  const t = getTheme();
  if (t !== "system") return t;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function setTheme(t: Theme) {
  try {
    if (t === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, t);
  } catch {
    /* ignore */
  }
  applyTheme(t);
}

/* The site's look: "paper" (warm, serif headings) or "ink" (the original neutral look).
   Saved per device; ?look=paper or ?look=ink in the address switches it. */
export type Look = "paper" | "ink";
const LOOK_KEY = storeKey("style");

export function getLook(): Look {
  try {
    const fromUrl = new URLSearchParams(location.search).get("look");
    if (fromUrl === "paper" || fromUrl === "ink") {
      localStorage.setItem(LOOK_KEY, fromUrl);
      return fromUrl;
    }
    const l = localStorage.getItem(LOOK_KEY);
    if (l === "paper" || l === "ink") return l;
  } catch {
    /* ignore */
  }
  return "paper";
}

export function applyLook(l: Look = getLook()) {
  document.documentElement.setAttribute("data-look", l);
}

/* The site's design, "clinic" (src/styles-clinic.css), chosen on 2026-11-11. Its rules hang off data-design so
   they win over the base tokens in styles-site.css. */
export function applyDesign() {
  document.documentElement.setAttribute("data-design", "clinic");
}
