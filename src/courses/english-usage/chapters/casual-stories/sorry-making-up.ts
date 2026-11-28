import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 27 (Casual: conversation skills). Saying sorry properly and making up after a quarrel.

export const sorryMakingUp: Topic = {
  id: "sorry-making-up",
  ...usageLesson("sorry-making-up", {
    title: "Saying sorry and making up",
    summary: "Apologising to a friend or family member so it actually helps: the four parts of a real apology (I'm sorry I…, what it caused, no excuses, what you'll do), apologies that don't work (I'm sorry if you felt…, Sorry, but you also…), accepting an apology (Thanks for saying that, Let's forget it), restarting after a quarrel (I've been thinking about what you said, Can we talk?), and writing a short message to make up, with slips like Sorry for the inconvenience to a friend and I am sorry for what I did it.",
    workshop: "Sort real apologies from fake ones, fix the slips, then write a message to make up with a friend.",
    notes: [
      {
        heading: "A real apology has four parts",
        text: "1. **Say what you did**: *I'm sorry I forgot your birthday.*\n2. **Show you see the effect**: *I know you were hurt.*\n3. **No excuses**, or one honest reason without a *but*: *I had exams, but that's no excuse.*\n4. **What you'll do**: *Let me take you out for dinner on Saturday.*",
      },
      {
        heading: "Apologies that don't work",
        text: "- **I'm sorry if you felt hurt.** (blames their feelings)\n- **Sorry, but you also…** (the *but* cancels the sorry)\n- **Sorry for the inconvenience.** (sounds like a company, not a friend)\n- **Okay, sorry, happy now?** (not a real apology)\nSay what *you* did, not how *they* reacted.",
      },
      {
        heading: "Accepting an apology",
        text: "- **Thanks for saying that.** (warm, even if you're still a little hurt)\n- **It's okay. Let's forget it.**\n- **Apology accepted.** (light, a bit jokey)\n- **I appreciate that. I was upset, but I'm fine now.**\nAvoid *It's fine* in a cold voice: it sounds like it isn't fine.",
      },
      {
        heading: "Making up after a quarrel",
        text: "Someone has to make the first move. Start gently:\n- **Can we talk about yesterday?**\n- **I've been thinking about what you said, and you had a point.**\n- **I don't want this to come between us.**\nListen more than you speak. You can disagree and still be friends: *Let's agree to disagree.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am sorry for what I did it.* → **I'm sorry for what I did.**\n- *Sorry for disturbing you* to a close friend after a big mistake → say **what** you did\n- *I'm sorry if…* → **I'm sorry I…**\n- *Sorry, but…* → drop the *but*\n- Waiting for the other person to apologise first, for weeks",
      },
    ],
    sheet: {
      definitions: [
        { term: "apologise (for)", meaning: "Say sorry: *I apologise for being late.*" },
        { term: "make up", meaning: "Become friends again after a quarrel." },
        { term: "agree to disagree", meaning: "Accept that you have different views and stay friends." },
      ],
      points: ["Say what you did, show you see the effect, no *but*, what you'll do.", "Accept warmly: *Thanks for saying that.*", "Make the first move: *Can we talk?*"],
      mistakes: ["*sorry if you felt…*", "*sorry, but…*", "*sorry for the inconvenience* to a friend"],
      tip: "*I'm sorry I…*, not *I'm sorry if…*",
    },
    choose: [
      { name: "real", question: "Which is a real apology?", right: ["I'm sorry I shouted at you. That wasn't fair.", "Yes: what you did, and you own it."], wrong: [["I'm sorry if you felt upset.", "Blames their feelings."], ["Sorry, but you started it.", "The *but* cancels it."], ["Sorry for the inconvenience.", "Sounds like a company."]] },
      { name: "accept", question: "Your sister apologises for reading your diary. You're ready to move on. Best reply?", right: ["Thanks for saying that. Let's forget it.", "Yes: warm."], wrong: [["It's fine. (cold voice)", "Sounds like it isn't."], ["Finally.", "Unkind."], ["Whatever.", "Dismissive."]] },
      { name: "first", question: "You and a friend argued two days ago. Neither of you has spoken since. Good first move?", right: ["Hey, can we talk about the other day? I don't want this to come between us.", "Yes."], wrong: [["wait for them to apologise first", "It can last weeks."], ["post about it on social media", "Never."], ["You were wrong, admit it.", "Starts the quarrel again."]] },
    ],
    fixes: [
      { name: "did-it", question: "Correct it and type it: *I am sorry for what I did it.*", answers: ["I am sorry for what I did.", "I'm sorry for what I did."], why: "No *it*." },
      { name: "if-i", question: "Make it a real apology and type it: *I'm sorry if you felt ignored.* (start *I'm sorry I*)", answers: ["I'm sorry I ignored you.", "I am sorry I ignored you."], why: "Say what *you* did." },
    ],
    write: {
      task: "Write a short message (40–90 words) to a friend, **Neha**. You forgot to meet her at the bus stand last Sunday, and she waited for an hour. Apologise properly and suggest a way to make it up.",
      target: [40, 90],
      frame: [
        { label: "What you did", hint: "*I'm really sorry I…*" },
        { label: "The effect", hint: "*I know you waited…*" },
        { label: "No excuses", hint: "an honest reason, or none: no *but*" },
        { label: "What you'll do", hint: "*Let me… / Can I…?*" },
      ],
      parts: [
        { label: "I'm sorry I…", pattern: /\b(?:sorry|apologise)\b[^.]*\bI\b/i, missing: "Say what you did: *I'm really sorry I…*" },
        { label: "A way to make up", pattern: /\b(?:let me|can i|could i|i'd like to|i'll|i will)\b/i, missing: "Suggest what you'll do: *Let me…*" },
      ],
      checklist: ["I said what I did.", "I showed I understand how she felt.", "No *but*, no blaming.", "I suggested a way to make it up.", "It sounds like me, not a company."],
      model: ["Hi Neha,", "I'm really sorry I forgot to meet you at the bus stand on Sunday. I know you waited for an hour in the heat, and that wasn't fair to you.", "There's no good excuse. I completely lost track of the time.", "Let me make it up to you: can I buy you lunch at the new café on Saturday? My treat.", "Sorry again,\nMeera"],
    },
    teach: {
      prompt: "Teach it: how do you apologise properly and make up?",
      model: "A real apology says what you did, like I'm sorry I forgot your birthday, shows you understand the effect, has no excuses or but, and says what you'll do to make it right. Avoid I'm sorry if you felt hurt, which blames their feelings, and Sorry for the inconvenience, which sounds like a company. Accept an apology warmly: Thanks for saying that. After a quarrel, make the first move: Can we talk about the other day?",
    },
    exam: {
      sort: { question: "Real apology or not?", columns: ["real", "not real"], rows: [["I'm sorry I was rude.", 0], ["Sorry if you were offended.", 1], ["I'm sorry I broke your phone. I'll pay to fix it.", 0], ["Sorry, but you made me angry.", 1]], why: "Own what you did; no *but*." },
      tap: { question: "Tap the part that cancels the apology.", text: "I'm sorry I was late, [but you never tell me the time properly].", why: "Drop the *but*." },
      fix: { question: "Type the phrase that means *become friends again after a quarrel* (two words).", answers: ["make up", "Make up"], why: "*make up*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "sorry-making-up.p-real",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a real apology?",
      "options": [
        {
          "text": "I'm sorry if you felt hurt.",
          "feedback": "Blames their feelings."
        },
        {
          "text": "Sorry, but you forget mine too.",
          "feedback": "The *but* cancels it."
        },
        {
          "text": "Sorry for the inconvenience.",
          "feedback": "Sounds like a company."
        },
        {
          "text": "I'm sorry I forgot your birthday. I know you were hurt.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sorry-making-up.p-but",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why doesn't *Sorry, but you also shouted* work?",
      "options": [
        {
          "text": "the *but* cancels the apology",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it's too formal",
          "feedback": "No."
        },
        {
          "text": "it does work",
          "feedback": "It doesn't."
        },
        {
          "text": "it's too long",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "sorry-making-up.p-accept",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your friend apologises for being late. You're fine now. Best reply?",
      "options": [
        {
          "text": "Finally.",
          "feedback": "Unkind."
        },
        {
          "text": "You should be sorry.",
          "feedback": "Too harsh."
        },
        {
          "text": "Thanks for saying that. It's okay.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Whatever.",
          "feedback": "Dismissive."
        }
      ]
    },
    {
      "id": "sorry-making-up.p-do",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is the fourth part of a real apology?",
      "options": [
        {
          "text": "what they did wrong",
          "feedback": "No."
        },
        {
          "text": "what you'll do to make it right",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a joke",
          "feedback": "No."
        },
        {
          "text": "a long excuse",
          "feedback": "No excuses."
        }
      ]
    },
    {
      "id": "sorry-making-up.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You and your brother haven't spoken for three days after an argument. Good first move?",
      "options": [
        {
          "text": "wait for him to apologise first",
          "feedback": "It can go on for weeks."
        },
        {
          "text": "You were wrong. Admit it.",
          "feedback": "Starts it again."
        },
        {
          "text": "post about it online",
          "feedback": "Never."
        },
        {
          "text": "Can we talk about the other day? I don't want this to come between us.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sorry-making-up.p-agree",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You and a friend still disagree about politics, but you want to stay friends. What can you say?",
      "options": [
        {
          "text": "You must agree with me.",
          "feedback": "No."
        },
        {
          "text": "I'll never talk to you again.",
          "feedback": "Too far."
        },
        {
          "text": "You're stupid, but fine.",
          "feedback": "Unkind."
        },
        {
          "text": "Let's agree to disagree.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "sorry-making-up.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part that cancels the apology.",
      "text": "I'm sorry I was late, [but you never tell me the time properly].",
      "explanation": "Drop the *but*.",
      "form": "tap"
    },
    {
      "id": "sorry-making-up.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I'm sorry for what I did [it].",
      "explanation": "No *it*.",
      "form": "tap"
    },
    {
      "id": "sorry-making-up.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the part that blames their feelings.",
      "text": "[I'm sorry if you felt ignored] at the party.",
      "explanation": "*I'm sorry I ignored you.*",
      "form": "tap"
    },
    {
      "id": "sorry-making-up.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that sounds like a company.",
      "text": "Neha, [sorry for the inconvenience] of missing you on Sunday.",
      "explanation": "Say what you did.",
      "form": "tap"
    },
    {
      "id": "sorry-making-up.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that says what you'll do.",
      "text": "I'm sorry I broke your phone. I know you need it. [I'll pay for the repair.]",
      "explanation": "Step 4.",
      "form": "tap"
    },
    {
      "id": "sorry-making-up.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong preposition.",
      "text": "I apologise [about] being late.",
      "explanation": "*apologise for*.",
      "form": "tap"
    },
    {
      "id": "sorry-making-up.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Real apology or not?",
      "columns": [
        "real",
        "not real"
      ],
      "rows": [
        {
          "label": "I'm sorry I was rude.",
          "answer": [
            0
          ]
        },
        {
          "label": "Sorry if you were offended.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm sorry I broke it. I'll replace it.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Own what you did.",
      "form": "table"
    },
    {
      "id": "sorry-making-up.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the apology?",
      "columns": [
        "what you did",
        "the effect",
        "what you'll do"
      ],
      "rows": [
        {
          "label": "I'm sorry I missed your call.",
          "answer": [
            0
          ]
        },
        {
          "label": "I know you were worried.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll call you every evening this week.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The four parts.",
      "form": "table"
    },
    {
      "id": "sorry-making-up.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Warm way to accept, or cold?",
      "columns": [
        "warm",
        "cold"
      ],
      "rows": [
        {
          "label": "Thanks for saying that.",
          "answer": [
            0
          ]
        },
        {
          "label": "It's fine. (flat voice)",
          "answer": [
            1
          ]
        },
        {
          "label": "Apology accepted. Let's forget it.",
          "answer": [
            0
          ]
        },
        {
          "label": "Finally.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Accept warmly.",
      "form": "table"
    },
    {
      "id": "sorry-making-up.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *I am sorry for what I did it.*",
      "fields": [
        {
          "answers": [
            "I am sorry for what I did.",
            "I'm sorry for what I did."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *it*.",
      "form": "fix"
    },
    {
      "id": "sorry-making-up.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm really sorry I forgot."
      ],
      "explanation": "Say what you did.",
      "form": "fix"
    },
    {
      "id": "sorry-making-up.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a real apology and type it: *I'm sorry if you felt ignored.* (start *I'm sorry I*)",
      "fields": [
        {
          "answers": [
            "I'm sorry I ignored you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say what you did.",
      "form": "fix"
    },
    {
      "id": "sorry-making-up.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I apologise about being late.*",
      "fields": [
        {
          "answers": [
            "I apologise for being late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*apologise for*.",
      "form": "fix"
    },
    {
      "id": "sorry-making-up.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I don't want this to come between us."
      ],
      "explanation": "Making up.",
      "form": "fix"
    },
    {
      "id": "sorry-making-up.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Remove the part that cancels it and type it: *I'm sorry I shouted, but you started it.*",
      "fields": [
        {
          "answers": [
            "I'm sorry I shouted.",
            "I am sorry I shouted."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Drop the *but*.",
      "form": "fix"
    },
    {
      "id": "sorry-making-up.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two apologies that don't work, and why. [2]",
      "modelAnswer": "I'm sorry if you felt hurt: it blames their feelings.\nSorry, but you also…: the but cancels it.",
      "form": "short"
    },
    {
      "id": "sorry-making-up.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two ways to accept an apology warmly. [2]",
      "modelAnswer": "Thanks for saying that, I appreciate it.\nIt's okay, let's forget about it now.",
      "form": "short"
    },
    {
      "id": "sorry-making-up.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Name the four parts of a real apology. [3]",
      "modelAnswer": "Say what you did and show you see the effect.\nNo excuses, or one honest reason without a but.\nSay what you'll do to make it right.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
