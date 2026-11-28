import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Precise work pairings: problems, risks, decisions and results.

export const problemsDecisions: Topic = {
  id: "problems-decisions",
  ...usageLesson("problems-decisions", {
    title: "Work pairings: problems, risks and decisions",
    summary: "The exact pairs for problems, risks, decisions and results at work: raise a concern or an issue, address or deal with an issue, resolve a problem, identify and mitigate risks, take precautions; reach a decision or an agreement, weigh up the options, make a recommendation, draw a conclusion; achieve results, exceed expectations, cut or reduce costs, boost sales; common mismatches (solve the issue at once, do a decision, reduce the risk to zero, take a conclusion); and writing a short email that raises a problem and recommends a fix.",
    workshop: "Learn the pairs, then write an email that raises a problem and recommends a fix.",
    notes: [
      {
        heading: "Problems and issues",
        text: "- **raise** a concern / an issue (mention it so people know)\n- **address** / **deal with** / **look into** an issue (start working on it)\n- **resolve** / **fix** / **solve** a problem (end it)\n- **a recurring** problem (keeps coming back) / **a minor** issue / **a serious** concern\n*I'd like to raise a concern about the new shift times.*",
      },
      {
        heading: "Risks",
        text: "- **identify** a risk (find it) / **assess** a risk (judge how serious)\n- **reduce** or **mitigate** a risk (make it smaller; *mitigate* is formal) / **minimise** a risk\n- **take** precautions / **run** a risk (accept it) / **pose** a risk (be a danger)\nYou can rarely **remove** a risk completely; *reduce* and *mitigate* are more honest.",
      },
      {
        heading: "Decisions and conclusions",
        text: "- **weigh up** the options / **consider** the options\n- **make** or **take** a decision / **reach** a decision (after discussion)\n- **reach** an agreement / **come to** an agreement\n- **make** a recommendation / **recommend** that…\n- **draw** a conclusion / **come to** a conclusion",
      },
      {
        heading: "Results and money",
        text: "- **achieve** results / **deliver** results / **exceed** expectations\n- **cut** or **reduce** costs / **keep** costs **down**\n- **boost** or **increase** sales / **generate** income\n- **a significant** increase / **a slight** fall / **a sharp** drop (24.1)",
      },
      {
        heading: "Common mismatches",
        tone: "mistake",
        text: "- *do a decision* → **make a decision**\n- *take a conclusion* → **draw a conclusion**\n- *rise a concern* → **raise a concern**\n- *reduce the costs to zero* (rarely true) → **cut costs significantly**\n- *achieve the expectations* → **meet** / **exceed** expectations\n- *solve the risk* → **reduce** / **mitigate** the risk",
      },
    ],
    sheet: {
      definitions: [
        { term: "raise a concern → address it → resolve it", meaning: "Mention, work on, end." },
        { term: "identify / mitigate a risk", meaning: "Find it / make it smaller." },
        { term: "reach a decision, draw a conclusion", meaning: "After discussion; from evidence." },
      ],
      points: ["raise, address, resolve.", "identify, assess, mitigate.", "weigh up, reach a decision, make a recommendation."],
      mistakes: ["do a decision", "take a conclusion", "rise a concern", "solve the risk", "achieve the expectations"],
      tip: "In a problem email: raise it, give the risk, recommend a fix.",
    },
    choose: [
      { name: "raise", question: "Which is correct?", right: ["I'd like to raise a concern about safety.", "Yes."], wrong: [["I'd like to rise a concern about safety.", "*raise* (transitive; 5.3)."], ["I'd like to do a concern about safety.", "*raise a concern*."], ["I'd like to give a concern about safety.", "*raise a concern*."]] },
      { name: "risk", question: "Which is the most accurate?", right: ["The new checks will reduce the risk of fraud.", "Yes: honest and natural."], wrong: [["The new checks will solve the risk of fraud.", "*reduce* / *mitigate* a risk."], ["The new checks will finish the risk of fraud.", "Not natural."], ["The new checks will do the risk of fraud.", "Not natural."]] },
      { name: "conclusion", question: "Which is correct?", right: ["We can draw two conclusions from the survey.", "Yes."], wrong: [["We can take two conclusions from the survey.", "*draw a conclusion*."], ["We can make two conclusions from the survey.", "*draw a conclusion*."], ["We can do two conclusions from the survey.", "*draw a conclusion*."]] },
    ],
    speak: {
      prompt: "Listen and say each line.",
      lines: ["I'd like to raise a concern about the night shift.", "We're looking into the issue and will resolve it by Friday.", "We've identified two risks and taken precautions.", "After weighing up the options, we reached a decision.", "I'd recommend that we cut costs in the second quarter."],
    },
    write: {
      ideas: "request",
      task: "Write a short email (70–120 words) to your manager that **raises a problem** (for example, the shop's billing machine keeps failing on busy evenings), **names the risk**, and **recommends a fix**. Use at least **four** pairings from this lesson.",
      target: [70, 120],
      work: true,
      frame: [
        { label: "Raise it", hint: "*I'd like to raise a concern about…*" },
        { label: "Details", hint: "a recurring problem: when, how often" },
        { label: "Risk", hint: "*This poses a risk of…*" },
        { label: "Recommend", hint: "*I'd recommend… This would reduce the risk / cut costs…*" },
        { label: "Close", hint: "*Could we reach a decision by…?*" },
      ],
      parts: [
        { label: "Raising it", pattern: /\b(?:raise|raising)\s+(?:a|an|the|this|my)?\s*(?:\w+\s+)?(?:concern|issue|problem)\b/i, missing: "Raise the problem clearly: *I'd like to raise a concern about…*" },
        { label: "Risk", pattern: /\b(?:risk|precautions?)\b/i, missing: "Name the risk: *This poses a risk of…* / *This would reduce the risk…*" },
        { label: "Recommendation", pattern: /\b(?:recommend|recommendation|suggest)\b/i, missing: "Recommend a fix: *I'd recommend…*" },
      ],
      checklist: ["I raised the problem in the first lines.", "I named the risk.", "I recommended a fix.", "I used at least four pairings, with no *do a decision* or *rise a concern*.", "I asked for a decision or a next step."],
      model: ["Hi Mr Joseph,", "I'd like to raise a concern about the billing machine at counter two. It has failed four times this month, always on busy evenings, so it's a recurring problem.", "Each time, customers wait up to twenty minutes, which poses a real risk of losing regular customers.", "The repair shop has looked into the issue and says the machine is too old to fix properly. I'd recommend replacing it before Onam. A new machine costs about ₹18,000, and it would also cut repair costs.", "Could we reach a decision by Friday?", "Thanks,\nReshma"],
    },
    teach: {
      prompt: "Teach it: which word pairs should you use for problems, risks and decisions at work?",
      model: "You raise a concern or an issue, then address it or look into it, and finally resolve it. You identify and assess risks, then reduce or mitigate them and take precautions; you rarely solve or remove a risk completely. You weigh up the options, then make or reach a decision or an agreement, make a recommendation and draw a conclusion. For results you achieve results, exceed expectations, cut costs and boost sales. Avoid do a decision, take a conclusion and rise a concern.",
    },
    exam: {
      sort: { question: "Natural pair or mismatch?", columns: ["natural", "mismatch"], rows: [["make a decision", 0], ["do a decision", 1], ["draw a conclusion", 0], ["solve the risk", 1]], why: "Work pairings." },
      tap: { question: "Tap the mismatch.", text: "After the meeting, we [took] a clear conclusion.", why: "*drew* a conclusion." },
      fix: { question: "Correct it and type it: *I want to rise a concern about the budget.*", answers: ["I want to raise a concern about the budget.", "I'd like to raise a concern about the budget.", "I would like to raise a concern about the budget."], why: "*raise a concern*.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "problems-decisions.p-address",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*We're looking into the issue* means:",
      "options": [
        {
          "text": "We're ignoring it.",
          "feedback": "No."
        },
        {
          "text": "We're looking at a photo of it.",
          "feedback": "No."
        },
        {
          "text": "We've finished it.",
          "feedback": "That's *resolved*."
        },
        {
          "text": "We've started working on it.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "problems-decisions.p-resolve",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which means the problem has ended?",
      "options": [
        {
          "text": "The problem has been identified.",
          "feedback": "Only found."
        },
        {
          "text": "The problem has been raised.",
          "feedback": "Only mentioned."
        },
        {
          "text": "The problem has been addressed.",
          "feedback": "Being worked on."
        },
        {
          "text": "The problem has been resolved.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "problems-decisions.p-mitigate",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Mitigate a risk* means:",
      "options": [
        {
          "text": "ignore it",
          "feedback": "No."
        },
        {
          "text": "remove it completely",
          "feedback": "Usually *reduce*."
        },
        {
          "text": "make it smaller",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "make it bigger",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "problems-decisions.p-decision",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We made a decision on Monday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We did a decision on Monday.",
          "feedback": "*made a decision*."
        },
        {
          "text": "We got a decision on Monday.",
          "feedback": "Not natural here."
        },
        {
          "text": "We gave a decision on Monday.",
          "feedback": "Different meaning."
        }
      ]
    },
    {
      "id": "problems-decisions.p-reach",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After a long discussion, both sides…",
      "options": [
        {
          "text": "arrived an agreement",
          "feedback": "*reached* / *came to*."
        },
        {
          "text": "took an agreement",
          "feedback": "*reached*."
        },
        {
          "text": "reached an agreement",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "did an agreement",
          "feedback": "*reached*."
        }
      ]
    },
    {
      "id": "problems-decisions.p-exceed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Sales were higher than expected. They…",
      "options": [
        {
          "text": "crossed expectations",
          "feedback": "*exceeded*."
        },
        {
          "text": "beat the expectation level",
          "feedback": "Not natural."
        },
        {
          "text": "achieved the expectations",
          "feedback": "*met* / *exceeded*."
        },
        {
          "text": "exceeded expectations",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "problems-decisions.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verb that means *mention a problem*.",
      "text": "I'd like to [raise] a concern about parking.",
      "explanation": "*raise*.",
      "form": "tap"
    },
    {
      "id": "problems-decisions.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the pairing that means *finished the problem*.",
      "text": "The IT team has [resolved the problem].",
      "explanation": "*resolved*.",
      "form": "tap"
    },
    {
      "id": "problems-decisions.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mismatch.",
      "text": "We [took] a conclusion from the survey.",
      "explanation": "*drew*.",
      "form": "tap"
    },
    {
      "id": "problems-decisions.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the pairing for *thinking about the choices*.",
      "text": "After [weighing up the options], we chose the cheaper supplier.",
      "explanation": "*weigh up*.",
      "form": "tap"
    },
    {
      "id": "problems-decisions.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mismatch.",
      "text": "The new cameras will [solve] the risk of theft.",
      "explanation": "*reduce* / *mitigate*.",
      "form": "tap"
    },
    {
      "id": "problems-decisions.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mismatch.",
      "text": "I want to [rise] an issue about overtime.",
      "explanation": "*raise*.",
      "form": "tap"
    },
    {
      "id": "problems-decisions.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Natural or mismatch?",
      "columns": [
        "natural",
        "mismatch"
      ],
      "rows": [
        {
          "label": "make a decision",
          "answer": [
            0
          ]
        },
        {
          "label": "do a decision",
          "answer": [
            1
          ]
        },
        {
          "label": "raise a concern",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Pairings.",
      "form": "table"
    },
    {
      "id": "problems-decisions.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Order of dealing with a problem",
      "columns": [
        "first",
        "second",
        "third"
      ],
      "rows": [
        {
          "label": "raise it",
          "answer": [
            0
          ]
        },
        {
          "label": "look into it",
          "answer": [
            1
          ]
        },
        {
          "label": "resolve it",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Raise, address, resolve.",
      "form": "table"
    },
    {
      "id": "problems-decisions.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which noun goes with the verb?",
      "columns": [
        "a risk",
        "a conclusion",
        "costs"
      ],
      "rows": [
        {
          "label": "mitigate",
          "answer": [
            0
          ]
        },
        {
          "label": "draw",
          "answer": [
            1
          ]
        },
        {
          "label": "cut",
          "answer": [
            2
          ]
        },
        {
          "label": "identify",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Work pairs.",
      "form": "table"
    },
    {
      "id": "problems-decisions.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the verb: *I'd like to ___ a concern.*",
      "fields": [
        {
          "answers": [
            "raise"
          ],
          "format": "text"
        }
      ],
      "explanation": "*raise a concern*.",
      "form": "fix"
    },
    {
      "id": "problems-decisions.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to raise a concern about safety."
      ],
      "explanation": "*raise a concern*.",
      "form": "fix"
    },
    {
      "id": "problems-decisions.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We did a decision after the meeting.*",
      "fields": [
        {
          "answers": [
            "We made a decision after the meeting.",
            "We reached a decision after the meeting.",
            "We took a decision after the meeting."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*make* / *reach* a decision.",
      "form": "fix"
    },
    {
      "id": "problems-decisions.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We can take a clear conclusion from the data.*",
      "fields": [
        {
          "answers": [
            "We can draw a clear conclusion from the data."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*draw a conclusion*.",
      "form": "fix"
    },
    {
      "id": "problems-decisions.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We've identified the risk and taken precautions."
      ],
      "explanation": "Risk pairings.",
      "form": "fix"
    },
    {
      "id": "problems-decisions.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it more honest and type it: *The new lock will solve the risk of theft.* (use *reduce*)",
      "fields": [
        {
          "answers": [
            "The new lock will reduce the risk of theft."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*reduce the risk*.",
      "form": "fix"
    },
    {
      "id": "problems-decisions.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What's the difference between raise, address and resolve an issue? [2]",
      "modelAnswer": "Raise means mention it; address means start working on it.\nResolve means end it.",
      "form": "short"
    },
    {
      "id": "problems-decisions.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why say reduce or mitigate a risk rather than solve it? [2]",
      "modelAnswer": "Solve a risk is a mismatch in English.\nRisks can rarely be removed completely, so reduce is more honest.",
      "form": "short"
    },
    {
      "id": "problems-decisions.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three decision or result pairings and use one in a sentence. [3]",
      "modelAnswer": "Make a decision, reach an agreement and draw a conclusion.\nAlso exceed expectations and cut costs.\nAfter weighing up the options, we made a decision.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
