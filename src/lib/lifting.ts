/**
 * Finds phrases an answer copies from a source text ("lifting"), on the device with no AI: runs of at least
 * `min` consecutive words that also appear consecutively in the source. Runs made only of very common words
 * ("it is one of the") don't count. Used for own-words answers and summaries.
 */
const COMMON = new Set(
  "a an the and or but of to in on at by for with from as is are was were be been it its this that these those they them their there then than so if not no can could will would should may might has have had do does did i you he she we his her our your my me us also very more most much many some any all each which who whom what when where why how into out up over one only just own such same other about after before".split(
    " ",
  ),
);

const norm = (w: string) => w.toLowerCase().replace(/[’']/g, "'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");

/** Words of a text; a copied run can't cross a line break or the end of a sentence or clause. */
function words(text: string): { raw: string; w: string; end: boolean }[] {
  return text
    .replace(/\*/g, "")
    .split(/\n/)
    .flatMap((line) =>
      line
        .split(/\s+/)
        .filter(Boolean)
        .map((raw, i, all) => ({ raw, w: norm(raw), end: i === all.length - 1 || /[.!?;:]["'’”)]*$/.test(raw) })),
    )
    .filter((x) => x.w);
}

/** The copied phrases in `answer`, longest runs first-found, each at least `min` words. */
export function liftedPhrases(answer: string, source: string, min = 4): string[] {
  const a = words(answer);
  const s = words(source);
  const out: string[] = [];
  let i = 0;
  while (i < a.length) {
    let best = 0;
    for (let j = 0; j < s.length; j++) {
      let k = 0;
      while (i + k < a.length && j + k < s.length && a[i + k].w === s[j + k].w) {
        k++;
        if (a[i + k - 1].end || s[j + k - 1].end) break;
      }
      if (k > best) best = k;
    }
    const run = a.slice(i, i + best);
    if (best >= min && run.some((x) => !COMMON.has(x.w))) {
      out.push(run.map((x) => x.raw).join(" ").replace(/^[^\w']+|[^\w']+$/g, ""));
      i += best;
    } else i++;
  }
  return out;
}

/** Share of the answer's words that sit inside copied phrases (0–1). */
export function liftedShare(answer: string, source: string, min = 4): number {
  const total = words(answer).length;
  if (!total) return 0;
  const copied = liftedPhrases(answer, source, min).reduce((n, p) => n + words(p).length, 0);
  return copied / total;
}
