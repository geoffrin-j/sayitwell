import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure). Verb + -ing or verb + to.

export const ingOrTo: Topic = {
  id: "ing-or-to",
  ...usageLesson("ing-or-to", {
    title: "Enjoy cooking, decide to go: -ing or to?",
    summary: "Which verbs take -ing and which take to: enjoy, avoid, finish, suggest, mind, keep + -ing; want, decide, plan, hope, agree, promise, refuse, need + to; look forward to and be used to + -ing (to is a preposition there); stop, remember and try, which change meaning (stop smoking / stop to rest); and slips like I'm looking forward to meet you, I enjoy to cook, He suggested to go and Would you mind to close the door?",
    notes: [
      {
        heading: "Verbs + -ing",
        text: "**enjoy**, **avoid**, **finish**, **suggest**, **mind**, **keep**, **miss**, **practise**, **consider** + -ing:\n- I **enjoy cooking**. / **Avoid eating** late. / Have you **finished writing**?\n- She **suggested taking** the train. / Would you **mind closing** the door?",
      },
      {
        heading: "Verbs + to",
        text: "**want**, **decide**, **plan**, **hope**, **agree**, **promise**, **refuse**, **need**, **learn**, **offer** + to:\n- I **want to learn** French. / We **decided to stay**.\n- He **promised to call**. / She **refused to pay**.",
      },
      {
        heading: "When to is a preposition: -ing after it",
        tone: "tip",
        text: "In some phrases, **to** is a preposition, so the verb after it takes -ing:\n- **look forward to**: I'm **looking forward to meeting** you. (not *to meet*)\n- **be used to**: I'm **used to waking** up early.\n- **object to**, **when it comes to**: *When it comes to cooking, …*",
      },
      {
        heading: "Verbs that change meaning",
        text: "- **stop doing** = no longer do: He **stopped smoking**. / **stop to do** = stop in order to: We **stopped to buy** water.\n- **remember doing** = remember the past: I **remember meeting** her. / **remember to do** = don't forget: **Remember to lock** the door.\n- **try doing** = test an idea: **Try restarting** it. / **try to do** = make an effort: I **tried to lift** it.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I'm looking forward to meet you.* → **I'm looking forward to meeting you.**\n- *I enjoy to cook.* → **I enjoy cooking.**\n- *He suggested to go by bus.* → **He suggested going by bus.**\n- *Would you mind to wait?* → **Would you mind waiting?**\n- *We decided going early.* → **We decided to go early.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "+ -ing", meaning: "enjoy, avoid, finish, suggest, mind, keep." },
        { term: "+ to", meaning: "want, decide, plan, hope, agree, promise, refuse." },
        { term: "look forward to + -ing", meaning: "to is a preposition: looking forward to meeting." },
        { term: "stop / remember / try", meaning: "Meaning changes with -ing or to." },
      ],
      points: ["Learn the verb with its pattern.", "look forward to meeting.", "stop smoking ≠ stop to smoke."],
      mistakes: ["looking forward to meet", "enjoy to cook", "suggested to go", "mind to wait", "decided going"],
      tip: "Make two true sentences: one with enjoy + -ing, one with want + to.",
    },
    choose: [
      { name: "forward", question: "End of an email. Which is correct?", right: ["I look forward to hearing from you.", "Yes: *to* + -ing here."], wrong: [["I look forward to hear from you.", "After *look forward to*: -ing."], ["I look forward hearing from you.", "Needs *to*."], ["I look forward for hearing from you.", "*look forward to*."]] },
      { name: "enjoy", question: "Which is correct?", right: ["She enjoys painting at weekends.", "Yes."], wrong: [["She enjoys to paint at weekends.", "*enjoy* + -ing."], ["She enjoys paint at weekends.", "*painting*."], ["She is enjoy painting at weekends.", "No *is*."]] },
      { name: "decide", question: "Which is correct?", right: ["We decided to take the night bus.", "Yes."], wrong: [["We decided taking the night bus.", "*decide* + to."], ["We decided for taking the night bus.", "*decided to take*."], ["We decided take the night bus.", "Needs *to*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Notice -ing or to after each verb.",
      lines: ["I enjoy cooking.", "We decided to stay.", "I'm looking forward to meeting you.", "Would you mind closing the door?", "Remember to lock the door."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I look forward to meeting you."], why: "*look forward to* + -ing." },
      { name: "ord2", question: "Put the words in order.", answers: ["She promised to call me."], why: "*promise* + to." },
    ],
    message: {
      prompt: "An email to a new manager. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Dear Mr Nair,", "Correct.", true),
        ok("Thank you for the offer.", "Correct."),
        err(1, "I have decided accepting the job.", "**I have decided to accept the job.**"),
        err(2, "I enjoy to work with data, so this role suits me.", "**I enjoy working with data…**"),
        err(3, "Would you mind to send the joining details?", "**Would you mind sending…?**"),
        err(4, "I am looking forward to meet the team.", "**…looking forward to meeting the team.**"),
        ok("Kind regards, Asha", "Correct.", true),
      ],
      ideas: ["decided accepting → decided to accept", "enjoy to work → enjoy working", "mind to send → mind sending", "forward to meet → forward to meeting"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I am looking forward to see you.*", answers: ["I am looking forward to seeing you.", "I'm looking forward to seeing you."], why: "*to seeing*." },
      { name: "fix2", question: "Correct the sentence and type it: *He suggested to leave early.*", answers: ["He suggested leaving early.", "He suggested that we leave early.", "He suggested that we should leave early."], why: "*suggest* + -ing." },
    ],
    teach: {
      prompt: "Teach it: how do you know whether a verb takes -ing or to?",
      model: "Learn each verb with its pattern. Enjoy, avoid, finish, suggest, mind and keep take -ing: I enjoy cooking. Want, decide, plan, hope, agree, promise and refuse take to: We decided to stay. In look forward to and be used to, to is a preposition, so the verb takes -ing: I'm looking forward to meeting you. Stop, remember and try change meaning: stop smoking means no longer smoke, but stop to buy water means stop in order to buy it.",
    },
    exam: {
      sort: { question: "-ing or to?", columns: ["-ing", "to"], rows: [["enjoy ___", 0], ["decide ___", 1], ["avoid ___", 0], ["promise ___", 1]], why: "enjoy, avoid + -ing; decide, promise + to." },
      tap: { question: "Tap the wrong word.", text: "Would you mind [to open] the window?", why: "*opening*." },
      fix: { question: "Correct the sentence and type it: *I enjoy to read novels.*", answers: ["I enjoy reading novels."], why: "*enjoy* + -ing." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "ing-or-to.p-enjoy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*I enjoy ___ in the evening.*",
      "options": [
        {
          "text": "walking",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "to walk",
          "feedback": "*enjoy* + -ing."
        },
        {
          "text": "for walking",
          "feedback": "*enjoy walking*."
        },
        {
          "text": "walk",
          "feedback": "*walking*."
        }
      ]
    },
    {
      "id": "ing-or-to.p-want",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*I want ___ a new phone.*",
      "options": [
        {
          "text": "to buy",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "buy",
          "feedback": "Needs *to*."
        },
        {
          "text": "for buying",
          "feedback": "*want to buy*."
        },
        {
          "text": "buying",
          "feedback": "*want* + to."
        }
      ]
    },
    {
      "id": "ing-or-to.p-forward",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We look forward to see you.",
          "feedback": "*to seeing*."
        },
        {
          "text": "We look forward for seeing you.",
          "feedback": "*to*."
        },
        {
          "text": "We look forward seeing you.",
          "feedback": "Needs *to*."
        },
        {
          "text": "We look forward to seeing you.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "ing-or-to.p-mind",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Would you mind waiting a moment?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Would you mind wait a moment?",
          "feedback": "*waiting*."
        },
        {
          "text": "Would you mind to wait a moment?",
          "feedback": "*mind* + -ing."
        },
        {
          "text": "Would you mind for waiting a moment?",
          "feedback": "*mind waiting*."
        }
      ]
    },
    {
      "id": "ing-or-to.p-stop",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*He stopped smoking last year.* means:",
      "options": [
        {
          "text": "He stopped in order to smoke.",
          "feedback": "That's *stopped to smoke*."
        },
        {
          "text": "He smokes a little.",
          "feedback": "No."
        },
        {
          "text": "He started smoking.",
          "feedback": "Opposite."
        },
        {
          "text": "He no longer smokes.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "ing-or-to.p-remember",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Before you leave the house, which is right?",
      "options": [
        {
          "text": "Remember switching off the gas.",
          "feedback": "That's remembering the past."
        },
        {
          "text": "Remember for switching off the gas.",
          "feedback": "Not correct."
        },
        {
          "text": "Remember to switch off the gas.",
          "correct": true,
          "feedback": "Yes: don't forget."
        },
        {
          "text": "Remember switch off the gas.",
          "feedback": "Needs *to*."
        }
      ]
    },
    {
      "id": "ing-or-to.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I enjoy [to cook] on Sundays.",
      "explanation": "*cooking*.",
      "form": "tap"
    },
    {
      "id": "ing-or-to.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "We decided [going] by train.",
      "explanation": "*to go*.",
      "form": "tap"
    },
    {
      "id": "ing-or-to.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I'm looking forward to [meet] my cousins in Dubai.",
      "explanation": "*meeting*.",
      "form": "tap"
    },
    {
      "id": "ing-or-to.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "She suggested [to take] a taxi.",
      "explanation": "*taking*.",
      "form": "tap"
    },
    {
      "id": "ing-or-to.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Please avoid [to use] your phone while driving.",
      "explanation": "*using*.",
      "form": "tap"
    },
    {
      "id": "ing-or-to.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "I'm used to [wake] up at five.",
      "explanation": "*waking*.",
      "form": "tap"
    },
    {
      "id": "ing-or-to.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "-ing or to?",
      "columns": [
        "-ing",
        "to"
      ],
      "rows": [
        {
          "label": "enjoy",
          "answer": [
            0
          ]
        },
        {
          "label": "want",
          "answer": [
            1
          ]
        },
        {
          "label": "finish",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "enjoy, finish + -ing; want + to.",
      "form": "table"
    },
    {
      "id": "ing-or-to.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "-ing or to?",
      "columns": [
        "-ing",
        "to"
      ],
      "rows": [
        {
          "label": "suggest",
          "answer": [
            0
          ]
        },
        {
          "label": "decide",
          "answer": [
            1
          ]
        },
        {
          "label": "mind",
          "answer": [
            0
          ]
        },
        {
          "label": "promise",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "suggest, mind + -ing; decide, promise + to.",
      "form": "table"
    },
    {
      "id": "ing-or-to.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which meaning?",
      "columns": [
        "no longer do it",
        "stop in order to do it"
      ],
      "rows": [
        {
          "label": "stopped smoking",
          "answer": [
            0
          ]
        },
        {
          "label": "stopped to buy water",
          "answer": [
            1
          ]
        },
        {
          "label": "stopped eating meat",
          "answer": [
            0
          ]
        },
        {
          "label": "stopped to rest",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "stop + -ing vs stop + to.",
      "form": "table"
    },
    {
      "id": "ing-or-to.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I enjoy to read.*",
      "fields": [
        {
          "answers": [
            "I enjoy reading."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*enjoy* + -ing.",
      "form": "fix"
    },
    {
      "id": "ing-or-to.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I want to learn French."
      ],
      "explanation": "*want* + to.",
      "form": "fix"
    },
    {
      "id": "ing-or-to.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I am looking forward to meet you.*",
      "fields": [
        {
          "answers": [
            "I am looking forward to meeting you.",
            "I'm looking forward to meeting you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*to meeting*.",
      "form": "fix"
    },
    {
      "id": "ing-or-to.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *We decided going home.*",
      "fields": [
        {
          "answers": [
            "We decided to go home."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*decide* + to.",
      "form": "fix"
    },
    {
      "id": "ing-or-to.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We look forward to seeing you."
      ],
      "explanation": "*look forward to* + -ing.",
      "form": "fix"
    },
    {
      "id": "ing-or-to.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Would you mind to close the window?*",
      "fields": [
        {
          "answers": [
            "Would you mind closing the window?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*mind* + -ing.",
      "form": "fix"
    },
    {
      "id": "ing-or-to.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two verbs that take -ing and two that take to. [2]",
      "modelAnswer": "Enjoy and avoid take -ing: I enjoy cooking.\nWant and decide take to: I want to learn.",
      "form": "short"
    },
    {
      "id": "ing-or-to.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is it *looking forward to meeting*, not *to meet*? [2]",
      "modelAnswer": "In look forward to, to is a preposition.\nA verb after a preposition takes -ing: looking forward to meeting.",
      "form": "short"
    },
    {
      "id": "ing-or-to.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *stop smoking* and *stop to smoke*. [3]",
      "modelAnswer": "Stop smoking means no longer smoke.\nStop to smoke means stop doing something else in order to smoke.\nThe -ing or to after stop changes the meaning.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
