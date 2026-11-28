import { useState } from "react";
import type { HighlightScreen, NotesScreen, ReadScreen, SamplesScreen } from "../content/schema";
import { liftedPhrases } from "../lib/lifting";
import { RichText } from "./RichText";

/**
 * Reading-lesson pieces (IGCSE English): a full text to read, kept one tap away afterwards; a highlight task
 * on the whole text, marked by idea; example answers to judge like an examiner; and a check for phrases
 * lifted from the text. All marked on the device. Highlight and rating tasks are lesson activities: they
 * aren't recorded for Review.
 */

const paras = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

export function ReadCard({ screen }: { screen: ReadScreen }) {
  return (
    <section className="read-card" aria-label={`${screen.label}: ${screen.title}`}>
      {screen.intro && (
        <p className="msg">
          <RichText text={screen.intro} />
        </p>
      )}
      <div className="read-text">
        <p className="read-label">{screen.label}</p>
        <h2 className="read-title">{screen.title}</h2>
        {paras(screen.text).map((p, i) => (
          <p key={i}>
            <RichText text={p} />
          </p>
        ))}
      </div>
      {screen.task && (
        <p className="read-task">
          <RichText text={screen.task} />
        </p>
      )}
    </section>
  );
}

/** The lesson's text, one tap away while she works further down. */
export function TextDock({ screen }: { screen: ReadScreen }) {
  return (
    <details className="text-dock">
      <summary>
        {screen.label}: {screen.title}
      </summary>
      <div className="read-text">
        {paras(screen.text).map((p, i) => (
          <p key={i}>
            <RichText text={p} />
          </p>
        ))}
      </div>
      {screen.task && (
        <p className="read-task">
          <RichText text={screen.task} />
        </p>
      )}
    </details>
  );
}

