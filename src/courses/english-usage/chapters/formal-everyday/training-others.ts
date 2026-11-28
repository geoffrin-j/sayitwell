import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 40 (Formal: everyday work). Explaining a task and training a new colleague.

export const trainingOthers: Topic = {
  id: "training-others",
  ...usageLesson("training-others", {
    title: "Showing a new colleague how to do something",
    summary: "Explaining a task so someone can do it on their own: the goal first (This is how we close the till at the end of the day, so the cash matches the sales), the steps in order with first, next, then, once that's done, finally, one action per sentence, showing and then letting them try (Now you try. I'll watch), checking understanding with an open question (What would you do if the totals don't match?), the common mistakes to avoid, where to find help, and slips like explaining everything at once, Did you understand?, doing it for them, and impatience.",
    workshop: "Put steps in order, then explain a task with the coach.",
    notes: [
      {
        heading: "Goal first, then steps",
        text: "- **The goal**: *This is how we close the till at the end of the day, so the cash matches the sales.*\n- **Steps in order**: **First, … Next, … Then, … Once that's done, … Finally, …**\n- **One action per sentence**: *Press Close Day. Count the notes. Enter the total.*",
      },
      {
        heading: "Show, then let them try",
        text: "1. **I'll show you once.**\n2. **Now you try. I'll watch.**\n3. **Good. Next time, try it on your own, and I'll check it.**\nPeople learn by doing, not by watching ten times.",
      },
      {
        heading: "Check understanding",
        text: "- Not *Did you understand?* (they'll say yes)\n- **What would you do if the totals don't match?**\n- **Can you show me the first two steps?**\n- **Which part would you like to see again?**",
      },
      {
        heading: "Warn, and say where help is",
        text: "- **The most common mistake is forgetting to count the coins. Always count them twice.**\n- **The steps are on the sheet by the till, and you can always ask me or Priya.**\n- Be patient: **No problem. Let's go through it again.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Explaining everything at once, with no order\n- *Did you understand?* → an open question\n- Doing it for them instead of letting them try\n- *How many times do I have to tell you?* → **Let's go through it again.**\n- No written steps to look at later",
      },
    ],
    sheet: {
      definitions: [
        { term: "step by step", meaning: "One part at a time, in order." },
        { term: "go through (something)", meaning: "Explain or check it in order." },
      ],
      points: ["Goal first; steps in order, one action each.", "Show, then let them try.", "Check with an open question; warn about common mistakes; say where help is."],
      mistakes: ["everything at once", "Did you understand?", "doing it for them"],
      tip: "*Now you try. I'll watch.*",
    },
    choose: [
      { name: "goal", question: "Best way to start explaining a task?", right: ["This is how we close the till, so the cash matches the sales.", "Yes: the goal first."], wrong: [["Press this, then that, then the other one, then…", "No goal, no order."], ["Just watch me.", "Explain too."], ["It's easy, you'll see.", "Not helpful."]] },
      { name: "check", question: "Best way to check they've understood?", right: ["What would you do if the totals don't match?", "Yes: open question."], wrong: [["Did you understand?", "They'll say yes."], ["OK?", "Checks nothing."], ["Got it, right?", "Checks nothing."]] },
      { name: "try", question: "After showing them once, what next?", right: ["Now you try. I'll watch.", "Yes."], wrong: [["I'll do it every day for you.", "They won't learn."], ["Watch me nine more times.", "Too much."], ["Read the manual alone.", "Not yet."]] },
    ],
    talk: {
      task: "Explain to a new colleague how to **do a simple task you know** (for example, booking a meeting room, closing a shop till, or setting up a projector). Give the goal, the steps in order, the common mistake, and finish with an open question to check understanding.",
      seconds: [40, 90],
      cues: [
        { label: "Goal", hint: "*This is how we…, so that…*" },
        { label: "Steps", hint: "*First… Next… Then… Finally…*" },
        { label: "Common mistake", hint: "*The most common mistake is…*" },
        { label: "Check", hint: "*What would you do if…?*" },
      ],
      parts: [
        { label: "Order words", pattern: /\b(?:first|next|then|finally)\b/i, missing: "Use order words: first, next, then, finally." },
        { label: "A common mistake", pattern: /\b(?:common mistake|be careful|don't forget|make sure)\b/i, missing: "Warn about a common mistake." },
        { label: "An open check", pattern: /\b(?:what would you do|can you show me|which part)\b/i, missing: "Check with an open question: *What would you do if…?*" },
      ],
      checklist: ["The goal first.", "Steps in order, one action each.", "A common mistake.", "An open question to check.", "Patient and clear."],
      model: ["This is how we close the till at the end of the day, so the cash matches the sales.", "First, press Close Day on the screen. Next, count the notes and write the total on the sheet. Then count the coins.", "Finally, enter both totals and press Confirm.", "The most common mistake is forgetting the coins, so always count them twice.", "Now, what would you do if the totals don't match?"],
    },
    teach: {
      prompt: "Teach it: how do you show a new colleague how to do a task?",
      model: "Start with the goal, so they know why it matters. Then give the steps in order with first, next, then and finally, one action per sentence. Show it once, then let them try while you watch. Check understanding with an open question like What would you do if the totals don't match?, not Did you understand? Warn them about the most common mistake, tell them where the written steps are and who to ask, and stay patient.",
    },
    exam: {
      sort: { question: "Good training or not?", columns: ["good", "not good"], rows: [["giving the goal first", 0], ["everything at once, in no order", 1], ["Now you try. I'll watch.", 0], ["Did you understand?", 1]], why: "Step by step." },
      tap: { question: "Tap the impatient line.", text: "You forgot the coins again? [How many times do I have to tell you?]", why: "*Let's go through it again.*" },
      fix: { question: "Type the phrase: one part at a time, in order. *step by ___*", answers: ["step"], why: "*step by step*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "training-others.p-goal",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Start explaining a task with:",
      "options": [
        {
          "text": "the goal: why it matters",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's easy.",
          "feedback": "Not helpful."
        },
        {
          "text": "Just watch.",
          "feedback": "Explain too."
        },
        {
          "text": "every detail at once",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "training-others.p-steps",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Good order words:",
      "options": [
        {
          "text": "none",
          "feedback": "Use them."
        },
        {
          "text": "whatever, anyway",
          "feedback": "No."
        },
        {
          "text": "first, next, then, finally",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "and, and, and",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "training-others.p-try",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "After showing once, you say:",
      "options": [
        {
          "text": "I'll do it for you.",
          "feedback": "They won't learn."
        },
        {
          "text": "Watch me ten more times.",
          "feedback": "Too many."
        },
        {
          "text": "Now you try. I'll watch.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Read the manual alone.",
          "feedback": "Not yet."
        }
      ]
    },
    {
      "id": "training-others.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to check understanding?",
      "options": [
        {
          "text": "Got it?",
          "feedback": "Checks nothing."
        },
        {
          "text": "What would you do if the totals don't match?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Did you understand?",
          "feedback": "They'll say yes."
        },
        {
          "text": "OK?",
          "feedback": "Checks nothing."
        }
      ]
    },
    {
      "id": "training-others.p-warn",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why mention the common mistake?",
      "options": [
        {
          "text": "to show off",
          "feedback": "No."
        },
        {
          "text": "to scare them",
          "feedback": "No."
        },
        {
          "text": "so they avoid it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it isn't useful",
          "feedback": "It is."
        }
      ]
    },
    {
      "id": "training-others.p-patient",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "They forget a step again. Best reply?",
      "options": [
        {
          "text": "No problem. Let's go through it again.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "How many times do I have to tell you?",
          "feedback": "Impatient."
        },
        {
          "text": "You're slow.",
          "feedback": "Unkind."
        },
        {
          "text": "Forget it, I'll do it.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "training-others.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the goal.",
      "text": "[This is how we close the till, so the cash matches the sales.] First, …",
      "explanation": "Goal.",
      "form": "tap"
    },
    {
      "id": "training-others.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the order word.",
      "text": "Count the notes. [Next], count the coins.",
      "explanation": "Order.",
      "form": "tap"
    },
    {
      "id": "training-others.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the open check.",
      "text": "[What would you do if the totals don't match?]",
      "explanation": "Open question.",
      "form": "tap"
    },
    {
      "id": "training-others.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the closed check.",
      "text": "That's it. [Did you understand?]",
      "explanation": "Ask an open question.",
      "form": "tap"
    },
    {
      "id": "training-others.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the common mistake.",
      "text": "[The most common mistake is forgetting the coins.]",
      "explanation": "Warning.",
      "form": "tap"
    },
    {
      "id": "training-others.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the impatient line.",
      "text": "[How many times do I have to tell you?]",
      "explanation": "*Let's go through it again.*",
      "form": "tap"
    },
    {
      "id": "training-others.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good training or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "goal first",
          "answer": [
            0
          ]
        },
        {
          "label": "everything at once",
          "answer": [
            1
          ]
        },
        {
          "label": "Now you try.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "training-others.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part?",
      "columns": [
        "goal",
        "steps",
        "check"
      ],
      "rows": [
        {
          "label": "This is how we close the till…",
          "answer": [
            0
          ]
        },
        {
          "label": "First, press Close Day.",
          "answer": [
            1
          ]
        },
        {
          "label": "What would you do if…?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "training-others.p-sort-d",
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
          "label": "letting them try while you watch",
          "answer": [
            0
          ]
        },
        {
          "label": "doing it for them",
          "answer": [
            1
          ]
        },
        {
          "label": "telling them where the written steps are",
          "answer": [
            0
          ]
        },
        {
          "label": "Did you understand?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "training-others.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *step by ___*.",
      "fields": [
        {
          "answers": [
            "step"
          ],
          "format": "text"
        }
      ],
      "explanation": "*step*.",
      "form": "fix"
    },
    {
      "id": "training-others.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Now you try. I'll watch."
      ],
      "explanation": "Practice.",
      "form": "fix"
    },
    {
      "id": "training-others.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it an open check and type it: *Did you understand?* (start *What would you do if*)",
      "fields": [
        {
          "answers": [
            "What would you do if the totals don't match?",
            "What would you do if something goes wrong?",
            "What would you do if the printer jams?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Open.",
      "form": "fix"
    },
    {
      "id": "training-others.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Let them try and type it: (start *Now you try*)",
      "fields": [
        {
          "answers": [
            "Now you try. I'll watch.",
            "Now you try, and I'll watch."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Practice.",
      "form": "fix"
    },
    {
      "id": "training-others.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "First, press Close Day on the screen."
      ],
      "explanation": "Steps.",
      "form": "fix"
    },
    {
      "id": "training-others.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Be patient and type it: *How many times do I have to tell you?* (start *No problem*)",
      "fields": [
        {
          "answers": [
            "No problem. Let's go through it again.",
            "No problem, let's go through it again."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Patient.",
      "form": "fix"
    },
    {
      "id": "training-others.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should you start explaining a task? [2]",
      "modelAnswer": "With the goal: why it matters.\nThen the steps in order.",
      "form": "short"
    },
    {
      "id": "training-others.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why let a new colleague try while you watch? [2]",
      "modelAnswer": "People learn by doing, not just watching.\nYou can correct mistakes at once.",
      "form": "short"
    },
    {
      "id": "training-others.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three tips for training a new colleague. [3]",
      "modelAnswer": "Goal first, then steps in order, one action each.\nShow once, then let them try.\nCheck with an open question and warn about the common mistake.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
