/**
 * Clear speech (docs/vision.md, conversation practice): listening sets and speak-along (shadowing) sets for #/sounds.
 * The aim is speech that is easy to understand, not a British accent: Indian English is a fine accent to have.
 * Listening sets train the ear (hearing a difference comes before saying it): the browser says one word or sentence of
 * a pair in a different voice each time and the learner picks which. Word stress comes first because it matters most
 * for being understood. We never judge pronunciation with speech recognition: it guesses words from context, so it
 * would praise and blame wrongly. Speak-along sets use record and compare: the learner judges their own recording
 * against the model. Content, not UI. All original.
 */
import type { DailyLevel } from "./today";

/** Two words (or sentences) that differ in one sound, each with a short meaning. */
export interface SoundPair {
  a: string;
  b: string;
  aMeans?: string;
  bMeans?: string;
}

export interface PairSet {
  kind: "pairs";
  id: string;
  title: string;
  /** What the difference is and why it matters, shown before the round. */
  intro: string;
  /** A tip for saying it, shown at the end of the round. */
  tip: string;
  pairs: SoundPair[];
}

export interface StressWord {
  word: string;
  /** The word split into syllables (joined, they spell the word). */
  syllables: string[];
  /** Index of the stressed syllable. */
  stress: number;
}

export interface StressSet {
  kind: "stress";
  id: string;
  title: string;
  intro: string;
  tip: string;
  words: StressWord[];
}

export interface ShadowLine {
  /** The sentence, with stressed words in *stars* (shown in bold; stars are never read aloud). */
  text: string;
  /** An optional note on linking or endings. */
  tip?: string;
}

export interface ShadowSet {
  id: string;
  level: DailyLevel;
  title: string;
  intro: string;
  lines: ShadowLine[];
}

export type ListenSet = PairSet | StressSet;

/** Questions in one listening round (sets with more items give a random selection). */
export const ROUND = 10;

