import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 22 (Phrases and idioms). Disagreeing politely: with the idea, not the person.

export const disagreePolitely: Topic = {
  id: "disagree-politely",
  ...usageLesson("disagree-politely", {
    title: "Disagreeing politely: I see your point, but…",
    summary: "Disagreeing without starting a fight: agree with part first (I see your point, but…), soften (I'm not sure I agree, I'd see it a bit differently), ask a question instead of attacking (Have you considered…?), and disagree with the idea, not the person; a formal option (With respect, …); and slips like You are wrong, Your point is not correct, I am not agree and No, no, no, listen.",
    notes: [
      {
        heading: "Disagree with the idea, not the person",
        text: "*You're wrong* attacks the person. **I don't think that's quite right** talks about the idea. People listen to the second; they defend themselves against the first.",
      },
      {
        heading: "Five key phrases",
        text: "1. **I see your point, but…** (agree with part first)\n2. **I'm not sure I agree.** (soft)\n3. **I'd see it a bit differently.** (offers your view)\n4. **That's true, but have you considered…?** (a question instead of an attack)\n5. **With respect, I disagree.** (formal: meetings with seniors, debates)",
      },
      {
        heading: "In a discussion",
        tone: "example",
        text: "**Kiran:** We should launch in December.\n**Asha:** **I see your point**: it's a busy season. **But I'd see it a bit differently.** Many people travel in December. **Have you considered** launching in January instead?\n**Kiran:** That's a fair point.\n(For meeting phrases like interrupting, see Unit 19.)",
      },
      {
        heading: "Softeners",
        tone: "tip",
        text: "Small words make disagreement easier to hear: **a bit**, **perhaps**, **I'm not sure**, **quite**:\n- *That's wrong.* → **That might not be quite right.**\n- *That won't work.* → **I'm not sure that would work.**\nSaying **I disagree** clearly is fine; it's tone and wording that make it polite.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *You are wrong.* → **I don't think that's quite right.**\n- *Your point is not correct.* → **I see your point, but I'd see it differently.**\n- *I am not agree.* → **I don't agree.** / **I disagree.** (see 17.3)\n- *No, no, no, listen to me.* → **Can I add something?** / **I see it a bit differently.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "I see your point, but…", meaning: "Agree with part first." },
        { term: "I'm not sure I agree.", meaning: "A soft disagreement." },
        { term: "Have you considered…?", meaning: "A question instead of an attack." },
        { term: "With respect, I disagree.", meaning: "Formal." },
      ],
      points: ["Disagree with the idea, not the person.", "Agree with part first.", "Soften: a bit, perhaps, quite."],
      mistakes: ["You are wrong.", "Your point is not correct.", "I am not agree.", "No, no, no, listen."],
      tip: "Next time you disagree, start with I see your point, but…",
    },
    choose: [
      { name: "wrong", question: "A colleague's number in a report is wrong. Best?", right: ["I don't think that figure is quite right. Could we check it?", "Yes: about the idea, not the person."], wrong: [["You are wrong.", "Attacks the person."], ["Your figure is not correct, change it.", "Blunt."], ["No, no, no.", "Rude."]] },
      { name: "point", question: "Which agrees with part first?", right: ["I see your point, but the cost is too high.", "Yes."], wrong: [["Your point is not correct.", "Blunt."], ["I am not agree with you.", "Not correct English."], ["That's wrong, the cost is high.", "Blunt."]] },
      { name: "formal", question: "Disagreeing with a senior manager in a meeting. Best?", right: ["With respect, I'd see it a bit differently.", "Yes: formal and polite."], wrong: [["You don't understand the problem.", "Attacks the person."], ["No, Sir, wrong.", "Blunt."], ["I am totally disagree.", "Not correct, and too strong."]] },
    ],
    speak: {
      prompt: "Listen, then say each line calmly. Calm voice, clear words.",
      lines: ["I see your point, but I'd see it a bit differently.", "I'm not sure I agree.", "That's true, but have you considered the cost?", "With respect, I disagree.", "That might not be quite right."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["I'm not sure I agree."], why: "A soft disagreement." },
      { name: "ord2", question: "Put the words in order.", answers: ["Have you considered the cost?"], why: "A question instead of an attack." },
    ],
    message: {
      prompt: "Comments in a project group. Tap every comment that is **rude or incorrect**. There are 4.",
      segments: [
        ok("Kiran: Let's hold the event outdoors.", "Message.", true),
        err(1, "Ravi: You are wrong, it will rain.", "**I'm not sure that would work: it might rain.**", true),
        ok("Asha: I see your point, but we could book a tent.", "Correct.", true),
        err(2, "Ravi: I am not agree with tent.", "**I don't agree about the tent.** / **I'm not sure about the tent.**", true),
        err(3, "Meera: No, no, no, listen to me, indoors is best.", "**Can I add something? I think indoors is best.**", true),
        err(4, "Ravi: Your point is not correct, Asha.", "**I see your point, Asha, but I'd see it differently.**", true),
      ],
      ideas: ["You are wrong → I'm not sure that would work", "I am not agree → I don't agree", "No, no, no, listen → Can I add something?", "Your point is not correct → I see your point, but…"],
    },
    fixes: [
      { name: "fix1", question: "Make it polite and type it: *You are wrong.*", answers: ["I don't think that's quite right.", "I'm not sure that's right.", "I'm not sure I agree.", "I see it a bit differently.", "I'd see it a bit differently.", "I don't think that's right."], why: "About the idea, not the person." },
      { name: "fix2", question: "Correct the sentence and type it: *I am not agree with your plan.*", answers: ["I don't agree with your plan.", "I do not agree with your plan.", "I disagree with your plan.", "I'm not sure I agree with your plan."], why: "*I don't agree* / *I disagree*." },
    ],
    teach: {
      prompt: "Teach it: how do you disagree politely?",
      model: "Disagree with the idea, not the person: I don't think that's quite right instead of You're wrong. Agree with part first: I see your point, but… Soften with words like a bit, perhaps and quite: I'm not sure I agree, I'd see it a bit differently. Ask a question instead of attacking: Have you considered…? In formal settings, say With respect, I disagree. And it's I don't agree or I disagree, never I am not agree.",
    },
    exam: {
      sort: { question: "Polite or rude?", columns: ["polite", "rude"], rows: [["I see your point, but…", 0], ["You are wrong.", 1], ["I'm not sure I agree.", 0], ["Your point is not correct.", 1]], why: "About the idea, softened." },
      tap: { question: "Tap the words that attack the person.", text: "[You are wrong]; the meeting is on Tuesday, not Monday.", why: "*I think the meeting is on Tuesday.*" },
      fix: { question: "Soften it and type it: *That won't work.*", answers: ["I'm not sure that would work.", "I'm not sure that will work.", "That might not work.", "I don't think that would work.", "I'm not sure that'll work."], why: "Soften: *I'm not sure…*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "disagree-politely.p-point",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which agrees with part first?",
      "options": [
        {
          "text": "I see your point, but I think it's too early.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No, it's too early.",
          "feedback": "Blunt."
        },
        {
          "text": "You are wrong.",
          "feedback": "Attacks the person."
        },
        {
          "text": "Your point is not correct.",
          "feedback": "Blunt."
        }
      ]
    },
    {
      "id": "disagree-politely.p-sure",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Softest disagreement?",
      "options": [
        {
          "text": "You don't know.",
          "feedback": "Attacks the person."
        },
        {
          "text": "I totally disagree.",
          "feedback": "Strong."
        },
        {
          "text": "I'm not sure I agree.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "That's nonsense.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "disagree-politely.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which disagrees by asking a question?",
      "options": [
        {
          "text": "The cost is wrong.",
          "feedback": "A statement."
        },
        {
          "text": "You forgot the cost.",
          "feedback": "Blames the person."
        },
        {
          "text": "Have you considered the cost?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Cost is problem.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "disagree-politely.p-formal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Formal disagreement with a senior?",
      "options": [
        {
          "text": "I am disagree, Sir.",
          "feedback": "Not correct."
        },
        {
          "text": "You are mistaken, Sir.",
          "feedback": "Attacks the person."
        },
        {
          "text": "With respect, I'd see it differently.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No, Sir.",
          "feedback": "Blunt."
        }
      ]
    },
    {
      "id": "disagree-politely.p-agree",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I not agree with that.",
          "feedback": "*I don't agree*."
        },
        {
          "text": "I am not agree with that.",
          "feedback": "*I don't agree*."
        },
        {
          "text": "I am disagree with that.",
          "feedback": "*I disagree*."
        },
        {
          "text": "I don't agree with that.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "disagree-politely.p-soft",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Soften *That's wrong.*",
      "options": [
        {
          "text": "That might not be quite right.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "That's very wrong.",
          "feedback": "Stronger."
        },
        {
          "text": "That's wrong, quite.",
          "feedback": "Not natural."
        },
        {
          "text": "That's not right, you.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "disagree-politely.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the words that attack the person.",
      "text": "[You are wrong] about the date.",
      "explanation": "*I don't think that's the right date.*",
      "form": "tap"
    },
    {
      "id": "disagree-politely.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I [am] not agree with the plan.",
      "explanation": "*I don't agree…*",
      "form": "tap"
    },
    {
      "id": "disagree-politely.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the blunt phrase.",
      "text": "[Your point is not correct], Ravi.",
      "explanation": "*I see your point, but…*",
      "form": "tap"
    },
    {
      "id": "disagree-politely.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the rude interruption.",
      "text": "[No, no, no, listen to me], indoors is better.",
      "explanation": "*Can I add something?*",
      "form": "tap"
    },
    {
      "id": "disagree-politely.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that makes it too strong.",
      "text": "I [totally] disagree with your idea, Sir.",
      "explanation": "*With respect, I'd see it differently.*",
      "form": "tap"
    },
    {
      "id": "disagree-politely.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that should be a softener.",
      "text": "That [definitely] won't work.",
      "explanation": "*I'm not sure that would work.*",
      "form": "tap"
    },
    {
      "id": "disagree-politely.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Polite or rude?",
      "columns": [
        "polite",
        "rude"
      ],
      "rows": [
        {
          "label": "I'm not sure I agree.",
          "answer": [
            0
          ]
        },
        {
          "label": "You are wrong.",
          "answer": [
            1
          ]
        },
        {
          "label": "I see your point, but…",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "About the idea, softened.",
      "form": "table"
    },
    {
      "id": "disagree-politely.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I disagree.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am not agree.",
          "answer": [
            1
          ]
        },
        {
          "label": "I don't agree.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am disagree.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "I disagree / I don't agree.",
      "form": "table"
    },
    {
      "id": "disagree-politely.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which phrase?",
      "columns": [
        "I see your point, but…",
        "Have you considered…?",
        "With respect, …"
      ],
      "rows": [
        {
          "label": "agree with part first",
          "answer": [
            0
          ]
        },
        {
          "label": "ask instead of attack",
          "answer": [
            1
          ]
        },
        {
          "label": "formal, with a senior",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Polite disagreement.",
      "form": "table"
    },
    {
      "id": "disagree-politely.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it polite and type it: *You are wrong.*",
      "fields": [
        {
          "answers": [
            "I don't think that's quite right.",
            "I'm not sure that's right.",
            "I'm not sure I agree.",
            "I'd see it a bit differently.",
            "I see it a bit differently.",
            "I don't think that's right."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "About the idea.",
      "form": "fix"
    },
    {
      "id": "disagree-politely.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I see your point, but I disagree."
      ],
      "explanation": "Agree with part first.",
      "form": "fix"
    },
    {
      "id": "disagree-politely.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I am not agree with you.*",
      "fields": [
        {
          "answers": [
            "I don't agree with you.",
            "I do not agree with you.",
            "I disagree with you.",
            "I'm not sure I agree with you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I don't agree*.",
      "form": "fix"
    },
    {
      "id": "disagree-politely.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Soften it and type it: *That won't work.*",
      "fields": [
        {
          "answers": [
            "I'm not sure that would work.",
            "I'm not sure that will work.",
            "That might not work.",
            "I don't think that would work.",
            "I'm not sure that'll work."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm not sure…*",
      "form": "fix"
    },
    {
      "id": "disagree-politely.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "With respect, I see it differently."
      ],
      "explanation": "Formal disagreement.",
      "form": "fix"
    },
    {
      "id": "disagree-politely.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Disagree politely with a question and type it: (you think they forgot the cost)",
      "fields": [
        {
          "answers": [
            "Have you considered the cost?",
            "Have you thought about the cost?",
            "What about the cost?",
            "Have we considered the cost?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Have you considered…?*",
      "form": "fix"
    },
    {
      "id": "disagree-politely.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two polite ways to disagree. [2]",
      "modelAnswer": "I see your point, but I'd see it differently.\nI'm not sure I agree.",
      "form": "short"
    },
    {
      "id": "disagree-politely.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *I don't think that's quite right* better than *You're wrong*? [2]",
      "modelAnswer": "It talks about the idea, not the person.\nPeople listen instead of defending themselves.",
      "form": "short"
    },
    {
      "id": "disagree-politely.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a polite disagreement in three parts: agree with part, give your view, ask a question. [3]",
      "modelAnswer": "I see your point: December is a busy season.\nBut I'd see it a bit differently, because many people travel then.\nHave you considered launching in January?",
      "form": "short"
    },
  ],
  // practice-bank:end
};
