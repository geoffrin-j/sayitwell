// Checks that every written practice answer has at least as many key points as marks.
// BANK_COURSE picks the course (physics-11 by default); an optional argument limits it to one chapter.
import { keyPoints } from "../../src/lib/keyPoints";
import { chapters as enUsage } from "../../src/courses/english-usage/catalog";
const catalogs = { "english-usage": enUsage } as const;
const chapters = catalogs[(process.env.BANK_COURSE ?? "english-usage") as keyof typeof catalogs];
const only = process.argv[2];
let bad = 0, total = 0;
const check = (id: string, marks: number, answer: string) => {
  const n = keyPoints(answer).length;
  if (n < marks) { bad++; console.log(`${id} marks ${marks} points ${n}`); }
};
for (const c of chapters) {
  if (only && c.id !== only) continue;
  const by: Record<string, number> = {};
  for (const t of c.topics)
    for (const q of t.practice ?? []) {
      total++;
      const k = `${"form" in q && q.form ? q.form : q.marks}/${q.level}`;
      by[k] = (by[k] ?? 0) + 1;
      if (q.kind === "written" && q.marks >= 2) check(q.id, q.marks, q.modelAnswer);
      if (q.kind === "case") for (const p of q.parts) if (p.kind === "written" && (p.marks ?? 1) >= 2) check(p.id, p.marks ?? 1, p.modelAnswer);
    }
  if (Object.keys(by).length) console.log(c.id, JSON.stringify(by));
}
console.log("practice", total, "short answers", bad);
