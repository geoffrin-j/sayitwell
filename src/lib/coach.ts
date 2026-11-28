import { checkText, type CheckResult, type Finding } from "./checker";

/**
 * The free speaking coach (docs/giving-a-talk.md): analyses what the browser's speech recognition heard. No AI,
 * nothing sent anywhere. Speech has no reliable punctuation or capitals, so only the checker's findings that make
 * sense for speech are kept (habit errors, repeated words, weak words, task parts).
 */

/** Filler words and phrases. Recognisers often leave out "um" and "uh", so the count is a lower limit. */
export const FILLERS: { label: string; pattern: RegExp }[] = [
  { label: "um / uh", pattern: /\b(?:u+m+|u+h+|e+r+m*|a+h+|hm+)\b/gi },
  { label: "you know", pattern: /\byou know\b(?!\s+(?:what|how|why|where|when|that|the|a|it|him|her|them|about))/gi },
  { label: "basically", pattern: /\bbasically\b/gi },
  { label: "actually", pattern: /\bactually\b/gi },
  { label: "I mean", pattern: /\bI mean\b(?!\s+(?:it|that|to))/gi },
  { label: "what to say", pattern: /\bwhat to say\b/gi },
  { label: "like", pattern: /,?\s\blike,\s/gi },
];

/** Comfortable speed for a talk to an audience, in words a minute. */
export const PACE: [number, number] = [110, 160];

/** Checker findings that don't fit speech (no punctuation or capitals to judge). */
const NOT_FOR_SPEECH = /^(?:capital-start|lone-i|end-stop|long-sentence|clear-sentences|too-short|too-long|length-ok|greeting|no-greeting|close|no-close|old-greeting|text-speak|shouting|exclamations)$/;

export interface TalkResult extends CheckResult {
  seconds: number;
  wpm: number;
  fillers: { label: string; count: number }[];
}

export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s) % 60).padStart(2, "0")}`;

export function analyseTalk(transcript: string, seconds: number, opts: { target?: [number, number]; parts?: { label: string; pattern: RegExp; missing: string }[] } = {}): TalkResult {
  const base = checkText(transcript, { parts: opts.parts });
  const findings: Finding[] = base.findings.filter((f) => !NOT_FOR_SPEECH.test(f.id) && f.id !== "no-slips");
  const wpm = seconds >= 5 ? Math.round((base.words / seconds) * 60) : 0;

  const fillers = FILLERS.map((f) => ({ label: f.label, count: (transcript.match(f.pattern) ?? []).length })).filter((f) => f.count > 0);
  const fillerCount = fillers.reduce((n, f) => n + f.count, 0);
  const perMinute = seconds ? (fillerCount / seconds) * 60 : 0;

  // Length against the target.
  if (opts.target) {
    const [lo, hi] = opts.target;
    if (seconds < lo) findings.push({ group: "look", id: "talk-short", snippet: mmss(seconds), why: `The target is ${mmss(lo)}–${mmss(hi)}.`, fix: "Add an example or a reason to each point." });
    else if (seconds > hi) findings.push({ group: "look", id: "talk-long", snippet: mmss(seconds), why: `The target is ${mmss(lo)}–${mmss(hi)}.`, fix: "Keep one example per point and cut repeats." });
    else findings.push({ group: "good", id: "talk-time", why: `Good timing: ${mmss(seconds)} (target ${mmss(lo)}–${mmss(hi)}).` });
  }

  // Speed.
  if (wpm && base.words >= 20) {
    if (wpm > PACE[1]) findings.push({ group: "look", id: "too-fast", snippet: `${wpm} words a minute`, why: `Listeners follow best at about ${PACE[0]}–${PACE[1]}.`, fix: "Pause between ideas, and slow down for numbers and names.", lesson: "pace-pauses" });
    else if (wpm < 80 && base.words >= 20) findings.push({ group: "look", id: "slow", snippet: `${wpm} words a minute`, why: "That's slow for listeners. It's fine while you're learning the words.", fix: "Practise the talk a few more times; speed comes with practice.", lesson: "pace-pauses" });
    else findings.push({ group: "good", id: "pace", why: `Comfortable speed: about ${wpm} words a minute.` });
  }

  // Fillers.
  if (base.words >= 20) {
    if (perMinute >= 4) findings.push({ group: "look", id: "fillers", snippet: fillers.map((f) => `${f.label} × ${f.count}`).join(", "), why: "Many fillers make a speaker sound unsure.", fix: "Pause silently instead: a short pause sounds confident.", lesson: "pace-pauses" });
    else findings.push({ group: "good", id: "few-fillers", why: fillerCount ? "Only a few fillers." : "No fillers heard (the recogniser may leave out um and uh)." });
  }

  if (!findings.some((f) => f.group === "fix")) findings.push({ group: "good", id: "no-slips", why: "No common slips heard." });
  return { ...base, findings, seconds, wpm, fillers };
}
