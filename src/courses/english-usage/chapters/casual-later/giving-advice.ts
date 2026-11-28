import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 41 (Casual: hosting and later life). Mentoring and giving advice.

export const givingAdvice: Topic = {
  id: "giving-advice",
  ...usageLesson("giving-advice", {
    title: "Mentoring and giving advice",
    summary: "Helping a younger colleague, a student or a family member with your experience, so they actually listen: asking before advising (What have you tried so far? What do you think you should do?), listening for what they really want, sharing experience rather than orders (When I was in a similar situation, I…), softening (You might want to…, Have you thought about…?, One option could be…), giving reasons, respecting that the decision is theirs, and following up, with slips like In my time…, You must do this, Listen to me, I know better, and long lectures.",
    workshop: "Choose mentoring lines, then give advice with the coach.",
    notes: [
      {
        heading: "Ask before advising",
        text: "- **What have you tried so far?**\n- **What do you think you should do?**\n- **What's worrying you most about it?**\nOften people already half-know the answer; your questions help them find it.",
      },
      {
        heading: "Share experience, not orders",
        text: "- **When I was in a similar situation, I asked my manager for a short meeting, and it helped.**\n- **What worked for me was…**\nStories are easier to accept than *You must…*.",
      },
      {
        heading: "Soften, and give a reason",
        text: "- **You might want to…** / **Have you thought about…?** / **One option could be…**\n- **It might be worth talking to HR first, because they've seen this before.**\n- Strong advice when it matters: **I'd really recommend… because…**",
      },
      {
        heading: "Their decision",
        text: "- **In the end, it's your decision. Whatever you choose, I'm happy to help.**\n- Follow up: **How did the conversation with your manager go?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *In my time, we never…* (sounds like a lecture)\n- *You must do this. Listen to me.* → **Have you thought about…?**\n- *I know better* → share what worked for you\n- Advising before listening\n- Forgetting to follow up",
      },
    ],
    sheet: {
      definitions: [
        { term: "mentor", meaning: "An experienced person who advises someone less experienced." },
        { term: "soften (advice)", meaning: "Make it gentler: *You might want to…*" },
      ],
      points: ["Ask first: What have you tried? What do you think?", "Share experience; soften; give reasons.", "Their decision; follow up."],
      mistakes: ["In my time…", "You must… Listen to me.", "advising before listening"],
      tip: "*Have you thought about…?* is heard; *You must* is resisted.",
    },
    choose: [
      { name: "first", question: "A younger colleague asks for advice about a difficult manager. Best first reply?", right: ["What have you tried so far?", "Yes: ask first."], wrong: [["You must complain to HR today.", "Advising before listening."], ["In my time, we never complained.", "A lecture."], ["Just quit.", "Too fast."]] },
      { name: "soft", question: "Which advice is most likely to be heard?", right: ["Have you thought about asking her for a short meeting?", "Yes: soft."], wrong: [["You must ask for a meeting. Listen to me.", "An order."], ["I know better than you.", "Dismissive."], ["Do what I say.", "An order."]] },
      { name: "decision", question: "Best way to end a mentoring chat?", right: ["In the end, it's your decision. I'm happy to help either way.", "Yes."], wrong: [["If you don't do what I say, don't come back.", "Controlling."], ["Fine, do whatever.", "Dismissive."], ["You'll regret it.", "Discouraging."]] },
    ],
    talk: {
      task: "A young relative asks for your advice: they've been offered a job in **another city** but are nervous about leaving home. Ask a question first, share an experience, give softened advice with a reason, and leave the decision to them.",
      seconds: [40, 90],
      ask: [
        "Relative: I've been offered a job in Bengaluru, but I'm scared to leave home. What should I do?",
      ],
      cues: [
        { label: "Ask first", hint: "*What's worrying you most?*" },
        { label: "Your experience", hint: "*When I…, I…*" },
        { label: "Soft advice + reason", hint: "*You might want to…, because…*" },
        { label: "Their decision", hint: "*In the end, it's your decision…*" },
      ],
      parts: [
        { label: "A question first", pattern: /\b(?:what's worrying you|what do you think|what have you)\b/i, missing: "Ask a question first: *What's worrying you most?*" },
        { label: "Soft advice", pattern: /\b(?:you might want to|have you thought about|one option could be|it might be worth)\b/i, missing: "Soften your advice: *You might want to…*" },
        { label: "Their decision", pattern: /\byour decision\b|\bup to you\b/i, missing: "Leave the decision to them." },
      ],
      checklist: ["I asked before advising.", "I shared an experience.", "Soft advice, with a reason.", "I left the decision to them.", "No lecture."],
      model: ["That's exciting, and it's normal to feel scared. What's worrying you most about it?", "When I moved to Chennai for my first job, I was nervous too, but within a month I had friends from work, and I came home every few weeks.", "You might want to visit the city for a weekend before you decide, because seeing the office and the area often makes it feel less scary.", "In the end, it's your decision, and whatever you choose, I'm happy to help."],
    },
    teach: {
      prompt: "Teach it: how do you give advice so people actually listen?",
      model: "Ask before advising: What have you tried so far? What do you think you should do? Share your own experience instead of giving orders: When I was in a similar situation, I… Soften your advice with You might want to… or Have you thought about…?, and give a reason. Remember the decision is theirs, and follow up later. Avoid In my time…, You must… and Listen to me, I know better.",
    },
    exam: {
      sort: { question: "Helpful mentoring or not?", columns: ["helpful", "not helpful"], rows: [["What have you tried so far?", 0], ["In my time, we never…", 1], ["Have you thought about…?", 0], ["Listen to me, I know better.", 1]], why: "Ask, share, soften." },
      tap: { question: "Tap the order.", text: "I understand. [You must complain to HR today.]", why: "*Have you thought about talking to HR?*" },
      fix: { question: "Type the word for an experienced person who advises someone less experienced.", answers: ["mentor"], why: "*mentor*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "giving-advice.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before advising, you should:",
      "options": [
        {
          "text": "ask questions and listen",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "tell your life story",
          "feedback": "Not first."
        },
        {
          "text": "decide for them",
          "feedback": "No."
        },
        {
          "text": "give orders",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "giving-advice.p-soft",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which advice is most likely to be heard?",
      "options": [
        {
          "text": "I know better.",
          "feedback": "Dismissive."
        },
        {
          "text": "You must do this.",
          "feedback": "An order."
        },
        {
          "text": "Have you thought about asking for a meeting?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Listen to me.",
          "feedback": "Bossy."
        }
      ]
    },
    {
      "id": "giving-advice.p-story",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why share your own experience?",
      "options": [
        {
          "text": "To change the subject.",
          "feedback": "No."
        },
        {
          "text": "To show off.",
          "feedback": "No."
        },
        {
          "text": "Stories are easier to accept than orders.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It isn't useful.",
          "feedback": "It is."
        }
      ]
    },
    {
      "id": "giving-advice.p-decide",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Whose decision is it?",
      "options": [
        {
          "text": "yours",
          "feedback": "No."
        },
        {
          "text": "nobody's",
          "feedback": "No."
        },
        {
          "text": "theirs",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the family's only",
          "feedback": "Theirs."
        }
      ]
    },
    {
      "id": "giving-advice.p-lecture",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*In my time, we never…* sounds:",
      "options": [
        {
          "text": "like a lecture",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "modern",
          "feedback": "No."
        },
        {
          "text": "encouraging",
          "feedback": "No."
        },
        {
          "text": "helpful",
          "feedback": "Rarely."
        }
      ]
    },
    {
      "id": "giving-advice.p-follow",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After giving advice, a good mentor:",
      "options": [
        {
          "text": "follows up later",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "forgets it",
          "feedback": "Follow up."
        },
        {
          "text": "repeats it daily",
          "feedback": "No."
        },
        {
          "text": "is angry if not followed",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "giving-advice.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the question first.",
      "text": "[What have you tried so far?] OK, then…",
      "explanation": "Ask first.",
      "form": "tap"
    },
    {
      "id": "giving-advice.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the order.",
      "text": "I understand. [You must complain today.]",
      "explanation": "*Have you thought about…?*",
      "form": "tap"
    },
    {
      "id": "giving-advice.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the experience.",
      "text": "[When I was in a similar situation, I asked for a short meeting.]",
      "explanation": "Experience.",
      "form": "tap"
    },
    {
      "id": "giving-advice.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the lecture.",
      "text": "[In my time, we never complained.] Just work harder.",
      "explanation": "Avoid.",
      "form": "tap"
    },
    {
      "id": "giving-advice.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the softened advice with a reason.",
      "text": "[It might be worth talking to HR first, because they've seen this before.]",
      "explanation": "Soft + reason.",
      "form": "tap"
    },
    {
      "id": "giving-advice.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the respectful ending.",
      "text": "[In the end, it's your decision.] I'm happy to help.",
      "explanation": "Their decision.",
      "form": "tap"
    },
    {
      "id": "giving-advice.p-sort-e",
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
          "label": "What have you tried so far?",
          "answer": [
            0
          ]
        },
        {
          "label": "Listen to me.",
          "answer": [
            1
          ]
        },
        {
          "label": "Have you thought about…?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Mentoring.",
      "form": "table"
    },
    {
      "id": "giving-advice.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which step?",
      "columns": [
        "ask",
        "share",
        "advise"
      ],
      "rows": [
        {
          "label": "What's worrying you most?",
          "answer": [
            0
          ]
        },
        {
          "label": "When I moved to Chennai, I…",
          "answer": [
            1
          ]
        },
        {
          "label": "You might want to visit first.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Steps.",
      "form": "table"
    },
    {
      "id": "giving-advice.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Helpful or not?",
      "columns": [
        "helpful",
        "not helpful"
      ],
      "rows": [
        {
          "label": "leaving the decision to them",
          "answer": [
            0
          ]
        },
        {
          "label": "I know better.",
          "answer": [
            1
          ]
        },
        {
          "label": "following up later",
          "answer": [
            0
          ]
        },
        {
          "label": "a long lecture",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Mentoring.",
      "form": "table"
    },
    {
      "id": "giving-advice.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for an experienced person who advises someone less experienced.",
      "fields": [
        {
          "answers": [
            "mentor"
          ],
          "format": "text"
        }
      ],
      "explanation": "*mentor*.",
      "form": "fix"
    },
    {
      "id": "giving-advice.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What have you tried so far?"
      ],
      "explanation": "Ask first.",
      "form": "fix"
    },
    {
      "id": "giving-advice.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Soften it and type it: *You must ask for a meeting.* (start *Have you thought about*)",
      "fields": [
        {
          "answers": [
            "Have you thought about asking for a meeting?",
            "Have you thought about asking her for a meeting?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Soft.",
      "form": "fix"
    },
    {
      "id": "giving-advice.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Ask first and type it: (start *What have you*)",
      "fields": [
        {
          "answers": [
            "What have you tried so far?",
            "What have you tried?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask.",
      "form": "fix"
    },
    {
      "id": "giving-advice.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Have you thought about asking for a meeting?"
      ],
      "explanation": "Soft advice.",
      "form": "fix"
    },
    {
      "id": "giving-advice.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Leave the decision to them and type it: (start *In the end*)",
      "fields": [
        {
          "answers": [
            "In the end, it's your decision.",
            "In the end, it's your decision. I'm happy to help."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Respect.",
      "form": "fix"
    },
    {
      "id": "giving-advice.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you do before giving advice? [2]",
      "modelAnswer": "Ask questions, like What have you tried so far?\nListen to what they really want.",
      "form": "short"
    },
    {
      "id": "giving-advice.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two soft ways to start advice. [2]",
      "modelAnswer": "You might want to…\nHave you thought about…?",
      "form": "short"
    },
    {
      "id": "giving-advice.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three habits of a good mentor. [3]",
      "modelAnswer": "Asks and listens before advising.\nShares experience and softens advice, with reasons.\nLeaves the decision to them and follows up.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
