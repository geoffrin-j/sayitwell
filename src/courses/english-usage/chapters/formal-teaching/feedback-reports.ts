import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 45 (Work pack: teaching). Written feedback on work, and report-card comments.

export const feedbackReports: Topic = {
  id: "feedback-reports",
  ...usageLesson("feedback-reports", {
    title: "Feedback on work and report comments",
    summary: "Writing feedback that helps a student improve, in a notebook, on an answer sheet or in a report card: a specific strength (Your opening sentence makes the reader want to go on), one clear next step (Next time, give an example for each reason), kind and honest wording about the work, not the child, evidence instead of labels (weak, careless, naughty), report comments parents understand (no jargon, a strength, a next step, how they can help), and slips like Good. Improve., Very poor work, He is a weak student, Can do better (with no how) and Your ward.",
    workshop: "Choose helpful feedback, fix label-style comments, then write a report comment.",
    notes: [
      {
        heading: "A strength, then one next step",
        text: "- **A specific strength**: *Your opening sentence makes the reader want to go on.*\n- **One next step**, as an action: *Next time, give an example for each reason.*\nOne next step is enough. Ten corrections in red ink teach nothing.",
      },
      {
        heading: "About the work, not the child",
        text: "- ✗ *He is a weak student.* ✓ **Arjun finds long division difficult and needs more practice with remainders.**\n- ✗ *Careless.* ✓ **Three answers were wrong because the units were missing. Check units before you hand in.**\n- ✗ *Naughty.* ✓ **Arjun sometimes talks while others are speaking; we're working on taking turns.**\nLabels stick to children for years. Describe what happened.",
      },
      {
        heading: "*Can do better*: how?",
        text: "*Good. Improve.* and *Can do better* don't say what to do. Say how:\n- **To move from a B to an A, explain your working in each step, as you did in question 4.**\n- **Read one English storybook a week; it will help with vocabulary.**",
      },
      {
        heading: "Report comments for parents",
        text: "Parents read report comments carefully, sometimes with a dictionary. Keep them:\n- **plain**: no teaching jargon (*formative*, *rubric*)\n- **balanced**: a strength, a next step\n- **useful at home**: *You could help by listening to her read for ten minutes each evening.*\nUse the child's name, not *your ward*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Good. Improve.* → a strength and one next step\n- *Very poor work* → what's missing, and how to fix it\n- *He is a weak student* → what he finds difficult and what helps\n- *Can do better* (alone) → say how\n- *Your ward* → the child's name",
      },
    ],
    sheet: {
      definitions: [
        { term: "next step", meaning: "One clear action a student can take to improve." },
        { term: "report comment", meaning: "A teacher's short written note about a child's progress, for parents." },
      ],
      points: ["A specific strength, then one next step.", "About the work, not the child: no labels.", "Report comments: plain, balanced, useful at home."],
      mistakes: ["Good. Improve.", "He is a weak student.", "Can do better."],
      tip: "Would the student know exactly what to do next after reading it?",
    },
    choose: [
      { name: "best", question: "Which feedback on a student's essay helps most?", right: ["Your opening makes me want to read on. Next time, give an example for each reason.", "Yes: a strength and one next step."], wrong: [["Good. Improve.", "Improve what?"], ["Very poor work.", "No help."], ["See me.", "Says nothing yet."]] },
      { name: "label", question: "Which comment describes the work, not the child?", right: ["Three answers were wrong because the units were missing.", "Yes: specific and fixable."], wrong: [["You are careless.", "A label."], ["Weak student.", "A label."], ["Lazy as always.", "Unkind label."]] },
      { name: "parents", question: "Which report comment is most useful to parents?", right: ["Divya reads fluently and enjoys stories. Next, she'll work on longer answers. Listening to her read each evening would help.", "Yes: strength, next step, home help."], wrong: [["Formative scores are below the rubric band.", "Jargon."], ["Your ward can do better.", "How?"], ["Satisfactory.", "Says nothing."]] },
    ],
    write: {
      task: "Write a report comment (50–90 words) for **Arjun, Class 5**, for his parents. Notes: **enjoys science** and asks good questions; his **written answers are often too short**; he finds **times tables (7s and 8s)** difficult. Give a strength, one or two next steps, and one way his parents can help at home. No labels.",
      target: [50, 90],
      work: true,
      frame: [
        { label: "A strength", hint: "*Arjun enjoys science and asks thoughtful questions…*" },
        { label: "Next steps", hint: "*Next, he'll work on… He also finds… difficult.*" },
        { label: "Help at home", hint: "*You could help by…*" },
      ],
      parts: [
        { label: "A strength", pattern: /\b(?:enjoys|good|thoughtful|well)\b/i, missing: "Start with a specific strength: he enjoys science and asks good questions." },
        { label: "A next step", pattern: /\b(?:next|work on|practise|practice)\b/i, missing: "Give a next step: longer written answers, or his 7 and 8 times tables." },
        { label: "Help at home", pattern: /\b(?:at home|you could|could help|would help)\b/i, missing: "Suggest one way his parents can help at home." },
      ],
      checklist: ["A specific strength.", "One or two clear next steps.", "One way parents can help.", "No labels like *weak* or *careless*.", "Plain English, and his name."],
      model: [
        "Arjun enjoys science and often asks thoughtful questions in class, which helps everyone learn.",
        "His next step is to write fuller answers: he usually knows the answer, but he needs to explain it in two or three sentences.",
        "He also finds the 7 and 8 times tables difficult, so we're practising them in class each week.",
        "You could help at home by asking him a few times-table questions on the way to school.",
      ],
    },
    teach: {
      prompt: "Teach it: how do you write feedback that helps a student improve?",
      model: "Give a specific strength first, then one clear next step written as an action, like Next time, give an example for each reason. Describe the work, not the child: say what was missing instead of using labels like weak or careless. Instead of Can do better, say exactly how. In report comments for parents, use plain English and the child's name, give a strength and a next step, and suggest one way they can help at home.",
    },
    exam: {
      sort: { question: "Helpful feedback or not?", columns: ["helpful", "not helpful"], rows: [["Next time, check the units before you hand in.", 0], ["Careless.", 1], ["Your opening makes me want to read on.", 0], ["Can do better.", 1]], why: "Specific and fixable." },
      tap: { question: "Tap the label.", text: "Arjun is [a weak student] and needs more practice with division.", why: "Describe what he finds difficult instead." },
      fix: { question: "Make it a next step and type it: *Can do better.* (start *Next time*)", answers: ["Next time, give an example for each reason.", "Next time, explain your working in each step.", "Next time, check your answers before you hand in.", "Next time, check the units before you hand in."], why: "Say how." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "feedback-reports.p-parts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Good feedback has:",
      "options": [
        {
          "text": "only a mark",
          "feedback": "No help."
        },
        {
          "text": "a specific strength and one next step",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a label",
          "feedback": "No."
        },
        {
          "text": "ten corrections",
          "feedback": "Too many."
        }
      ]
    },
    {
      "id": "feedback-reports.p-label",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which describes the work, not the child?",
      "options": [
        {
          "text": "Weak student.",
          "feedback": "Label."
        },
        {
          "text": "Three answers were missing units.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You are careless.",
          "feedback": "Label."
        },
        {
          "text": "Lazy.",
          "feedback": "Label."
        }
      ]
    },
    {
      "id": "feedback-reports.p-better",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What's wrong with *Can do better*?",
      "options": [
        {
          "text": "It's too kind.",
          "feedback": "No."
        },
        {
          "text": "Nothing.",
          "feedback": "Say how."
        },
        {
          "text": "It doesn't say how.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's too long.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "feedback-reports.p-next",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a good next step?",
      "options": [
        {
          "text": "Improve.",
          "feedback": "How?"
        },
        {
          "text": "Try harder.",
          "feedback": "How?"
        },
        {
          "text": "Next time, give an example for each reason.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Be better.",
          "feedback": "How?"
        }
      ]
    },
    {
      "id": "feedback-reports.p-parents",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Report comments for parents should be:",
      "options": [
        {
          "text": "full of teaching jargon",
          "feedback": "No."
        },
        {
          "text": "only negative",
          "feedback": "Balanced."
        },
        {
          "text": "one word",
          "feedback": "Not enough."
        },
        {
          "text": "plain, balanced and useful at home",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "feedback-reports.p-ward",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Instead of *your ward*, write:",
      "options": [
        {
          "text": "him/her",
          "feedback": "The name."
        },
        {
          "text": "the student",
          "feedback": "Use the name."
        },
        {
          "text": "your son/daughter only",
          "feedback": "The name is best."
        },
        {
          "text": "the child's name",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "feedback-reports.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague feedback.",
      "text": "Essay: [Good. Improve.]",
      "explanation": "A strength and a next step.",
      "form": "tap"
    },
    {
      "id": "feedback-reports.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the strength.",
      "text": "[Your opening makes me want to read on.] Next time, add examples.",
      "explanation": "Strength.",
      "form": "tap"
    },
    {
      "id": "feedback-reports.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the label.",
      "text": "Meera is [careless] in maths.",
      "explanation": "Say what happened.",
      "form": "tap"
    },
    {
      "id": "feedback-reports.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the next step.",
      "text": "Good ideas. [Next time, give an example for each reason.]",
      "explanation": "Next step.",
      "form": "tap"
    },
    {
      "id": "feedback-reports.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the jargon parents may not know.",
      "text": "Divya's [formative scores are below the rubric band].",
      "explanation": "Plain English.",
      "form": "tap"
    },
    {
      "id": "feedback-reports.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the help at home.",
      "text": "[You could help by listening to her read each evening.]",
      "explanation": "Home.",
      "form": "tap"
    },
    {
      "id": "feedback-reports.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Helpful or not?",
      "columns": [
        "helpful",
        "not helpful"
      ],
      "rows": [
        {
          "label": "Next time, check the units.",
          "answer": [
            0
          ]
        },
        {
          "label": "Careless.",
          "answer": [
            1
          ]
        },
        {
          "label": "Your opening is strong.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Feedback.",
      "form": "table"
    },
    {
      "id": "feedback-reports.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Strength, next step or home help?",
      "columns": [
        "strength",
        "next step",
        "home"
      ],
      "rows": [
        {
          "label": "She reads fluently.",
          "answer": [
            0
          ]
        },
        {
          "label": "Next, she'll write longer answers.",
          "answer": [
            1
          ]
        },
        {
          "label": "Listen to her read each evening.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "feedback-reports.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "one clear next step",
          "answer": [
            0
          ]
        },
        {
          "label": "ten red-ink corrections",
          "answer": [
            1
          ]
        },
        {
          "label": "the child's name",
          "answer": [
            0
          ]
        },
        {
          "label": "your ward",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "feedback-reports.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: one clear action to improve. *the next ___*",
      "fields": [
        {
          "answers": [
            "step"
          ],
          "format": "text"
        }
      ],
      "explanation": "*next step*.",
      "form": "fix"
    },
    {
      "id": "feedback-reports.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Next time, give an example."
      ],
      "explanation": "Next step.",
      "form": "fix"
    },
    {
      "id": "feedback-reports.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Remove the label and type it: *He is careless.* (start *Three answers were wrong because*)",
      "fields": [
        {
          "answers": [
            "Three answers were wrong because the units were missing.",
            "Three answers were wrong because he forgot the units."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Facts.",
      "form": "fix"
    },
    {
      "id": "feedback-reports.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say how and type it: *Can do better.* (start *Next time*)",
      "fields": [
        {
          "answers": [
            "Next time, give an example for each reason.",
            "Next time, explain your working in each step.",
            "Next time, check your answers before you hand in."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "How.",
      "form": "fix"
    },
    {
      "id": "feedback-reports.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "You could help at home by reading together."
      ],
      "explanation": "Home.",
      "form": "fix"
    },
    {
      "id": "feedback-reports.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Suggest help at home and type it: (start *You could help by*)",
      "fields": [
        {
          "answers": [
            "You could help by listening to her read each evening.",
            "You could help by listening to him read each evening.",
            "You could help by asking him a few times-table questions."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Home help.",
      "form": "fix"
    },
    {
      "id": "feedback-reports.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should good feedback on work include? [2]",
      "modelAnswer": "A specific strength in the work.\nOne clear next step, written as an action.",
      "form": "short"
    },
    {
      "id": "feedback-reports.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why avoid labels like *weak* or *careless*? [2]",
      "modelAnswer": "Labels stick to children and hurt their confidence.\nThey don't say what to fix or how.",
      "form": "short"
    },
    {
      "id": "feedback-reports.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What makes a good report comment for parents? [3]",
      "modelAnswer": "Plain English and the child's name, no jargon.\nA strength and a clear next step.\nOne way parents can help at home.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
