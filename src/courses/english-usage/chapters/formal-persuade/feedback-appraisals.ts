import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 30 (Formal: work beyond the basics). Feedback and appraisals.

export const feedbackAppraisals: Topic = {
  id: "feedback-appraisals",
  ...usageLesson("feedback-appraisals", {
    title: "Feedback and appraisals: giving it, asking for it, writing about yourself",
    summary: "Feedback at work, in both directions: giving it with situation, behaviour, impact (In Monday's client call, you interrupted the client twice, and she stopped sharing ideas), praise that is specific, asking for feedback (What's one thing I could do better?), receiving criticism without arguing (Thanks, that's useful. Can you give me an example?), and writing a short self-appraisal: achievements with numbers, what you learnt, one area to improve and a goal, with slips like You are always careless, I am a hard worker (with no evidence), and I did everything as per instructions.",
    workshop: "Sort helpful feedback from unhelpful, then write a short self-appraisal.",
    notes: [
      {
        heading: "Giving feedback: situation, behaviour, impact",
        text: "Be specific, and talk about what happened, not the person:\n- **Situation**: *In Monday's client call, …*\n- **Behaviour**: *… you interrupted the client twice, …*\n- **Impact**: *… and she stopped sharing ideas.*\nThen: **Next time, could you let her finish first?**\nNot: *You are always rude.*",
      },
      {
        heading: "Praise that means something",
        text: "*Good job* is nice but vague. Be specific:\n- **Your summary at the start of the report made it really easy for the client to follow.**\n- **Thanks for staying late on Thursday; we met the deadline because of it.**",
      },
      {
        heading: "Asking for and receiving feedback",
        text: "- Ask: **What's one thing I could do better?** / **How did that presentation come across?**\n- Receive: **Thanks, that's useful.** / **Can you give me an example?** / **What would you suggest?**\nListen first. Don't defend yourself at once; you can explain later, calmly.",
      },
      {
        heading: "A self-appraisal",
        text: "1. **Achievements, with numbers**: *I handled about 40 customer queries a day and cut the average reply time from two days to one.*\n2. **What you learnt**: *I learnt to use the new billing software.*\n3. **One area to improve, honestly**: *I'd like to get better at presenting to clients.*\n4. **A goal**: *Next year, I'd like to lead the monthly client call.*\nEvidence beats adjectives: not *I am a hard worker*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *You are always careless* → **In last week's report, three figures were wrong.**\n- *Good job* only → specific praise\n- Arguing at once → **Thanks. Can you give me an example?**\n- *I am a hard worker and very sincere* → numbers and examples\n- *I did everything as per instructions* → what you achieved",
      },
    ],
    sheet: {
      definitions: [
        { term: "appraisal", meaning: "A review of someone's work, often once a year." },
        { term: "impact", meaning: "The effect something had." },
      ],
      points: ["Feedback: situation, behaviour, impact, then a suggestion.", "Receive: thank, ask for an example, don't argue at once.", "Self-appraisal: achievements with numbers, learning, one area, a goal."],
      mistakes: ["You are always…", "I am a hard worker (no evidence)", "as per instructions"],
      tip: "Talk about what happened, not the person.",
    },
    choose: [
      { name: "give", question: "Which feedback is most helpful?", right: ["In Monday's call, you interrupted the client twice, and she stopped sharing ideas. Next time, could you let her finish?", "Yes: situation, behaviour, impact, suggestion."], wrong: [["You are always rude.", "Personal, vague."], ["Bad call.", "Vague."], ["Everyone thinks you talk too much.", "Vague and hurtful."]] },
      { name: "receive", question: "Your manager says your reports are hard to follow. Best first reply?", right: ["Thanks, that's useful. Can you give me an example?", "Yes."], wrong: [["That's not true.", "Arguing at once."], ["Everyone else writes worse.", "Defensive."], ["silence, then sulk", "Not helpful."]] },
      { name: "self", question: "Best line for a self-appraisal?", right: ["I cut the average reply time from two days to one.", "Yes: evidence."], wrong: [["I am a very hard worker.", "No evidence."], ["I did everything as per instructions.", "Says nothing."], ["I am very sincere and obedient.", "No evidence."]] },
    ],
    write: {
      task: "Write a short self-appraisal (70–120 words) for your job (real or imagined): two achievements with numbers, one thing you learnt, one area to improve, and a goal for next year.",
      target: [70, 120],
      work: true,
      frame: [
        { label: "Achievements", hint: "*This year, I… (a number)*" },
        { label: "Learning", hint: "*I learnt to…*" },
        { label: "Area to improve", hint: "*I'd like to get better at…*" },
        { label: "Goal", hint: "*Next year, I'd like to…*" },
      ],
      parts: [
        { label: "A number", pattern: /\d/, missing: "Give a number for at least one achievement." },
        { label: "Area to improve", pattern: /\b(?:improve|get better at|work on|develop)\b/i, missing: "Name one area to improve, honestly." },
        { label: "A goal", pattern: /\bnext year\b|\bmy goal\b|\bI'd like to\b/i, missing: "End with a goal: *Next year, I'd like to…*" },
      ],
      checklist: ["Two achievements, with numbers.", "One thing I learnt.", "One honest area to improve.", "A clear goal.", "No *hard worker* without evidence."],
      model: ["This year, I handled about 40 customer queries a day and cut our average reply time from two days to one. I also trained two new colleagues, who were working independently within three weeks.", "I learnt to use the new billing software, and I now help others with it.", "One area I'd like to improve is presenting to clients, because I still feel nervous in larger meetings.", "Next year, I'd like to lead our monthly client call, with support from my manager at first."],
    },
    teach: {
      prompt: "Teach it: how do you give and receive feedback at work?",
      model: "Give feedback about what happened, not the person: the situation, the behaviour and its impact, then a suggestion, like In Monday's call you interrupted the client twice and she stopped sharing ideas; next time, could you let her finish? Make praise specific too. When you receive feedback, thank the person and ask for an example before explaining anything. In a self-appraisal, give achievements with numbers, what you learnt, one honest area to improve and a goal.",
    },
    exam: {
      sort: { question: "Helpful or unhelpful feedback?", columns: ["helpful", "unhelpful"], rows: [["Your summary made the report easy to follow.", 0], ["Good job.", 1], ["In last week's report, three figures were wrong.", 0], ["You are always careless.", 1]], why: "Specific, about what happened." },
      tap: { question: "Tap the line with no evidence.", text: "I trained two new staff. [I am a very hard worker.] I cut reply times by half.", why: "Numbers beat adjectives." },
      fix: { question: "Make it specific and type it: *You are always careless.* (start *In last week's report*)", answers: ["In last week's report, three figures were wrong.", "In last week's report, some figures were wrong.", "In last week's report, there were three mistakes."], why: "What happened, not the person." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "feedback-appraisals.p-sbi",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Helpful feedback describes:",
      "options": [
        {
          "text": "only your feelings",
          "feedback": "Be specific."
        },
        {
          "text": "the situation, the behaviour and its impact",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the person's character",
          "feedback": "Not the person."
        },
        {
          "text": "everything they've ever done wrong",
          "feedback": "One thing."
        }
      ]
    },
    {
      "id": "feedback-appraisals.p-praise",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which praise is most useful?",
      "options": [
        {
          "text": "You're the best.",
          "feedback": "Vague."
        },
        {
          "text": "Your summary at the start made the report easy to follow.",
          "correct": true,
          "feedback": "Yes: specific."
        },
        {
          "text": "Good job.",
          "feedback": "Vague."
        },
        {
          "text": "Nice.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "feedback-appraisals.p-receive",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your manager criticises your report. First reply?",
      "options": [
        {
          "text": "Thanks, that's useful. Can you give me an example?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "That's not true.",
          "feedback": "Defensive."
        },
        {
          "text": "say nothing and sulk",
          "feedback": "No."
        },
        {
          "text": "Everyone writes like this.",
          "feedback": "Defensive."
        }
      ]
    },
    {
      "id": "feedback-appraisals.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to ask for feedback?",
      "options": [
        {
          "text": "Any doubts about me?",
          "feedback": "No."
        },
        {
          "text": "Tell me I did well.",
          "feedback": "No."
        },
        {
          "text": "What's one thing I could do better?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Am I perfect?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "feedback-appraisals.p-evidence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which self-appraisal line is strongest?",
      "options": [
        {
          "text": "I am sincere and obedient.",
          "feedback": "No evidence."
        },
        {
          "text": "I cut our reply time from two days to one.",
          "correct": true,
          "feedback": "Yes: evidence."
        },
        {
          "text": "I did everything as per instructions.",
          "feedback": "Says nothing."
        },
        {
          "text": "I am a very hard worker.",
          "feedback": "No evidence."
        }
      ]
    },
    {
      "id": "feedback-appraisals.p-improve",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In a self-appraisal, an area to improve should be:",
      "options": [
        {
          "text": "honest and specific",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "*I have no weaknesses*",
          "feedback": "Not believable."
        },
        {
          "text": "someone else's fault",
          "feedback": "No."
        },
        {
          "text": "left out",
          "feedback": "Include one."
        }
      ]
    },
    {
      "id": "feedback-appraisals.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the personal attack.",
      "text": "[You are always careless.] Please check the figures.",
      "explanation": "Talk about what happened.",
      "form": "tap"
    },
    {
      "id": "feedback-appraisals.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the impact.",
      "text": "In Monday's call you interrupted twice, [and the client stopped sharing ideas].",
      "explanation": "Impact.",
      "form": "tap"
    },
    {
      "id": "feedback-appraisals.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the defensive reply.",
      "text": "Manager: *The report was hard to follow.* You: [That's not true.]",
      "explanation": "*Can you give me an example?*",
      "form": "tap"
    },
    {
      "id": "feedback-appraisals.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line with no evidence.",
      "text": "I trained two new staff. [I am very sincere.] I cut costs by 10%.",
      "explanation": "Evidence beats adjectives.",
      "form": "tap"
    },
    {
      "id": "feedback-appraisals.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the suggestion.",
      "text": "You interrupted the client twice. [Next time, could you let her finish?]",
      "explanation": "A suggestion.",
      "form": "tap"
    },
    {
      "id": "feedback-appraisals.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the goal.",
      "text": "I'd like to improve my presenting. [Next year, I'd like to lead the client call.]",
      "explanation": "A goal.",
      "form": "tap"
    },
    {
      "id": "feedback-appraisals.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Helpful or unhelpful?",
      "columns": [
        "helpful",
        "unhelpful"
      ],
      "rows": [
        {
          "label": "Your summary was clear and short.",
          "answer": [
            0
          ]
        },
        {
          "label": "Good job.",
          "answer": [
            1
          ]
        },
        {
          "label": "In the report, three figures were wrong.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Specific.",
      "form": "table"
    },
    {
      "id": "feedback-appraisals.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Situation, behaviour or impact?",
      "columns": [
        "situation",
        "behaviour",
        "impact"
      ],
      "rows": [
        {
          "label": "In Monday's call, …",
          "answer": [
            0
          ]
        },
        {
          "label": "you interrupted the client twice, …",
          "answer": [
            1
          ]
        },
        {
          "label": "and she stopped sharing ideas.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "SBI.",
      "form": "table"
    },
    {
      "id": "feedback-appraisals.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good self-appraisal line or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "I handled 40 queries a day.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am a hard worker.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'd like to get better at presenting.",
          "answer": [
            0
          ]
        },
        {
          "label": "I did everything as per instructions.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Evidence.",
      "form": "table"
    },
    {
      "id": "feedback-appraisals.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a review of someone's work, often once a year.",
      "fields": [
        {
          "answers": [
            "appraisal"
          ],
          "format": "text"
        }
      ],
      "explanation": "*appraisal*.",
      "form": "fix"
    },
    {
      "id": "feedback-appraisals.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What's one thing I could do better?"
      ],
      "explanation": "Asking for feedback.",
      "form": "fix"
    },
    {
      "id": "feedback-appraisals.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it specific and type it: *You are always careless.* (start *In last week's report*)",
      "fields": [
        {
          "answers": [
            "In last week's report, three figures were wrong.",
            "In last week's report, some figures were wrong.",
            "In last week's report, there were three mistakes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "What happened.",
      "form": "fix"
    },
    {
      "id": "feedback-appraisals.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Reply well and type it: *That's not true.* (start *Thanks*)",
      "fields": [
        {
          "answers": [
            "Thanks, that's useful. Can you give me an example?",
            "Thanks. Can you give me an example?",
            "Thanks, that's useful."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Receive well.",
      "form": "fix"
    },
    {
      "id": "feedback-appraisals.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Thanks, that's useful. Can you give me an example?"
      ],
      "explanation": "Receiving well.",
      "form": "fix"
    },
    {
      "id": "feedback-appraisals.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add evidence and type it: *I am a hard worker.* (start *I handled*)",
      "fields": [
        {
          "answers": [
            "I handled about 40 customer queries a day.",
            "I handled 40 customer queries a day.",
            "I handled about 40 queries a day."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Evidence.",
      "form": "fix"
    },
    {
      "id": "feedback-appraisals.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What makes praise useful? Give an example. [2]",
      "modelAnswer": "It is specific about what was good.\nYour summary made the report easy to follow.",
      "form": "short"
    },
    {
      "id": "feedback-appraisals.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should you receive criticism? [2]",
      "modelAnswer": "Thank the person and listen first.\nAsk for an example before you explain anything.",
      "form": "short"
    },
    {
      "id": "feedback-appraisals.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What goes in a short self-appraisal? [3]",
      "modelAnswer": "Achievements, with numbers.\nWhat you learnt, and one honest area to improve.\nA goal for next year.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
