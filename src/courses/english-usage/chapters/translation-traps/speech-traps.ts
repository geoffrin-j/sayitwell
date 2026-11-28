import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 14 (Habits from Indian languages). Phrases translated word by word, and the natural English.

export const speechTraps: Topic = {
  id: "speech-traps",
  ...usageLesson("speech-traps", {
    title: "Translation traps: cut a joke, put a call, do one thing",
    summary: "Phrases that come from translating word by word, and what English speakers say instead: crack a joke (not cut a joke), make a call or call (not put a call), switch on the light (not on the light), Here's what you can do (not Do one thing), What can we do? (not What to do?), and answering the phone with Hello? or Hi, how can I help? (not Tell me); presented as habits shared across Indian languages, not as wrong Indian English.",
    notes: [
      {
        heading: "Why these slip in",
        text: "When we think in one language and speak in another, we often translate phrase by phrase. The words are English, but the phrase isn't one English speakers use, so listeners pause or misunderstand. These habits are shared across many Indian languages. The fix is to learn the English phrase **as one piece**.",
      },
      {
        heading: "Five traps and the English phrase",
        text: "1. *cut a joke* → **crack a joke** / **tell a joke**\n2. *put a call* → **make a call** / **call** / **give someone a call**\n3. *on the light / off the fan* → **switch on** the light / **switch off** the fan (on and off aren't verbs on their own)\n4. *Do one thing…* → **Here's what you can do…** / **Why don't you…?**\n5. *What to do?* (giving up) → **Oh well, there's nothing we can do.** / **What can we do?**",
      },
      {
        heading: "On the phone",
        tone: "tip",
        text: "Answering with *Tell me* sounds abrupt to many listeners. Try:\n- Friends: **Hi Anu!** / **Hey, what's up?**\n- Work: **Hello, this is Ravi.** / **Hi, how can I help?**",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *He cracked a joke and everyone laughed.* Natural.\n- *I'll give you a call tonight.* Natural.\n- *Do one thing, send me the file by five.* Odd to international listeners: **Could you send me the file by five?**\n- *On the AC, please.* Odd: **Switch on the AC, please.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *My uncle always cuts jokes.* → **My uncle always cracks jokes.**\n- *I'll put a call to the office.* → **I'll call the office.**\n- *Off the TV and come.* → **Switch off the TV and come.**\n- *Do one thing, take an auto.* → **Why don't you take an auto?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "crack a joke", meaning: "Not cut a joke." },
        { term: "make a call / give someone a call", meaning: "Not put a call." },
        { term: "switch on / switch off", meaning: "On and off aren't verbs alone." },
        { term: "Why don't you…?", meaning: "Instead of Do one thing…" },
      ],
      points: ["Learn the English phrase as one piece.", "These habits are shared across Indian languages.", "On the phone: Hello / Hi, how can I help?"],
      mistakes: ["cut a joke", "put a call", "on the light", "Do one thing", "What to do?"],
      tip: "Notice one phrase you translate in your head; look up the English way to say it.",
    },
    choose: [
      { name: "joke", question: "Which is natural?", right: ["He cracked a joke about the weather.", "Yes."], wrong: [["He cut a joke about the weather.", "*crack a joke*."], ["He made a joke cut about the weather.", "Not natural."], ["He broke a joke about the weather.", "*crack a joke*."]] },
      { name: "call", question: "Which is natural?", right: ["I'll call the bank tomorrow.", "Yes."], wrong: [["I'll put a call to the bank tomorrow.", "*call* / *make a call to*."], ["I'll do a call the bank tomorrow.", "Not natural."], ["I'll call to the bank tomorrow.", "*call* the bank (no *to*)."]] },
      { name: "suggest", question: "Your friend can't find a taxi. Most natural suggestion?", right: ["Why don't you book one on the app?", "Yes."], wrong: [["Do one thing, book one on the app.", "Translated: *Why don't you…?*"], ["One thing do, book on app.", "Not natural."], ["You do one thing booking.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Say each phrase as one piece.",
      lines: ["He always cracks jokes.", "I'll give you a call tonight.", "Could you switch off the fan?", "Why don't you take an auto?", "Oh well, there's nothing we can do."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["My uncle cracks the best jokes."], why: "*crack a joke*." },
      { name: "ord2", question: "Put the words in order.", answers: ["I'll give you a call later."], why: "*give someone a call*." },
    ],
    message: {
      prompt: "A message to a colleague. Tap every sentence with a **translated phrase**. There are 4.",
      segments: [
        ok("Hi Kiran,", "Correct.", true),
        err(1, "I put a call to the client this morning.", "**I called the client this morning.**"),
        ok("She wasn't happy about the delay.", "Correct."),
        err(2, "Do one thing, send her the new dates today.", "**Could you send her the new dates today?**"),
        err(3, "Also, please on the projector before the meeting.", "**switch on the projector**."),
        err(4, "And don't cut any jokes; she's very serious!", "**don't crack any jokes**."),
        ok("Thanks!", "Correct.", true),
      ],
      ideas: ["put a call → called", "Do one thing → Could you…?", "on the projector → switch on", "cut jokes → crack jokes"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *He cut a joke in class.*", answers: ["He cracked a joke in class.", "He told a joke in class.", "He made a joke in class."], why: "*crack a joke*." },
      { name: "fix2", question: "Correct the sentence and type it: *Off the lights before you leave.*", answers: ["Switch off the lights before you leave.", "Turn off the lights before you leave.", "Switch the lights off before you leave.", "Turn the lights off before you leave."], why: "*switch off*." },
    ],
    teach: {
      prompt: "Teach it: what is a translation trap, and how do you avoid it?",
      model: "A translation trap is a phrase built by translating word by word from another language. The words are English, but English speakers don't say it that way, so listeners pause or misunderstand. For example, say crack a joke, not cut a joke; make a call or call, not put a call; switch on the light, not on the light; Why don't you…?, not Do one thing. These habits are shared across many Indian languages. Learn the English phrase as one piece.",
    },
    exam: {
      sort: { question: "Natural or translated?", columns: ["natural", "translated"], rows: [["crack a joke", 0], ["cut a joke", 1], ["make a call", 0], ["put a call", 1]], why: "Learn the English phrase as one piece." },
      tap: { question: "Tap the translated word.", text: "Please [on] the fan; it's hot.", why: "*switch on*." },
      fix: { question: "Make it natural and type it: *Do one thing, call me after lunch.*", answers: ["Could you call me after lunch?", "Why don't you call me after lunch?", "Call me after lunch.", "Can you call me after lunch?", "Please call me after lunch."], why: "*Could you…?* / *Why don't you…?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "speech-traps.p-joke",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is natural?",
      "options": [
        {
          "text": "She cut a joke to break the silence.",
          "feedback": "*crack a joke*."
        },
        {
          "text": "She cracked a joke to break the silence.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She made cut a joke.",
          "feedback": "Not natural."
        },
        {
          "text": "She broke a joke to cut the silence.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "speech-traps.p-call",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is natural?",
      "options": [
        {
          "text": "I'll do a call to plumber.",
          "feedback": "Not natural."
        },
        {
          "text": "I'll call to the plumber.",
          "feedback": "*call the plumber*."
        },
        {
          "text": "I'll give the plumber a call.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'll put a call to the plumber.",
          "feedback": "*call* / *give someone a call*."
        }
      ]
    },
    {
      "id": "speech-traps.p-on",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is natural?",
      "options": [
        {
          "text": "Could you start on the geyser?",
          "feedback": "Not natural."
        },
        {
          "text": "Could you switch on the geyser?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Could you open the geyser?",
          "feedback": "*switch on*."
        },
        {
          "text": "Could you on the geyser?",
          "feedback": "*switch on*."
        }
      ]
    },
    {
      "id": "speech-traps.p-suggest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Most natural suggestion?",
      "options": [
        {
          "text": "One thing, you ask manager.",
          "feedback": "Not natural."
        },
        {
          "text": "You do one thing asking.",
          "feedback": "Not natural."
        },
        {
          "text": "Do one thing, ask your manager.",
          "feedback": "Translated."
        },
        {
          "text": "Why don't you ask your manager?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "speech-traps.p-phone",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Answering a work call. Best?",
      "options": [
        {
          "text": "Tell me.",
          "feedback": "Can sound abrupt."
        },
        {
          "text": "Speak.",
          "feedback": "Rude."
        },
        {
          "text": "Yes, tell.",
          "feedback": "Abrupt."
        },
        {
          "text": "Hello, this is Ravi. How can I help?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "speech-traps.p-whatdo",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The train is cancelled and there's nothing you can do. Natural reaction?",
      "options": [
        {
          "text": "Nothing to do only.",
          "feedback": "Not natural."
        },
        {
          "text": "What to do?",
          "feedback": "Translated."
        },
        {
          "text": "What to do, what to do.",
          "feedback": "Translated."
        },
        {
          "text": "Oh well, there's nothing we can do.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "speech-traps.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the translated word.",
      "text": "He always [cuts] jokes in meetings.",
      "explanation": "*cracks*.",
      "form": "tap"
    },
    {
      "id": "speech-traps.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the translated word.",
      "text": "Please [off] the AC before you leave.",
      "explanation": "*switch off*.",
      "form": "tap"
    },
    {
      "id": "speech-traps.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the translated word.",
      "text": "I'll [put] a call to the office.",
      "explanation": "*I'll call the office.*",
      "form": "tap"
    },
    {
      "id": "speech-traps.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the translated phrase.",
      "text": "[Do one thing], send me the photos.",
      "explanation": "*Could you send me the photos?*",
      "form": "tap"
    },
    {
      "id": "speech-traps.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the abrupt phone reply.",
      "text": "(phone rings) [Tell me.]",
      "explanation": "*Hello?* / *Hi, how can I help?*",
      "form": "tap"
    },
    {
      "id": "speech-traps.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the translated words.",
      "text": "The match is cancelled. [What to do]?",
      "explanation": "*Oh well, there's nothing we can do.*",
      "form": "tap"
    },
    {
      "id": "speech-traps.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Natural or translated?",
      "columns": [
        "natural",
        "translated"
      ],
      "rows": [
        {
          "label": "crack a joke",
          "answer": [
            0
          ]
        },
        {
          "label": "cut a joke",
          "answer": [
            1
          ]
        },
        {
          "label": "switch on",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Learn the English phrase.",
      "form": "table"
    },
    {
      "id": "speech-traps.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Natural or translated?",
      "columns": [
        "natural",
        "translated"
      ],
      "rows": [
        {
          "label": "give someone a call",
          "answer": [
            0
          ]
        },
        {
          "label": "put a call",
          "answer": [
            1
          ]
        },
        {
          "label": "Why don't you…?",
          "answer": [
            0
          ]
        },
        {
          "label": "Do one thing…",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Learn the English phrase.",
      "form": "table"
    },
    {
      "id": "speech-traps.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which fits?",
      "columns": [
        "Hi, how can I help?",
        "Why don't you…?",
        "Oh well."
      ],
      "rows": [
        {
          "label": "answering a work call",
          "answer": [
            0
          ]
        },
        {
          "label": "making a suggestion",
          "answer": [
            1
          ]
        },
        {
          "label": "accepting bad luck",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Natural phrases.",
      "form": "table"
    },
    {
      "id": "speech-traps.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Please on the light.*",
      "fields": [
        {
          "answers": [
            "Please switch on the light.",
            "Please turn on the light.",
            "Please switch the light on.",
            "Please turn the light on."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*switch on*.",
      "form": "fix"
    },
    {
      "id": "speech-traps.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could you switch off the fan?"
      ],
      "explanation": "*switch off*.",
      "form": "fix"
    },
    {
      "id": "speech-traps.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I put a call to the hospital.*",
      "fields": [
        {
          "answers": [
            "I called the hospital.",
            "I made a call to the hospital.",
            "I phoned the hospital.",
            "I rang the hospital."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*called*.",
      "form": "fix"
    },
    {
      "id": "speech-traps.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *He cut a joke about my hair.*",
      "fields": [
        {
          "answers": [
            "He cracked a joke about my hair.",
            "He made a joke about my hair.",
            "He told a joke about my hair."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*crack a joke*.",
      "form": "fix"
    },
    {
      "id": "speech-traps.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Why don't you call him tomorrow?"
      ],
      "explanation": "*Why don't you…?* instead of *Do one thing*.",
      "form": "fix"
    },
    {
      "id": "speech-traps.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it natural and type it: *Do one thing, take the metro.*",
      "fields": [
        {
          "answers": [
            "Why don't you take the metro?",
            "You could take the metro.",
            "Take the metro.",
            "How about taking the metro?",
            "Why not take the metro?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Why don't you…?*",
      "form": "fix"
    },
    {
      "id": "speech-traps.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a translation trap? Give an example. [2]",
      "modelAnswer": "A phrase translated word by word that English speakers don't use.\nFor example, cut a joke instead of crack a joke.",
      "form": "short"
    },
    {
      "id": "speech-traps.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can you answer the phone at work instead of *Tell me*? [2]",
      "modelAnswer": "Tell me can sound abrupt to many listeners.\nSay Hello, this is Ravi, or Hi, how can I help?",
      "form": "short"
    },
    {
      "id": "speech-traps.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct three translated phrases: *cut a joke*, *put a call*, *on the fan*. [3]",
      "modelAnswer": "Cut a joke becomes crack a joke.\nPut a call becomes make a call or call.\nOn the fan becomes switch on the fan.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
