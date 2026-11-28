/**
 * Ideas and structure checks (docs/ideas.md): what a piece of a given kind usually needs (a clear view, reasons, an
 * example, the other side, an ending…), found by simple patterns. Used by the writing checker page, writing and talk
 * screens with `ideas`, and the Better ideas page. Like the rest of the checker, these can't understand meaning: they
 * look for the signs of each part and ask a question when they can't find one. Content, not UI.
 *
 * Patterns avoid commas and capitals so they also work on speech-recognition text.
 */

export type IdeaKind = "opinion" | "story" | "request" | "report" | "talk";

export interface IdeaCheck {
  id: string;
  /** Shown when found, e.g. "A clear view". */
  label: string;
  /** Where to look: the first part of the text, the last part, or anywhere (default). */
  where?: "early" | "end";
  pattern?: RegExp;
  /** How many matches are needed (default 1). */
  min?: number;
  /** Built-in tests: specific details (numbers, dates, names), or paragraphs in a longer piece. */
  test?: "specific" | "paragraphs";
  /** The question to ask when it isn't found. */
  missing: string;
  /** Phrases to try. */
  fix?: string;
  /** Topic id of the lesson that teaches it. */
  lesson?: string;
}

const DAYS = "monday|tuesday|wednesday|thursday|friday|saturday|sunday";
const MONTHS = "january|february|march|april|may|june|july|august|september|october|november|december";

const specific: IdeaCheck = {
  id: "specific",
  label: "Specific details",
  test: "specific",
  missing: "Few specific details. Can you add a number, a date, a place or a name?",
  fix: "*twelve students*, *on 3 March*, *at the Kakkanad branch*, *my neighbour Sunil*",
};

const paragraphs: IdeaCheck = {
  id: "paragraphs",
  label: "Paragraphs",
  test: "paragraphs",
  missing: "It's one long block. Split it into paragraphs: one main idea each.",
  lesson: "paragraphs",
};

