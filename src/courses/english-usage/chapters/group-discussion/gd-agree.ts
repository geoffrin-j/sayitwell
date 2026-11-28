import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Group discussions: agreeing, disagreeing politely, building on points.

export const gdAgree: Topic = {
  id: "gd-agree",
  ...usageLesson("gd-agree", {
    title: "Agreeing, disagreeing and building on points",
    summary: "Responding to others in a discussion: agreeing and adding something new (I agree with Arjun, and I'd add that…); partly agreeing (I see what you mean, but…, That's true up to a point.); disagreeing politely with a reason (I'm not sure I agree, because…, I see it a bit differently.); asking someone to explain (Could you give an example?); changing your mind gracefully (That's a fair point; I hadn't thought of that.); avoiding You are wrong and That's nonsense; and responding to two speakers aloud with the speaking coach.",
    workshop: "Learn the phrases, then respond to two speakers.",
    notes: [
      {
        heading: "Agree and add",
        text: "Just *I agree* adds nothing. Agree, then **add** something new:\n- *I agree with Priya, and I'd add that it saves fuel too.*\n- *Yes, and building on that, …*\n- *That's a good point. Another example is…*",
      },
      {
        heading: "Partly agree",
        text: "Most good discussions live here:\n- *I see what you mean, but…*\n- *That's true up to a point. However, …*\n- *I agree with the first part, but not the second.*",
      },
      {
        heading: "Disagree politely, with a reason",
        text: "- *I'm not sure I agree, because…*\n- *I see it a bit differently. In my experience, …*\n- *I take your point, but what about…?*\nDisagree with the **idea**, not the person, and always give a **reason**.\nAvoid: *You are wrong.* / *That's nonsense.* / *No, no, no.* / *What rubbish.*",
      },
      {
        heading: "Asking and changing your mind",
        tone: "tip",
        text: "- **Ask:** *Could you give an example?* / *What do you mean by…?*\n- **Change your mind:** *That's a fair point. I hadn't thought of that.* This shows listening, and panels like it. It's not losing; it's thinking.",
      },
    ],
    sheet: {
      definitions: [
        { term: "I agree, and I'd add that…", meaning: "Agree and add." },
        { term: "I see what you mean, but…", meaning: "Partly agree." },
        { term: "I'm not sure I agree, because…", meaning: "Disagree politely." },
      ],
      points: ["Agree and add something new.", "Disagree with the idea, with a reason.", "It's fine to change your mind."],
      mistakes: ["You are wrong", "That's nonsense", "just I agree", "disagreeing with no reason"],
      tip: "Use the speaker's name: *I see what you mean, Neha, but…*",
    },
    choose: [
      { name: "add", question: "Which agreement adds something?", right: ["I agree with Rahul, and I'd add that it's cheaper too.", "Yes."], wrong: [["I agree.", "Adds nothing."], ["Same as him.", "Adds nothing."], ["Correct, correct.", "Adds nothing."]] },
      { name: "polite", question: "Which disagreement is polite?", right: ["I'm not sure I agree, because many students use phones for notes.", "Yes: polite, with a reason."], wrong: [["You are completely wrong.", "Rude."], ["That's nonsense.", "Rude."], ["No.", "No reason."]] },
      { name: "mind", question: "Someone makes a point you hadn't thought of. Best response?", right: ["That's a fair point. I hadn't thought of that.", "Yes: it shows listening."], wrong: [["Ignore it.", "Respond."], ["Repeat your point louder.", "No."], ["Say they're wrong anyway.", "Not fair."]] },
    ],
    speak: {
      prompt: "Listen and say each line. Friendly tone, not aggressive.",
      lines: ["I agree with Priya, and I'd add that it saves fuel too.", "I see what you mean, but not everyone has a quiet room.", "I'm not sure I agree, because the bus is often late.", "Could you give an example?", "That's a fair point. I hadn't thought of that."],
    },
    talk: {
      task: "The topic is **Should all college students do a part-time job?** Play the two speakers, then **respond** (25–50 seconds): agree with one and add a point, and politely disagree with the other, with a reason.",
      ask: ["Divya: I think every student should work part-time. You learn responsibility and earn your own money.", "Kiran: No way. Studies come first. A job will only lower your marks."],
      seconds: [25, 50],
      cues: [
        { label: "Agree + add", hint: "*I agree with Divya, and I'd add that…*" },
        { label: "Disagree", hint: "*I see what you mean, Kiran, but…* / *I'm not sure I agree, because…*" },
        { label: "Reason / example", hint: "*For example, …*" },
      ],
      parts: [
        { label: "Agree and add", pattern: /\b(?:I agree|that's a good point|that's true)\b/i, missing: "Agree with one speaker: *I agree with Divya, and I'd add that…*" },
        { label: "Polite disagreement", pattern: /\b(?:I see what you mean|I'm not sure I agree|I am not sure I agree|I see it a bit differently|I take your point|up to a point)\b/i, missing: "Disagree politely: *I see what you mean, but…*" },
        { label: "Reason", pattern: /\b(?:because|since|for example|for instance)\b/i, missing: "Give a reason: *because…*" },
      ],
      checklist: ["I agreed with one speaker and added something new.", "I disagreed politely with the idea, not the person.", "I gave a reason or an example.", "I used names.", "No *You are wrong* or *nonsense*."],
      model: ["I agree with Divya, and I'd add that a part-time job teaches you to manage time, not just money.", "I see what you mean, Kiran, but I'm not sure a job always lowers marks, because it depends on the hours.", "For example, my friend works ten hours a week at a bookshop, and her marks actually went up because she plans her week now.", "So maybe the answer is a small job, with a limit on hours."],
    },
    teach: {
      prompt: "Teach it: how do you agree and disagree in a discussion?",
      model: "When you agree, add something new: I agree with Priya, and I'd add that. When you partly agree, say I see what you mean, but, or That's true up to a point. When you disagree, be polite and give a reason: I'm not sure I agree, because. Disagree with the idea, not the person, and never say You are wrong or That's nonsense. Ask for an example if a point is unclear, and if someone makes a good point, say That's a fair point; I hadn't thought of that.",
    },
    exam: {
      sort: { question: "Agree, partly agree or disagree?", columns: ["agree", "partly agree", "disagree"], rows: [["I agree, and I'd add…", 0], ["That's true up to a point.", 1], ["I'm not sure I agree, because…", 2], ["I see what you mean, but…", 1]], why: "Responding." },
      tap: { question: "Tap the rude response.", text: "Kiran: Studies come first. Divya: [That's nonsense.] Many students manage both.", why: "*I see it a bit differently.*" },
      fix: { question: "Make it polite and type it: *You are wrong.* (start with *I'm not sure I agree*)", answers: ["I'm not sure I agree.", "I'm not sure I agree with that.", "I'm not sure I agree, because it depends on the hours."], why: "*I'm not sure I agree…*", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "gd-agree.p-agreeadd",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is just *I agree* weak?",
      "options": [
        {
          "text": "It's American.",
          "feedback": "No."
        },
        {
          "text": "It adds nothing new.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's too long.",
          "feedback": "No."
        },
        {
          "text": "It's rude.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "gd-agree.p-partly",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which phrase shows partial agreement?",
      "options": [
        {
          "text": "That's true up to a point.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "That's nonsense.",
          "feedback": "Rude disagreement."
        },
        {
          "text": "I totally agree.",
          "feedback": "Full agreement."
        },
        {
          "text": "Exactly.",
          "feedback": "Agreement."
        }
      ]
    },
    {
      "id": "gd-agree.p-reason",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What must a polite disagreement include?",
      "options": [
        {
          "text": "nothing more than No",
          "feedback": "Give a reason."
        },
        {
          "text": "a raised voice",
          "feedback": "No."
        },
        {
          "text": "the person's mistakes",
          "feedback": "Disagree with the idea."
        },
        {
          "text": "a reason",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "gd-agree.p-explain",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A point isn't clear to you. What do you say?",
      "options": [
        {
          "text": "Could you give an example?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nothing.",
          "feedback": "Ask."
        },
        {
          "text": "What are you saying, man?",
          "feedback": "Too rude."
        },
        {
          "text": "That makes no sense.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "gd-agree.p-change",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What does *That's a fair point; I hadn't thought of that* show?",
      "options": [
        {
          "text": "that you're listening and thinking",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "that you're weak",
          "feedback": "No."
        },
        {
          "text": "that you've lost",
          "feedback": "It's not losing."
        },
        {
          "text": "that you're bored",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "gd-agree.p-rude",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which should you never say in a GD?",
      "options": [
        {
          "text": "What rubbish.",
          "correct": true,
          "feedback": "Yes: rude."
        },
        {
          "text": "That's a fair point.",
          "feedback": "Polite."
        },
        {
          "text": "I see what you mean, but…",
          "feedback": "Polite."
        },
        {
          "text": "I'm not sure I agree, because…",
          "feedback": "Polite."
        }
      ]
    },
    {
      "id": "gd-agree.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the agreeing phrase.",
      "text": "[I agree with Divya], and I'd add that it builds confidence.",
      "explanation": "Agreeing.",
      "form": "tap"
    },
    {
      "id": "gd-agree.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the adding phrase.",
      "text": "I agree with Divya, [and I'd add that] it builds confidence.",
      "explanation": "Adding.",
      "form": "tap"
    },
    {
      "id": "gd-agree.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the partial agreement.",
      "text": "[I see what you mean], but not every job is safe.",
      "explanation": "Partly agreeing.",
      "form": "tap"
    },
    {
      "id": "gd-agree.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the request to explain.",
      "text": "That's interesting. [Could you give an example?]",
      "explanation": "Asking.",
      "form": "tap"
    },
    {
      "id": "gd-agree.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the rude disagreement.",
      "text": "Kiran: Studies come first. Arjun: [You are completely wrong.]",
      "explanation": "*I see it a bit differently.*",
      "form": "tap"
    },
    {
      "id": "gd-agree.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the disagreement with no reason.",
      "text": "[I'm not sure I agree.] Anyway, let's move on.",
      "explanation": "Add *because…*",
      "form": "tap"
    },
    {
      "id": "gd-agree.p-sort-e",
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
          "label": "I see it a bit differently.",
          "answer": [
            0
          ]
        },
        {
          "label": "That's nonsense.",
          "answer": [
            1
          ]
        },
        {
          "label": "I take your point, but…",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Polite disagreement.",
      "form": "table"
    },
    {
      "id": "gd-agree.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Agree, partly agree or disagree?",
      "columns": [
        "agree",
        "partly agree",
        "disagree"
      ],
      "rows": [
        {
          "label": "Yes, and building on that…",
          "answer": [
            0
          ]
        },
        {
          "label": "I agree with the first part, but not the second.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm not sure I agree, because…",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Responding.",
      "form": "table"
    },
    {
      "id": "gd-agree.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Strong or weak response?",
      "columns": [
        "strong",
        "weak"
      ],
      "rows": [
        {
          "label": "I agree, and another example is…",
          "answer": [
            0
          ]
        },
        {
          "label": "I agree.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm not sure, because the bus is often late.",
          "answer": [
            0
          ]
        },
        {
          "label": "No.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Add something.",
      "form": "table"
    },
    {
      "id": "gd-agree.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Complete and type it: *That's true up to a ___.*",
      "fields": [
        {
          "answers": [
            "That's true up to a point."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*up to a point*.",
      "form": "fix"
    },
    {
      "id": "gd-agree.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I see what you mean, but it depends."
      ],
      "explanation": "Partly agreeing.",
      "form": "fix"
    },
    {
      "id": "gd-agree.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *That's nonsense.* (start with *I see it*)",
      "fields": [
        {
          "answers": [
            "I see it a bit differently.",
            "I see it differently.",
            "I see it a little differently."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I see it a bit differently.*",
      "form": "fix"
    },
    {
      "id": "gd-agree.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Agree and add, and type it: Priya said buses are cheap; add that they're safer at night (start with *I agree with Priya, and*).",
      "fields": [
        {
          "answers": [
            "I agree with Priya, and I'd add that they're safer at night.",
            "I agree with Priya, and I'd add that buses are safer at night.",
            "I agree with Priya, and they're also safer at night.",
            "I agree with Priya, and I would add that buses are safer at night."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Agree and add.",
      "form": "fix"
    },
    {
      "id": "gd-agree.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'm not sure I agree, because costs are high."
      ],
      "explanation": "Polite disagreement.",
      "form": "fix"
    },
    {
      "id": "gd-agree.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Change your mind gracefully and type it (start with *That's a fair point*).",
      "fields": [
        {
          "answers": [
            "That's a fair point. I hadn't thought of that.",
            "That's a fair point; I hadn't thought of that.",
            "That's a fair point, I hadn't thought of that."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Shows listening.",
      "form": "fix"
    },
    {
      "id": "gd-agree.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you agree in a way that helps the discussion? [2]",
      "modelAnswer": "Agree, then add something new.\nFor example: I agree with Priya, and I'd add that…",
      "form": "short"
    },
    {
      "id": "gd-agree.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you disagree politely? Give a phrase. [2]",
      "modelAnswer": "Disagree with the idea, not the person, and give a reason.\nFor example: I'm not sure I agree, because…",
      "form": "short"
    },
    {
      "id": "gd-agree.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is changing your mind in a GD not a weakness? [3]",
      "modelAnswer": "It shows you are listening to others.\nIt shows you think about ideas, not just defend yours.\nPanels value that more than stubbornness.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