export const LISTEN_SETS: ListenSet[] = [
  {
    kind: "stress",
    id: "s-stress",
    title: "Word stress",
    intro:
      "In every English word of two or more syllables, one syllable is stronger: louder, longer and a little higher. Put the stress in the wrong place and people may not recognise the word, even if every sound is right. Listen to each word and tap the strong syllable.",
    tip: "When you learn a new word, learn its stress too. A dictionary marks it with ˈ before the strong syllable. Say the strong syllable clearly and let the others go short and quick.",
    words: [
      { word: "hotel", syllables: ["ho", "tel"], stress: 1 },
      { word: "develop", syllables: ["de", "vel", "op"], stress: 1 },
      { word: "success", syllables: ["suc", "cess"], stress: 1 },
      { word: "event", syllables: ["e", "vent"], stress: 1 },
      { word: "career", syllables: ["ca", "reer"], stress: 1 },
      { word: "police", syllables: ["po", "lice"], stress: 1 },
      { word: "committee", syllables: ["com", "mit", "tee"], stress: 1 },
      { word: "percent", syllables: ["per", "cent"], stress: 1 },
      { word: "photograph", syllables: ["pho", "to", "graph"], stress: 0 },
      { word: "photographer", syllables: ["pho", "tog", "ra", "pher"], stress: 1 },
      { word: "economy", syllables: ["e", "con", "o", "my"], stress: 1 },
      { word: "economic", syllables: ["e", "co", "nom", "ic"], stress: 2 },
      { word: "politics", syllables: ["pol", "i", "tics"], stress: 0 },
      { word: "political", syllables: ["po", "lit", "i", "cal"], stress: 1 },
      { word: "information", syllables: ["in", "for", "ma", "tion"], stress: 2 },
      { word: "important", syllables: ["im", "por", "tant"], stress: 1 },
      { word: "interview", syllables: ["in", "ter", "view"], stress: 0 },
      { word: "journalist", syllables: ["jour", "nal", "ist"], stress: 0 },
      { word: "engineer", syllables: ["en", "gi", "neer"], stress: 2 },
      { word: "opportunity", syllables: ["op", "por", "tu", "ni", "ty"], stress: 2 },
    ],
  },
  {
    kind: "pairs",
    id: "s-endings",
    title: "Endings: -s and -ed",
    intro:
      "In quick speech, the endings -s and -ed are small, but they carry meaning: one or more than one, now or in the past. Listen to each sentence and pick the one you heard.",
    tip: "Say endings clearly but without adding a vowel: “walked” sounds like “walkt”, “played” like “playd”, and “needed” has an extra syllable only after t or d.",
    pairs: [
      { a: "I walk to work.", b: "I walked to work.", aMeans: "usually", bMeans: "in the past" },
      { a: "They play every Sunday.", b: "They played every Sunday.", aMeans: "usually", bMeans: "in the past" },
      { a: "We watch the news.", b: "We watched the news.", aMeans: "usually", bMeans: "in the past" },
      { a: "I like the idea.", b: "I liked the idea.", aMeans: "now", bMeans: "in the past" },
      { a: "The shop opens at nine.", b: "The shop opened at nine.", aMeans: "usually", bMeans: "in the past" },
      { a: "She helps at home.", b: "She helped at home.", aMeans: "usually", bMeans: "in the past" },
      { a: "I need the report.", b: "I needed the report.", aMeans: "now", bMeans: "in the past" },
      { a: "Can you bring the book?", b: "Can you bring the books?", aMeans: "one", bMeans: "more than one" },
      { a: "Check the test result.", b: "Check the test results.", aMeans: "one", bMeans: "more than one" },
      { a: "I'll be away for a week.", b: "I'll be away for weeks.", aMeans: "seven days", bMeans: "a long time" },
    ],
  },
  {
    kind: "pairs",
    id: "s-vowel-start",
    title: "Words that start with a vowel",
    intro:
      "Many speakers add a small y or w sound before a word that starts with a vowel, so “eight” sounds like “weight” and “east” like “yeast”. In English, these are different words. Listen and pick the word you heard.",
    tip: "Start vowel words straight from the vowel, with your mouth already open: “east”, “only”, “eight”. After a word that ends in a consonant, join the two: “an egg” sounds like “a-negg”, not “an yegg”.",
    pairs: [
      { a: "east", b: "yeast", aMeans: "a direction", bMeans: "it makes bread rise" },
      { a: "ear", b: "year", aMeans: "you hear with it", bMeans: "twelve months" },
      { a: "earn", b: "yearn", aMeans: "get money for work", bMeans: "want very much" },
      { a: "eight", b: "weight", aMeans: "the number 8", bMeans: "how heavy something is" },
      { a: "oak", b: "woke", aMeans: "a kind of tree", bMeans: "stopped sleeping" },
      { a: "all", b: "wall", aMeans: "every one", bMeans: "the side of a room" },
      { a: "ill", b: "will", aMeans: "sick", bMeans: "shows the future" },
      { a: "edge", b: "wedge", aMeans: "the side of something", bMeans: "a thick triangle shape" },
      { a: "in", b: "win", aMeans: "inside", bMeans: "come first" },
      { a: "air", b: "wear", aMeans: "what we breathe", bMeans: "have clothes on" },
    ],
  },
  {
    kind: "pairs",
    id: "s-s-z",
    title: "s or z",
    intro:
      "Many speakers say z as s, so “prize” sounds like “price” and “lose” like “loose”. Usually the sentence makes the meaning clear, but not always. Listen and pick the word you heard. The z words have a buzz, and the vowel before them is a little longer.",
    tip: "To make z, start an s and then add your voice: put your fingers on your throat and feel it buzz. Many words spelt with s are said with z: is, was, has, eyes, plays, rise.",
    pairs: [
      { a: "rice", b: "rise", aMeans: "a food", bMeans: "go up" },
      { a: "price", b: "prize", aMeans: "what it costs", bMeans: "what you win" },
      { a: "ice", b: "eyes", aMeans: "frozen water", bMeans: "you see with them" },
      { a: "place", b: "plays", aMeans: "where something is", bMeans: "takes part in a game" },
      { a: "peace", b: "peas", aMeans: "calm, no war", bMeans: "small green vegetables" },
      { a: "loose", b: "lose", aMeans: "not tight", bMeans: "not win; not find" },
      { a: "bus", b: "buzz", aMeans: "a large vehicle", bMeans: "the sound a bee makes" },
      { a: "sip", b: "zip", aMeans: "drink a little", bMeans: "it closes a bag" },
      { a: "race", b: "raise", aMeans: "a contest of speed", bMeans: "lift up" },
      { a: "advice", b: "advise", aMeans: "what you give (a noun)", bMeans: "to give advice (a verb)" },
    ],
  },
  {
    kind: "pairs",
    id: "s-a-e",
    title: "a or e: bad or bed",
    intro:
      "The vowel in “bad” is more open than the one in “bed”: the mouth drops lower. If they sound the same, “man” and “men” or “sad” and “said” get mixed up. Listen and pick the word you heard.",
    tip: "For the vowel in “bad”, drop your jaw as if starting to yawn. For “bed”, keep your mouth half open. Practise in pairs: man, men; pan, pen; sad, said.",
    pairs: [
      { a: "bad", b: "bed", aMeans: "not good", bMeans: "you sleep in it" },
      { a: "man", b: "men", aMeans: "one", bMeans: "more than one" },
      { a: "sat", b: "set", aMeans: "past of sit", bMeans: "put in place" },
      { a: "pan", b: "pen", aMeans: "for cooking", bMeans: "for writing" },
      { a: "had", b: "head", aMeans: "past of have", bMeans: "the top of the body" },
      { a: "bag", b: "beg", aMeans: "you carry things in it", bMeans: "ask strongly" },
      { a: "sad", b: "said", aMeans: "unhappy", bMeans: "past of say" },
      { a: "land", b: "lend", aMeans: "the ground", bMeans: "give for a short time" },
      { a: "track", b: "trek", aMeans: "a path", bMeans: "a long walk" },
      { a: "gas", b: "guess", aMeans: "fuel for cooking", bMeans: "say without knowing" },
    ],
  },
];

