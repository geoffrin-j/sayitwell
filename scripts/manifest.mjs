// Builds src/content/manifest.generated.json: for each live course, the chapter
// list plus each topic's title, summary and file, without any lesson screens.
// The app loads this small list up front and downloads a topic's full content
// only when it is opened. Run automatically by `npm run dev` / `npm run build`.
import { build } from "esbuild";
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const coursesDir = join(root, "src/courses");
const outFile = join(root, "src/content/manifest.generated.json");

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith(".ts") ? [join(dir, e.name)] : [],
  );
}

async function importTs(entry) {
  const cacheDir = join(root, "node_modules/.cache");
  mkdirSync(cacheDir, { recursive: true });
  const tmp = join(cacheDir, `m-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`);
  await build({ entryPoints: [entry], bundle: true, format: "esm", platform: "node", outfile: tmp, logLevel: "error" });
  try {
    return await import(pathToFileURL(tmp).href);
  } finally {
    rmSync(tmp, { force: true });
  }
}

async function courseManifest(courseId) {
  const dir = join(coursesDir, courseId);
  const chaptersDir = join(dir, "chapters");

  // Which file holds which topic, read straight from the source.
  const fileOf = new Map();
  for (const file of walk(chaptersDir)) {
    const m = readFileSync(file, "utf8").match(/export const \w+: Topic = \{\s*id: "([^"]+)"/);
    if (m) fileOf.set(m[1], relative(chaptersDir, file).split("\\").join("/"));
  }

  const { chapters } = await importTs(join(dir, "catalog.ts"));
  return chapters.map((c) => ({
    id: c.id,
    number: c.number,
    ...(c.unit ? { unit: c.unit } : {}),
    ...(c.route ? { route: c.route } : {}),
    title: c.title,
    upcoming: c.upcoming ?? [],
    // Number of practice-bank questions, so the chapter page can link to them without downloading topics.
    practice: c.topics.reduce((n, t) => n + (t.practice?.length ?? 0), 0),
    topics: c.topics.map((t) => {
      const file = fileOf.get(t.id);
      if (!file) throw new Error(`${courseId}: no file found for topic "${t.id}"`);
      for (const s of t.screens) {
        const qs = "question" in s ? [s.question] : s.type === "exam" ? s.questions : [];
        const ids = qs.map((q) => q.id).concat(s.type === "explain-it" ? [s.id] : []);
        const practiceIds = (t.practice ?? []).flatMap((q) => [q.id, ...(q.parts ?? []).map((p) => p.id)]);
        for (const id of ids.concat(practiceIds)) {
          if (!id.startsWith(`${t.id}.`)) {
            throw new Error(`${courseId}: question id "${id}" must start with "${t.id}."`);
          }
        }
      }
      return { id: t.id, title: t.title, summary: t.summary, minutes: t.minutes, file };
    }),
  }));
}

export async function writeManifest() {
  const { courses } = await importTs(join(coursesDir, "registry.ts"));
  const out = {};
  for (const c of courses) {
    if (c.status !== "live") continue;
    out[c.id] = { chapters: await courseManifest(c.id) };
  }
  const json = JSON.stringify({ courses: out }, null, 1) + "\n";
  if (!existsSync(outFile) || readFileSync(outFile, "utf8") !== json) writeFileSync(outFile, json);
  return outFile;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await writeManifest();
  console.log("Wrote", relative(root, outFile));
}
