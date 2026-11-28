import { useEffect, useRef, useState } from "react";
import {
  COMPARE_CHECKS,
  LISTEN_SETS,
  ROUND,
  SHADOW_SETS,
  type ListenSet,
  type ShadowSet,
  type SoundPair,
  type StressWord,
} from "../courses/english-usage/sounds";
import { MISSION_LEVELS } from "../courses/english-usage/missions";
import { courses } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import { saveShadow, saveSounds } from "../lib/storage";
import { canSpeak, stopSpeaking, useAccents, voicesFor } from "./Speech";
import { todayPlan } from "./Today";

/**
 * Clear speech (#/sounds; content in src/courses/english-usage/sounds.ts). Listening sets: the browser says one item
 * of a pair (or a word, for stress) in a different voice each time and the learner picks what they heard; best scores
 * in `Progress.sounds`. Speak-along sets: listen, speak along with the model, record yourself, then play the model and
 * the recording one after the other and check against a list; finished sets in `Progress.shadow`. Recordings stay in
 * the page and are never saved or sent. Pronunciation is never judged by speech recognition (it guesses from context).
 */

const courseId = courses[0].id;

const shuffle = <T,>(xs: T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** English voices for listening sets: British, American and Australian first (so every pair is kept apart), else any. */
function listeningVoices(accents: string[]): SpeechSynthesisVoice[] {
  const main = accents.filter((a) => a !== "en-IN").flatMap((a) => voicesFor(a));
  if (main.length) return main;
  return canSpeak() ? window.speechSynthesis.getVoices().filter((v) => v.lang.replace("_", "-").startsWith("en")) : [];
}

function speakWith(text: string, voice: SpeechSynthesisVoice | undefined, rate: number, onEnd?: () => void) {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\*/g, ""));
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang.replace("_", "-");
  } else u.lang = "en-GB";
  u.rate = rate;
  if (onEnd) u.onend = () => onEnd();
  synth.speak(u);
}

/** Stressed words (in *stars*) in bold. */
function Stressed({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, k) =>
        part.startsWith("*") && part.endsWith("*") && part.length > 2 ? <strong key={k}>{part.slice(1, -1)}</strong> : <span key={k}>{part}</span>,
      )}
    </>
  );
}

export function SoundsPage({ id }: { id?: string }) {
  const ls = id ? LISTEN_SETS.find((s) => s.id === id) : undefined;
  if (ls) return <ListenRound key={ls.id} set={ls} />;
  const sh = id ? SHADOW_SETS.find((s) => s.id === id) : undefined;
  if (sh) return <ShadowRun key={sh.id} set={sh} />;
  return <SoundsList />;
}

