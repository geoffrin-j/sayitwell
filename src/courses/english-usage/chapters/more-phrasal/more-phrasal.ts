import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 20 (Vocabulary and tone), gap check 3. More phrasal verbs for discussions and plans.

export const morePhrasal: Topic = {
  id: "more-phrasal",
  ...usageLesson("more-phrasal", {
    title: "More phrasal verbs: come up with, deal with, turn down",
    summary: "Phrasal verbs that come up constantly in discussions, plans and problems, beyond the earlier sets: come up with (an idea), deal with (a problem), turn down (an offer), point out (a fact), carry on (continue), figure out (understand or solve), go ahead (start or do it), back up (support, or copy files), cut down on (reduce), stand out (be noticeable), with their one-word equivalents for formal writing (devise, handle, decline, note, continue) and slips like discuss about, cope up with, and turn down it.",
    notes: [
      {
        heading: "Ideas and problems",
        text: "- **come up with** an idea / a plan = think of: *She **came up with** a cheaper route.*\n- **deal with** a problem / a customer = handle: *Who's **dealing with** the complaint?*\n- **figure out** = understand or solve: *I can't **figure out** this form.*\n- **point out** = mention a fact: *He **pointed out** a mistake in the bill.*",
      },
      {
        heading: "Decisions and actions",
        text: "- **turn down** = say no to: *She **turned down** the offer.* / *She **turned it down**.*\n- **go ahead** = start, or do it: *Can I **go ahead** with the order?* → *Yes, **go ahead**.*\n- **carry on** = continue: ***Carry on**, I'm listening.*\n- **back up** = support: *The figures **back up** what she said.* / copy files: ***Back up** your phone.*",
      },
      {
        heading: "Amounts and attention",
        text: "- **cut down on** = reduce: *I'm **cutting down on** sugar.*\n- **stand out** = be easy to notice: *Her CV **stood out**.*\n- **run into** = meet by chance, or meet a problem: *We **ran into** some delays.*",
      },
      {
        heading: "Formal writing: one word",
        text: "In formal emails and reports, one-word verbs are often better:\n- come up with → **devise / propose**; deal with → **handle**; turn down → **decline**; point out → **note**; carry on → **continue**; cut down on → **reduce**.\nIn conversation, the phrasal verb sounds more natural.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *cope up with* → **cope with**\n- *She turned down it* → **She turned it down.** (it goes in the middle)\n- *We came up a plan* → **We came up with a plan.**\n- *deal the problem* → **deal with the problem**\n- *point out about the error* → **point out the error**",
      },
    ],
    sheet: {
      definitions: [
        { term: "come up with", meaning: "Think of (an idea, a plan)." },
        { term: "turn down", meaning: "Say no to (an offer, a request)." },
        { term: "deal with", meaning: "Handle (a problem, a person)." },
      ],
      points: ["Ideas: come up with, figure out, point out.", "Actions: turn down, go ahead, carry on, back up.", "Formal writing: devise, handle, decline, note, continue."],
      mistakes: ["cope up with", "turned down it", "came up a plan"],
      tip: "*it* goes in the middle: *turn it down*.",
    },
    choose: [
      { name: "come-up", question: "*She came up with a solution* means:", right: ["She thought of a solution.", "Yes."], wrong: [["She climbed up to a solution.", "No."], ["She rejected a solution.", "No."], ["She waited for a solution.", "No."]] },
      { name: "turn-down", question: "Which is correct?", right: ["He offered me a job, but I turned it down.", "Yes."], wrong: [["I turned down it.", "*turned it down*."], ["I turned it up.", "Opposite idea."], ["I down turned it.", "No."]] },
      { name: "formal", question: "In a formal report, *We dealt with 40 complaints* is better as:", right: ["We handled 40 complaints.", "Yes."], wrong: [["We dealed 40 complaints.", "No."], ["We coped up 40 complaints.", "No."], ["We dealt 40 complaints.", "Needs *with*, and *handled* is more formal."]] },
    ],
    fixes: [
      { name: "cope", question: "Correct it and type it: *How do you cope up with stress?*", answers: ["How do you cope with stress?", "How do you deal with stress?"], why: "*cope with*." },
      { name: "came-up", question: "Correct it and type it: *Our team came up a new plan.*", answers: ["Our team came up with a new plan."], why: "*came up with*." },
    ],
    teach: {
      prompt: "Teach it: which phrasal verbs are useful in discussions and plans?",
      model: "Come up with means think of an idea; deal with means handle a problem; figure out means understand or solve; point out means mention a fact. Turn down means say no to an offer, go ahead means start, carry on means continue, and back up means support or copy files. Cut down on means reduce. When the object is it, it goes in the middle: turn it down. In formal writing, one-word verbs like handle, decline and continue are often better.",
    },
    exam: {
      sort: { question: "Match the phrasal verb to the formal verb.", columns: ["decline", "handle", "continue"], rows: [["turn down", 0], ["deal with", 1], ["carry on", 2]], why: "Formal equivalents." },
      tap: { question: "Tap the mistake.", text: "The manager [pointed out about] the error in the report.", why: "*pointed out the error*." },
      fix: { question: "Type the missing word: *I'm trying to cut down ___ sugar.*", answers: ["on"], why: "*cut down on*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "more-phrasal.p-come-up",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*come up with* means:",
      "options": [
        {
          "text": "think of (an idea or plan)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "climb up",
          "feedback": "No."
        },
        {
          "text": "reject",
          "feedback": "No."
        },
        {
          "text": "arrive",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "more-phrasal.p-deal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*deal with* means:",
      "options": [
        {
          "text": "buy",
          "feedback": "No."
        },
        {
          "text": "ignore",
          "feedback": "No."
        },
        {
          "text": "argue",
          "feedback": "No."
        },
        {
          "text": "handle",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "more-phrasal.p-turn-down",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*She turned down the offer* means:",
      "options": [
        {
          "text": "She said no to it.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She accepted it.",
          "feedback": "Opposite."
        },
        {
          "text": "She lost it.",
          "feedback": "No."
        },
        {
          "text": "She asked for more.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "more-phrasal.p-carry-on",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Carry on* means:",
      "options": [
        {
          "text": "continue",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "start again",
          "feedback": "No."
        },
        {
          "text": "carry a bag",
          "feedback": "No."
        },
        {
          "text": "stop",
          "feedback": "Opposite."
        }
      ]
    },
    {
      "id": "more-phrasal.p-figure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I can't figure out this form* means:",
      "options": [
        {
          "text": "I can't understand this form.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I can't count this form.",
          "feedback": "No."
        },
        {
          "text": "I can't find this form.",
          "feedback": "No."
        },
        {
          "text": "I can't draw this form.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "more-phrasal.p-cut-down",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I'm cutting down on sugar* means:",
      "options": [
        {
          "text": "I'm buying more sugar.",
          "feedback": "No."
        },
        {
          "text": "I've stopped completely.",
          "feedback": "Reducing, not stopping."
        },
        {
          "text": "I'm cutting sugar into pieces.",
          "feedback": "No."
        },
        {
          "text": "I'm eating less sugar.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "more-phrasal.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "How do you [cope up with] stress?",
      "explanation": "*cope with*.",
      "form": "tap"
    },
    {
      "id": "more-phrasal.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Our team [came up] a new plan.",
      "explanation": "*came up with*.",
      "form": "tap"
    },
    {
      "id": "more-phrasal.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "They offered her the job, but she [turned down it].",
      "explanation": "*turned it down*.",
      "form": "tap"
    },
    {
      "id": "more-phrasal.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "Who will [deal] the complaint?",
      "explanation": "*deal with*.",
      "form": "tap"
    },
    {
      "id": "more-phrasal.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "He [pointed out about] the error.",
      "explanation": "*pointed out*.",
      "form": "tap"
    },
    {
      "id": "more-phrasal.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrasal verb that means *support*.",
      "text": "The figures [back up] what she said.",
      "explanation": "*back up*.",
      "form": "tap"
    },
    {
      "id": "more-phrasal.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Match the meaning.",
      "columns": [
        "think of",
        "say no to"
      ],
      "rows": [
        {
          "label": "come up with",
          "answer": [
            0
          ]
        },
        {
          "label": "turn down",
          "answer": [
            1
          ]
        },
        {
          "label": "figure out (a plan)",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Phrasal verbs.",
      "form": "table"
    },
    {
      "id": "more-phrasal.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Match the formal verb.",
      "columns": [
        "handle",
        "continue",
        "reduce"
      ],
      "rows": [
        {
          "label": "deal with",
          "answer": [
            0
          ]
        },
        {
          "label": "carry on",
          "answer": [
            1
          ]
        },
        {
          "label": "cut down on",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Formal equivalents.",
      "form": "table"
    },
    {
      "id": "more-phrasal.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "She turned it down.",
          "answer": [
            0
          ]
        },
        {
          "label": "She turned down it.",
          "answer": [
            1
          ]
        },
        {
          "label": "We came up with a plan.",
          "answer": [
            0
          ]
        },
        {
          "label": "We came up a plan.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Patterns.",
      "form": "table"
    },
    {
      "id": "more-phrasal.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *I'm trying to cut down ___ sugar.*",
      "fields": [
        {
          "answers": [
            "on"
          ],
          "format": "text"
        }
      ],
      "explanation": "*cut down on*.",
      "form": "fix"
    },
    {
      "id": "more-phrasal.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "She came up with a great idea."
      ],
      "explanation": "come up with.",
      "form": "fix"
    },
    {
      "id": "more-phrasal.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *How do you cope up with stress?*",
      "fields": [
        {
          "answers": [
            "How do you cope with stress?",
            "How do you deal with stress?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*cope with*.",
      "form": "fix"
    },
    {
      "id": "more-phrasal.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Our team came up a new plan.*",
      "fields": [
        {
          "answers": [
            "Our team came up with a new plan."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*came up with*.",
      "form": "fix"
    },
    {
      "id": "more-phrasal.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "He offered me the job, but I turned it down."
      ],
      "explanation": "it in the middle.",
      "form": "fix"
    },
    {
      "id": "more-phrasal.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it formal with *declined* and type it: *She turned down the offer.*",
      "fields": [
        {
          "answers": [
            "She declined the offer."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*declined*.",
      "form": "fix"
    },
    {
      "id": "more-phrasal.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do come up with and deal with mean? [2]",
      "modelAnswer": "Come up with means think of an idea or a plan.\nDeal with means handle a problem or a person.",
      "form": "short"
    },
    {
      "id": "more-phrasal.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Where does it go with turn down? Give an example. [2]",
      "modelAnswer": "It goes in the middle.\nShe turned it down, not she turned down it.",
      "form": "short"
    },
    {
      "id": "more-phrasal.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three phrasal verbs and the one-word verb for formal writing. [3]",
      "modelAnswer": "turn down: decline; deal with: handle.\ncarry on: continue.\ncut down on: reduce.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
