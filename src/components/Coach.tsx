import { useEffect, useRef, useState } from "react";
import type { TalkScreen } from "../content/schema";
import { analyseTalk, mmss, PACE, type TalkResult } from "../lib/coach";
import { useProgress } from "../lib/hooks";
import { saveTalk } from "../lib/storage";
import { CheckResults } from "./CheckPage";
import { IdeaReport } from "./Ideas";
import { RichText } from "./RichText";
import { canSpeak, speakLines, stopSpeaking, useAccents } from "./Speech";

/**
 * The free speaking coach (docs/giving-a-talk.md). The learner talks; the browser's speech recognition (Chrome, Edge)
 * writes down what it hears, and the coach shows time, speed, fillers and common slips. She can also record her
 * voice and play it back, and listen to a model read by the browser. This site never receives the voice: the recording
 * lives only in the page until she leaves it; speech recognition is the browser's own service (Chrome sends the audio
 * to Google to turn it into text; the privacy page says so). Where recognition or recording isn't available, she can still time
 * herself, listen to the model and tick the self-check list.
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
const canRecord = () => typeof window !== "undefined" && "MediaRecorder" in window && !!navigator.mediaDevices?.getUserMedia;

export function TalkTask({ screen, onDone }: { screen: TalkScreen; onDone: () => void }) {
  const [running, setRunning] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [finals, setFinals] = useState("");
  const [interim, setInterim] = useState("");
  const [result, setResult] = useState<TalkResult | null>(null);
  const [timeOnly, setTimeOnly] = useState<number | null>(null);
  const [record, setRecord] = useState(true);
  const [audio, setAudio] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ticked, setTicked] = useState<boolean[]>(screen.checklist.map(() => false));
  const [modelPlaying, setModelPlaying] = useState(false);
  const [asking, setAsking] = useState(false);
  const [showAsk, setShowAsk] = useState(false);
  const [support, setSupport] = useState({ rec: false, record: false });

  const rec = useRef<Rec | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const started = useRef(0);
  const live = useRef(false);
  const text = useRef("");
  const timer = useRef<number>();

  const p = useProgress();
  const accents = useAccents();
  const accent = p.accent && accents.includes(p.accent) ? p.accent : (accents[0] ?? "en-GB");

  useEffect(() => setSupport({ rec: !!RecCtor(), record: canRecord() }), []);
  // Clean up if she leaves mid-talk.
  useEffect(
    () => () => {
      live.current = false;
      rec.current?.stop();
      recorder.current?.state === "recording" && recorder.current.stop();
      stream.current?.getTracks().forEach((t) => t.stop());
      window.clearInterval(timer.current);
      stopSpeaking();
    },
    [],
  );
  useEffect(() => () => void (audio && URL.revokeObjectURL(audio)), [audio]);

  const listen = () => {
    const R = RecCtor();
    if (!R) return;
    const r = new R();
    r.lang = "en-IN";
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let now = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) text.current = (text.current + " " + res[0].transcript).trim();
        else now += res[0].transcript;
      }
      setFinals(text.current);
      setInterim(now);
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed") setError("Allow the microphone to use the coach.");
      else if (e.error === "audio-capture") setError("The microphone is busy. Untick “Record my voice” and try again.");
    };
    // Chrome stops listening after a pause: start again while she's still talking.
    r.onend = () => {
      if (live.current) {
        try {
          r.start();
        } catch {
          /* already started */
        }
      }
    };
    rec.current = r;
    r.start();
  };

  const start = async () => {
    setError(null);
    setResult(null);
    setTimeOnly(null);
    setFinals("");
    setInterim("");
    text.current = "";
    if (audio) setAudio(null);
    stopSpeaking();
    setModelPlaying(false);

    if (record && support.record) {
      setPreparing(true);
      try {
        stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks: Blob[] = [];
        const mr = new MediaRecorder(stream.current);
        mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        mr.onstop = () => {
          setAudio(URL.createObjectURL(new Blob(chunks, { type: mr.mimeType })));
          stream.current?.getTracks().forEach((t) => t.stop());
        };
        recorder.current = mr;
        mr.start();
      } catch {
        setError("Couldn't start recording. Allow the microphone, or untick “Record my voice”.");
      }
      setPreparing(false);
    }
    live.current = true;
    if (support.rec) listen();
    started.current = Date.now();
    setElapsed(0);
    setRunning(true);
    timer.current = window.setInterval(() => setElapsed((Date.now() - started.current) / 1000), 250);
  };

  const stop = () => {
    live.current = false;
    window.clearInterval(timer.current);
    const secs = (Date.now() - started.current) / 1000;
    setElapsed(secs);
    setRunning(false);
    rec.current?.stop();
    if (recorder.current?.state === "recording") recorder.current.stop();
    // Give the recogniser a moment to deliver its last words.
    window.setTimeout(() => {
      const said = text.current;
      if (support.rec && said.trim()) {
        const r = analyseTalk(said, secs, { target: screen.seconds, parts: screen.parts });
        setResult(r);
        // The portfolio keeps the numbers and the words heard, never the audio.
        saveTalk({ id: screen.id, at: new Date().toISOString(), seconds: Math.round(secs), words: r.words, wpm: r.wpm, fillers: r.fillers.reduce((n, f) => n + f.count, 0), text: said });
      }
      else setTimeOnly(secs);
      onDone();
    }, 700);
  };

  const playModel = () => {
    if (modelPlaying) {
      stopSpeaking();
      setModelPlaying(false);
      return;
    }
    setAsking(false);
    setModelPlaying(true);
    speakLines(screen.model, accent, 0.95, () => setModelPlaying(false));
  };

  const playAsk = () => {
    if (!screen.ask) return;
    if (asking) {
      stopSpeaking();
      setAsking(false);
      return;
    }
    setModelPlaying(false);
    setAsking(true);
    speakLines(screen.ask, accent, 0.95, () => setAsking(false));
  };

  const [lo, hi] = screen.seconds ?? [0, 0];
  const finished = result || timeOnly !== null;

  return (
    <section className="talk-task" aria-label="Speaking task">
      <p className="read-label">Your turn to speak</p>
      <p className="question-text">
        <RichText text={screen.task} />
      </p>

      {screen.ask && (
        <div className="talk-ask">
          <p className="read-label">Listen first</p>
          {canSpeak() && (
            <button type="button" className="listen-btn" onClick={playAsk} aria-pressed={asking}>
              {asking ? "Stop" : "Play"}
            </button>
          )}
          {(showAsk || !canSpeak()) ? (
            screen.ask.map((l, i) => (
              <p key={i} className="talk-ask-line">
                <RichText text={l} />
              </p>
            ))
          ) : (
            <button type="button" className="btn btn-quiet" onClick={() => setShowAsk(true)}>
              Show the words
            </button>
          )}
        </div>
      )}

      {screen.cues && (
        <div className="talk-cues">
          <p className="read-label">Cue card</p>
          <ol>
            {screen.cues.map((c) => (
              <li key={c.label}>
                <strong>{c.label}:</strong> <RichText text={c.hint} />
              </li>
            ))}
          </ol>
        </div>
      )}

      {!support.rec && (
        <p className="muted say-note">
          Speech checking needs a browser like Chrome or Edge. You can still time yourself{support.record ? ", record your voice" : ""} and
          compare with the model.
        </p>
      )}

      <div className="talk-controls">
        <p className={`talk-clock${hi && elapsed > hi ? " is-over" : ""}`} aria-live="off">
          {mmss(elapsed)}
          {screen.seconds && (
            <span className="muted">
              {" "}
              (aim for {mmss(lo)}–{mmss(hi)})
            </span>
          )}
        </p>
        {preparing ? (
          <p className="muted" role="status">
            Getting the microphone ready…
          </p>
        ) : !running ? (
          <button className="btn" onClick={start}>
            {finished ? "Try again" : support.rec ? "Start talking" : "Start the timer"}
          </button>
        ) : (
          <button className="btn is-recording" onClick={stop}>
            Stop
          </button>
        )}
        {support.record && !running && !preparing && (
          <label className="talk-record">
            <input type="checkbox" checked={record} onChange={() => setRecord(!record)} /> Record my voice to play back (stays on
            this device)
          </label>
        )}
        {support.rec && !running && !preparing && (
          <p className="muted talk-privacy">
            Your browser turns your speech into text (Chrome uses Google's speech service). This site never receives your
            voice. <a href="#/privacy">Privacy</a>
          </p>
        )}
      </div>

      {running && support.rec && (
        <p className="talk-live" aria-live="polite">
          {finals} <span className="muted">{interim}</span>
          {!finals && !interim && <span className="muted">Listening… start when you're ready.</span>}
        </p>
      )}
      {error && (
        <p className="say-result" role="status">
          {error}
        </p>
      )}

      {result && (
        <>
          <CheckResults
            result={result}
            stats={
              <>
                {mmss(result.seconds)} · {result.words} words · {result.wpm || "–"} words a minute (comfortable: {PACE[0]}–{PACE[1]})
              </>
            }
            limits="The coach only knows the words the browser heard, and recognisers make mistakes, especially with names. It can't judge your ideas, voice or eye contact: use the self-check list and your recording for those."
          />
          {screen.ideas && result.words > 0 && <IdeaReport text={finals} kind={screen.ideas} spoken />}
          <details className="talk-heard">
            <summary>What the browser heard</summary>
            <p>{result.words ? finals : "Nothing."}</p>
          </details>
        </>
      )}
      {timeOnly !== null && (
        <p className="check-stats" role="status">
          You spoke for {mmss(timeOnly)}
          {screen.seconds && (timeOnly < lo ? ": a little short." : timeOnly > hi ? ": a little long." : ": good timing.")}
          {support.rec && " The browser didn't hear any words: check the microphone and try again."}
        </p>
      )}

      {audio && (
        <div className="talk-audio">
          <p className="read-label">Your recording</p>
          <audio controls src={audio} />
        </div>
      )}

      {finished && (
        <>
          <div className="talk-model">
            <p className="read-label">A model</p>
            {canSpeak() && (
              <button type="button" className="listen-btn" onClick={playModel} aria-pressed={modelPlaying}>
                {modelPlaying ? "Stop" : "Listen to the model"}
              </button>
            )}
            <details>
              <summary>Show the words</summary>
              {screen.model.map((m, i) => (
                <p key={i}>
                  <RichText text={m} />
                </p>
              ))}
            </details>
          </div>
          <div className="write-checklist">
            <p className="read-label">Check it yourself</p>
            <ul>
              {screen.checklist.map((c, i) => (
                <li key={i}>
                  <label>
                    <input type="checkbox" checked={ticked[i]} onChange={() => setTicked((t) => t.map((v, k) => (k === i ? !v : v)))} />{" "}
                    <RichText text={c} />
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </section>
  );
}