function SoundsList() {
  const p = useProgress();
  const level = todayPlan(p, courseId).level;
  return (
    <main className="narrow missions-page">
      <a className="back" href={href.today}>
        Today's plan
      </a>
      <h1 className="page-title">Clear speech</h1>
      <p className="muted">
        The goal is speech that people understand easily, anywhere, not a British or American accent. Indian English is a
        fine accent to have. What matters most is word stress and rhythm, then a few sounds that change meaning.
      </p>

      <section aria-labelledby="snd-hear">
        <h2 id="snd-hear" className="section-title">
          Hear the difference
        </h2>
        <p className="muted">
          You can only say a difference clearly once you can hear it. Each round has {ROUND} questions in different
          voices, about three minutes. Start with word stress.
        </p>
        <ul className="lib-list">
          {LISTEN_SETS.map((s) => {
            const best = p.sounds?.[s.id];
            return (
              <li key={s.id}>
                <a className="lib-card" href={href.sounds(s.id)}>
                  <span className="lib-title">{s.title}</span>
                  <span className="lib-meta">
                    {s.kind === "stress" ? "Tap the strong syllable" : "Pick the word you heard"}
                    {best ? ` · best: ${best.best} of ${best.total}` : ""}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="snd-along">
        <h2 id="snd-along" className="section-title">
          Speak along
        </h2>
        <p className="muted">
          Listen to a sentence, speak along with it to copy the rhythm, then record yourself and compare. Your recording
          stays on this page: it is never saved or sent. Headphones help.
        </p>
        {MISSION_LEVELS.map((lv) => (
          <ul className="lib-list" key={lv}>
            {SHADOW_SETS.filter((s) => s.level === lv).map((s) => (
              <li key={s.id}>
                <a className="lib-card" href={href.sounds(s.id)}>
                  <span className="lib-title">
                    {p.shadow?.[s.id] ? "✓ " : ""}
                    {s.title}
                  </span>
                  <span className="lib-meta">
                    {lv}
                    {lv === level ? " (your level)" : ""} · {s.lines.length} sentences
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </section>
    </main>
  );
}

/* ---------- Listening rounds ---------- */

type Item = { kind: "pair"; pair: SoundPair; target: 0 | 1 } | { kind: "stress"; word: StressWord };

function makeItems(set: ListenSet): Item[] {
  if (set.kind === "stress") return shuffle(set.words).slice(0, ROUND).map((word) => ({ kind: "stress", word }));
  return shuffle(set.pairs)
    .slice(0, ROUND)
    .map((pair) => ({ kind: "pair", pair, target: Math.random() < 0.5 ? 0 : 1 }));
}

const stressed = (w: StressWord) => w.syllables.map((s, k) => (k === w.stress ? s.toUpperCase() : s)).join("·");

function ListenRound({ set }: { set: ListenSet }) {
  const accents = useAccents();
  const [items, setItems] = useState<Item[]>(() => makeItems(set));
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"intro" | "q" | "done">("intro");
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const voices = listeningVoices(accents);
  const order = useRef<number[]>([]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const item = items[i];
  const voice = voices.length ? voices[(order.current[i] ?? i) % voices.length] : undefined;
  const textOf = (it: Item) => (it.kind === "stress" ? it.word.word : it.target === 0 ? it.pair.a : it.pair.b);
  const play = (rate = 0.9) => {
    if (item) speakWith(textOf(item), voice, rate);
  };

  // Say each new question as it appears.
  useEffect(() => {
    if (phase === "q" && picked === null) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, phase]);

  const start = () => {
    order.current = shuffle(items.map((_, k) => k));
    setI(0);
    setScore(0);
    setPicked(null);
    setPhase("q");
  };

  const answer = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    const right = item.kind === "stress" ? k === item.word.stress : k === item.target;
    if (right) setScore((s) => s + 1);
  };

  const next = () => {
    stopSpeaking();
    if (i + 1 < items.length) {
      setI(i + 1);
      setPicked(null);
    } else {
      saveSounds(set.id, score, items.length);
      setPhase("done");
    }
  };

  const again = () => {
    setItems(makeItems(set));
    setPhase("intro");
  };

  const noVoice = accents.length === 0 && voices.length === 0;
  const right = picked !== null && item && (item.kind === "stress" ? picked === item.word.stress : picked === item.target);

  return (
    <main className="narrow drill-page">
      <a className="back" href={href.sounds()}>
        Clear speech
      </a>
      <p className="eyebrow">Hear the difference</p>
      <h1 className="page-title">{set.title}</h1>

      {phase === "intro" && (
        <>
          <p>{set.intro}</p>
          {noVoice && (
            <p className="muted say-note">
              This needs a device that can speak English. Most phones and computers can; if nothing plays, try Chrome or
              Edge.
            </p>
          )}
          <button type="button" className="btn btn-big" onClick={start}>
            Start
          </button>
        </>
      )}

      {phase === "q" && item && (
        <div className="drill-live" aria-live="polite">
          <p className="drill-count">
            Question {i + 1} of {items.length}
          </p>
          <div className="row">
            <button type="button" className="btn btn-quiet" onClick={() => play()}>
              Play again
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => play(0.6)}>
              Slower
            </button>
          </div>
          <p className="read-label">{item.kind === "stress" ? "Which syllable is strong?" : "Which did you hear?"}</p>
          <div className={item.kind === "stress" ? "snd-syllables" : "snd-options"}>
            {(item.kind === "stress" ? item.word.syllables : [item.pair.a, item.pair.b]).map((o, k) => {
              const correct = item.kind === "stress" ? k === item.word.stress : k === item.target;
              const cls = picked === null ? "" : correct ? " is-right" : picked === k ? " is-wrong" : "";
              return (
                <button key={k} type="button" className={`snd-option${cls}`} onClick={() => answer(k)} disabled={picked !== null} aria-pressed={picked === k}>
                  {o}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="snd-feedback">
              <p className={right ? "drill-ok" : "drill-slow"} role="status">
                {right ? "Right." : "Not quite."}{" "}
                {item.kind === "stress" ? (
                  <>
                    It's <strong>{stressed(item.word)}</strong>.
                  </>
                ) : (
                  <>
                    You heard <strong>{textOf(item)}</strong>.
                  </>
                )}
              </p>
              {item.kind === "pair" && (
                <ul className="snd-compare">
                  {[
                    { t: item.pair.a, m: item.pair.aMeans },
                    { t: item.pair.b, m: item.pair.bMeans },
                  ].map((x) => (
                    <li key={x.t}>
                      <button type="button" className="btn-text" onClick={() => speakWith(x.t, voice, 0.85)}>
                        Hear “{x.t}”
                      </button>
                      {x.m && <span className="muted"> {x.m}</span>}
                    </li>
                  ))}
                </ul>
              )}
              <button type="button" className="btn btn-big" onClick={next}>
                {i + 1 < items.length ? "Next" : "See my score"}
              </button>
            </div>
          )}
        </div>
      )}

      {phase === "done" && (
        <section className="drill-summary" aria-live="polite">
          <p className="drill-big">
            {score} of {items.length}
          </p>
          <p className="muted">
            {score >= items.length - 1
              ? "Your ear is good at this. Now work on saying it."
              : "Do this set again over the next few days: hearing improves with practice."}
          </p>
          <p>
            <strong>Saying it:</strong> {set.tip}
          </p>
          <div className="row">
            <button type="button" className="btn" onClick={again}>
              Try again
            </button>
            <a className="btn btn-quiet" href={href.sounds()}>
              Other sets
            </a>
          </div>
        </section>
      )}
    </main>
  );
}

/* ---------- Speak along (shadowing) with record and compare ---------- */

const canRecord = () => typeof window !== "undefined" && "MediaRecorder" in window && !!navigator.mediaDevices?.getUserMedia;
const MAX_RECORD = 15;

function ShadowRun({ set }: { set: ShadowSet }) {
  const p = useProgress();
  const accents = useAccents();
  const accent = p.accent && accents.includes(p.accent) ? p.accent : (accents.find((a) => a !== "en-IN") ?? accents[0] ?? "en-GB");
  const voice = voicesFor(accent)[0];
  const [i, setI] = useState(0);
  const [along, setAlong] = useState(0);
  const [audio, setAudio] = useState<string | null>(null);
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticks, setTicks] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [hasRec, setHasRec] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const stopTimer = useRef<number>();
  const player = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setHasRec(canRecord());
  }, []);
  useEffect(() => {
    return () => {
      if (audio) URL.revokeObjectURL(audio);
    };
  }, [audio]);
  useEffect(() => {
    return () => {
      window.clearTimeout(stopTimer.current);
      if (recorder.current?.state === "recording") recorder.current.stop();
      stream.current?.getTracks().forEach((t) => t.stop());
      stopSpeaking();
    };
  }, []);

  const line = set.lines[i];

  const stopRecording = () => {
    window.clearTimeout(stopTimer.current);
    if (recorder.current?.state === "recording") recorder.current.stop();
    setRecording(false);
  };

  const record = async () => {
    stopSpeaking();
    setError(null);
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const mr = new MediaRecorder(stream.current);
      mr.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      mr.onstop = () => {
        setAudio(URL.createObjectURL(new Blob(chunks, { type: mr.mimeType })));
        stream.current?.getTracks().forEach((t) => t.stop());
      };
      recorder.current = mr;
      mr.start();
      setRecording(true);
      stopTimer.current = window.setTimeout(stopRecording, MAX_RECORD * 1000);
    } catch {
      setError("Couldn't start recording. Allow the microphone, or say the sentence aloud and compare by ear.");
    }
  };

  const compare = () => {
    speakWith(line.text, voice, 0.95, () => {
      window.setTimeout(() => {
        void player.current?.play();
      }, 400);
    });
  };

  const next = () => {
    stopSpeaking();
    stopRecording();
    setAudio(null);
    setTicks([]);
    setAlong(0);
    if (i + 1 < set.lines.length) setI(i + 1);
    else {
      saveShadow(set.id);
      setDone(true);
    }
  };

  if (done)
    return (
      <main className="narrow drill-page">
        <a className="back" href={href.sounds()}>
          Clear speech
        </a>
        <h1 className="page-title">{set.title}: done</h1>
        <section className="drill-summary">
          <p>
            Well done. Speaking along works best in short, regular sessions: do one set a day for a week, then try the same
            with a short news clip or a talk you like (see <a href={href.more}>Where to find more</a>).
          </p>
          <div className="row">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setI(0);
                setDone(false);
              }}
            >
              Do it again
            </button>
            <a className="btn btn-quiet" href={href.sounds()}>
              Other sets
            </a>
          </div>
        </section>
      </main>
    );

  return (
    <main className="narrow drill-page">
      <a className="back" href={href.sounds()}>
        Clear speech
      </a>
      <p className="eyebrow">Speak along · {set.level}</p>
      <h1 className="page-title">{set.title}</h1>
      <p className="muted">{set.intro} Words in bold are the strong ones.</p>
      <p className="drill-count">
        Sentence {i + 1} of {set.lines.length}
      </p>

      <div className="drill-live">
        <p className="drill-q snd-line">
          <Stressed text={line.text} />
        </p>
        {line.tip && <p className="muted">{line.tip}</p>}

        <p className="read-label">1. Listen</p>
        <div className="row">
          <button type="button" className="btn btn-quiet" onClick={() => speakWith(line.text, voice, 0.95)}>
            Listen
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => speakWith(line.text, voice, 0.7)}>
            Slower
          </button>
        </div>

        <p className="read-label">2. Speak along</p>
        <p className="muted">Play it and speak at the same time, quietly at first. Match the rhythm, not just the words. Three times is good.</p>
        <div className="row">
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => {
              speakWith(line.text, voice, 0.9);
              setAlong((n) => n + 1);
            }}
          >
            Play and speak along
          </button>
          {along > 0 && <span className="muted">{along} {along === 1 ? "time" : "times"}</span>}
        </div>

        <p className="read-label">3. Say it on your own{hasRec ? " and compare" : ""}</p>
        {hasRec ? (
          <>
            <div className="row">
              <button type="button" className="listen-btn is-mic" onClick={recording ? stopRecording : record} aria-pressed={recording}>
                {recording ? "Recording… tap to stop" : audio ? "Record again" : "Record myself"}
              </button>
              {audio && !recording && (
                <button type="button" className="btn btn-quiet" onClick={compare}>
                  Model, then me
                </button>
              )}
            </div>
            {audio && <audio ref={player} controls src={audio} />}
          </>
        ) : (
          <p className="muted">Recording needs a newer browser. Say the sentence aloud, then listen to the model again and compare by ear.</p>
        )}
        {error && (
          <p className="say-result" role="status">
            {error}
          </p>
        )}

        {(audio || !hasRec) && (
          <fieldset className="snd-checks">
            <legend>Compare: tick what was true</legend>
            {COMPARE_CHECKS.map((c, k) => (
              <label key={c}>
                <input
                  type="checkbox"
                  checked={ticks.includes(k)}
                  onChange={() => setTicks((t) => (t.includes(k) ? t.filter((x) => x !== k) : [...t, k]))}
                />{" "}
                {c}
              </label>
            ))}
          </fieldset>
        )}

        <button type="button" className="btn btn-big" onClick={next}>
          {i + 1 < set.lines.length ? "Next sentence" : "Finish"}
        </button>
      </div>
    </main>
  );
}
