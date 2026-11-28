// The Say It Well logo: a solid speech bubble with three dots (talking), and the hand-drawn stroke under "well" in the
// name. The only copy of the drawing. The header and footer logo (WordmarkIcon and WordmarkText in
// components/SitePages.tsx), the browser-tab icon (icon.svg, made by vite.config.ts), and the phone icons and
// link-preview image (scripts/make-images.mjs) are all drawn from it. Chosen by the owner on 2026-11-18 (dots rather
// than a tick).

export const LOGO = {
  viewBox: "0 0 64 64",
  /** The bubble (filled). */
  bubble: "M16 15h32a6 6 0 0 1 6 6v17a6 6 0 0 1-6 6H30l-10 8v-8h-4a6 6 0 0 1-6-6V21a6 6 0 0 1 6-6z",
  /** The three dots inside it: x positions, the shared y, the radius. */
  dotsX: [22.5, 32, 41.5],
  dotY: 29.5,
  dotR: 3.8,
  /** The small version (the 16 px browser tab): two bigger dots, so they don't blur into a line. */
  smallDotsX: [25, 39],
  smallDotR: 5.2,
  /** The hand-drawn stroke under "well" in the wordmark, in its own box. */
  underline: "M3 9c18-6 44-7 68-3",
  underlineViewBox: "0 0 74 14",
  underlineWidth: 3.5,
  /** The brand green, for icons drawn outside the site's CSS. */
  green: "#4a6359",
};

/** The bubble and dots as SVG markup (no <svg> wrapper), for images drawn outside React. `small`: the two-dot
 *  version for tiny sizes. */
export function logoMarkup({ bubble, dots, small = false }) {
  const xs = small ? LOGO.smallDotsX : LOGO.dotsX;
  const r = small ? LOGO.smallDotR : LOGO.dotR;
  return (
    `<path d="${LOGO.bubble}" fill="${bubble}"/>` +
    xs.map((x) => `<circle cx="${x}" cy="${LOGO.dotY}" r="${r}" fill="${dots}"/>`).join("")
  );
}

/** The underline under "well" as a complete small SVG, for images drawn outside React. */
export function underlineSvg({ color, width, height }) {
  return `<svg width="${width}" height="${height}" viewBox="${LOGO.underlineViewBox}" aria-hidden="true"><path d="${LOGO.underline}" fill="none" stroke="${color}" stroke-width="${LOGO.underlineWidth}" stroke-linecap="round"/></svg>`;
}

/** The browser-tab icon: the bubble in the page colour, with two green dots (the small version), on a rounded green
 *  square, the bubble a little bigger than on the phone icons so it reads at 16 px. */
export function iconSvg(pageColor) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO.viewBox}">
  <rect width="64" height="64" rx="14" fill="${LOGO.green}"/>
  <g transform="translate(32 33.5) scale(0.86) translate(-32 -33.5)">${logoMarkup({ bubble: pageColor, dots: LOGO.green, small: true })}</g>
</svg>
`;
}
