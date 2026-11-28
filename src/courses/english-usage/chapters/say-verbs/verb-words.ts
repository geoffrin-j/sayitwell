import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Precise verbs instead of get, go, look, like, want, give, put.

export const verbWords: Topic = {
  id: "verb-words",
  ...usageLesson("verb-words", {
    title: "Stronger everyday verbs: better than “get” and “go”",
    summary: "Precise verbs instead of all-purpose ones: get → receive, earn, reach, understand; go → travel, commute, head, rush, drop by; look → glance, stare, check, browse; like and want → enjoy, appreciate, prefer, would like; give → offer, provide, share; plus useful work verbs (clarify, confirm, postpone, prioritise, cope with, hesitate) and slips like appreciate for, cope up with, clarify me and I'm getting late.",
    notes: [
      {
        heading: "When “get” is doing too much",
        text: "*Get* and *go* are never wrong in speech, but in writing a precise verb is clearer:\n- *I got your email.* → I **received** your email.\n- *She gets ₹40,000 a month.* → She **earns** ₹40,000 a month.\n- *We got to Pune at six.* → We **reached** Pune at six. / **arrived in** Pune\n- *I didn't get the joke.* → I didn't **understand** the joke.",
      },
      {
        heading: "Go, look, like, want, give",
        text: "- **go** → **travel** (a distance), **commute** (to work every day), **head** (to a place: *I'm heading home*), **rush** (fast), **drop by** (a short visit)\n- **look** → **glance** (quickly), **stare** (for a long time), **check**, **examine** (carefully), **browse** (shops, websites), **notice** (see something)\n- **like** → **enjoy**, **appreciate**, **be keen on**, **be fond of**, **prefer** (like more)\n- **want** → **would like** (polite), **hope to**, **be keen to**\n- **give** → **offer**, **provide**, **share**, **hand** (*hand it over*)",
      },
      {
        heading: "Useful verbs for work",
        text: "- **clarify**: make clear (*Could you clarify the deadline?*)\n- **confirm**: say it's definite (*Please confirm by Monday.*)\n- **postpone** / **bring forward**: move later / earlier (see Unit 20)\n- **prioritise**: do the most important first\n- **cope with** / **handle** / **manage**: deal with something hard\n- **resolve**: fix a problem\n- **acknowledge**: say you've received or noticed it\n- **hesitate**: *Please don't hesitate to call me.*\n- **overcome**: succeed despite a difficulty",
      },
      {
        heading: "Watch the small words",
        tone: "tip",
        text: "- **appreciate** + thing, no *for*: **I appreciate your help.** / **I'd appreciate it if you could…**\n- **cope with**, never *cope up with*\n- **clarify** + thing: **Could you clarify this for me?** Never *clarify me*.\n- **reach** + place, no *to*: **We reached Delhi.** (*arrive in / at*)\n- **I'm running late**, not *I'm getting late*",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *I commute to Kakkanad by metro.* Natural.\n- *We'd like to book a table for four.* Natural.\n- *I'll obtain a coffee from the canteen.* A bit much: **get** a coffee. Plain words are fine in speech.\n- *She stared at her phone for a second.* Odd: a quick look is **glanced**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I appreciate for your support* → **I appreciate your support.**\n- *I can't cope up with the work* → **I can't cope with the work.**\n- *Kindly clarify me* → **Could you clarify this for me?**\n- *We reached to the station late* → **We reached the station late.**\n- *Sorry, I'm getting late* → **Sorry, I'm running late.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "receive / earn / reach", meaning: "get a message / get money for work / get to a place." },
        { term: "commute", meaning: "Travel to work or college every day." },
        { term: "clarify / confirm", meaning: "Make clear / say it's definite." },
        { term: "appreciate", meaning: "Be thankful for: appreciate your help (no for)." },
      ],
      points: ["Get and go are fine in speech; be precise in writing.", "Plain verbs beat grand ones (get a coffee, not obtain).", "cope with; reach a place; I'm running late."],
      mistakes: ["appreciate for", "cope up with", "clarify me", "reached to", "I'm getting late"],
      tip: "Ask: get what, how? Money → earn. Place → reach. Email → receive.",
    },
    choose: [
      { name: "earn", question: "Most precise: *He gets ₹30,000 a month at the bank.*", right: ["He earns ₹30,000 a month at the bank.", "Yes: money for work."], wrong: [["He receives ₹30,000 a month at the bank.", "Possible, but *earns* says it's his pay."], ["He reaches ₹30,000 a month at the bank.", "*Reach* is for places."], ["He obtains ₹30,000 a month at the bank.", "Too formal and odd."]] },
      { name: "appreciate", question: "Which is correct?", right: ["I appreciate your help.", "Yes."], wrong: [["I appreciate for your help.", "No *for*."], ["I appreciate to your help.", "No *to*."], ["I am appreciate your help.", "No *am*."]] },
      { name: "late", question: "You're stuck in traffic before a meeting. Best message?", right: ["Sorry, I'm running late. I'll be there in ten minutes.", "Yes."], wrong: [["Sorry, I'm getting late. I'll be there in ten minutes.", "Indian English: *running late*."], ["Sorry, I'm becoming late. I'll be there in ten minutes.", "Not natural."], ["Sorry, I'm late-running. I'll be there in ten minutes.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Notice the precise verb in each one.",
      lines: ["I received your email this morning.", "I commute to work by bus.", "Sorry, I'm running late.", "Could you clarify the deadline?", "I really appreciate your help."],
    },
    message: {
      prompt: "An email to a new manager. Tap every sentence with a **mistake** in the verb. There are 4.",
      segments: [
        ok("Dear Ms Varghese,", "Correct.", true),
        ok("Thank you for the welcome pack; I received it yesterday.", "Correct."),
        err(1, "I appreciate for your time on the first day.", "**I appreciate your time…** (no *for*)"),
        err(2, "Could you clarify me which team I will join?", "**Could you clarify which team I will join?**"),
        err(3, "I reached to Kochi on Sunday and found a flat near the office.", "**I reached Kochi on Sunday…** (no *to*)"),
        err(4, "I'm sure I can cope up with the training schedule.", "**cope with** (no *up*)"),
        ok("Please don't hesitate to contact me if you need anything.", "Correct.", true),
      ],
      ideas: ["appreciate for → appreciate", "clarify me which → clarify which", "reached to → reached", "cope up with → cope with"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I appreciate for your patience.*", answers: ["I appreciate your patience.", "I really appreciate your patience."], why: "No *for*." },
      { name: "fix2", question: "Correct the sentence and type it: *We reached to the hotel at midnight.*", answers: ["We reached the hotel at midnight.", "We arrived at the hotel at midnight.", "We got to the hotel at midnight."], why: "*reach* + place, no *to*." },
    ],
    teach: {
      prompt: "Teach it: when should you replace “get” and “go”, and what small words go wrong?",
      model: "Get and go are fine in speech, but in writing a precise verb is clearer: receive an email, earn money, reach a place, understand a joke; travel, commute, head home, drop by. For look, use glance (quickly), stare (long), check or browse. Don't overdo it: get a coffee is better than obtain a coffee. Watch the small words: appreciate your help (no for), cope with (not cope up with), reach Delhi (no to), clarify something, and say I'm running late, not I'm getting late.",
    },
    exam: {
      sort: { question: "Which verb fits?", columns: ["earn", "reach", "receive"], rows: [["___ a salary", 0], ["___ the airport", 1], ["___ a parcel", 2], ["___ a reply", 2]], why: "Money: earn; place: reach; things sent: receive." },
      tap: { question: "Tap the extra word.", text: "I need help to cope [up] with my studies.", why: "*cope with*." },
      fix: { question: "Correct the sentence and type it: *Sorry, I'm getting late for class.*", answers: ["Sorry, I'm running late for class.", "Sorry, I'm late for class.", "Sorry, I'm going to be late for class.", "Sorry, I'll be late for class."], why: "*running late*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "verb-words.p-receive",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Most precise in an email: *I got your letter on Monday.*",
      "options": [
        {
          "text": "I obtained your letter on Monday.",
          "feedback": "Odd."
        },
        {
          "text": "I reached your letter on Monday.",
          "feedback": "*Reach* is for places."
        },
        {
          "text": "I received your letter on Monday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I earned your letter on Monday.",
          "feedback": "*Earn* is for money."
        }
      ]
    },
    {
      "id": "verb-words.p-commute",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You travel from Aluva to Kakkanad for work every day. You:",
      "options": [
        {
          "text": "postpone",
          "feedback": "That's move later."
        },
        {
          "text": "browse",
          "feedback": "That's for shops and websites."
        },
        {
          "text": "commute",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "glance",
          "feedback": "That's a quick look."
        }
      ]
    },
    {
      "id": "verb-words.p-reach",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We reached at Chennai at noon.",
          "feedback": "No *at*."
        },
        {
          "text": "We reached Chennai at noon.",
          "correct": true,
          "feedback": "Yes: no *to*."
        },
        {
          "text": "We reached to Chennai at noon.",
          "feedback": "No *to*."
        },
        {
          "text": "We reached in Chennai at noon.",
          "feedback": "No *in*."
        }
      ]
    },
    {
      "id": "verb-words.p-cope",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "She coped with the pressure.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She coped up the pressure.",
          "feedback": "Not correct."
        },
        {
          "text": "She coped on the pressure.",
          "feedback": "*cope with*."
        },
        {
          "text": "She coped up with the pressure.",
          "feedback": "No *up*."
        }
      ]
    },
    {
      "id": "verb-words.p-glance",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You looked at your watch for one second. You:",
      "options": [
        {
          "text": "browsed it",
          "feedback": "That's for shops and websites."
        },
        {
          "text": "glanced at it",
          "correct": true,
          "feedback": "Yes: a quick look."
        },
        {
          "text": "stared at it",
          "feedback": "That's a long look."
        },
        {
          "text": "examined it",
          "feedback": "That's a careful look."
        }
      ]
    },
    {
      "id": "verb-words.p-plain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a chat with a friend, which is most natural?",
      "options": [
        {
          "text": "I'll get us some tea.",
          "correct": true,
          "feedback": "Yes: *get* is fine in speech."
        },
        {
          "text": "I'll procure us some tea.",
          "feedback": "Too grand."
        },
        {
          "text": "I'll acquire us some tea.",
          "feedback": "Too grand."
        },
        {
          "text": "I'll obtain us some tea.",
          "feedback": "Too grand for a chat."
        }
      ]
    },
    {
      "id": "verb-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I appreciate [for] your help.",
      "explanation": "*appreciate your help*.",
      "form": "tap"
    },
    {
      "id": "verb-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "How will you cope [up] with two jobs?",
      "explanation": "*cope with*.",
      "form": "tap"
    },
    {
      "id": "verb-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "We reached [to] the office by nine.",
      "explanation": "*reached the office*.",
      "form": "tap"
    },
    {
      "id": "verb-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Sorry, I'm [getting] late; I'll be there soon.",
      "explanation": "*running late*.",
      "form": "tap"
    },
    {
      "id": "verb-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Could you clarify [me] the new process?",
      "explanation": "*clarify the new process (for me)*.",
      "form": "tap"
    },
    {
      "id": "verb-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that doesn't fit: a long look.",
      "text": "He [glanced] at the painting for ten minutes.",
      "explanation": "*stared* / *looked*.",
      "form": "tap"
    },
    {
      "id": "verb-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which verb fits?",
      "columns": [
        "earn",
        "reach",
        "receive"
      ],
      "rows": [
        {
          "label": "money for work",
          "answer": [
            0
          ]
        },
        {
          "label": "a place",
          "answer": [
            1
          ]
        },
        {
          "label": "an email",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Precise verbs for get.",
      "form": "table"
    },
    {
      "id": "verb-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I appreciate your help.",
          "answer": [
            0
          ]
        },
        {
          "label": "I appreciate for your help.",
          "answer": [
            1
          ]
        },
        {
          "label": "We reached Pune.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "No for; no to.",
      "form": "table"
    },
    {
      "id": "verb-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural or a bit much in a chat?",
      "columns": [
        "natural",
        "a bit much"
      ],
      "rows": [
        {
          "label": "I'll get some snacks.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'll procure some snacks.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm heading home.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm proceeding to my residence.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Plain verbs in speech.",
      "form": "table"
    },
    {
      "id": "verb-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I appreciate for your help.*",
      "fields": [
        {
          "answers": [
            "I appreciate your help.",
            "I really appreciate your help."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *for*.",
      "form": "fix"
    },
    {
      "id": "verb-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We reached to the airport late.*",
      "fields": [
        {
          "answers": [
            "We reached the airport late.",
            "We arrived at the airport late.",
            "We got to the airport late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *to*.",
      "form": "fix"
    },
    {
      "id": "verb-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I can't cope up with this heat.*",
      "fields": [
        {
          "answers": [
            "I can't cope with this heat."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *up*.",
      "form": "fix"
    },
    {
      "id": "verb-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Use one verb for *get money for work* and type the sentence: *She gets ₹50,000 a month.*",
      "fields": [
        {
          "answers": [
            "She earns ₹50,000 a month.",
            "She earns 50,000 rupees a month."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*earns*.",
      "form": "fix"
    },
    {
      "id": "verb-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite in international English and type it: *Sorry, I'm getting late.*",
      "fields": [
        {
          "answers": [
            "Sorry, I'm running late.",
            "Sorry, I'm late.",
            "Sorry, I'm going to be late.",
            "Sorry, I'll be late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*running late*.",
      "form": "fix"
    },
    {
      "id": "verb-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Kindly clarify me the deadline.*",
      "fields": [
        {
          "answers": [
            "Could you clarify the deadline?",
            "Could you clarify the deadline for me?",
            "Please clarify the deadline.",
            "Please could you clarify the deadline?",
            "Could you please clarify the deadline?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*clarify the deadline*.",
      "form": "fix"
    },
    {
      "id": "verb-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two precise verbs for *get*, with an example of each. [2]",
      "modelAnswer": "Earn, for money: She earns ₹30,000 a month.\nReceive, for things sent: I received your email (or reach, for places).",
      "form": "short"
    },
    {
      "id": "verb-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When is *get* better than a precise verb? [2]",
      "modelAnswer": "In everyday speech, get is natural and never wrong.\nA grand verb like obtain sounds odd in a chat: I'll get some tea.",
      "form": "short"
    },
    {
      "id": "verb-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct these three: *appreciate for your help*, *cope up with*, *reached to Delhi*. [3]",
      "modelAnswer": "Appreciate your help (no for).\nCope with (no up).\nReached Delhi (no to).",
      "form": "short"
    },
  ],
  // practice-bank:end
};
