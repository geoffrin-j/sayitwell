import { useEffect, useState } from "react";
import type { ListenScreen } from "../content/schema";
import { useProgress } from "../lib/hooks";
import { setAccent } from "../lib/storage";
import { ACCENTS, canSpeak, speakLines, splitSpeaker, stopSpeaking, useAccents } from "./Speech";
import { RichText } from "./RichText";

/**
 * A listening passage: read aloud by the browser's voices (free, nothing sent anywhere), words hidden until the
 * learner asks. Play, Stop, Slower, an accent choice (remembered with progress) and Show the words. `onDone` fires
 * after the first full play, or straight away where the browser can't speak (the words are then shown).
 */
export function ListenPassage({
  screen,
  onDone,
  compact = false,
  playLabel,
  wordsToggle = true,
}: {
  screen: ListenScreen;
  onDone?: () => void;
  compact?: boolean;
  /** Text on the play button (default "Play", or "Listen again" when compact). */
  playLabel?: string;
  /** Show the "Show the words" button (off where the text is already on the page). */
  wordsToggle?: boolean;
}) {
  const p = useProgress();
  const accents = useAccents();
  const [speech, setSpeech] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [shown, setShown] = useState(false);
  const accent = p.accent && accents.includes(p.accent) ? p.accent : (accents[0] ?? "en-GB");
  const rate = (screen.rate ?? 0.95) * (slow ? 0.8 : 1);

  useEffect(() => {
    const noSpeech = () => {
      setSpeech(false);
      setShown(true);
      onDone?.();
    };
    if (!canSpeak()) noSpeech();
    // Some browsers can speak but have no English voice: then the passage would never play, so show the words.
    const t = canSpeak()
      ? window.setTimeout(() => {
          if (!window.speechSynthesis.getVoices().some((v) => v.lang.toLowerCase().startsWith("en"))) noSpeech();
        }, 2000)
      : undefined;
    return () => {
      window.clearTimeout(t);
      stopSpeaking();
    };
    // Once, when the screen appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const play = () => {
    setPlaying(true);
    speakLines(screen.lines, accent, rate, () => {
      setPlaying(false);
      onDone?.();
    });
  };
  const stop = () => {
    stopSpeaking();
    setPlaying(false);
  };

  return (
    <section className={`listen-card${compact ? " is-compact" : ""}`} aria-label={`Listening: ${screen.title}`}>
      {!compact && <p className="read-label">Listen</p>}
      {!compact && <h2 className="read-title">{screen.title}</h2>}
      {!compact && screen.intro && (
        <p className="msg">
          <RichText text={screen.intro} />
        </p>
      )}
      {speech ? (
        <>
          <div className="listen-controls">
            {playing ? (
              <button type="button" className="btn" onClick={stop}>
                Stop
              </button>
            ) : (
              <button type="button" className="btn" onClick={play}>
                {playLabel ?? (compact ? "Listen again" : "Play")}
              </button>
            )}
            <label className="listen-slow">
              <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} /> Slower
            </label>
          </div>
          {accents.length > 1 && (
            <div className="listen-accents" role="group" aria-label="Accent">
              {ACCENTS.filter((a) => accents.includes(a.id)).map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className={`chip-btn${a.id === accent ? " is-on" : ""}`}
                  aria-pressed={a.id === accent}
                  onClick={() => {
                    stop();
                    setAccent(a.id);
                  }}
                >
                  {a.label}
                </button>
              ))}
            </div>
          )}
          {wordsToggle && <button
            type="button"
            className="btn-text"
            onClick={() => {
              // Reading the words also lets her go on (a fallback if the voice won't play on this device).
              if (!shown) onDone?.();
              setShown(!shown);
            }}
            aria-expanded={shown}
          >
            {shown ? "Hide the words" : "Show the words"}
          </button>}
        </>
      ) : (
        wordsToggle && <p className="muted">This browser can't read aloud, so here are the words to read instead. Chrome or Edge can play them.</p>
      )}
      {shown && wordsToggle && (
        <div className="listen-words">
          {screen.lines.map((line, i) => {
            const { speaker, text } = splitSpeaker(line);
            return (
              <p key={i}>
                {speaker && <strong>{speaker}: </strong>}
                <RichText text={text} />
              </p>
            );
          })}
        </div>
      )}
    </section>
  );
}

/** The passage, kept one tap away while she answers the questions below it. */
export function ListenDock({ screen }: { screen: ListenScreen }) {
  return (
    <details className="text-dock">
      <summary>Listen again: {screen.title}</summary>
      <ListenPassage screen={screen} compact />
    </details>
  );
}