/** The self-check after comparing a recording with the model. */
export const COMPARE_CHECKS = [
  "The bold words were the strongest: louder and longer.",
  "Small words (a, the, of, to, and) were short and quick.",
  "Words ended cleanly: “bus”, not “bus-u”; “work”, not “work-u”.",
  "Words starting with a vowel had no extra y or w sound: “only”, not “wonly”.",
  "My speed was close to the model's.",
];

export const SHADOW_SETS: ShadowSet[] = [
  {
    id: "sh-everyday",
    level: "Starting",
    title: "Everyday sentences",
    intro: "Short sentences you use every day. Copy the rhythm: strong words long, small words quick.",
    lines: [
      { text: "I'd *like* a *cup* of *tea*, please.", tip: "“cup of” sounds like “cuppa”: the “of” is short and weak." },
      { text: "*What* time does the *bus* *leave*?" },
      { text: "Can you *help* me with *this*?", tip: "“Can you” is quick: “c'n you”." },
      { text: "I'm *sorry*, I *didn't* *hear* you." },
      { text: "We *live* near the *railway* *station*." },
      { text: "*Turn* it *off*, please.", tip: "The words join: “tur-ni-toff”." },
      { text: "I *get* up at *six* every *day*.", tip: "“get up at” joins: “ge-tu-pat”." },
      { text: "*Thanks* for *coming*. *See* you *soon*." },
    ],
  },
  {
    id: "sh-story",
    level: "Building",
    title: "Telling a story",
    intro: "A short story, one sentence at a time. Stories need clear past endings and a steady rhythm.",
    lines: [
      { text: "*Last* *week*, something *strange* happened at *work*." },
      { text: "I was *waiting* for the *bus* when it *started* to *rain*.", tip: "“started” has two syllables; “waiting for the” is quick." },
      { text: "*Then* I *saw* an *old* *friend* from *school*.", tip: "“saw an old” joins: “saw-a-nold”." },
      { text: "We *hadn't* *met* for *ten* *years*." },
      { text: "She *asked* me *what* I was *doing* *now*.", tip: "“asked” ends in “skt”: no extra vowel." },
      { text: "In the *end*, we *talked* for an *hour*.", tip: "“talked” sounds like “talkt”; “for an hour” joins: “fo-ra-nour”." },
      { text: "I *missed* my *bus*, but I *didn't* *mind*." },
      { text: "It was the *best* *part* of my *week*." },
    ],
  },
  {
    id: "sh-presenting",
    level: "Professional",
    title: "Presenting and reporting",
    intro: "Sentences from a presentation and a news report. Speak a little slower than in conversation, and let the key words stand out.",
    lines: [
      { text: "*Good* *morning*, everyone. *Thank* you for *coming*." },
      { text: "*Today*, I'll *talk* about *three* *changes* to our *service*." },
      { text: "*Sales* *rose* by *twelve per cent* last *quarter*.", tip: "Stress the number: it is the news." },
      { text: "The *main* *reason* was *faster* *delivery*." },
      { text: "*However*, *costs* also *went* *up*.", tip: "Pause briefly after “However”." },
      { text: "*Residents* say the *road* has been *closed* for *three* *weeks*." },
      { text: "*Officials* *expect* it to *reopen* by the *end* of the *month*." },
      { text: "*That's* *all* from *me*. Are there any *questions*?" },
    ],
  },
];
