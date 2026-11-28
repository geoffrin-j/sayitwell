import { useEffect, useRef, useState } from "react";
import { findTopic } from "../content";
import { MISSION_LEVELS } from "../courses/english-usage/missions";
import { ROLEPLAYS, type RoleChoice, type RoleNode, type RolePlay } from "../courses/english-usage/roleplays";
import { courses } from "../courses/registry";
import { href, useProgress } from "../lib/hooks";
import { isOpenNow } from "../lib/locks";
import { saveRoleEnding } from "../lib/storage";
import { RichText } from "./RichText";
import { canSpeak, speakLines, splitSpeaker, stopSpeaking, useAccents } from "./Speech";
import { todayPlan } from "./Today";

/**
 * Branching role-plays (#/roleplays; content in src/courses/english-usage/roleplays.ts). The other person speaks
 * (browser voices, one per speaker); the learner picks a reply, sees how it comes across, then says a good reply aloud
 * (the chosen one, or the better one if theirs was poor, so nobody practises a mistake); the scene follows their
 * choice. Endings reached are saved in `Progress.roleplays`.
 */

type Rec = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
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
const wordsOf = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9' ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const courseId = courses[0].id;

export function RolePlaysPage({ id }: { id?: string }) {
  const rp = id ? ROLEPLAYS.find((r) => r.id === id) : undefined;
  return rp ? <Scene key={rp.id} rp={rp} /> : <SceneList />;
}