export function Highlight({ screen, onDone }: { screen: HighlightScreen; onDone: () => void }) {
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState(false);
  const segs = screen.segments;
  const errors = screen.mode === "errors";
  const total = screen.ideas.length;
  const found = new Set(segs.flatMap((s, i) => (picked.has(i) && s.idea ? [s.idea] : [])));
  const wrong = segs.filter((s, i) => picked.has(i) && !s.idea).length;

  const toggle = (i: number) =>
    !checked &&
    setPicked((p) => {
      const n = new Set(p);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  const check = () => {
    setChecked(true);
    onDone();
  };

  // Paragraphs of segments.
  const blocks: number[][] = [];
  segs.forEach((s, i) => (s.para || !blocks.length ? blocks.push([i]) : blocks[blocks.length - 1].push(i)));

  const state = (i: number) => {
    const s = segs[i];
    if (!checked) return picked.has(i) ? "is-picked" : "";
    if (picked.has(i)) return s.idea ? (s.kind === "support" ? "is-support" : "is-found") : "is-wrong";
    return s.kind === "idea" && !found.has(s.idea!) ? "is-missed" : "";
  };

  return (
    <div className="question highlight">
      <p className="question-label">Highlight it</p>
      <p className="question-text">
        <RichText text={screen.prompt} />
      </p>
      <div className="hl-text">
        {blocks.map((b, k) => (
          <p key={k}>
            {b.map((i) => (
              <span key={i}>
                {/* A span, not a button, so sentences flow as one paragraph; it still works by keyboard. */}
                <span
                  role="button"
                  tabIndex={checked ? -1 : 0}
                  className={`hl-seg ${state(i)}`}
                  aria-pressed={picked.has(i)}
                  aria-disabled={checked}
                  onClick={() => toggle(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(i);
                    }
                  }}
                >
                  <RichText text={segs[i].text} />
                </span>{" "}
              </span>
            ))}
          </p>
        ))}
      </div>
      {!checked ? (
        <button className="btn" disabled={!picked.size} onClick={check}>
          Check my highlights
        </button>
      ) : (
        <div className="hl-results" role="status">
          <p className={`feedback ${found.size >= total - 1 && wrong <= 1 ? "good" : "bad"}`}>
            <strong>
              You found {found.size} of {total} {errors ? "mistakes" : "ideas"}
              {wrong
                ? errors
                  ? `, and picked ${wrong} correct ${wrong === 1 ? "sentence" : "sentences"}`
                  : `, with ${wrong} ${wrong === 1 ? "pick that doesn't" : "picks that don't"} answer the question`
                : ""}
              .
            </strong>
          </p>
          <ol className="hl-ideas">
            {screen.ideas.map((name, n) => (
              <li key={n} className={found.has(n + 1) ? "is-found" : "is-missed"}>
                {found.has(n + 1) ? "Found: " : "Missed: "}
                {name}
              </li>
            ))}
          </ol>
          <ul className="hl-notes">
            {segs.map((s, i) =>
              picked.has(i) && (s.kind !== "idea" || errors) ? (
                <li key={i} className={s.kind === "idea" ? "is-found" : s.idea ? "is-support" : "is-wrong"}>
                  <span className="hl-quote">"{s.text.length > 70 ? s.text.slice(0, 67) + "…" : s.text}"</span> <RichText text={s.note} />
                </li>
              ) : !picked.has(i) && s.kind === "idea" && !found.has(s.idea!) ? (
                <li key={i} className="is-missed">
                  <span className="hl-quote">"{s.text.length > 70 ? s.text.slice(0, 67) + "…" : s.text}"</span> <RichText text={s.note} />
                </li>
              ) : null,
            )}
          </ul>
          {errors ? (
            <p className="muted hl-key">
              <span className="hl-swatch is-found" /> a mistake you found <span className="hl-swatch is-wrong" /> a correct sentence{" "}
              <span className="hl-swatch is-missed" /> a mistake you missed
            </p>
          ) : (
          <p className="muted hl-key">
            <span className="hl-swatch is-found" /> relevant idea <span className="hl-swatch is-support" /> support for an idea (fine to
            spot, but it isn't a new idea) <span className="hl-swatch is-wrong" /> doesn't answer the question{" "}
            <span className="hl-swatch is-missed" /> missed
          </p>
          )}
        </div>
      )}
    </div>
  );
}

export function Samples({ screen, onDone }: { screen: SamplesScreen; onDone: () => void }) {
  const [rating, setRating] = useState<(number | undefined)[]>(screen.samples.map(() => undefined));
  const [revealed, setRevealed] = useState(false);
  const all = rating.every((r) => r !== undefined);
  const right = screen.samples.filter((s, i) => rating[i] === s.level).length;

  const reveal = () => {
    setRevealed(true);
    onDone();
  };

  return (
    <div className="question samples">
      <p className="question-label">Mark it like an examiner</p>
      <p className="question-text">
        <RichText text={screen.prompt} />
      </p>
      {screen.samples.map((s, i) => (
        <section key={s.name} className="sample-card">
          <p className="read-label">{s.name}</p>
          <div className="sample-text">
            <RichText text={s.text} />
          </div>
          <div className="seg" role="group" aria-label={`Your rating for ${s.name}`}>
            {screen.scale.map((lv, k) => (
              <button
                key={lv}
                aria-pressed={rating[i] === k}
                disabled={revealed}
                className={revealed && k === s.level ? "is-answer" : ""}
                onClick={() => setRating((r) => r.map((x, j) => (j === i ? k : x)))}
              >
                {lv}
              </button>
            ))}
          </div>
          {revealed && (
            <p className={`feedback ${rating[i] === s.level ? "good" : "bad"}`}>
              <strong>Examiner: {screen.scale[s.level]}.</strong> <RichText text={s.verdict} />
            </p>
          )}
        </section>
      ))}
      {!revealed && (
        <button className="btn" disabled={!all} onClick={reveal}>
          See the examiner's verdicts
        </button>
      )}
      {revealed && (
        <p className="muted" role="status">
          You matched the examiner on {right} of {screen.samples.length}.
        </p>
      )}
    </div>
  );
}

/** After an own-words answer is checked: the phrases it copies from the text, or a well done. */
export function LiftNote({ answer, source }: { answer: string; source: string }) {
  const lifted = liftedPhrases(answer, source);
  return lifted.length ? (
    <div className="lift-note is-lifted" role="status">
      <p>
        <strong>Copied from the text:</strong> {lifted.length === 1 ? "this phrase is" : "these phrases are"} word for word from it. Try
        saying {lifted.length === 1 ? "it" : "them"} your own way.
      </p>
      <ul>
        {lifted.map((p, i) => (
          <li key={i}>
            <mark>{p}</mark>
          </li>
        ))}
      </ul>
    </div>
  ) : (
    <p className="lift-note" role="status">
      <strong>No copied phrases found.</strong> Your wording is your own.
    </p>
  );
}

/** A second go after feedback: the first attempt stays visible; the new one is checked for copying and compared with the model. */
export function Redraft({ first, model, source, wordLimit }: { first: string; model: string[]; source?: string; wordLimit?: number }) {
  const [text, setText] = useState(first);
  const [done, setDone] = useState(false);
  const n = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <section className="redraft">
      <p className="question-label">Redraft it</p>
      <p className="question-text">Improve your answer using the feedback: add what you missed, cut what doesn't answer the question, and reword anything copied.</p>
      <textarea className="answer-box" rows={6} value={text} onChange={(e) => setText(e.target.value)} disabled={done} aria-label="Your redraft" />
      {wordLimit && (
        <p className={`word-count${n > wordLimit ? " is-over" : ""}`} aria-live="polite">
          {n} / {wordLimit} words
        </p>
      )}
      {!done ? (
        <button className="btn" disabled={!text.trim() || text.trim() === first.trim()} onClick={() => setDone(true)}>
          Compare
        </button>
      ) : (
        <>
          {source && <LiftNote answer={text} source={source} />}
          <div className="redraft-compare">
            <div>
              <p className="read-label">First attempt</p>
              <p className="redraft-text">{first}</p>
            </div>
            <div>
              <p className="read-label">Redraft</p>
              <p className="redraft-text">{text}</p>
            </div>
            <div>
              <p className="read-label">Model</p>
              <ul className="buddy-points plain">
                {model.map((m, i) => (
                  <li key={i}>
                    <RichText text={m} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

/** A lesson's notes as one page: sections of paragraphs and "- " bullets; example, tip and mistake boxes. */
export function NotesView({ screen }: { screen: NotesScreen }) {
  return (
    <article className="notes-page">
      {screen.sections.map((sec, i) => (
        <section key={i} className={`notes-sec${sec.tone ? ` is-${sec.tone}` : ""}`}>
          <h2>{sec.heading}</h2>
          {blocks(sec.text).map((b, k) =>
            typeof b !== "string" ? (
              b.ordered ? (
                <ol key={k}>
                  {b.items.map((li, j) => (
                    <li key={j}>
                      <RichText text={li} />
                    </li>
                  ))}
                </ol>
              ) : (
                <ul key={k}>
                  {b.items.map((li, j) => (
                    <li key={j}>
                      <RichText text={li} />
                    </li>
                  ))}
                </ul>
              )
            ) : b.startsWith("|") ? (
              <div key={k} className="notes-table">
                <RichText text={b} />
              </div>
            ) : (
              <p key={k}>
                <RichText text={b} />
              </p>
            ),
          )}
          {sec.ladders?.map((l) => <Ladder key={l.name} name={l.name} steps={l.steps} scale={l.key} />)}
        </section>
      ))}
    </article>
  );
}

/** A word ladder: one row per word, mild at the top, the bar growing longer and darker as the word gets stronger. */
function Ladder({ name, steps, scale = "mild → strong" }: { name: string; steps: string[]; scale?: string }) {
  const last = Math.max(1, steps.length - 1);
  return (
    <figure className="ladder">
      <figcaption>
        <span className="ladder-name">{name}</span>
        <span className="ladder-key" aria-hidden="true">
          {scale}
        </span>
      </figcaption>
      <ol aria-label={`${name}, ${scale.replace("→", "to")}`}>
        {steps.map((w, i) => (
          <li key={w}>
            <span className="ladder-track" aria-hidden="true">
              <span className="ladder-bar" style={{ width: `${22 + (78 * i) / last}%`, opacity: 0.35 + (0.65 * i) / last }} />
            </span>
            <span className="ladder-word">{w}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

type List = { ordered: boolean; items: string[] };
/** Paragraphs, with runs of "- " lines grouped into lists and "1. " lines into numbered lists. */
function blocks(text: string): (string | List)[] {
  const out: (string | List)[] = [];
  for (const line of text.split("\n").map((l) => l.trim()).filter(Boolean)) {
    const m = /^(- |\d+\. )/.exec(line);
    if (m) {
      const ordered = m[1] !== "- ";
      const last = out[out.length - 1];
      if (typeof last !== "string" && last?.ordered === ordered) last.items.push(line.slice(m[1].length));
      else out.push({ ordered, items: [line.slice(m[1].length)] });
    } else if (line.startsWith("|") && typeof out[out.length - 1] === "string" && (out[out.length - 1] as string).startsWith("|")) {
      // Table rows stay together, so RichText draws one table.
      out[out.length - 1] += "\n" + line;
    } else out.push(line);
  }
  return out;
}
