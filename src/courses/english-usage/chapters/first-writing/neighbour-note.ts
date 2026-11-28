import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories), gap check 4. A note to a neighbour.

export const neighbourNote: Topic = {
  id: "neighbour-note",
  ...usageLesson("neighbour-note", {
    title: "A note to a neighbour",
    summary: "Writing a short, polite note or message to a neighbour or someone in your building you don't know well: say who you are (I'm Anu from flat 4B), the reason in one or two sentences, a clear and kind request (Could you…, please?), when or how to reach you, and a friendly close; asking about a problem without blaming (I'm not sure if you know, but…), and slips like Kindly do the needful, Don't make noise, Your water is leaking into my house and notes with no name.",
    workshop: "Choose friendly lines, soften a blunt note, then write your own note to a neighbour.",
    notes: [
      {
        heading: "Who you are, first",
        text: "Your neighbour may not know your name. Start with it:\n- **Hello, I'm Anu from flat 4B, just below you.**\n- **Hi, this is Ravi from the house with the green gate.**\nA note with no name feels like a complaint from a stranger.",
      },
      {
        heading: "The reason and the request",
        text: "Keep it short and friendly:\n- *A parcel for you was left with me today. **Could you collect it** after 6 pm?*\n- *The building water tank will be cleaned on Sunday. **Could you store some water** on Saturday night?*\n- *I'm having a small get-together on Friday evening. **Sorry in advance** if it's a bit noisy; we'll finish by ten.*",
      },
      {
        heading: "A problem, without blaming",
        text: "Start softly, describe the problem, and suggest a way forward:\n- ***I'm not sure if you know, but** water from your balcony drips onto our clothesline when you water the plants. **Would it be possible to** water them before eight? Thanks so much.*\nNot: *Your water is spoiling my clothes. Stop it.*",
      },
      {
        heading: "End with how to reach you",
        text: "- **I'm home after 6 pm.** / **My number is…** / **Knock any time.**\n- **Thanks so much, Anu (4B)**\nA friendly close keeps the neighbour friendly too.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- No name: always say who you are\n- *Kindly do the needful* → **Could you…, please?**\n- *Don't make noise* → **Could you keep the noise down after ten, please?**\n- *Your water is leaking into my house* (blaming) → **I'm not sure if you know, but some water is coming through our ceiling.**\n- ALL CAPITALS or !!!: it sounds like shouting",
      },
    ],
    sheet: {
      definitions: [{ term: "keep the noise down", meaning: "Be quieter: a polite way to ask about noise." }],
      points: ["Who you are first.", "Reason, then a kind request.", "A problem without blaming; how to reach you; a friendly close."],
      mistakes: ["no name", "Don't make noise", "blaming"],
      tip: "*I'm not sure if you know, but…* starts a problem kindly.",
    },
    choose: [
      { name: "start", question: "Best first line for a note to a new neighbour?", right: ["Hello, I'm Anu from flat 4B, just below you.", "Yes: who you are."], wrong: [["To the person upstairs,", "Cold."], ["Respected Sir,", "Too formal for a neighbour."], ["URGENT", "Sounds like shouting."]] },
      { name: "noise", question: "Polite way to ask about late-night noise?", right: ["Could you keep the noise down after ten, please?", "Yes."], wrong: [["Don't make noise.", "An order."], ["Stop the noise at once.", "Rude."], ["Kindly do the needful.", "Unclear."]] },
      { name: "problem", question: "Water drips from upstairs onto your clothes. Best start?", right: ["I'm not sure if you know, but water from your balcony drips onto our clothesline.", "Yes: no blame."], wrong: [["Your water is spoiling my clothes.", "Blaming."], ["STOP THE WATER!!!", "Shouting."], ["You people are careless.", "Insulting."]] },
    ],
    write: {
      ideas: "request",
      task: "Write a note (40–80 words) to your neighbour in **flat 5C**, upstairs. A **parcel** for them was left with you **today**. Also, their **music was loud after 11 pm** last night: ask kindly if they could keep it down late at night. Say who you are and when you're home.",
      target: [40, 80],
      frame: [
        { label: "Who you are", hint: "*Hello, I'm… from flat…*" },
        { label: "The parcel", hint: "*A parcel for you was left with me today.*" },
        { label: "The noise, kindly", hint: "*I'm not sure if you know, but… Could you…?*" },
        { label: "Close", hint: "*I'm home after… Thanks so much, …*" },
      ],
      parts: [
        { label: "Who you are", pattern: /\b(?:I'm|I am|this is)\b[^.]*\b(?:flat|from)\b/i, missing: "Say who you are: *Hello, I'm Anu from flat 4B.*" },
        { label: "The parcel", pattern: /\bparcel\b/i, missing: "Mention the parcel you're keeping for them." },
        { label: "A kind request", pattern: /\b(?:could you|would you mind|would it be possible)\b/i, missing: "Ask kindly: *Could you…? / Would you mind…?*" },
      ],
      checklist: ["I said who I am.", "The parcel, clearly.", "The noise, without blaming.", "When I'm home.", "A friendly close with my name."],
      model: ["Hello, I'm Anu from flat 4C, just below you.", "A parcel for you was left with me today. Could you collect it this evening? I'm home after 6 pm.", "Also, I'm not sure if you know, but music from your flat carries down to us late at night. Could you keep it down after 11 pm, please? I ask because we have a baby who wakes easily.", "Thanks so much,\nAnu (4C)"],
    },
    teach: {
      prompt: "Teach it: how do you write a polite note to a neighbour?",
      model: "Start with who you are, because they may not know you: Hello, I'm Anu from flat 4B. Give the reason in a sentence or two, and make a kind request with Could you…, please? or Would you mind…? If there's a problem, start softly with I'm not sure if you know, but…, and don't blame. Say when you're home or how to reach you, and close in a friendly way with your name. Avoid Don't make noise, Kindly do the needful, capitals and !!!.",
    },
    exam: {
      sort: { question: "Friendly or unfriendly?", columns: ["friendly", "unfriendly"], rows: [["Could you keep the noise down after ten, please?", 0], ["Don't make noise.", 1], ["I'm not sure if you know, but…", 0], ["Your water is spoiling my clothes.", 1]], why: "Kind requests, no blame." },
      tap: { question: "Tap the order that should be a request.", text: "Hello, I'm Ravi from 2A. [Don't park in front of my gate.] Thanks.", why: "*Could you avoid parking in front of my gate, please?*" },
      fix: { question: "Make it polite and type it: *Don't make noise after ten.* (start *Could you*)", answers: ["Could you keep the noise down after ten, please?", "Could you please keep the noise down after ten?", "Could you keep the noise down after ten?"], why: "*keep the noise down*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "neighbour-note.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should a note to a new neighbour start with?",
      "options": [
        {
          "text": "nothing: just the request",
          "feedback": "Say who you are."
        },
        {
          "text": "the problem in capitals",
          "feedback": "Shouting."
        },
        {
          "text": "who you are: *I'm Anu from flat 4B*",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Respected Sir,",
          "feedback": "Too formal."
        }
      ]
    },
    {
      "id": "neighbour-note.p-noise",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Polite way to ask about noise?",
      "options": [
        {
          "text": "Could you keep the noise down after ten, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Stop the noise!",
          "feedback": "Rude."
        },
        {
          "text": "Kindly do the needful.",
          "feedback": "Unclear."
        },
        {
          "text": "Don't make noise.",
          "feedback": "An order."
        }
      ]
    },
    {
      "id": "neighbour-note.p-blame",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which starts a problem without blaming?",
      "options": [
        {
          "text": "Your water is spoiling my clothes.",
          "feedback": "Blaming."
        },
        {
          "text": "WHY IS THIS HAPPENING",
          "feedback": "Shouting."
        },
        {
          "text": "I'm not sure if you know, but…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You people are careless.",
          "feedback": "Insulting."
        }
      ]
    },
    {
      "id": "neighbour-note.p-parcel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A parcel for your neighbour is with you. Best line?",
      "options": [
        {
          "text": "A parcel for you was left with me today. I'm home after 6 pm.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Parcel is with me, come fast.",
          "feedback": "Rude."
        },
        {
          "text": "Kindly collect the parcel urgently.",
          "feedback": "Stiff."
        },
        {
          "text": "Take your parcel.",
          "feedback": "Too direct."
        }
      ]
    },
    {
      "id": "neighbour-note.p-close",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best close for a note?",
      "options": [
        {
          "text": "Yours faithfully,",
          "feedback": "Too formal."
        },
        {
          "text": "That's it.",
          "feedback": "Cold."
        },
        {
          "text": "No name at all",
          "feedback": "Say who you are."
        },
        {
          "text": "Thanks so much, Anu (4B)",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "neighbour-note.p-caps",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why avoid writing a note in CAPITALS?",
      "options": [
        {
          "text": "Capitals are wrong spelling.",
          "feedback": "No."
        },
        {
          "text": "Neighbours can't read capitals.",
          "feedback": "No."
        },
        {
          "text": "It sounds like shouting.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Capitals are hard to print.",
          "feedback": "Not the reason."
        }
      ]
    },
    {
      "id": "neighbour-note.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the order that should be a request.",
      "text": "Hello, I'm Ravi from 2A. [Don't park in front of my gate.]",
      "explanation": "*Could you avoid parking…, please?*",
      "form": "tap"
    },
    {
      "id": "neighbour-note.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part that says who the writer is.",
      "text": "[Hi, I'm Meera from flat 3D.] Your parcel is with me.",
      "explanation": "Who you are.",
      "form": "tap"
    },
    {
      "id": "neighbour-note.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the blaming line.",
      "text": "Hello, I'm Anu. [Your water is ruining my clothes.]",
      "explanation": "*I'm not sure if you know, but…*",
      "form": "tap"
    },
    {
      "id": "neighbour-note.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the kind request.",
      "text": "I'm not sure if you know, but your music is loud at night. [Could you keep it down after ten?]",
      "explanation": "A kind request.",
      "form": "tap"
    },
    {
      "id": "neighbour-note.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unclear phrase.",
      "text": "The tank will be cleaned on Sunday. [Kindly do the needful.]",
      "explanation": "Say what you need.",
      "form": "tap"
    },
    {
      "id": "neighbour-note.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap how to reach the writer.",
      "text": "Your parcel is with me. [I'm home after 6 pm.] Thanks, Anu",
      "explanation": "When you're home.",
      "form": "tap"
    },
    {
      "id": "neighbour-note.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Friendly or unfriendly?",
      "columns": [
        "friendly",
        "unfriendly"
      ],
      "rows": [
        {
          "label": "Could you collect it after six?",
          "answer": [
            0
          ]
        },
        {
          "label": "Come and take it.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thanks so much!",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Kind requests.",
      "form": "table"
    },
    {
      "id": "neighbour-note.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the note?",
      "columns": [
        "who you are",
        "request",
        "close"
      ],
      "rows": [
        {
          "label": "I'm Anu from 4B.",
          "answer": [
            0
          ]
        },
        {
          "label": "Could you store some water on Saturday?",
          "answer": [
            1
          ]
        },
        {
          "label": "Thanks so much, Anu",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts of a note.",
      "form": "table"
    },
    {
      "id": "neighbour-note.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Blaming or not blaming?",
      "columns": [
        "not blaming",
        "blaming"
      ],
      "rows": [
        {
          "label": "I'm not sure if you know, but water drips onto our clothes.",
          "answer": [
            0
          ]
        },
        {
          "label": "Your water is spoiling my clothes.",
          "answer": [
            1
          ]
        },
        {
          "label": "Would it be possible to water the plants before eight?",
          "answer": [
            0
          ]
        },
        {
          "label": "You never think about others.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Describe, don't blame.",
      "form": "table"
    },
    {
      "id": "neighbour-note.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it polite and type it: *Don't make noise after ten.* (start *Could you*)",
      "fields": [
        {
          "answers": [
            "Could you keep the noise down after ten, please?",
            "Could you please keep the noise down after ten?",
            "Could you keep the noise down after ten?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*keep the noise down*.",
      "form": "fix"
    },
    {
      "id": "neighbour-note.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Hello, I'm Anu from flat 4B."
      ],
      "explanation": "Who you are.",
      "form": "fix"
    },
    {
      "id": "neighbour-note.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Take your parcel from me.* (start *Could you*)",
      "fields": [
        {
          "answers": [
            "Could you collect your parcel from me, please?",
            "Could you please collect your parcel from me?",
            "Could you collect your parcel from me?",
            "Could you pick up your parcel from me, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "neighbour-note.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it softer and type it: *Your water is leaking into my house.* (start *I'm not sure if you know, but*)",
      "fields": [
        {
          "answers": [
            "I'm not sure if you know, but water is leaking into my house.",
            "I'm not sure if you know, but some water is leaking into my house.",
            "I'm not sure if you know, but water from your flat is leaking into my house."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No blame.",
      "form": "fix"
    },
    {
      "id": "neighbour-note.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you keep the noise down after ten, please?"
      ],
      "explanation": "A kind request.",
      "form": "fix"
    },
    {
      "id": "neighbour-note.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add who you are and type it: *Your parcel is with me.* (start *Hello, I'm Anu from flat 4B.*)",
      "fields": [
        {
          "answers": [
            "Hello, I'm Anu from flat 4B. Your parcel is with me."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Who you are first.",
      "form": "fix"
    },
    {
      "id": "neighbour-note.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why start a note to a neighbour with who you are? [2]",
      "modelAnswer": "Your neighbour may not know your name or flat.\nA note with no name feels like a complaint from a stranger.",
      "form": "short"
    },
    {
      "id": "neighbour-note.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you raise a problem without blaming? [2]",
      "modelAnswer": "Start softly: I'm not sure if you know, but…\nDescribe the problem and ask: Would it be possible to…?",
      "form": "short"
    },
    {
      "id": "neighbour-note.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a short note: your neighbour's parcel is with you, and you're home after 6 pm. [3]",
      "modelAnswer": "Hello, I'm Anu from flat 4B, just below you.\nA parcel for you was left with me today, and I'm home after 6 pm.\nThanks so much, Anu.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
