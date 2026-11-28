import { useState, type ReactNode } from "react";
import { findTopic } from "../content";
import { courses } from "../courses/registry";
import { checkText, type CheckResult, type Finding, type FindingGroup } from "../lib/checker";
import { href } from "../lib/hooks";
import { IDEA_KINDS, type IdeaKind } from "../courses/english-usage/idea-checks";
import { IdeaReport } from "./Ideas";
import { RichText } from "./RichText";

/**
 * The writing checker page (#/check, docs/writing.md): paste or type anything and get free feedback on the device.
 * Nothing is saved or sent.
 */
export function CheckPage() {
  const [text, setText] = useState("");
  const [work, setWork] = useState(true);
  const [kind, setKind] = useState<IdeaKind | "">("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const run = (t = text, w = work) => setResult(t.trim() ? checkText(t, { work: w }) : null);

  return (
    <main className="narrow check-page">
      <h1 className="page-title">Writing checker</h1>
      <p className="muted">
        Paste or type an email, a message or a paragraph. The checker looks for common slips taught on this site and
        links each one to its lesson. It runs on your device: nothing is saved or sent.
      </p>
      <label className="check-label" htmlFor="check-text">
        Your writing
      </label>
      <textarea
        id="check-text"
        className="answer-box"
        rows={8}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (result) run(e.target.value);
        }}
        placeholder="Dear Ms Rao, …"
      />
      <div className="row check-row">
        <button className="btn" disabled={!text.trim()} onClick={() => run()}>
          Check my writing
        </button>
        <label className="listen-slow">
          <input
            type="checkbox"
            checked={work}
            onChange={(e) => {
              setWork(e.target.checked);
              if (result) run(text, e.target.checked);
            }}
          />{" "}
          It's for work (check tone and greeting)
        </label>
      </div>
      <label className="check-kind">
        What is it?{" "}
        <select value={kind} onChange={(e) => setKind(e.target.value as IdeaKind | "")}>
          <option value="">Anything (language only)</option>
          {(Object.keys(IDEA_KINDS) as IdeaKind[]).map((k) => (
            <option key={k} value={k}>
              {IDEA_KINDS[k].label}
            </option>
          ))}
        </select>
      </label>
      {result && <CheckResults result={result} />}
      {result && kind && <IdeaReport text={text} kind={kind} />}
    </main>
  );
}

const GROUPS: { group: FindingGroup; title: string }[] = [
  { group: "fix", title: "Fix these" },
  { group: "look", title: "Worth a look" },
  { group: "good", title: "Done well" },
];

export function CheckResults({ result, stats, limits }: { result: CheckResult; stats?: ReactNode; limits?: string }) {
  return (
    <section className="check-results" aria-live="polite">
      <p className="check-stats">
        {stats ?? (
          <>
            {result.words} words · {result.sentences} {result.sentences === 1 ? "sentence" : "sentences"} · about{" "}
            {Math.round(result.average)} words a sentence
          </>
        )}
      </p>
      {GROUPS.map(({ group, title }) => {
        const list = result.findings.filter((f) => f.group === group);
        if (!list.length) return null;
        return (
          <div key={group} className={`check-group is-${group}`}>
            <h2 className="check-group-title">
              {title} <span className="check-count">{list.length}</span>
            </h2>
            <ul>
              {list.map((f, i) => (
                <FindingRow key={`${f.id}-${i}`} f={f} />
              ))}
            </ul>
          </div>
        );
      })}
      <p className="muted check-limits">
        {limits ??
          "The checker catches common slips; it doesn't understand meaning, so it can't tell whether your point is clear or your facts are right. Read your writing aloud once before you send it."}
      </p>
    </section>
  );
}

function FindingRow({ f }: { f: Finding }) {
  const lesson = f.lesson ? findTopic(courses[0].id, f.lesson)?.topic : undefined;
  return (
    <li className="check-item">
      {f.snippet && <mark className="check-snippet">{f.snippet}</mark>}
      <span className="check-why">
        <RichText text={f.why} />
      </span>
      {f.fix && (
        <span className="check-fix">
          Try: <RichText text={f.fix} />
        </span>
      )}
      {lesson && (
        <a className="check-lesson" href={href.topic(courses[0].id, lesson.id)}>
          Lesson: {lesson.title}
        </a>
      )}
    </li>
  );
}
