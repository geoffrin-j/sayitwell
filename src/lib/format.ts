/** Small shared formatting helpers, so wording and date styles live in one place. */

/** "16 Nov 2026" (or "16 Nov" with year: false) from "2026-11-16" or a full ISO date-time. */
export function shortDate(d: string, opts: { year?: boolean } = {}): string {
  return new Date(`${d.slice(0, 10)}T12:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    ...(opts.year === false ? {} : { year: "numeric" }),
  });
}

/** One line on how a chapter test went (ChapterTest.tsx, PaperTest.tsx). `again` ends the top line. */
export function testVerdict(pct: number, again: string): string {
  return pct >= 0.8
    ? `Ready on this chapter. Come back in a week ${again}.`
    : pct >= 0.5
      ? "A solid base. The lessons below are where the marks went."
      : "Worth another pass through the lessons below before you move on.";
}

/** "Good morning" / "Good afternoon" / "Good evening" for the learner's own clock. */
export function greeting(now: Date = new Date()): string {
  const h = now.getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
/** Small numbers as words ("four"), bigger ones as digits, as in written English. */
export const numberWord = (n: number): string => WORDS[n] ?? String(n);
