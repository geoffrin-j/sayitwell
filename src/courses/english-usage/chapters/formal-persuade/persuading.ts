import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 30 (Formal: work beyond the basics). Persuading and pitching an idea.

export const persuading: Topic = {
  id: "persuading",
  ...usageLesson("persuading", {
    title: "Persuading: pitching an idea at work",
    summary: "Getting a manager or a team to say yes to your idea, in a short pitch or proposal: start with the problem they care about (We lose about ten customers a month because replies are slow), give your solution in one sentence, the benefits with numbers, the cost or effort honestly, answer the obvious objection before they raise it (You might worry about cost, but…), and end with a small, clear ask (Could we try it for one month?), with slips like I am having one idea, Trust me, it will work, and pitches that start with the solution and never say why it matters.",
    workshop: "Order the parts of a pitch, then pitch your own idea with the coach.",
    notes: [
      {
        heading: "Start with their problem",
        text: "People say yes when an idea solves **their** problem. Start there:\n- **We lose about ten customers a month because we reply to emails slowly.**\n- **Our team spends three hours a week copying the same figures by hand.**\nNot: *I have one idea* (they don't know why to listen yet).",
      },
      {
        heading: "Solution, benefits, cost",
        text: "- **Solution in one sentence**: *I'd like to suggest a shared inbox with ready-made replies.*\n- **Benefits, with numbers**: *We could reply within two hours instead of two days.*\n- **Cost or effort, honestly**: *It's free for a team of five, and setting it up takes an afternoon.*",
      },
      {
        heading: "Answer the objection first",
        text: "Think: *What will they worry about?* Answer it before they ask:\n- **You might be worried about the time it takes to learn. In fact, …**\n- **One concern could be cost. However, …**\nThis builds trust: you've thought it through.",
      },
      {
        heading: "End with a small, clear ask",
        text: "A small yes is easier than a big one:\n- **Could we try it for one month and review the results?**\n- **Could I have 30 minutes on Thursday to show you how it works?**\nNot: *Please consider and revert.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am having one idea* → **I'd like to suggest…**\n- Starting with the solution, never saying why it matters\n- *Trust me, it will work* → **The figures suggest…** / **In a similar team, it…**\n- Hiding the cost\n- *Please consider and revert* → **Could we try it for a month?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "pitch", meaning: "A short talk or message to persuade someone to accept an idea." },
        { term: "objection", meaning: "A reason someone might say no." },
      ],
      points: ["Problem first, then solution in one sentence.", "Benefits with numbers; cost honestly.", "Answer the objection; end with a small, clear ask."],
      mistakes: ["I am having one idea", "Trust me", "consider and revert"],
      tip: "A small yes is easier than a big one.",
    },
    choose: [
      { name: "start", question: "Best first line of a pitch?", right: ["We lose about ten customers a month because our replies are slow.", "Yes: their problem."], wrong: [["I am having one idea.", "Not natural, and no reason to listen."], ["Trust me on this.", "No evidence."], ["Please give me five minutes, it's important.", "Doesn't say why."]] },
      { name: "objection", question: "Which line answers an objection before it's raised?", right: ["You might worry about cost, but it's free for a team of five.", "Yes."], wrong: [["It will definitely work.", "No evidence."], ["Nobody will object.", "Wishful."], ["Please don't ask about cost.", "No."]] },
      { name: "ask", question: "Best way to end a pitch?", right: ["Could we try it for one month and review the results?", "Yes: small and clear."], wrong: [["Please consider and revert.", "Vague."], ["You must do this now.", "Too pushy."], ["That's all.", "No ask."]] },
    ],
    talk: {
      task: "Pitch an idea to your manager in about **one minute**: a **four-day plan for training new staff** (or your own idea). Problem, solution, benefits with a number, the likely objection, and a small ask.",
      seconds: [45, 90],
      cues: [
        { label: "Problem", hint: "*At the moment, new staff…*" },
        { label: "Solution", hint: "*I'd like to suggest…*" },
        { label: "Benefits", hint: "*This would… for example…*" },
        { label: "Objection", hint: "*Some people might say…, but…*" },
        { label: "Ask", hint: "*Could we try it for…?*" },
      ],
      parts: [
        { label: "The problem", pattern: /\b(?:at the moment|currently|the problem|we lose|right now)\b/i, missing: "Start with the problem: *At the moment, …*" },
        { label: "A small ask", pattern: /\bcould we\b|\bcould I\b/i, missing: "End with a small, clear ask: *Could we try it for a month?*" },
      ],
      checklist: ["Problem first.", "Solution in one sentence.", "A benefit with a number.", "The objection, answered.", "A small, clear ask."],
      model: ["At the moment, new staff spend their first two weeks mostly watching others, and many still make basic mistakes in the first month.", "I'd like to suggest a simple four-day training plan, so every new person learns the main tasks in the same order.", "The main reason is that they would be useful much sooner. For example, in my old team, a plan like this cut early mistakes by about half.", "Some people might say we don't have time to train, but the plan uses our existing guides, so it would take only one afternoon to set up.", "So, in my view, it's worth trying. Could we try it with the next two new joiners and review it in a month?"],
    },
    teach: {
      prompt: "Teach it: how do you pitch an idea at work?",
      model: "Start with a problem the other person cares about, ideally with a number. Then give your solution in one sentence, the benefits with numbers, and the cost or effort honestly. Think about what they'll worry about and answer it before they ask: You might worry about cost, but… End with a small, clear ask, like Could we try it for one month? Don't start with I am having one idea, and don't say Trust me: give evidence.",
    },
    exam: {
      sort: { question: "Which part of a pitch?", columns: ["problem", "benefit", "ask"], rows: [["We spend three hours a week copying figures.", 0], ["We'd save about 12 hours a month.", 1], ["Could we try it for a month?", 2], ["Replies would take two hours, not two days.", 1]], why: "Parts of a pitch." },
      tap: { question: "Tap the weak line.", text: "This tool is free and easy to set up. [Trust me, it will work.]", why: "Give evidence instead." },
      fix: { question: "Make it a natural start and type it: *I am having one idea.* (start *I'd like to*)", answers: ["I'd like to suggest an idea.", "I'd like to suggest something.", "I'd like to share an idea.", "I'd like to propose an idea."], why: "*I'd like to suggest…*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "persuading.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best first line of a pitch?",
      "options": [
        {
          "text": "We lose about ten customers a month because replies are slow.",
          "correct": true,
          "feedback": "Yes: their problem."
        },
        {
          "text": "I want to talk.",
          "feedback": "Vague."
        },
        {
          "text": "I am having one idea.",
          "feedback": "No reason to listen."
        },
        {
          "text": "Trust me on this.",
          "feedback": "No evidence."
        }
      ]
    },
    {
      "id": "persuading.p-solution",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How long should the solution be when you first say it?",
      "options": [
        {
          "text": "one sentence",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ten minutes",
          "feedback": "Too long."
        },
        {
          "text": "a whole page",
          "feedback": "Too long."
        },
        {
          "text": "never say it",
          "feedback": "Say it."
        }
      ]
    },
    {
      "id": "persuading.p-benefit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which benefit is strongest?",
      "options": [
        {
          "text": "Everyone will be happy.",
          "feedback": "Vague."
        },
        {
          "text": "We could reply within two hours instead of two days.",
          "correct": true,
          "feedback": "Yes: a number."
        },
        {
          "text": "It will be very nice.",
          "feedback": "Vague."
        },
        {
          "text": "It's modern.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "persuading.p-cost",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should you say about cost?",
      "options": [
        {
          "text": "say it's free when it isn't",
          "feedback": "Never."
        },
        {
          "text": "change the subject",
          "feedback": "No."
        },
        {
          "text": "say it honestly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "hide it",
          "feedback": "It will come out."
        }
      ]
    },
    {
      "id": "persuading.p-objection",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why answer an objection before it's raised?",
      "options": [
        {
          "text": "It shows you've thought it through, and builds trust.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "To confuse them.",
          "feedback": "No."
        },
        {
          "text": "To make it longer.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "persuading.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to end?",
      "options": [
        {
          "text": "Please consider and revert.",
          "feedback": "Vague."
        },
        {
          "text": "That's all.",
          "feedback": "No ask."
        },
        {
          "text": "Could we try it for one month?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You must do this now.",
          "feedback": "Pushy."
        }
      ]
    },
    {
      "id": "persuading.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural start.",
      "text": "[I am having one idea.] We could use a shared inbox.",
      "explanation": "*I'd like to suggest…*",
      "form": "tap"
    },
    {
      "id": "persuading.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the problem.",
      "text": "[Our team spends three hours a week copying figures.] I'd like to suggest a template.",
      "explanation": "Problem first.",
      "form": "tap"
    },
    {
      "id": "persuading.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the weak line.",
      "text": "It's free and quick to set up. [Trust me, it will work.]",
      "explanation": "Give evidence.",
      "form": "tap"
    },
    {
      "id": "persuading.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the objection, answered.",
      "text": "[You might worry about cost, but it's free for five users.]",
      "explanation": "Answered early.",
      "form": "tap"
    },
    {
      "id": "persuading.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague ending.",
      "text": "So that's my idea. [Please consider and revert.]",
      "explanation": "A small, clear ask.",
      "form": "tap"
    },
    {
      "id": "persuading.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the benefit with a number.",
      "text": "[We'd save about 12 hours a month.] That's time for clients.",
      "explanation": "A number.",
      "form": "tap"
    },
    {
      "id": "persuading.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which part of a pitch?",
      "columns": [
        "problem",
        "ask"
      ],
      "rows": [
        {
          "label": "We lose ten customers a month.",
          "answer": [
            0
          ]
        },
        {
          "label": "Could we try it for a month?",
          "answer": [
            1
          ]
        },
        {
          "label": "Replies take two days.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "persuading.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Strong or weak?",
      "columns": [
        "strong",
        "weak"
      ],
      "rows": [
        {
          "label": "We'd save 12 hours a month.",
          "answer": [
            0
          ]
        },
        {
          "label": "Trust me.",
          "answer": [
            1
          ]
        },
        {
          "label": "In my last team, errors fell by half.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Evidence.",
      "form": "table"
    },
    {
      "id": "persuading.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which part of a pitch?",
      "columns": [
        "solution",
        "objection",
        "ask"
      ],
      "rows": [
        {
          "label": "I'd like to suggest a shared inbox.",
          "answer": [
            0
          ]
        },
        {
          "label": "You might worry about training time, but…",
          "answer": [
            1
          ]
        },
        {
          "label": "Could I show you on Thursday?",
          "answer": [
            2
          ]
        },
        {
          "label": "One concern could be cost. However, …",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "persuading.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a short talk to persuade someone to accept an idea.",
      "fields": [
        {
          "answers": [
            "pitch"
          ],
          "format": "text"
        }
      ],
      "explanation": "*pitch*.",
      "form": "fix"
    },
    {
      "id": "persuading.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to suggest a shared inbox."
      ],
      "explanation": "The solution.",
      "form": "fix"
    },
    {
      "id": "persuading.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a natural start and type it: *I am having one idea.* (start *I'd like to*)",
      "fields": [
        {
          "answers": [
            "I'd like to suggest an idea.",
            "I'd like to suggest something.",
            "I'd like to share an idea.",
            "I'd like to propose an idea."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'd like to suggest…*",
      "form": "fix"
    },
    {
      "id": "persuading.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a clear ask and type it: *Please consider and revert.* (start *Could we*)",
      "fields": [
        {
          "answers": [
            "Could we try it for one month?",
            "Could we try it for a month?",
            "Could we try it for one month and review the results?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Small and clear.",
      "form": "fix"
    },
    {
      "id": "persuading.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could we try it for one month?"
      ],
      "explanation": "A small ask.",
      "form": "fix"
    },
    {
      "id": "persuading.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Answer the objection and type it: *It costs nothing.* (start *You might worry about cost, but*)",
      "fields": [
        {
          "answers": [
            "You might worry about cost, but it costs nothing.",
            "You might worry about cost, but it's free."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Answered early.",
      "form": "fix"
    },
    {
      "id": "persuading.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why start a pitch with the problem? [2]",
      "modelAnswer": "People say yes when an idea solves their problem.\nIt gives them a reason to listen.",
      "form": "short"
    },
    {
      "id": "persuading.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why answer an objection before it's raised? [2]",
      "modelAnswer": "It shows you've thought the idea through.\nIt builds trust and saves time.",
      "form": "short"
    },
    {
      "id": "persuading.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are the parts of a good pitch? [3]",
      "modelAnswer": "The problem, then the solution in one sentence.\nBenefits with numbers, and the cost honestly.\nThe objection answered, and a small, clear ask.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
