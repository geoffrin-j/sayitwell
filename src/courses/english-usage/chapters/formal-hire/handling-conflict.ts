import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 35 (Formal: leading people). Handling conflict between team members.

export const handlingConflict: Topic = {
  id: "handling-conflict",
  ...usageLesson("handling-conflict", {
    title: "Handling conflict between team members",
    summary: "Helping two people who aren't getting on to work together again: acting early, hearing each person separately first (Tell me what's been happening, from your side), staying neutral (I'm not here to decide who's right), focusing on the work problem rather than personalities, bringing them together to agree what each will do (So, Arun will send the figures by Tuesday, and Meera will reply within a day), checking back later, and slips like taking sides, You two need to grow up, discussing it in front of the team, and hoping it will go away.",
    workshop: "Choose neutral lines, then bring two team members to an agreement with the coach.",
    notes: [
      {
        heading: "Act early, and separately first",
        text: "Small conflicts grow. Talk to each person **privately** first:\n- **I've noticed things seem tense between you and Meera. Tell me what's been happening, from your side.**\n- Listen without arguing: **I see. What effect is it having on your work?**",
      },
      {
        heading: "Stay neutral",
        text: "- **I'm not here to decide who's right. I want to help you two work well together.**\n- Don't repeat one person's complaints to the other word for word.\n- Focus on **the work problem**, not personalities: *the figures arrive late* (a process), not *Arun is selfish* (a label).",
      },
      {
        heading: "Together: agree what each will do",
        text: "- **You both want the report to be on time. Let's agree how to make that happen.**\n- **What do you need from each other?**\n- Agree specific actions: **So, Arun will send the figures by Tuesday, and Meera will reply within a day if anything's missing.**\n- **Let's meet again in two weeks to see how it's going.**",
      },
      {
        heading: "When it's more serious",
        text: "Bullying, harassment or discrimination is **not** a disagreement to mediate: **take it to HR or a senior manager**, and follow your company's policy.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Taking sides before hearing both\n- *You two need to grow up* → **Let's agree how to work together.**\n- Discussing it in front of the team\n- Talking about personalities instead of the work\n- Hoping it will go away",
      },
    ],
    sheet: {
      definitions: [
        { term: "neutral", meaning: "Not taking either side." },
        { term: "mediate (a conflict)", meaning: "Help two people reach an agreement." },
      ],
      points: ["Act early; hear each person privately first.", "Stay neutral; focus on the work problem.", "Together: agree specific actions and a check-back date."],
      mistakes: ["taking sides", "You two need to grow up", "personalities instead of work"],
      tip: "*I'm not here to decide who's right.*",
    },
    choose: [
      { name: "start", question: "Two team members are clearly not speaking. Best first step?", right: ["talk to each of them privately and listen", "Yes."], wrong: [["tell them off in the team meeting", "Public."], ["take the side of the more senior one", "Not neutral."], ["wait for it to go away", "It grows."]] },
      { name: "neutral", question: "Which line keeps you neutral?", right: ["I'm not here to decide who's right. I want to help you work well together.", "Yes."], wrong: [["Meera says you're selfish.", "Repeating complaints."], ["You two need to grow up.", "Insulting."], ["Arun is obviously wrong.", "Taking sides."]] },
      { name: "agree", question: "Best end to the joint meeting?", right: ["So, Arun will send the figures by Tuesday, and Meera will reply within a day. Let's meet again in two weeks.", "Yes: specific actions and a check-back."], wrong: [["Okay, be friends now.", "Nothing specific."], ["Just sort it out yourselves.", "No help."], ["I'll decide for you later.", "Not agreed."]] },
    ],
    talk: {
      task: "You've talked to **Arun** and **Meera** separately: Meera's report is always late because Arun sends his figures at the last minute; Arun says Meera's requests are unclear. Now, with both together, open neutrally, focus on the shared goal, and agree what each will do and when you'll check back.",
      seconds: [40, 90],
      cues: [
        { label: "Neutral opening", hint: "*I'm not here to decide who's right…*" },
        { label: "Shared goal", hint: "*You both want…*" },
        { label: "What each needs", hint: "*What do you need from each other?*" },
        { label: "Agreed actions", hint: "*So, Arun will… and Meera will…*" },
        { label: "Check back", hint: "*Let's meet again in…*" },
      ],
      parts: [
        { label: "Neutral", pattern: /\b(?:not here to decide|not about who's right|not taking sides)\b/i, missing: "Open neutrally: *I'm not here to decide who's right.*" },
        { label: "Agreed actions", pattern: /\bArun will\b[^.]*\bMeera will\b|\bMeera will\b[^.]*\bArun will\b/i, missing: "Agree what each will do: *Arun will… and Meera will…*" },
        { label: "Check back", pattern: /\b(?:meet again|check back|check in|review)\b/i, missing: "Agree when you'll check back." },
      ],
      checklist: ["A neutral opening.", "The shared goal.", "What each needs from the other.", "Specific actions for both.", "A check-back date."],
      model: ["Thanks, both of you, for coming. I'm not here to decide who's right; I want to help you work well together.", "You both want the monthly report to be on time and accurate.", "Meera, it sounds like you need the figures earlier. Arun, it sounds like you need clearer requests.", "So, Meera will send a short list of exactly what she needs by the first of each month, and Arun will send the figures by the fifth.", "Let's meet again in two weeks to see how it's going."],
    },
    teach: {
      prompt: "Teach it: how do you handle conflict between two team members?",
      model: "Act early. Talk to each person privately first and listen to their side. Stay neutral: say you're not there to decide who's right, don't repeat complaints word for word, and focus on the work problem, not personalities. Then bring them together, remind them of the shared goal, ask what each needs from the other, and agree specific actions with a date to check back. Bullying, harassment or discrimination is different: take it to HR.",
    },
    exam: {
      sort: { question: "Work problem or personality label?", columns: ["work problem", "label"], rows: [["The figures arrive on the day the report is due.", 0], ["Arun is selfish.", 1], ["The requests don't say which figures are needed.", 0], ["Meera is impossible.", 1]], why: "Focus on the work." },
      tap: { question: "Tap the line that takes sides.", text: "Thanks for coming. [Arun, you're clearly the problem here.]", why: "Stay neutral." },
      fix: { question: "Type the word for not taking either side.", answers: ["neutral"], why: "*neutral*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "handling-conflict.p-early",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When should you act on a conflict?",
      "options": [
        {
          "text": "when it explodes",
          "feedback": "Too late."
        },
        {
          "text": "early, before it grows",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "at the yearly review",
          "feedback": "Too late."
        },
        {
          "text": "never",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "handling-conflict.p-separate",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "First step?",
      "options": [
        {
          "text": "email the whole team",
          "feedback": "No."
        },
        {
          "text": "decide who's right at once",
          "feedback": "Hear both."
        },
        {
          "text": "discuss it in the team meeting",
          "feedback": "Public."
        },
        {
          "text": "talk to each person privately",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "handling-conflict.p-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which line keeps you neutral?",
      "options": [
        {
          "text": "Meera says you're selfish.",
          "feedback": "Repeating complaints."
        },
        {
          "text": "Arun is obviously wrong.",
          "feedback": "Taking sides."
        },
        {
          "text": "I'm not here to decide who's right.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You two need to grow up.",
          "feedback": "Insulting."
        }
      ]
    },
    {
      "id": "handling-conflict.p-focus",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should you focus on?",
      "options": [
        {
          "text": "who's louder",
          "feedback": "No."
        },
        {
          "text": "who's more senior",
          "feedback": "No."
        },
        {
          "text": "the work problem",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "personalities",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "handling-conflict.p-agree",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to finish the joint meeting?",
      "options": [
        {
          "text": "Sort it out yourselves.",
          "feedback": "No help."
        },
        {
          "text": "specific actions for both, and a date to check back",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Be friends now.",
          "feedback": "Vague."
        },
        {
          "text": "nothing",
          "feedback": "Agree actions."
        }
      ]
    },
    {
      "id": "handling-conflict.p-serious",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A team member says another is harassing her. What do you do?",
      "options": [
        {
          "text": "make a joke",
          "feedback": "Never."
        },
        {
          "text": "tell them to sort it out",
          "feedback": "No."
        },
        {
          "text": "ignore it",
          "feedback": "Never."
        },
        {
          "text": "take it to HR and follow the policy",
          "correct": true,
          "feedback": "Yes: not a disagreement to mediate."
        }
      ]
    },
    {
      "id": "handling-conflict.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the line that takes sides.",
      "text": "Thanks for coming. [Arun, you're clearly the problem.]",
      "explanation": "Stay neutral.",
      "form": "tap"
    },
    {
      "id": "handling-conflict.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the neutral opening.",
      "text": "[I'm not here to decide who's right.] I want to help.",
      "explanation": "Neutral.",
      "form": "tap"
    },
    {
      "id": "handling-conflict.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the label.",
      "text": "The issue is that [Meera is impossible to work with].",
      "explanation": "Focus on the work.",
      "form": "tap"
    },
    {
      "id": "handling-conflict.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the shared goal.",
      "text": "[You both want the report to be on time.] Let's agree how.",
      "explanation": "Shared goal.",
      "form": "tap"
    },
    {
      "id": "handling-conflict.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the agreed actions.",
      "text": "[So, Arun will send the figures by Tuesday, and Meera will reply within a day.]",
      "explanation": "Actions.",
      "form": "tap"
    },
    {
      "id": "handling-conflict.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the check-back.",
      "text": "Thanks, both. [Let's meet again in two weeks.]",
      "explanation": "Check back.",
      "form": "tap"
    },
    {
      "id": "handling-conflict.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Neutral or taking sides?",
      "columns": [
        "neutral",
        "taking sides"
      ],
      "rows": [
        {
          "label": "I'm not here to decide who's right.",
          "answer": [
            0
          ]
        },
        {
          "label": "Arun is wrong.",
          "answer": [
            1
          ]
        },
        {
          "label": "What do you both need?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Neutral.",
      "form": "table"
    },
    {
      "id": "handling-conflict.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Work problem or label?",
      "columns": [
        "work problem",
        "label"
      ],
      "rows": [
        {
          "label": "The figures arrive late.",
          "answer": [
            0
          ]
        },
        {
          "label": "He's selfish.",
          "answer": [
            1
          ]
        },
        {
          "label": "The requests are unclear.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Work.",
      "form": "table"
    },
    {
      "id": "handling-conflict.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Mediate it, or take it to HR?",
      "columns": [
        "mediate",
        "HR"
      ],
      "rows": [
        {
          "label": "disagreements about deadlines",
          "answer": [
            0
          ]
        },
        {
          "label": "harassment",
          "answer": [
            1
          ]
        },
        {
          "label": "unclear requests",
          "answer": [
            0
          ]
        },
        {
          "label": "discrimination",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Know the difference.",
      "form": "table"
    },
    {
      "id": "handling-conflict.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for not taking either side.",
      "fields": [
        {
          "answers": [
            "neutral"
          ],
          "format": "text"
        }
      ],
      "explanation": "*neutral*.",
      "form": "fix"
    },
    {
      "id": "handling-conflict.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm not here to decide who's right."
      ],
      "explanation": "Neutral.",
      "form": "fix"
    },
    {
      "id": "handling-conflict.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it neutral and type it: *Arun, you're clearly the problem.* (start *I'm not here to*)",
      "fields": [
        {
          "answers": [
            "I'm not here to decide who's right.",
            "I'm not here to decide who's right. I want to help you work well together."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Neutral.",
      "form": "fix"
    },
    {
      "id": "handling-conflict.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Ask what they need and type it: (start *What do you need*)",
      "fields": [
        {
          "answers": [
            "What do you need from each other?",
            "What do you both need from each other?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Needs.",
      "form": "fix"
    },
    {
      "id": "handling-conflict.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let's meet again in two weeks."
      ],
      "explanation": "Check back.",
      "form": "fix"
    },
    {
      "id": "handling-conflict.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Focus on the work and type it: *Meera is impossible.* (her requests are unclear; start *Meera's requests*)",
      "fields": [
        {
          "answers": [
            "Meera's requests are unclear.",
            "Meera's requests aren't clear.",
            "Meera's requests are sometimes unclear."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Work, not personality.",
      "form": "fix"
    },
    {
      "id": "handling-conflict.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you do first when two team members are in conflict? [2]",
      "modelAnswer": "Act early, before it grows.\nTalk to each of them privately and listen.",
      "form": "short"
    },
    {
      "id": "handling-conflict.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you stay neutral? [2]",
      "modelAnswer": "Say you're not there to decide who's right.\nDon't repeat complaints word for word; focus on the work.",
      "form": "short"
    },
    {
      "id": "handling-conflict.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should a joint meeting about a conflict end? [3]",
      "modelAnswer": "With the shared goal agreed.\nWith specific actions for each person.\nWith a date to check back.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
