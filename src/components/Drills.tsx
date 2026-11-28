import { useEffect, useRef, useState } from "react";
import { DRILL_SECONDS, DRILLS, type DrillSet } from "../courses/english-usage/drills";
import { MISSION_LEVELS } from "../courses/english-usage/missions";
import { courses } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import { saveDrill } from "../lib/storage";
import { canSpeak, speakLines, stopSpeaking, useAccents } from "./Speech";
import { todayPlan } from "./Today";

/**
 * Quick-response drills (#/drills; content in src/courses/english-usage/drills.ts). The browser asks a question
 * aloud; the learner answers at once. With speech recognition (Chrome, Edge) the drill measures how soon they start
 * speaking and shows what it heard; without it, a countdown runs and the learner says whether they started in time.
 * Any sensible answer counts: the drill trains speed, not exact words. Best scores in `Progress.drills`.
 */

type Rec = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
const RecCtor = (): (new () => Rec) | undefined => {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

const courseId = courses[0].id;

export function DrillsPage({ id }: { id?: string }) {
  const set = id ? DRILLS.find((d) => d.id === id) : undefined;
  return set ? <DrillRound key={set.id} set={set} /> : <DrillList />;
}

function DrillList() {
  const p = useProgress();
  const level = todayPlan(p, courseId).level;
  return (
    <main className="narrow missions-page">
      <a className="back" href={href.today}>
        Today's plan
      </a>
      <h1 className="page-title">Quick drills</h1>
      <p className="muted">
        Real conversation doesn't wait. In each drill, a voice asks a question and you answer straight away, out loud.
        Any sensible answer is fine: the goal is to start speaking quickly. Ten questions, about three minutes.
      </p>
      {MISSION_LEVELS.map((lv) => (
        <section key={lv} aria-labelledby={`dr-${lv}`}>
          <h2 id={`dr-${lv}`} className="section-title">
            {lv} {lv === level && <span className="lib-note">Your level</span>}
          </h2>
          <ul className="lib-list">
            {DRILLS.filter((d) => d.level === lv).map((d) => {
              const best = p.drills?.[d.id];
              return (
                <li key={d.id}>
                  <a className="lib-card" href={href.drills(d.id)}>
                    <span className="lib-title">{d.title}</span>
                    <span className="lib-meta">
                      {d.prompts.length} questions · {DRILL_SECONDS[d.level]} seconds each
                      {best ? ` · best: ${best.best} of ${best.total} in time` : ""}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}

interface Result {
  heard?: string;
  /** Seconds from the end of the question to the first words heard. */
  latency?: number;
  inTime: boolean;
}

type Phase = "ready" | "asking" | "listening" | "self" | "shown" | "summary";

function DrillRound({ set }: { set: DrillSet }) {
  const p = useProgress();
  const accents = useAccents();
  const accent = p.accent && accents.includes(p.accent) ? p.accent : (accents[0] ?? "en-GB");
  const limit = DRILL_SECONDS[set.level];
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [left, setLeft] = useState(limit);
  const [heard, setHeard] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [hasRec, setHasRec] = useState(false);
  const rec = useRef<Rec | null>(null);
  const t0 = useRef(0);
  const first = useRef<number | null>(null);
  const timers = useRef<number[]>([]);
  const finished = useRef(false);

  useEffect(() => setHasRec(!!RecCtor()), []);
  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(
    () => () => {
      clearTimers();
      rec.current?.stop();
      stopSpeaking();
    },
    [],
  );

  const prompt = set.prompts[i];

  const finish = (r: Result) => {
    if (finished.current) return;
    finished.current = true;
    clearTimers();
    rec.current?.stop();
    setResults((rs) => [...rs, r]);
    setPhase("shown");
  };

  const listen = () => {
    t0.current = performance.now();
    first.current = null;
    finished.current = false;
    setLeft(limit);
    setHeard("");
    setPhase("listening");
    // Countdown display.
    for (let s = 1; s <= limit; s++) timers.current.push(window.setTimeout(() => setLeft(limit - s), s * 1000));
    const R = RecCtor();
    if (!R) {
      timers.current.push(window.setTimeout(() => setPhase("self"), limit * 1000));
      return;
    }
    const r = new R();
    r.lang = "en-IN";
    r.continuous = false;
    r.interimResults = true;
    let text = "";
    r.onresult = (e) => {
      if (first.current === null) first.current = (performance.now() - t0.current) / 1000;
      let now = "";
      for (let k = 0; k < e.results.length; k++) now += e.results[k][0].transcript;
      text = now;
      setHeard(now);
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed") setError("Allow the microphone to use the drills.");
    };
    r.onend = () => {
      const lat = first.current;
      finish({ heard: text || undefined, latency: lat ?? undefined, inTime: lat !== null && lat <= limit });
    };
    rec.current = r;
    try {
      r.start();
    } catch {
      /* already started */
    }
    // Stop listening a few seconds after the limit if they're still silent or still talking.
    timers.current.push(window.setTimeout(() => r.stop(), (limit + 6) * 1000));
  };

  const ask = () => {
    setError(null);
    setPhase("asking");
    // Start listening once the question has been read; if the device has no English voice (or never reports the end
    // of speech), start anyway after a sensible time, with the question shown on screen.
    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      listen();
    };
    if (canSpeak() && window.speechSynthesis.getVoices().some((v) => v.lang.replace("_", "-").startsWith("en"))) {
      speakLines([prompt.say], accent, 0.95, go);
      timers.current.push(window.setTimeout(go, 2500 + prompt.say.split(/\s+/).length * 450));
    } else go();
  };

  const next = () => {
    if (i + 1 < set.prompts.length) {
      setI(i + 1);
      setPhase("ready");
    } else {
      const score = [...results].filter((r) => r.inTime).length;
      saveDrill(set.id, score, set.prompts.length);
      setPhase("summary");
    }
  };

  // Start the next question automatically once the learner is in the flow.
  useEffect(() => {
    if (phase === "ready" && i > 0) ask();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, phase]);

  const last = results[results.length - 1];
  const inTime = results.filter((r) => r.inTime).length;
  const lats = results.map((r) => r.latency).filter((x): x is number => x !== undefined);
  const avg = lats.length ? (lats.reduce((a, b) => a + b, 0) / lats.length).toFixed(1) : null;

  return (
    <main className="narrow drill-page">
      <a className="back" href={href.drills()}>
        Quick drills
      </a>
      <p className="eyebrow">
        Quick drill · {set.level} · {limit} seconds to start answering
      </p>
      <h1 className="page-title">{set.title}</h1>

      {phase === "summary" ? (
        <section className="drill-summary" aria-live="polite">
          <p className="drill-big">
            {inTime} of {set.prompts.length} answered in time
          </p>
          {avg && <p>On average, you started speaking after {avg} seconds.</p>}
          <p className="muted">
            {inTime === set.prompts.length
              ? "Excellent. Try a harder set, or do this one again tomorrow to keep it quick."
              : "Do it again tomorrow: answers get faster each time you practise them."}
          </p>
          <div className="row">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setI(0);
                setResults([]);
                setPhase("ready");
              }}
            >
              Try again
            </button>
            <a className="btn btn-quiet" href={href.drills()}>
              Other drills
            </a>
          </div>
        </section>
      ) : (
        <>
          <p className="muted">{set.intro}</p>
          {!hasRec && (
            <p className="muted say-note">
              Speech checking needs Chrome or Edge. You can still do the drill: answer aloud before the countdown ends,
              then say whether you made it.
            </p>
          )}
          <p className="drill-count">
            Question {i + 1} of {set.prompts.length}
          </p>

          {phase === "ready" && (
            <button type="button" className="btn btn-big" onClick={ask}>
              {i === 0 ? "Start: ask me the first question" : "Next question"}
            </button>
          )}

          {(phase === "asking" || phase === "listening" || phase === "self") && (
            <div className="drill-live" aria-live="polite">
              <p className="drill-q">{phase === "asking" ? "Listen…" : prompt.say}</p>
              {phase === "listening" && (
                <>
                  <p className={`drill-clock${left <= 1 ? " is-over" : ""}`}>{left > 0 ? left : "Go!"}</p>
                  <p className="muted">{hasRec ? heard || "Answer now, out loud." : "Answer now, out loud."}</p>
                </>
              )}
              {phase === "self" && (
                <div className="row">
                  <button type="button" className="btn" onClick={() => finish({ inTime: true })}>
                    I answered in time
                  </button>
                  <button type="button" className="btn btn-quiet" onClick={() => finish({ inTime: false })}>
                    I needed longer
                  </button>
                </div>
              )}
            </div>
          )}

          {phase === "shown" && last && (
            <div className="drill-result" aria-live="polite">
              <p className="drill-q">{prompt.say}</p>
              <p className={last.inTime ? "drill-ok" : "drill-slow"}>
                {last.inTime
                  ? `In time${last.latency !== undefined ? `: you started after ${last.latency.toFixed(1)} seconds` : ""}.`
                  : last.latency !== undefined
                    ? `A bit slow: you started after ${last.latency.toFixed(1)} seconds.`
                    : hasRec
                      ? "No answer heard. Next time, say anything at all: even a short answer counts."
                      : "Next time, try to start sooner: a short answer is fine."}
              </p>
              {last.heard && <p className="muted">Heard: “{last.heard}”</p>}
              <p className="drill-models">
                <span className="read-label">You could say</span>
                {prompt.models.map((m) => (
                  <span key={m} className="drill-model">
                    {m}
                  </span>
                ))}
              </p>
              <button type="button" className="btn btn-big" onClick={next}>
                {i + 1 < set.prompts.length ? "Next question" : "See my score"}
              </button>
            </div>
          )}
          {error && (
            <p className="say-result" role="status">
              {error}
            </p>
          )}
        </>
      )}
    </main>
  );
}
