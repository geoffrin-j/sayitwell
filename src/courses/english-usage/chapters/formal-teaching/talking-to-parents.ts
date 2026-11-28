import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 45 (Work pack: teaching). Parent meetings and calls from the teacher's side.

export const talkingToParents: Topic = {
  id: "talking-to-parents",
  ...usageLesson("talking-to-parents", {
    title: "Talking to parents about progress and concerns",
    summary: "The teacher's side of parent-teacher meetings and phone calls: starting with something positive and true, raising a concern with specific examples and dates (In the last three weeks, Ravi has handed in four of ten homework tasks), listening to what parents see at home (Have you noticed anything at home?), agreeing a plan together with who does what and when you'll talk again, staying calm when a parent is upset or blames the school, keeping other children's names private, and slips like Your ward is very weak, He is always disturbing, You must control him at home, Tuition is compulsory and teaching jargon.",
    workshop: "Choose the best lines for a parent meeting, then raise a concern with a parent with the coach.",
    notes: [
      {
        heading: "Start with something positive and true",
        text: "- **Thank you for coming in. Ravi is a kind boy, and the others like working with him.**\nParents listen better once they know you see the good in their child. It must be **true**, not a formula.",
      },
      {
        heading: "Raise the concern with facts",
        text: "Specific examples and dates, calmly:\n- **In the last three weeks, Ravi has handed in four of ten homework tasks.**\n- **He's often tired in the first lesson, and twice he fell asleep.**\nNot *Your ward is very weak* or *He is always disturbing*: labels make parents defend, not help.",
      },
      {
        heading: "Listen, then plan together",
        text: "- **Have you noticed anything at home?** / **Is anything different at home at the moment?** (then really listen)\n- Agree a plan: **So, I'll give him a homework diary to bring home each day, and you'll check it and sign it. Shall we talk again in two weeks?**\nThe parent is a partner, not someone to blame. Not *You must control him at home.*",
      },
      {
        heading: "When a parent is upset",
        text: "- **I can see you're worried, and I want to help him too.**\n- If they blame the school: **I understand. Let's look at what we can both do from now.**\n- Never discuss other children by name: **I can't talk about other students, but I can tell you what we're doing about it.**\n- Serious concerns (safety, bullying): follow your school's process and involve the principal or counsellor.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Your ward is very weak* → what he finds difficult, with examples\n- *He is always disturbing* → **He sometimes talks while others are working.**\n- *You must control him at home* → **What do you think would help at home?**\n- *Tuition is compulsory* → suggest specific practice, not pressure\n- Teaching jargon parents don't know",
      },
    ],
    sheet: {
      definitions: [
        { term: "progress", meaning: "How a student is improving over time." },
        { term: "partner", meaning: "Someone working with you on the same goal." },
      ],
      points: ["A positive, true start.", "The concern with facts and dates.", "Listen, plan together, set a date to talk again."],
      mistakes: ["Your ward is very weak.", "He is always disturbing.", "You must control him at home."],
      tip: "*Have you noticed anything at home?* often explains everything.",
    },
    choose: [
      { name: "start", question: "Best way to start a meeting about a concern?", right: ["Thank you for coming in. Ravi is a kind boy, and the others like working with him.", "Yes: positive and true."], wrong: [["Your ward is very weak.", "A label first."], ["We have a big problem with Ravi.", "Alarming."], ["Why didn't you check his homework?", "Blaming."]] },
      { name: "facts", question: "Which line raises the concern best?", right: ["In the last three weeks, Ravi has handed in four of ten homework tasks.", "Yes: facts and dates."], wrong: [["He never does anything.", "Not true, and a label."], ["He is always disturbing.", "Label."], ["He is lazy.", "Label."]] },
      { name: "upset", question: "A parent says *The school is the problem, not my son!* Best reply?", right: ["I understand. Let's look at what we can both do from now.", "Yes: calm, and forward."], wrong: [["That's not true!", "An argument."], ["Then take him to another school.", "Never."], ["Other parents don't complain.", "Never compare."]] },
    ],
    talk: {
      task: "You're Ravi's class teacher (Class 7). Listen to his mother, then raise your concern: start with something positive, give the facts (he has handed in **4 of 10 homework tasks** in three weeks, and he's often tired), ask about home, and suggest a plan with a date to talk again.",
      seconds: [30, 75],
      ask: [
        "Parent: Good afternoon. You wanted to see me about Ravi? Is something wrong?",
      ],
      cues: [
        { label: "Positive start", hint: "*Thank you for coming. Ravi is…*" },
        { label: "The facts", hint: "*In the last three weeks, he's handed in…*" },
        { label: "Ask about home", hint: "*Have you noticed anything at home?*" },
        { label: "A plan and a date", hint: "*I'll… and you could… Shall we talk again in two weeks?*" },
      ],
      parts: [
        { label: "The facts", pattern: /\b(?:four|4)\b[^.]*\b(?:ten|10)\b/i, missing: "Give the facts: four of ten homework tasks." },
        { label: "Asking about home", pattern: /\bat home\b/i, missing: "Ask what the parent sees at home." },
        { label: "A plan with a date", pattern: /\b(?:two weeks|next week|in a week|in a month|talk again|meet again)\b/i, missing: "Agree when you'll talk again: *Shall we talk again in two weeks?*" },
      ],
      checklist: ["I started with something positive and true.", "I gave facts, not labels.", "I asked about home, and listened.", "We agreed a plan and a date."],
      model: [
        "Thank you for coming in. Nothing serious, but I wanted to talk to you early. Ravi is a kind boy, and the others really like working with him.",
        "In the last three weeks, though, he's handed in four of his ten homework tasks, and he often seems tired in the first lesson.",
        "Have you noticed anything at home? Is he sleeping late, or is anything different at the moment?",
        "I'd like to give him a homework diary to bring home each day. Could you check it and sign it in the evening? Shall we talk again in two weeks?",
      ],
    },
    teach: {
      prompt: "Teach it: how should a teacher talk to parents about a concern?",
      model: "Start with something positive and true about the child. Then raise the concern calmly, with specific examples and dates, not labels like weak or disturbing. Ask what the parents notice at home, and listen. Agree a plan together, with who will do what, and a date to talk again. If a parent is upset or blames the school, stay calm and focus on what you can both do next. Never discuss other children by name, and follow the school's process for serious concerns.",
    },
    exam: {
      sort: { question: "Good with parents or not?", columns: ["good", "not good"], rows: [["Have you noticed anything at home?", 0], ["Your ward is very weak.", 1], ["Shall we talk again in two weeks?", 0], ["You must control him at home.", 1]], why: "Partners, with facts." },
      tap: { question: "Tap the label.", text: "Thank you for coming. Ravi is [always disturbing] in class.", why: "*He sometimes talks while others are working.*" },
      fix: { question: "Make it a partnership and type it: *You must control him at home.* (start *What do you think*)", answers: ["What do you think would help at home?", "What do you think would help him at home?"], why: "Ask, don't order." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "talking-to-parents.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Start a meeting about a concern with:",
      "options": [
        {
          "text": "a complaint about the parents",
          "feedback": "No."
        },
        {
          "text": "the problem at once",
          "feedback": "Positive first."
        },
        {
          "text": "something positive and true about the child",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a label",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "talking-to-parents.p-facts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Raise the concern with:",
      "options": [
        {
          "text": "labels like *weak*",
          "feedback": "No."
        },
        {
          "text": "rumours from other teachers",
          "feedback": "No."
        },
        {
          "text": "specific examples and dates",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "comparisons with other children",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "talking-to-parents.p-home",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best question for the parent?",
      "options": [
        {
          "text": "Are you a good parent?",
          "feedback": "Rude."
        },
        {
          "text": "Why don't you check his work?",
          "feedback": "Blaming."
        },
        {
          "text": "Do you have tuition?",
          "feedback": "Not the point."
        },
        {
          "text": "Have you noticed anything at home?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talking-to-parents.p-plan",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A good plan has:",
      "options": [
        {
          "text": "no date",
          "feedback": "Set one."
        },
        {
          "text": "only *try harder*",
          "feedback": "Vague."
        },
        {
          "text": "the teacher doing everything",
          "feedback": "Together."
        },
        {
          "text": "who does what, and a date to talk again",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talking-to-parents.p-others",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A parent asks about another child. You say:",
      "options": [
        {
          "text": "Everyone knows it's him.",
          "feedback": "Never."
        },
        {
          "text": "Yes, it's Ravi's fault.",
          "feedback": "Never name others."
        },
        {
          "text": "Ask his parents.",
          "feedback": "Unhelpful."
        },
        {
          "text": "I can't talk about other students, but I can tell you what we're doing.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talking-to-parents.p-upset",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A parent blames the school. Best reply?",
      "options": [
        {
          "text": "Other parents don't complain.",
          "feedback": "Never compare."
        },
        {
          "text": "That's not true!",
          "feedback": "An argument."
        },
        {
          "text": "Change schools, then.",
          "feedback": "Never."
        },
        {
          "text": "I understand. Let's look at what we can both do from now.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talking-to-parents.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the positive start.",
      "text": "[Ravi is a kind boy, and the others like him.] But I'm worried about…",
      "explanation": "Positive.",
      "form": "tap"
    },
    {
      "id": "talking-to-parents.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the label.",
      "text": "Your ward is [very weak] in maths.",
      "explanation": "Say what he finds difficult.",
      "form": "tap"
    },
    {
      "id": "talking-to-parents.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the fact.",
      "text": "[He's handed in four of ten homework tasks.] Have you noticed anything?",
      "explanation": "Fact.",
      "form": "tap"
    },
    {
      "id": "talking-to-parents.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the blaming line.",
      "text": "[You must control him at home.] He disturbs the class.",
      "explanation": "*What do you think would help at home?*",
      "form": "tap"
    },
    {
      "id": "talking-to-parents.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the date to talk again.",
      "text": "I'll give him a diary. [Shall we talk again in two weeks?]",
      "explanation": "Date.",
      "form": "tap"
    },
    {
      "id": "talking-to-parents.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line that protects other children.",
      "text": "[I can't talk about other students], but I can tell you what we're doing.",
      "explanation": "Privacy.",
      "form": "tap"
    },
    {
      "id": "talking-to-parents.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Have you noticed anything at home?",
          "answer": [
            0
          ]
        },
        {
          "label": "Your ward is very weak.",
          "answer": [
            1
          ]
        },
        {
          "label": "Shall we talk again in two weeks?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Partners.",
      "form": "table"
    },
    {
      "id": "talking-to-parents.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which step?",
      "columns": [
        "start",
        "concern",
        "plan"
      ],
      "rows": [
        {
          "label": "Ravi is a kind boy.",
          "answer": [
            0
          ]
        },
        {
          "label": "He's handed in four of ten tasks.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll give him a diary to sign.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Steps.",
      "form": "table"
    },
    {
      "id": "talking-to-parents.p-sort-d",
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
          "label": "listening to the parent",
          "answer": [
            0
          ]
        },
        {
          "label": "naming other children",
          "answer": [
            1
          ]
        },
        {
          "label": "involving the principal for safety concerns",
          "answer": [
            0
          ]
        },
        {
          "label": "Tuition is compulsory.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "talking-to-parents.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: how a student is improving. *his ___ in maths*",
      "fields": [
        {
          "answers": [
            "progress"
          ],
          "format": "text"
        }
      ],
      "explanation": "*progress*.",
      "form": "fix"
    },
    {
      "id": "talking-to-parents.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Have you noticed anything at home?"
      ],
      "explanation": "Question.",
      "form": "fix"
    },
    {
      "id": "talking-to-parents.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a fact and type it: *He is always disturbing.* (start *He sometimes talks*)",
      "fields": [
        {
          "answers": [
            "He sometimes talks while others are working.",
            "He sometimes talks while others are speaking."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Fact.",
      "form": "fix"
    },
    {
      "id": "talking-to-parents.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a partnership and type it: *You must control him at home.* (start *What do you think*)",
      "fields": [
        {
          "answers": [
            "What do you think would help at home?",
            "What do you think would help him at home?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Partners.",
      "form": "fix"
    },
    {
      "id": "talking-to-parents.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Shall we talk again in two weeks?"
      ],
      "explanation": "Date.",
      "form": "fix"
    },
    {
      "id": "talking-to-parents.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Stay calm and type it: (a parent blames the school; start *I understand*)",
      "fields": [
        {
          "answers": [
            "I understand. Let's look at what we can both do from now.",
            "I understand. Let's look at what we can both do."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Calm.",
      "form": "fix"
    },
    {
      "id": "talking-to-parents.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should a teacher start a meeting about a concern? [2]",
      "modelAnswer": "With something positive and true about the child.\nThen the concern, calmly, with facts.",
      "form": "short"
    },
    {
      "id": "talking-to-parents.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why ask *Have you noticed anything at home?* [2]",
      "modelAnswer": "Parents may know a reason the teacher doesn't.\nIt makes the parent a partner, not someone to blame.",
      "form": "short"
    },
    {
      "id": "talking-to-parents.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should a plan agreed with a parent include? [3]",
      "modelAnswer": "What the teacher will do in school.\nWhat the parent will do at home.\nA date to talk again and check progress.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