export const IDEA_KINDS: Record<IdeaKind, { label: string; hint: string; checks: IdeaCheck[] }> = {
  opinion: {
    label: "An opinion or argument",
    hint: "a view, reasons, an example, the other side, a conclusion",
    checks: [
      {
        id: "view",
        label: "A clear view near the start",
        where: "early",
        pattern: /\b(?:i think|i believe|i feel|in my (?:view|opinion)|i(?:'m| am) (?:sure|convinced)|i (?:strongly )?(?:agree|disagree)|should(?:n't| not)?|it(?:'s| is) better|my view|the answer is (?:yes|no))\b/i,
        missing: "Where's your view? Say it in the first two sentences, so the reader knows where you stand.",
        fix: "*In my view, …* / *I believe colleges should …*",
        lesson: "balanced-argument",
      },
      {
        id: "reasons",
        label: "At least two reasons",
        pattern: /\b(?:because|since(?!\s+(?:\d|last|then|yesterday|early|the start))|due to|so that|the (?:main|first|second|other|biggest|last|deciding|key) reason|arguments? (?:for|against)|can also|firstly|secondly|first of all|another (?:reason|point|problem|benefit|advantage)|on top of that|what's more|this means|which means)\b/gi,
        min: 2,
        missing: "Only one reason found (or none). Strong arguments give two or three, each with *because* or a signpost.",
        fix: "*The main reason is … Another reason is …*",
        lesson: "reason-words",
      },
      {
        id: "example",
        label: "An example",
        pattern: /\b(?:for example|for instance|such as|last (?:week|month|year|summer)|in my (?:town|village|college|office|family|class)|my (?:friend|cousin|brother|sister|neighbour|colleague|mother|father))\b/i,
        missing: "No example found. One real example makes a reason believable.",
        fix: "*For example, in my college …*",
      },
      {
        id: "other-side",
        label: "The other side",
        pattern: /\b(?:however|on the other hand|some people (?:say|think|feel|argue|believe)|others (?:say|argue|think)|although|even though|it(?:'s| is) true that|admittedly|of course)\b/i,
        missing: "Does it answer the other side? Mention what people who disagree say, then reply to it.",
        fix: "*Some people argue that … However, …*",
        lesson: "contrast-links",
      },
      {
        id: "conclusion",
        label: "A conclusion at the end",
        where: "end",
        pattern: /\b(?:to sum up|in conclusion|overall|that(?:'s| is) why|for these reasons|all in all|in short|on balance|this is why|so i (?:think|believe)|in the end|in my view|my view is)\b/i,
        missing: "How does it end? Finish by repeating your view in new words.",
        fix: "*On balance, … / For these reasons, I believe …*",
        lesson: "result-links",
      },
      specific,
      paragraphs,
    ],
  },
  story: {
    label: "A story or something that happened",
    hint: "when and where, events in order, a turning point, feelings, an ending",
    checks: [
      {
        id: "setting",
        label: "When and where, near the start",
        where: "early",
        pattern: new RegExp(
          `\\b(?:(?:last|one|that|this|a few|two|three|next) (?:day|night|morning|afternoon|evening|week|month|year|summer|winter|monsoon|${DAYS}|${MONTHS})|(?:in|on) (?:${MONTHS})|when i was|years ago|months ago|yesterday|in (?:19|20)\\d\\d|on (?:${DAYS}))\\b`,
          "i",
        ),
        missing: "When and where did it happen? Tell the listener at the start.",
        fix: "*Last monsoon, on my way to college, …*",
        lesson: "story-order",
      },
      {
        id: "order",
        label: "Events in order",
        pattern: /\b(?:first|then|next|after that|later|soon|finally|at last|as soon as|by the time|before|after|while|the next (?:day|morning))\b/gi,
        min: 2,
        missing: "Few time words. Use *then*, *after that*, *later* to move the story along.",
        fix: "*At first … Then … After that …*",
        lesson: "time-words",
      },
      {
        id: "turn",
        label: "A turning point",
        pattern: /\b(?:suddenly|but|unfortunately|to my surprise|that's when|just then|all of a sudden|the problem was|without warning|luckily)\b/i,
        missing: "What went wrong, or changed? A story needs a moment where something happens.",
        fix: "*Suddenly, … / But then …*",
        lesson: "story-order",
      },
      {
        id: "feelings",
        label: "Feelings",
        pattern: /\b(?:felt|feel|scared|nervous|happy|relieved|proud|angry|worried|excited|embarrassed|surprised|shocked|upset|glad|afraid|ashamed|grateful|thrilled|disappointed|terrified|amazed)\b/i,
        missing: "How did you (or the people in it) feel? One feeling word brings a story to life.",
        fix: "*I was so nervous that … / I felt relieved.*",
        lesson: "feeling-words",
      },
      {
        id: "ending",
        label: "An ending",
        where: "end",
        pattern: /\b(?:in the end|finally|now|since then|ever since|from then on|i learn(?:ed|t)|taught me|i(?:'ll| will) never forget|looking back|today|at last)\b/i,
        missing: "How does it end? Say what happened in the end, or what you learnt.",
        fix: "*In the end, … / Since then, I always …*",
      },
      specific,
      paragraphs,
    ],
  },
  request: {
    label: "A request or complaint (email or message)",
    hint: "the point first, what you want, the reason, details, a deadline or next step",
    checks: [
      {
        id: "point-first",
        label: "The point first",
        where: "early",
        pattern: /\b(?:i(?:'m| am) writing (?:to|about|because)|i(?:'d| would) like to|could (?:you|i|we)|can (?:you|i|we)|would you|i(?:'m| am) (?:contacting|emailing)|regarding|i want to (?:ask|request|complain|let you know)|i need|may i|please|would it be possible|would you mind|i(?:'m| am) (?:just )?following up)\b/i,
        missing: "What's the email for? Say it in the first two lines: busy readers stop early.",
        fix: "*I'm writing to ask for … / I'd like to complain about …*",
        lesson: "complaint-email",
      },
      {
        id: "ask",
        label: "A clear request",
        pattern: /\b(?:could (?:you|i|we)|can (?:you|i|we)|would you|please|i(?:'d| would) (?:like|be grateful|appreciate)|i request|may i|i(?:'m| am) asking|would it be possible|would you mind)\b/i,
        missing: "What exactly do you want the reader to do? Ask for it clearly.",
        fix: "*Could you please … / I'd be grateful if you could …*",
        lesson: "leave-requests",
      },
      {
        id: "reason",
        label: "The reason or the problem",
        pattern: /\b(?:because|since(?!\s+(?:\d|last|then|yesterday|early|the start))|due to|so that|the reason|as (?:i|my|we|our|the|it)|unfortunately|the problem|which (?:means|causes|poses)|for (?:a|an|my) (?:family|wedding|medical|personal|doctor's)|(?:has|have) (?:failed|stopped|broken)|(?:has|have)n't (?:come|arrived)|(?:has|have) not (?:come|arrived)|didn't (?:come|arrive|work)|damaged|faulty|broken)\b/i,
        missing: "Why? Give the reason, or say what went wrong, in one short sentence.",
        fix: "*… because my sister is getting married.*",
        lesson: "reason-words",
      },
      { ...specific, missing: "Few details. Add the dates, times, order number or amount the reader needs to act.", fix: "*order No. 30418*, *on 5 January*, *from 9 to 11 March*, *₹1,200*" },
      {
        id: "next-step",
        label: "A deadline or next step",
        pattern: new RegExp(
          `\\b(?:(?:by|before) (?:${DAYS}|tomorrow|the end|next|\\d)|within|let me know|please (?:reply|confirm|call|let)|look forward|i(?:'ll| will) (?:call|check|send|follow|be (?:back|available|reachable))|reachable|available on|until|from \\d|welcome the chance|hearing from you|available for|i(?:'m| am) (?:home|in|free) (?:after|from|on|in|until|all)|knock any time)`,
          "i",
        ),
        missing: "What happens next? Give a date, or say what you'll do or need back.",
        fix: "*Please reply by Friday. / I'll be reachable on my phone.*",
        lesson: "complaint-email",
      },
    ],
  },
  report: {
    label: "A report or summary",
    hint: "the purpose, findings with numbers, causes, a recommendation",
    checks: [
      {
        id: "purpose",
        label: "The purpose at the start",
        where: "early",
        pattern: /\b(?:this (?:report|note|summary|proposal|memo)|the (?:aim|purpose) of|is to (?:look at|review|describe|explain|find)|i was asked to|we (?:looked at|surveyed|asked|studied|checked|counted))\b/i,
        missing: "What is the report about, and why? Say so in the first sentence.",
        fix: "*This report looks at … / The aim of this report is to …*",
        lesson: "short-report",
      },
      {
        id: "findings",
        label: "Findings with numbers",
        pattern: /\d+|per cent|%|\b(?:half|a third|a quarter|most|majority|minority) of\b/gi,
        min: 2,
        missing: "Few numbers. Findings are stronger with figures: how many, how much, what share.",
        fix: "*32 of the 50 students … / about half of …*",
        lesson: "money-percent",
      },
      {
        id: "cause",
        label: "Causes or comparisons",
        pattern: /\b(?:because|due to|compared (?:with|to)|more than|fewer than|less than|mainly|the main reason|as a result|this (?:is|was) because)\b/i,
        missing: "Why do the findings look like this? Add a cause or a comparison.",
        fix: "*… mainly because … / … compared with last year.*",
        lesson: "result-links",
      },
      {
        id: "recommend",
        label: "A recommendation",
        where: "end",
        pattern: /\b(?:recommend|suggest|should|propose|it would help|the best option|next step)/i,
        missing: "What should happen now? End with a clear recommendation.",
        fix: "*I recommend that … / The college should …*",
        lesson: "short-report",
      },
      paragraphs,
    ],
  },
  talk: {
    label: "A talk or presentation",
    hint: "an opening, a map of the talk, signposts, an example, a closing",
    checks: [
      {
        id: "opening",
        label: "An opening",
        where: "early",
        pattern: /\b(?:good (?:morning|afternoon|evening)|hello|hi everyone|thank you for|today i(?:'ll| will|'d like| want)|i(?:'m| am) going to talk|my talk is about|have you ever|imagine|did you know|let me (?:start|begin))\b/i,
        missing: "How does it open? Greet the audience and say the topic, or start with a question.",
        fix: "*Good morning, everyone. Today I'd like to talk about …*",
        lesson: "talk-opening",
      },
      {
        id: "map",
        label: "A map of the talk",
        where: "early",
        pattern: /\b(?:(?:two|three|four|2|3|4) (?:things|points|reasons|ideas|ways|tips|changes|parts|steps|habits|rules|lessons|mistakes|questions|options)|i(?:'ll| will|'d like to) (?:talk|share|start|cover|look|begin)|there are (?:two|three|four))\b/i,
        missing: "Tell the audience what's coming: how many points, and what they are.",
        fix: "*I'll cover three things: … , … and …*",
        lesson: "shaping-talk",
      },
      {
        id: "signposts",
        label: "Signposts between points",
        pattern: /\b(?:firstly|first of all|first|secondly|second|next|my (?:next|last|final) point|another|moving on|that brings me|finally|let's (?:start|look|move))\b/gi,
        min: 2,
        missing: "Few signposts. Mark each new point so listeners can follow.",
        fix: "*First, … Moving on to … My last point is …*",
        lesson: "signposting",
      },
      {
        id: "example",
        label: "An example",
        pattern: /\b(?:for example|for instance|such as|last (?:week|month|year)|imagine)\b|\d/i,
        missing: "No example or figure found. Listeners remember a story or a number.",
        fix: "*For example, last month …*",
      },
      {
        id: "close",
        label: "A closing",
        where: "end",
        pattern: /\b(?:to sum up|to wrap up|in short|so remember|thank you|thanks for listening|in conclusion|let me finish|to finish)\b/i,
        missing: "How does it end? Sum up in one sentence, then thank the audience.",
        fix: "*To sum up, … Thank you for listening.*",
        lesson: "talk-closing",
      },
    ],
  },
};

/** Self-rating guide for ideas (the Better ideas page): five criteria, each with what basic, good and strong look like. */
export const RUBRIC: { label: string; levels: [string, string, string] }[] = [
  { label: "Main point", levels: ["The point is unclear or comes late.", "The point is clear somewhere.", "The point is clear in the first lines and stays the focus."] },
  { label: "Reasons", levels: ["One reason, or none.", "Two reasons.", "Two or three reasons, each explained."] },
  { label: "Details", levels: ["General statements only.", "One example or figure.", "Specific examples, numbers, names or places that prove the point."] },
  { label: "The reader", levels: ["Only my side; the reader has to guess what to do.", "Mentions the other side or what the reader needs.", "Answers the other side or the reader's questions before they ask."] },
  { label: "Order and ending", levels: ["Ideas in no clear order; it just stops.", "A clear order and an ending.", "Each part leads to the next, and the ending leaves a clear message or next step."] },
];

export const RUBRIC_LEVELS = ["Basic", "Good", "Strong"] as const;
