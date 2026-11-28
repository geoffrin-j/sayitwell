import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words), gap check 3. Words for discussing ideas.

export const ideaWords: Topic = {
  id: "idea-words",
  ...usageLesson("idea-words", {
    title: "Words for discussing ideas: issue, impact, factor, approach",
    summary: "The abstract words that discussions, reports and opinion pieces run on, with the words they go with: an issue (raise, address an issue), an impact (have an impact on), a factor (a key factor in), an approach (take an approach to), an outcome, a trend (a growing trend), a benefit and a drawback, a priority, a solution (find a solution to), evidence (uncountable), with slips like impact to, approach for, solution for the problem, evidences and the issue is that the issue.",
    notes: [
      {
        heading: "Problems and causes",
        text: "- **an issue** = a problem or topic people discuss: *We need to **address the issue** of parking.* / *She **raised an issue** at the meeting.*\n- **a factor** = one of the things that cause a result: *Cost is **a key factor in** the decision.*\n- **a priority** = the most important thing: *Safety is **our top priority**.*",
      },
      {
        heading: "Effects and results",
        text: "- **an impact on** = a strong effect on: *The new road **had a big impact on** local shops.*\n- **an outcome** = a result: *a positive **outcome** of the talks*\n- **a trend** = a general change over time: *a **growing trend** of working from home*\n- **a benefit / a drawback** = a good / bad point: *One **drawback** is the cost.*",
      },
      {
        heading: "Ways of acting",
        text: "- **an approach to** = a way of dealing with: *We need a new **approach to** waste.*\n- **a solution to** = an answer to a problem: *There's no easy **solution to** this.*\n- **evidence** = facts that show something is true (no plural): *There's no **evidence** that…*",
      },
      {
        heading: "Use them precisely",
        text: "These words make speech and writing sound thoughtful, but only when they mean something exact. *The issue is the impact of the factors on the outcome* says nothing. Name the real thing: *The problem is that the new fees have stopped poorer families from joining.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *an impact to the shops* → **an impact on** the shops\n- *an approach for the problem* → **an approach to** the problem\n- *the solution for this* → **the solution to** this\n- *evidences* → **evidence** (no plural)\n- Piling up abstract words instead of saying the real thing",
      },
    ],
    sheet: {
      definitions: [
        { term: "impact (on)", meaning: "A strong effect on something." },
        { term: "factor", meaning: "One of the things that cause a result." },
        { term: "drawback", meaning: "A disadvantage, a bad point." },
      ],
      points: ["impact on; approach to; solution to; factor in.", "address / raise an issue; a growing trend.", "evidence: no plural; name the real thing."],
      mistakes: ["impact to", "approach for", "evidences"],
      tip: "Learn the word with its partner: *impact on*.",
    },
    choose: [
      { name: "impact", question: "Which is correct?", right: ["The strike had a big impact on schools.", "Yes."], wrong: [["The strike had a big impact to schools.", "*impact on*."], ["The strike impacted to schools.", "No *to*."], ["The strike had a big impact for schools.", "*on*."]] },
      { name: "solution", question: "Which is correct?", right: ["We need a solution to the parking problem.", "Yes."], wrong: [["We need a solution for the parking problem.", "*solution to*."], ["We need a solution of parking problem.", "*to*."], ["We need solutioning the problem.", "No."]] },
      { name: "evidence", question: "Which is correct?", right: ["There is no evidence that it works.", "Yes."], wrong: [["There are no evidences that it works.", "No plural."], ["There is no evidences.", "No plural."], ["There is no an evidence.", "No *an*."]] },
    ],
    fixes: [
      { name: "approach", question: "Correct it and type it: *We need a new approach for waste management.*", answers: ["We need a new approach to waste management."], why: "*approach to*." },
      { name: "evidences", question: "Correct it and type it: *The police found many evidences.*", answers: ["The police found a lot of evidence.", "The police found plenty of evidence.", "The police found much evidence."], why: "*evidence* has no plural." },
    ],
    teach: {
      prompt: "Teach it: how do you use words like issue, impact and approach?",
      model: "Learn each word with its partner: address or raise an issue, have an impact on, a key factor in, an approach to, a solution to, a growing trend. An outcome is a result; a benefit and a drawback are good and bad points; a priority is the most important thing. Evidence has no plural. Use these words only when they mean something exact; if a sentence is only abstract words, name the real thing instead.",
    },
    exam: {
      sort: { question: "Which preposition?", columns: ["on", "to", "in"], rows: [["an impact ___", 0], ["a solution ___", 1], ["a key factor ___", 2], ["an approach ___", 1]], why: "Words and their partners." },
      tap: { question: "Tap the mistake.", text: "Rising rents have had a big [impact to] students.", why: "*impact on*." },
      fix: { question: "Type the word for a disadvantage (starts with *draw*).", answers: ["drawback"], why: "*drawback*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "idea-words.p-impact",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The rain had a big impact on traffic.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The rain had a big impact to traffic.",
          "feedback": "*on*."
        },
        {
          "text": "The rain had impact for traffic.",
          "feedback": "*on*."
        },
        {
          "text": "The rain impacted to traffic.",
          "feedback": "No *to*."
        }
      ]
    },
    {
      "id": "idea-words.p-factor",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Cost is a key factor in the decision* means:",
      "options": [
        {
          "text": "Cost is the decision.",
          "feedback": "No."
        },
        {
          "text": "Cost doesn't matter.",
          "feedback": "Opposite."
        },
        {
          "text": "Cost is one important thing that affects the decision.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Cost is a mistake.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "idea-words.p-approach",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We need a new approach to waste.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We need a new approach of waste.",
          "feedback": "*to*."
        },
        {
          "text": "We need approaching waste.",
          "feedback": "No."
        },
        {
          "text": "We need a new approach for waste.",
          "feedback": "*to*."
        }
      ]
    },
    {
      "id": "idea-words.p-evidence",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "There are no evidences.",
          "feedback": "No plural."
        },
        {
          "text": "There is no an evidence.",
          "feedback": "No *an*."
        },
        {
          "text": "There is no evidence that it works.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "There is no evidences.",
          "feedback": "No plural."
        }
      ]
    },
    {
      "id": "idea-words.p-drawback",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*One drawback is the cost* means:",
      "options": [
        {
          "text": "The cost is unknown.",
          "feedback": "No."
        },
        {
          "text": "One benefit is the cost.",
          "feedback": "Opposite."
        },
        {
          "text": "One disadvantage is the cost.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The cost went back.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "idea-words.p-precise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence says something real?",
      "options": [
        {
          "text": "The new fees have stopped poorer families from joining.",
          "correct": true,
          "feedback": "Yes: it names the real thing."
        },
        {
          "text": "Trends are factors in impacts.",
          "feedback": "Says nothing."
        },
        {
          "text": "The approach has an outcome on the issue.",
          "feedback": "Says nothing."
        },
        {
          "text": "The issue is the impact of factors on outcomes.",
          "feedback": "Only abstract words."
        }
      ]
    },
    {
      "id": "idea-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Rising rents have had a big [impact to] students.",
      "explanation": "*impact on*.",
      "form": "tap"
    },
    {
      "id": "idea-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "The police found many [evidences].",
      "explanation": "*evidence*.",
      "form": "tap"
    },
    {
      "id": "idea-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "We need a [solution for] the parking problem.",
      "explanation": "*solution to*.",
      "form": "tap"
    },
    {
      "id": "idea-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "She has a fresh [approach for] teaching.",
      "explanation": "*approach to*.",
      "form": "tap"
    },
    {
      "id": "idea-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that goes with issue.",
      "text": "We must [address] the issue of safety.",
      "explanation": "*address an issue*.",
      "form": "tap"
    },
    {
      "id": "idea-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the empty, abstract part.",
      "text": "[The issue is the impact of the factors on the outcome.] We need more buses.",
      "explanation": "Name the real thing.",
      "form": "tap"
    },
    {
      "id": "idea-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good point or bad point?",
      "columns": [
        "good point",
        "bad point"
      ],
      "rows": [
        {
          "label": "a benefit",
          "answer": [
            0
          ]
        },
        {
          "label": "a drawback",
          "answer": [
            1
          ]
        },
        {
          "label": "an advantage",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Benefits and drawbacks.",
      "form": "table"
    },
    {
      "id": "idea-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which preposition?",
      "columns": [
        "on",
        "to"
      ],
      "rows": [
        {
          "label": "an impact ___",
          "answer": [
            0
          ]
        },
        {
          "label": "a solution ___",
          "answer": [
            1
          ]
        },
        {
          "label": "an approach ___",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Partners.",
      "form": "table"
    },
    {
      "id": "idea-words.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Match the word.",
      "columns": [
        "a result",
        "a general change over time",
        "the most important thing"
      ],
      "rows": [
        {
          "label": "outcome",
          "answer": [
            0
          ]
        },
        {
          "label": "trend",
          "answer": [
            1
          ]
        },
        {
          "label": "priority",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Idea words.",
      "form": "table"
    },
    {
      "id": "idea-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a disadvantage (starts with *draw*).",
      "fields": [
        {
          "answers": [
            "drawback"
          ],
          "format": "text"
        }
      ],
      "explanation": "*drawback*.",
      "form": "fix"
    },
    {
      "id": "idea-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Safety is our top priority."
      ],
      "explanation": "priority.",
      "form": "fix"
    },
    {
      "id": "idea-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We need a new approach for waste management.*",
      "fields": [
        {
          "answers": [
            "We need a new approach to waste management."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*approach to*.",
      "form": "fix"
    },
    {
      "id": "idea-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *The new road had an impact to local shops.*",
      "fields": [
        {
          "answers": [
            "The new road had an impact on local shops."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*impact on*.",
      "form": "fix"
    },
    {
      "id": "idea-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "There is no evidence that the plan works."
      ],
      "explanation": "evidence.",
      "form": "fix"
    },
    {
      "id": "idea-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *The police found many evidences.*",
      "fields": [
        {
          "answers": [
            "The police found a lot of evidence.",
            "The police found plenty of evidence.",
            "The police found much evidence."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No plural.",
      "form": "fix"
    },
    {
      "id": "idea-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the partner word for impact, approach and solution. [2]",
      "modelAnswer": "an impact on, as in an impact on traffic.\nan approach to, and a solution to.",
      "form": "short"
    },
    {
      "id": "idea-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do trend and outcome mean? Give examples. [2]",
      "modelAnswer": "A trend is a general change over time: a growing trend.\nAn outcome is a result: a positive outcome.",
      "form": "short"
    },
    {
      "id": "idea-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why can abstract words like issue and impact make writing worse? [3]",
      "modelAnswer": "Too many of them can say nothing real.\nReaders can't see what you actually mean.\nName the real thing: the new fees stopped poorer families joining.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
