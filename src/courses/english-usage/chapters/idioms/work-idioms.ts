import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 22 (Phrases and idioms). Five idioms heard at work, each with a plain alternative.

export const workIdioms: Topic = {
  id: "work-idioms",
  ...usageLesson("work-idioms", {
    title: "Work idioms: back to square one, on the same page",
    summary: "Five idioms you'll hear in offices and meetings, each with a plain alternative: touch base (contact briefly), back to square one (start again from the beginning), on the same page (agreeing, understanding the same thing), in the long run (over a long time) and the last straw (the final problem that makes someone give up); when they fit (chats, meetings) and when plain words are better (reports, international emails); and slips like touch the base, back to the square one and in long run.",
    notes: [
      {
        heading: "Five work idioms",
        text: "1. **touch base** = contact someone briefly: *Let's touch base on Friday.*\n2. **back to square one** = start again from the beginning: *The client rejected the design, so we're back to square one.*\n3. **on the same page** = agreeing, understanding the same thing: *Before we start, let's make sure we're on the same page.*\n4. **in the long run** = over a long time: *Training costs money, but it saves money in the long run.*\n5. **the last straw** = the final problem that makes someone give up: *The third late delivery was the last straw.*",
      },
      {
        heading: "Say it plainly instead",
        tone: "example",
        text: "- *touch base* → **talk briefly** / **check in**\n- *back to square one* → **starting again**\n- *on the same page* → **agreed** / **clear about the plan**\n- *in the long run* → **over time**\n- *the last straw* → **the final problem**",
      },
      {
        heading: "Where they fit",
        tone: "tip",
        text: "- **Fine:** meetings, calls, chats with colleagues.\n- **Plain words are better:** formal reports, letters, and emails to people whose first language isn't English; idioms can confuse them.\n- **Keep the exact words:** *touch the base* ✗, *back to the square one* ✗, *in long run* ✗, *on same page* ✗.",
      },
      {
        heading: "In a meeting",
        tone: "example",
        text: "**Manager:** The client didn't like the new logo, so we're **back to square one**. Let's make sure we're **on the same page** this time: what exactly do they want? I'll **touch base** with them tomorrow. It takes longer, but **in the long run** it'll save us time.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Let's touch the base tomorrow.* → **Let's touch base tomorrow.**\n- *We are back to the square one.* → **We're back to square one.**\n- *It will help in long run.* → **It will help in the long run.**\n- In a formal report: *We are now on the same page with the vendor.* → **We have now agreed the terms with the supplier.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "touch base", meaning: "Contact briefly." },
        { term: "back to square one", meaning: "Start again from the beginning." },
        { term: "on the same page", meaning: "Agreeing; understanding the same thing." },
        { term: "in the long run / the last straw", meaning: "Over time / the final problem." },
      ],
      points: ["Fine in meetings and chats.", "Plain words in reports and international emails.", "Keep the exact words."],
      mistakes: ["touch the base", "back to the square one", "in long run", "on same page"],
      tip: "Notice which idioms your colleagues use, and the plain words behind them.",
    },
    choose: [
      { name: "square", question: "*We're back to square one.* means:", right: ["We have to start again from the beginning.", "Yes."], wrong: [["We have finished.", "Opposite."], ["We moved to a new office.", "Not literal."], ["We are in the first place.", "Not quite."]] },
      { name: "base", question: "Which is correct?", right: ["Let's touch base next week.", "Yes."], wrong: [["Let's touch the base next week.", "No *the*."], ["Let's touch on base next week.", "No *on*."], ["Let's base touch next week.", "Wrong order."]] },
      { name: "plain", question: "An email to a supplier in Germany. Best?", right: ["Could we talk briefly on Friday to agree the plan?", "Yes: plain and clear."], wrong: [["Let's touch base Friday to get on the same page.", "Two idioms may confuse."], ["Let's touch the base and be same page.", "Wrong forms too."], ["Let's square one on Friday.", "Not correct."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then say the plain version of each.",
      lines: ["Let's touch base on Friday.", "The client said no, so we're back to square one.", "Let's make sure we're on the same page.", "It'll save money in the long run.", "That was the last straw."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["Let's touch base tomorrow."], why: "*touch base* = contact briefly." },
      { name: "ord2", question: "Put the words in order.", answers: ["We're back to square one."], why: "*back to square one* = start again." },
    ],
    message: {
      prompt: "Messages in a work group. Tap every message with a **wrong idiom** or one in the **wrong place**. There are 4.",
      segments: [
        err(1, "Kiran: The design was rejected; we're back to the square one.", "**back to square one**.", true),
        err(2, "Asha: Ok. Let's touch the base at 4 pm.", "**touch base**.", true),
        ok("Kiran: Sounds good. Let's make sure we're on the same page this time.", "Correct.", true),
        err(3, "Asha: Yes, it will save time in long run.", "**in the long run**.", true),
        err(4, "Kiran (formal report to the board): The vendor and we are now on the same page and it was the last straw.", "Too casual, and unclear: **We have now agreed the terms with the supplier.**", true),
      ],
      ideas: ["back to the square one → back to square one", "touch the base → touch base", "in long run → in the long run", "idioms in a formal report → plain words"],
    },
    fixes: [
      { name: "fix1", question: "Correct the idiom and type it: *Let's touch the base on Monday.*", answers: ["Let's touch base on Monday."], why: "*touch base*." },
      { name: "fix2", question: "Say it plainly and type it: *The client said no, so we're back to square one.*", answers: ["The client said no, so we're starting again.", "The client said no, so we have to start again.", "The client said no, so we need to start again.", "The client said no, so we're starting again from the beginning."], why: "*starting again*." },
    ],
    teach: {
      prompt: "Teach it: when should you use work idioms?",
      model: "Idioms like touch base (contact briefly), back to square one (start again), on the same page (agreeing), in the long run (over time) and the last straw (the final problem) are common in meetings and chats. Keep the exact words: touch base, not touch the base. In formal reports, letters and emails to people whose first language isn't English, plain words are better, because idioms can confuse. The plain version always works.",
    },
    exam: {
      sort: { question: "Which idiom?", columns: ["touch base", "in the long run", "the last straw"], rows: [["contact briefly", 0], ["over a long time", 1], ["the final problem", 2]], why: "Idiom meanings." },
      tap: { question: "Tap the extra word.", text: "We're back to [the] square one with this plan.", why: "*back to square one*." },
      fix: { question: "Correct the idiom and type it: *It's cheaper in long run.*", answers: ["It's cheaper in the long run.", "It is cheaper in the long run."], why: "*in the long run*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "work-idioms.p-base",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Let's touch base on Friday.* means:",
      "options": [
        {
          "text": "Let's play cricket on Friday.",
          "feedback": "Not literal."
        },
        {
          "text": "Let's talk briefly on Friday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Let's start the project on Friday.",
          "feedback": "No."
        },
        {
          "text": "Let's visit the office base.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "work-idioms.p-square",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*We're back to square one.* means:",
      "options": [
        {
          "text": "We have to start again.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We're in the first place.",
          "feedback": "Not quite."
        },
        {
          "text": "We moved offices.",
          "feedback": "No."
        },
        {
          "text": "We've finished.",
          "feedback": "Opposite."
        }
      ]
    },
    {
      "id": "work-idioms.p-page",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Let's make sure we're on the same page.* means:",
      "options": [
        {
          "text": "Let's make sure we agree and understand the plan.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Let's print one page.",
          "feedback": "No."
        },
        {
          "text": "Let's sit together.",
          "feedback": "No."
        },
        {
          "text": "Let's read the same book.",
          "feedback": "Not literal."
        }
      ]
    },
    {
      "id": "work-idioms.p-long",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "It's cheaper on the long run.",
          "feedback": "*in the long run*."
        },
        {
          "text": "It's cheaper in long run.",
          "feedback": "Needs *the*."
        },
        {
          "text": "It's cheaper in the long run.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's cheaper in a long run.",
          "feedback": "*the long run*."
        }
      ]
    },
    {
      "id": "work-idioms.p-straw",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*That was the last straw.* means:",
      "options": [
        {
          "text": "That was the first problem.",
          "feedback": "Opposite."
        },
        {
          "text": "That was the final problem; I've had enough.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "That was the last drink.",
          "feedback": "Not literal."
        },
        {
          "text": "That was easy.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "work-idioms.p-plain",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "An email to a supplier whose first language isn't English. Best?",
      "options": [
        {
          "text": "Let's touch base Friday to be on the same page.",
          "feedback": "Two idioms may confuse."
        },
        {
          "text": "Could we talk briefly on Friday?",
          "correct": true,
          "feedback": "Yes: plain."
        },
        {
          "text": "Let's touch the base.",
          "feedback": "Wrong form too."
        },
        {
          "text": "We are square one, Friday?",
          "feedback": "Not correct."
        }
      ]
    },
    {
      "id": "work-idioms.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "Let's touch [the] base tomorrow.",
      "explanation": "*touch base*.",
      "form": "tap"
    },
    {
      "id": "work-idioms.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "The client said no, so we're back to [the] square one.",
      "explanation": "*back to square one*.",
      "form": "tap"
    },
    {
      "id": "work-idioms.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the place where a word is missing.",
      "text": "It will pay off in [long] run.",
      "explanation": "*in the long run*.",
      "form": "tap"
    },
    {
      "id": "work-idioms.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the place where a word is missing.",
      "text": "Let's make sure we're on [same] page.",
      "explanation": "*on the same page*.",
      "form": "tap"
    },
    {
      "id": "work-idioms.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the idiom that doesn't fit a formal report.",
      "text": "We are now [on the same page] with the vendor.",
      "explanation": "*have agreed the terms*.",
      "form": "tap"
    },
    {
      "id": "work-idioms.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "The third delay was the last [stick].",
      "explanation": "*straw*.",
      "form": "tap"
    },
    {
      "id": "work-idioms.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which idiom?",
      "columns": [
        "touch base",
        "back to square one"
      ],
      "rows": [
        {
          "label": "contact briefly",
          "answer": [
            0
          ]
        },
        {
          "label": "start again",
          "answer": [
            1
          ]
        },
        {
          "label": "check in quickly",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Idiom meanings.",
      "form": "table"
    },
    {
      "id": "work-idioms.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which idiom?",
      "columns": [
        "on the same page",
        "in the long run",
        "the last straw"
      ],
      "rows": [
        {
          "label": "agreeing",
          "answer": [
            0
          ]
        },
        {
          "label": "over time",
          "answer": [
            1
          ]
        },
        {
          "label": "the final problem",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Idiom meanings.",
      "form": "table"
    },
    {
      "id": "work-idioms.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Idiom fits or plain words better?",
      "columns": [
        "idiom fits",
        "plain words better"
      ],
      "rows": [
        {
          "label": "a team meeting",
          "answer": [
            0
          ]
        },
        {
          "label": "a formal report",
          "answer": [
            1
          ]
        },
        {
          "label": "a chat with a colleague",
          "answer": [
            0
          ]
        },
        {
          "label": "an email to a supplier abroad",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Plain words for formal and international.",
      "form": "table"
    },
    {
      "id": "work-idioms.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the idiom and type it: *Let's touch the base later.*",
      "fields": [
        {
          "answers": [
            "Let's touch base later."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*touch base*.",
      "form": "fix"
    },
    {
      "id": "work-idioms.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Let's touch base on Monday."
      ],
      "explanation": "*touch base* = contact briefly.",
      "form": "fix"
    },
    {
      "id": "work-idioms.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the idiom and type it: *We are back to the square one.*",
      "fields": [
        {
          "answers": [
            "We are back to square one.",
            "We're back to square one."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*back to square one*.",
      "form": "fix"
    },
    {
      "id": "work-idioms.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say it plainly and type it: *Let's make sure we're on the same page.*",
      "fields": [
        {
          "answers": [
            "Let's make sure we agree.",
            "Let's make sure we agree on the plan.",
            "Let's make sure we understand the plan.",
            "Let's make sure we're clear about the plan."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*agree* / *clear about the plan*.",
      "form": "fix"
    },
    {
      "id": "work-idioms.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "It will help in the long run."
      ],
      "explanation": "*in the long run* = over time.",
      "form": "fix"
    },
    {
      "id": "work-idioms.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the idiom and type it: *It saves money in long run.*",
      "fields": [
        {
          "answers": [
            "It saves money in the long run."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*in the long run*.",
      "form": "fix"
    },
    {
      "id": "work-idioms.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do *touch base* and *back to square one* mean? [2]",
      "modelAnswer": "Touch base means contact someone briefly.\nBack to square one means start again from the beginning.",
      "form": "short"
    },
    {
      "id": "work-idioms.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When are plain words better than work idioms? [2]",
      "modelAnswer": "In formal reports and letters.\nIn emails to people whose first language isn't English, because idioms can confuse.",
      "form": "short"
    },
    {
      "id": "work-idioms.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct three: *touch the base*, *back to the square one*, *in long run*. [3]",
      "modelAnswer": "Touch the base becomes touch base.\nBack to the square one becomes back to square one.\nIn long run becomes in the long run.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
