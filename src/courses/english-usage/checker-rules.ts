/**
 * Rules for the free writing checker (docs/writing.md; engine in src/lib/checker.ts). Content, not UI: each rule is a
 * habit error taught somewhere in the course, with the fix and the lesson that teaches it. Patterns are written
 * narrowly so correct English isn't flagged. Every rule has an example that must trigger it and a corrected one that
 * must not; `npm run check` tests them all and checks that each lesson id exists.
 */

export interface CheckRule {
  id: string;
  /** Matched against the text; must use the g flag (and i, unless case matters, as for a name). */
  pattern: RegExp;
  /** Why it's worth fixing, in one short sentence. */
  why: string;
  /** What to write instead. */
  fix: string;
  /** Topic id of the lesson that teaches it. */
  lesson?: string;
  examples: { hit: string; ok: string };
}

const r = (id: string, pattern: RegExp, why: string, fix: string, lesson: string | undefined, hit: string, ok: string): CheckRule => ({
  id,
  pattern,
  why,
  fix,
  ...(lesson ? { lesson } : {}),
  examples: { hit, ok },
});

export const habitRules: CheckRule[] = [
  // Introducing yourself and family
  r("myself-name", /\b[Mm]yself\s+[A-Z][a-z]+/g, "*Myself Anu* is an Indian-English habit; it sounds odd to others.", "I'm Anu. / My name is Anu.", "introduce-yourself", "Good morning. Myself Anu, from Kochi.", "Hi, I'm Anu. I did it myself. Myself, I prefer tea."),
  r("doing-job", /\b(?:am|is|are)\s+doing\s+job\b/gi, "English doesn't say *doing job*; say where you work: *I work at…*", "I work at… / I have a job at…", "introduce-yourself", "I am doing job in a bank.", "I work at a bank. You're doing a great job."),
  r("cousin-brother", /\bcousin[\s-]+(?:brother|sister)\b/gi, "English just says *cousin*.", "my cousin (Arun)", "family-words", "He is my cousin brother.", "He is my cousin."),
  r("native-place", /\bnative\s+place\b/gi, "*Native place* is used only in India; elsewhere people say *home town*.", "home town", "family-words", "My native place is Kannur.", "My home town is Kannur."),
  r("family-members-are", /\bfamily\s+members\s+are\s+(?:\d+|two|three|four|five|six|seven|eight|nine|ten)\b/gi, "English doesn't count family members like this; say *There are four of us*.", "There are four of us in my family.", "family-words", "My family members are four.", "There are four of us in my family."),
  // Home, health, daily life
  r("open-light", /\b(?:open|close)\s+the\s+(?:light|lights|fan|fans|tv|ac|geyser)\b/gi, "Lights and machines are switched on and off, not opened or closed.", "switch on / switch off the light", "home-words", "Please close the light.", "Please switch off the light and close the door."),
  r("take-bath", /\btake\s+bath\b/gi, "In English you *take a bath* or *have a bath*: *bath* needs *a* in front of it.", "take a bath / have a shower", "home-words", "I will take bath now.", "I will take a bath now."),
  r("eat-tablet", /\beat\s+(?:the\s+|this\s+|these\s+|your\s+)?(?:tablet|tablets|medicine|medicines)\b/gi, "Medicine is *taken*, not eaten.", "take the tablet", "health-words", "Eat this tablet after food.", "Take this tablet after food."),
  r("having-fever", /\b(?:am|is|are)\s+having\s+(?:fever|cold|cough|headache|body\s+pain)\b/gi, "For illness, English uses *have a*.", "I have a fever.", "health-words", "I am having fever.", "I have a fever."),
  r("paining", /\b(?:is|are)\s+paining\b/gi, "English doesn't use *paining*; say the part of the body *hurts*.", "My leg hurts. / I have a pain in my leg.", "health-words", "My back is paining.", "My back hurts."),
  // Time phrases
  r("since-duration", /\bsince\s+(?:two|three|four|five|six|seven|eight|nine|ten|\d+|a\s+few|many|several)\s+(?:days?|weeks?|months?|years?|hours?|minutes?)\b/gi, "*since* goes with a starting point; a length of time takes *for*.", "for two days", "for-since", "I have been ill since two days.", "I have been ill for two days, since Monday."),
  r("today-morning", /\btoday\s+(?:morning|evening|night)\b/gi, "English says *this morning*, *this evening*, *tonight*.", "this morning / this evening / tonight", "time-traps", "I called you today morning.", "I called you this morning."),
  r("yesterday-night", /\byesterday\s+night\b/gi, "English says *last night*, not *yesterday night*.", "last night", "time-traps", "It rained yesterday night.", "It rained last night and yesterday evening."),
  r("last-to-last", /\blast\s+to\s+last\b/gi, "*Last to last* is translated word by word; English says *the week before last*.", "the week before last", "time-traps", "I met him last to last week.", "I met him the week before last."),
  r("go-and-come", /\bgo\s+and\s+come\b/gi, "*Go and come* is translated word by word; English says *I'll be back*.", "I'll be back in a minute.", "time-traps", "Wait, I'll go and come.", "Wait, I'll be back in a minute."),
  r("today-itself", /\b(?:today\s+itself|now\s+only|like\s+that\s+only)\b/gi, "*itself* and *only* for emphasis are Indian-English habits.", "today / right now / that's just how it is", "emphasis-words", "Send it today itself.", "Send it today."),
  // Work words and phrases
  r("do-the-needful", /\bdo\s+the\s+needful\b/gi, "Vague and old-fashioned: say exactly what you need.", "Please approve the invoice.", "work-words", "Please do the needful.", "Please approve my leave."),
  r("kindly-revert", /\bkindly\s+revert\b/gi, "*Revert* means *go back*, so *kindly revert* confuses many readers; ask for a reply, with a date.", "Could you reply by Friday?", "formal-casual", "Kindly revert at the earliest.", "Could you reply by Friday?"),
  r("revert-back", /\brevert(?:ed|ing|s)?\s+back\b/gi, "*back* is extra; *revert* also means *go back to an old state*.", "reply / get back to you", "return-back", "I will revert back soon.", "I will get back to you soon."),
  r("return-back", /\b(?:return|reply)(?:ed|ing|s|ies|ied)?\s+back\b/gi, "*back* is already in *return* and *reply*.", "return / reply", "return-back", "Please return back the book.", "Please return the book."),
  r("out-of-station", /\bout\s+of\s+station\b/gi, "*Out of station* is used only in India; elsewhere people say *out of town* or *travelling*.", "out of town / travelling", "work-words", "I am out of station this week.", "I am out of town this week."),
  r("intimate-you", /\bintimate\s+(?:you|me|us|him|her|them)\b/gi, "*intimate* usually means *very personal* outside India.", "let you know / inform you", "work-words", "I will intimate you tomorrow.", "I will let you know tomorrow."),
  r("prepone", /\bprepone[ds]?\b/gi, "*Prepone* is used only in India; elsewhere people say *bring forward*.", "bring forward / move earlier", "phrase-mistakes", "Can we prepone the meeting?", "Can we bring the meeting forward?"),
  r("passed-out", /\bpassed\s+out\s+(?:of|from)\b/gi, "Outside India, *passed out* means fainted.", "graduated from", "phrasal-work", "I passed out from Anna University.", "I graduated from Anna University."),
  r("is-informed", /\bit\s+is\s+(?:hereby\s+)?informed\s+that\b/gi, "*It is informed that* is old-fashioned office English; *Please note that* is clear and polite.", "Please note that…", "passive-voice", "It is informed that the office is closed.", "Please note that the office is closed."),
  r("getting-late", /\b(?:I\s+am|I'm|I’m)\s+getting\s+late\b/gi, "*Getting late* is about the time (*It's getting late*); about yourself, say *I'm running late*.", "I'm running late.", "verb-words", "Sorry, I'm getting late.", "Sorry, I'm running late."),
  r("cut-joke", /\bcut(?:s|ting)?\s+(?:a\s+|the\s+)?jokes?\b/gi, "In English we don't *cut* a joke; we *crack* or *tell* one.", "crack a joke", "speech-traps", "He cut a joke in class.", "He cracked a joke in class."),
  r("put-call", /\bput\s+a\s+call\b/gi, "*Put a call* is translated word by word; just *call* someone.", "call / make a call / give someone a call", "speech-traps", "I'll put a call to the office.", "I'll call the office."),
  r("do-one-thing", /\bdo\s+one\s+thing\b/gi, "*Do one thing* sounds like an order to many listeners; ask politely: *Could you…?*", "Why don't you…? / Could you…?", "speech-traps", "Do one thing, send it today.", "Could you send it today?"),
  // Verbs and their patterns
  r("discuss-about", /\bdiscuss(?:ed|es|ing)?\s+about\b/gi, "*discuss* already includes *about*.", "discuss the plan", "discuss-about", "Let's discuss about the budget.", "Let's discuss the budget."),
  r("cope-up", /\bcop(?:e|ed|es|ing)\s+up\s+with\b/gi, "*cope* takes *with*, no *up*.", "cope with", "phrasal-work", "I can't cope up with the work.", "I can't cope with the work."),
  r("cant-able", /\b(?:can't|cannot|can not|can’t)\s+able\s+to\b/gi, "*can't* and *able to* mean the same: use one.", "I can't come. / I won't be able to come.", "plan-words", "I can't able to come.", "I can't come. I won't be able to come."),
  r("explain-me", /\bexplain(?:ed|s|ing)?\s+(?:me|us)\b/gi, "*explain* takes the thing, then *to* the person.", "explain it to me", "said-words", "Can you explain me the rules?", "Can you explain the rules to me?"),
  r("mention-about", /\bmention(?:ed|s|ing)?\s+about\b/gi, "*mention* takes no *about*.", "mentioned the delay", "said-words", "He mentioned about the delay.", "He mentioned the delay."),
  r("reply-me", /\brepl(?:y|ied|ies|ying)\s+(?:me|us|him|her)\b/gi, "*reply* needs *to*.", "reply to me", "said-words", "Please reply me soon.", "Please reply to me soon."),
  r("suggest-me-to", /\bsuggest(?:ed|s|ing)?\s+(?:me|us|him|her|them)\s+to\b/gi, "*Suggest* doesn't take *me to*; say *suggested that I…* or *suggested applying*.", "She suggested that I apply. / She suggested applying.", "said-words", "She suggested me to apply.", "She suggested that I apply."),
  r("said-me", /\bsaid\s+(?:me|us)\b/gi, "*Say* doesn't take a person straight after it; *tell* does: *told me*.", "told me / said to me", "reported-speech", "He said me to wait.", "He told me to wait."),
  r("told-that", /\b(?:he|she|they|we|I)\s+told\s+that\b/gi, "*Told* needs a person after it (*told me that*); without one, use *said that*.", "said that / told me that", "reported-speech", "She told that she was busy.", "She said that she was busy. I was told that it was free."),
  r("appreciate-for", /\bappreciate\s+for\b/gi, "*Appreciate* takes the thing directly, with no *for*: *appreciate your help*.", "I appreciate your help.", "verb-words", "I appreciate for your help.", "I appreciate your help."),
  r("reached-to", /\breach(?:ed|es)?\s+to\s+(?:the\s+)?[A-Za-z]/gi, "We *reach* a place directly, with no *to*.", "We reached Pune.", "verb-words", "We reached to the station late.", "We reached the station late."),
  r("look-forward-to-verb", /\blook(?:ing)?\s+forward\s+to\s+(?:meet|see|hear|work|talk|speak|join|visit|receive)\b/gi, "After *looking forward to*, use the -ing form: *to meeting*.", "looking forward to meeting you", "ing-or-to", "I am looking forward to meet you.", "I am looking forward to meeting you."),
  r("enjoy-to", /\benjoy(?:s|ed)?\s+to\s+(?!the\b|my\b|your\b|a\b)[a-z]+/gi, "*enjoy* takes -ing.", "I enjoy cooking.", "ing-or-to", "I enjoy to cook.", "I enjoy cooking."),
  r("if-will", /\bif\s+(?:it|we|they|he|she|I)\s+will\s+(?!be\s+so\s+kind)/gi, "After *if*, use the present for the future.", "If it rains, we'll stay home.", "if-real", "If it will rain, we will stay home.", "If it rains, we will stay home."),
  r("when-will", /\bwhen\s+(?:I|we|you|he|she|they)\s+will\s+(?:reach|arrive|get|come|finish|return)\b/gi, "After time words, use the present for the future.", "When I reach, I'll call you.", "time-words", "When I will reach, I will call you.", "When I reach, I will call you."),
  r("was-happened", /\b(?:was|were|is|has\s+been|have\s+been)\s+happened\b/gi, "*Happen* can't be passive: say *it happened*, not *it was happened*.", "The accident happened.", "passive-voice", "The meeting was happened yesterday.", "The meeting happened yesterday."),
  r("would-of", /\b(?:would|could|should|must|might)\s+of\b/gi, "It sounds like *of*, but the word is *have*.", "would have", "phrase-mistakes", "I would of called you.", "I would have called you."),
  // Feelings, strength, opinions
  r("very-much-adj", /\bvery\s+much\s+(?:happy|sad|good|bad|impressive|tasty|confusing|important|interested|beautiful|nice|tired|worried|excited)\b/gi, "*Very much* doesn't go before words like *happy*; say *really happy* or *very happy*.", "really happy / delighted", "feeling-words", "I am very much happy.", "I am really happy. Thank you very much."),
  r("have-tension", /\b(?:have|having|has|got)\s+(?:a\s+lot\s+of\s+|so\s+much\s+|no\s+)?tension\b/gi, "*Tension* for worry is used only in India; say *I'm worried* or *I'm stressed*.", "I'm worried / stressed about…", "feeling-words", "I have tension about the exam.", "I'm worried about the exam."),
  r("angry-on", /\bangry\s+on\b/gi, "English says *angry with* a person.", "angry with me", "feeling-words", "She is angry on me.", "She is angry with me."),
  r("proud-for", /\bproud\s+for\b/gi, "English says *proud of*.", "proud of you", "feeling-words", "I'm proud for my son.", "I'm proud of my son."),
  r("very-unique", /\bvery\s+unique\b/gi, "*unique* means the only one: it can't be *very*.", "unique / very unusual", "strong-words", "It's a very unique idea.", "It's a unique idea."),
  r("more-better", /\bmore\s+(?:better|worse|bigger|smaller|easier|cheaper|faster|nicer)\b/gi, "*better* already means *more good*.", "better / much better", undefined, "This is more better.", "This is much better."),
  r("according-to-me", /\baccording\s+to\s+me\b/gi, "*According to* is for what other people say; for your own view, say *In my opinion* or *I think*.", "In my opinion, … / I think…", "opinion-words", "According to me, it's too late.", "In my opinion, it's too late."),
  r("am-agree", /\b(?:I|we|they|you)\s+(?:am|are)\s+(?:not\s+)?(?:agree|disagree)\b/gi, "*Agree* is a verb, so it takes no *am*: *I agree*, *I don't agree*.", "I agree. / I don't agree.", "opinion-words", "I am not agree with you.", "I don't agree with you."),
  r("having-doubt", /\b(?:I\s+am|I'm|I’m)\s+having\s+a\s+doubt\b/gi, "In India *doubt* often means *question*; elsewhere it means *not believing*. Say *I have a question*.", "I have a question.", "different-meanings", "Sir, I'm having a doubt.", "Sir, I have a question."),
  // Linking
  r("although-but", /\b(?:although|though|even\s+though)\b[^.!?]*?,\s*but\b/gi, "Use one contrast word, not both.", "Although it was late, we stayed. / It was late, but we stayed.", "contrast-links", "Although it was late, but we stayed.", "Although it was late, we stayed."),
  r("despite-of", /\bdespite\s+of\b/gi, "*despite* takes no *of*.", "despite the rain / in spite of the rain", "contrast-links", "Despite of the rain, we went.", "Despite the rain, we went."),
  r("so-therefore", /\bso\s+therefore\b/gi, "*So* and *therefore* mean the same; use just one.", "so / therefore", "result-links", "It rained, so therefore we stayed in.", "It rained, so we stayed in."),
  r("reason-because", /\breason\s+(?:is|was)\s+because\b/gi, "*The reason* and *because* say the same thing; use *The reason is that…*", "The reason is that…", "reason-words", "The reason is because I was ill.", "The reason is that I was ill."),
  r("because-of-clause", /\bbecause\s+of\s+(?:I|we|you|he|she|they|it)\s+(?:was|were|am|is|are|had|have|did|missed|lost|got)\b/gi, "*because of* takes a noun; a sentence needs *because*.", "Because I was late, …", "join-words", "Because of I was late, I missed it.", "Because I was late, I missed it."),
  // Collocations
  r("did-mistake", /\b(?:do|did|does|doing)\s+(?:a\s+|many\s+|some\s+)?mistakes?\b/gi, "English says *make* a mistake.", "made a mistake", "collocation-words", "I did a mistake.", "I made a mistake."),
  r("strong-rain", /\bstrong\s+rain\b/gi, "English says *heavy* rain.", "heavy rain", "collocation-words", "There was strong rain.", "There was heavy rain."),
  r("high-traffic", /\bhigh\s+traffic\b/gi, "English says *heavy* traffic.", "heavy traffic", "collocation-words", "There is high traffic today.", "There is heavy traffic today."),
  r("give-attention", /\bgive\s+attention\b/gi, "English says *pay* attention.", "pay attention", "collocation-words", "Please give attention.", "Please pay attention."),
  // Opposites
  r("bad-opposite", /\b(?:unpossible|unhonest|unlegal|unregular|unresponsible|dishappy)\b/gi, "Some words make their opposite with *im-*, *il-*, *ir-* or *dis-*, not *un-*: *impossible*, *dishonest*.", "impossible, dishonest, illegal, irregular, irresponsible, unhappy", "opposite-words", "That is unpossible.", "That is impossible."),
];

/** Weak words (Unit 17): a suggestion, not an error. Phrases that use them correctly are skipped. */
export const weakWords: { word: RegExp; label: string; suggestion: string; lesson: string; skip?: RegExp }[] = [
  { word: /\bnice\b/gi, label: "nice", suggestion: "Say what kind: delicious, pleasant, kind, helpful, comfortable…", lesson: "food-words" },
  { word: /\bgood\b/gi, label: "good", suggestion: "Say what was good: clear, thorough, helpful, tasty, reliable…", lesson: "praise-words", skip: /\bgood\s+(?:morning|afternoon|evening|night|luck|bye)\b/gi },
  { word: /\bbad\b/gi, label: "bad", suggestion: "Say what kind of bad: faulty, late, rude, unreliable, disappointing…", lesson: "problem-words", skip: /\bbad\s+(?:luck|cold|news|weather)\b/gi },
  { word: /\bvery\b/gi, label: "very", suggestion: "Try one strong word: very tired → exhausted, very big → huge.", lesson: "strong-words", skip: /\b(?:very\s+much|very\s+well)\b/gi },
  { word: /\b(?:things|stuff)\b/gi, label: "things / stuff", suggestion: "Name the actual things.", lesson: "reply-words" },
  { word: /\ba\s+lot\s+of\b/gi, label: "a lot of", suggestion: "In formal writing: many, plenty of, a great deal of, a large number of.", lesson: "change-words" },
];

/** Text-speak and shouting, flagged in work writing. */
export const textSpeak = /\b(?:u|ur|pls|plz|thx|tnx|msg|gud|nd|tmrw|tmrrw|bcoz|coz)\b/gi;
/** Upper-case words that are normal (not shouting). */
export const ACRONYMS = new Set(["ASAP", "KYC", "UPI", "GST", "OTP", "PIN", "ATM", "PAN", "HR", "IT", "CEO", "PDF", "ID", "CV", "NOTICE", "URGENT", "FYI", "ETA", "EOD", "OOO", "IST", "BSc", "MBA", "MSc", "BCom", "NGO", "SIM", "UK", "USA", "UAE", "EMI", "PNR", "AC", "TV", "DD", "MM", "YYYY", "N/A", "NB"]);