function SceneList() {
  const p = useProgress();
  const level = todayPlan(p, courseId).level;
  return (
    <main className="narrow missions-page">
      <a className="back" href={href.today}>
        Today's plan
      </a>
      <h1 className="page-title">Role-plays</h1>
      <p className="muted">
        Short conversations where you choose what to say. The other person hears your choice and reacts, so polite,
        clear replies go better. Say each reply out loud. Try a scene again to find a different ending.
      </p>
      {MISSION_LEVELS.map((lv) => (
        <section key={lv} aria-labelledby={`rp-${lv}`}>
          <h2 id={`rp-${lv}`} className="section-title">
            {lv} {lv === level && <span className="lib-note">Your level</span>}
          </h2>
          <ul className="lib-list">
            {ROLEPLAYS.filter((r) => r.level === lv).map((r) => {
              const ends = r.nodes.filter((n) => n.end);
              const got = p.roleplays?.[r.id] ?? [];
              return (
                <li key={r.id}>
                  <a className="lib-card" href={href.roleplays(r.id)}>
                    <span className="lib-title">{r.title}</span>
                    <span className="lib-meta">
                      {r.setup}
                      {got.length > 0 ? ` · endings found: ${got.length} of ${ends.length}` : ""}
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

interface Turn {
  who: "them" | "you";
  text: string;
  tone?: RoleChoice["tone"];
}

type Phase = "start" | "speaking" | "choose" | "say" | "end";

function Scene({ rp }: { rp: RolePlay }) {
  const p = useProgress();
  const accents = useAccents();
  const accent = p.accent && accents.includes(p.accent) ? p.accent : (accents[0] ?? "en-GB");
  const node = (id: string) => rp.nodes.find((n) => n.id === id)!;
  const [current, setCurrent] = useState<RoleNode>(node("start"));
  const [turns, setTurns] = useState<Turn[]>([]);
  const [phase, setPhase] = useState<Phase>("start");
  const [picked, setPicked] = useState<RoleChoice | null>(null);
  const [heard, setHeard] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [hasRec, setHasRec] = useState(false);
  const rec = useRef<Rec | null>(null);
  const timer = useRef<number>();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHasRec(!!RecCtor());
  }, []);
  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      rec.current?.stop();
      stopSpeaking();
    },
    [],
  );
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [turns.length, phase]);

  /** The other person speaks; then the learner chooses (or the scene ends). */
  const play = (n: RoleNode) => {
    setCurrent(n);
    setTurns((t) => [...t, ...n.lines.map((l) => ({ who: "them" as const, text: l }))]);
    setPhase("speaking");
    let done = false;
    const after = () => {
      if (done) return;
      done = true;
      window.clearTimeout(timer.current);
      if (n.end) {
        saveRoleEnding(rp.id, n.id);
        setPhase("end");
      } else setPhase("choose");
    };
    const english = canSpeak() && window.speechSynthesis.getVoices().some((v) => v.lang.replace("_", "-").startsWith("en"));
    if (english) {
      speakLines(n.lines, accent, 0.95, after);
      const words = n.lines.join(" ").split(/\s+/).length;
      timer.current = window.setTimeout(after, 2500 + words * 450);
    } else after();
  };

  /** The reply to say aloud: the chosen one, or the best one at this point if the choice was poor. */
  const toSay = (c: RoleChoice) => (c.tone === "poor" ? (current.choices!.find((x) => x.tone === "good") ?? c) : c);

  const choose = (c: RoleChoice) => {
    stopSpeaking();
    setPicked(c);
    setHeard(null);
    setTurns((t) => [...t, { who: "you", text: c.say, tone: c.tone }]);
    setPhase("say");
  };

  const listen = () => {
    const R = RecCtor();
    if (!R) return;
    const r = new R();
    r.lang = "en-IN";
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e) => setHeard(e.results[0][0].transcript);
    r.onerror = () => setHeard("");
    r.onend = () => setListening(false);
    rec.current = r;
    setListening(true);
    setHeard(null);
    r.start();
  };

  const goOn = () => {
    rec.current?.stop();
    if (picked) play(node(picked.next));
    setPicked(null);
  };

  const restart = () => {
    stopSpeaking();
    setTurns([]);
    setPicked(null);
    setHeard(null);
    setPhase("start");
    setCurrent(node("start"));
  };

  const lesson = rp.lesson ? findTopic(courseId, rp.lesson) : undefined;
  const say = picked ? toSay(picked) : null;
  const target = say ? wordsOf(say.say) : [];
  const got = new Set(heard ? wordsOf(heard) : []);
  const matched = target.filter((w) => got.has(w)).length;
  const wellSaid = heard !== null && target.length > 0 && matched / target.length >= 0.7;

  return (
    <main className="narrow roleplay-page">
      <a className="back" href={href.roleplays()}>
        Role-plays
      </a>
      <p className="eyebrow">Role-play · {rp.level}</p>
      <h1 className="page-title">{rp.title}</h1>
      <p className="muted">{rp.setup}</p>

      <div className="rp-chat" aria-live="polite">
        {turns.map((t, k) => {
          const { speaker, text } = t.who === "them" ? splitSpeaker(t.text) : { speaker: "You", text: t.text };
          return (
            <div key={k} className={`rp-bubble is-${t.who}${t.tone ? ` tone-${t.tone}` : ""}`}>
              <span className="rp-who">{speaker}</span>
              <span>{text}</span>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {phase === "start" && (
        <button type="button" className="btn btn-big" onClick={() => play(node("start"))}>
          Start the conversation
        </button>
      )}
      {phase === "speaking" && <p className="muted">Listen…</p>}

      {phase === "choose" && current.choices && (
        <div className="rp-choices">
          <p className="read-label">What do you say?</p>
          {current.choices.map((c) => (
            <button key={c.say} type="button" className="rp-choice" onClick={() => choose(c)}>
              {c.say}
            </button>
          ))}
        </div>
      )}

      {phase === "say" && picked && say && (
        <div className="rp-say">
          <p className={`rp-note tone-${picked.tone}`}>
            <strong>{picked.tone === "good" ? "Good choice." : picked.tone === "ok" ? "That works." : "That could go badly."}</strong> <RichText text={picked.note} />
          </p>
          <p className="read-label">{picked.tone === "poor" ? "Now say a better reply aloud" : "Now say it aloud"}</p>
          <p className="rp-target">{say.say}</p>
          {hasRec ? (
            <div className="row">
              <button type="button" className="listen-btn is-mic" onClick={listening ? () => rec.current?.stop() : listen} aria-pressed={listening}>
                {listening ? "Listening… tap to stop" : "Say it"}
              </button>
            </div>
          ) : (
            <p className="muted">Say it aloud, then continue.</p>
          )}
          {heard !== null && (
            <p className={`say-result ${wellSaid ? "is-good" : ""}`} role="status">
              {heard ? `Heard: “${heard.replace(/[.!?]$/, "")}” · ` : "Didn't catch that. "}
              {wellSaid ? "Well said." : heard ? `${matched} of ${target.length} words recognised. Try once more, or carry on.` : "Try once more, or carry on."}
            </p>
          )}
          <button type="button" className="btn btn-big" onClick={goOn}>
            Continue
          </button>
        </div>
      )}

      {phase === "end" && current.end && (
        <section className={`rp-end ${current.end.good ? "is-good" : ""}`} aria-live="polite">
          <h2 className="section-title">{current.end.title}</h2>
          <p>
            <RichText text={current.end.text} />
          </p>
          <p className="muted">
            Endings found: {(p.roleplays?.[rp.id] ?? []).length} of {rp.nodes.filter((n) => n.end).length}. Try again with different
            choices.
          </p>
          <div className="row">
            <button type="button" className="btn" onClick={restart}>
              Try again
            </button>
            <a className="btn btn-quiet" href={href.roleplays()}>
              Other role-plays
            </a>
          </div>
          {lesson && isOpenNow(courseId, lesson.topic.id) && (
            <p>
              The language for this scene: <a href={href.topic(courseId, lesson.topic.id)}>{lesson.topic.title}</a>.
            </p>
          )}
        </section>
      )}
    </main>
  );
}
