/**
 * Checks that run in the browser (and in the test-mode checker), with no AI.
 * They're rough, so the page always lets the student correct them.
 */

const STOP = new Set(["that", "this", "with", "from", "have", "will", "they", "their", "which", "when", "than", "then", "into", "same", "also", "more", "less", "each", "there", "these", "those", "because", "about"]);

const keyWords = (s: string) => new Set((s.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter((w) => !STOP.has(w)));

/** Indices of the key points whose important words mostly appear in the answer. */
export function quickCovered(points: string[], answer: string): number[] {
  const a = keyWords(answer);
  return points
    .map((p, i) => {
      const w = [...keyWords(p)];
      const hit = w.filter((x) => a.has(x)).length;
      return w.length && hit / w.length >= 0.4 ? i : -1;
    })
    .filter((i) => i >= 0);
}

/** A word that could be real: has a vowel, isn't absurdly long, no letter three times in a row. */
function plausible(w: string): boolean {
  if (w.length < 2 || w.length > 15 || /(.)\1\1/.test(w)) return false;
  const vowels = (w.match(/[aeiouy]/g) ?? []).length / w.length;
  return vowels >= 0.15 && vowels <= 0.8;
}

/** False for keyboard-mashing like "kjnkjnjnkn". Numbers and formulas count as an answer. */
export function looksLikeAnswer(answer: string): boolean {
  if (/[0-9=]/.test(answer)) return true;
  const words = answer.toLowerCase().match(/[a-z]+/g) ?? [];
  return words.some(plausible);
}
