import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 31 (Casual: family and friends). Condolences.

export const condolences: Topic = {
  id: "condolences",
  ...usageLesson("condolences", {
    title: "Condolences: what to say when someone has died",
    summary: "Finding the words when someone a friend, colleague or neighbour loves has died, in a message, a card or in person: short and sincere (I'm so sorry for your loss), using the person's name, a memory if you have one (I'll always remember her smile at the bus stop), an offer of help that is specific, what to say at a funeral or a visit (I'm so sorry. She was a lovely person), follow-up later, and what not to say: She's in a better place, I know how you feel, At least she lived a long life, RIP alone, and questions about how it happened.",
    workshop: "Choose kind words, avoid the phrases that hurt, then write a condolence message.",
    notes: [
      {
        heading: "Short and sincere",
        text: "There are no perfect words. Short and sincere is right:\n- **I'm so sorry for your loss.**\n- **I was so sad to hear about your father.**\n- **Thinking of you and your family at this difficult time.**",
      },
      {
        heading: "Use the name, share a memory",
        text: "Saying the person's name and a small memory means a lot:\n- **Your mother was always so kind to me. I'll always remember her smile at the bus stop every morning.**\n- **Mr Thomas taught me maths in Class 8. He made me believe I could do it.**\nIf you didn't know them: **I didn't know your father, but I know how much he meant to you.**",
      },
      {
        heading: "Offer something specific",
        text: "- **Can I bring dinner on Thursday?**\n- **I can pick up the children from school this week.**\n- **I'll call you next week, just to see how you are.**\nThen do it. People often feel most alone a few weeks later, when the visitors stop.",
      },
      {
        heading: "At a funeral or a visit",
        text: "- **I'm so sorry. He was a wonderful man.**\n- A hand on the shoulder, or just sitting quietly, is fine. You don't need to fill silence.\n- Don't ask how it happened; let them tell you if they want to.",
      },
      {
        heading: "What not to say",
        tone: "mistake",
        text: "- *She's in a better place.* / *Everything happens for a reason.* (may not comfort)\n- *I know exactly how you feel.* → **I can only imagine how hard this is.**\n- *At least she lived a long life.* (makes the loss smaller)\n- *RIP* alone → a full sentence with their name\n- *How did it happen?* → let them tell you if they want to",
      },
    ],
    sheet: {
      definitions: [
        { term: "condolences", meaning: "Words of sympathy when someone has died." },
        { term: "loss", meaning: "A polite word for someone's death: *sorry for your loss*." },
      ],
      points: ["Short and sincere: I'm so sorry for your loss.", "The name, and a memory if you have one.", "A specific offer; check in later."],
      mistakes: ["She's in a better place", "At least…", "How did it happen?"],
      tip: "Short, sincere and specific.",
    },
    choose: [
      { name: "first", question: "Your colleague's father has died. Best message?", right: ["I'm so sorry for your loss, Arun. Thinking of you and your family.", "Yes."], wrong: [["RIP", "Too short alone."], ["Everything happens for a reason.", "May not comfort."], ["How did he die?", "Don't ask."]] },
      { name: "memory", question: "Which line adds a kind memory?", right: ["Your mother always greeted me with a smile at the bus stop.", "Yes."], wrong: [["At least she lived to 85.", "Makes the loss smaller."], ["I know how you feel.", "You can't fully."], ["She's in a better place.", "May not comfort."]] },
      { name: "offer", question: "Which offer is most helpful?", right: ["Can I bring dinner on Thursday?", "Yes: specific."], wrong: [["Let me know if you need anything.", "Kind but vague."], ["Call me sometime.", "Vague."], ["You'll be fine soon.", "Not an offer."]] },
    ],
    write: {
      task: "Your neighbour **Mrs Lakshmi**'s husband, **Mr Krishnan**, has died. You knew him a little: he often chatted with you about cricket. Write a short message (40–80 words) to Mrs Lakshmi: your sympathy, a memory of Mr Krishnan, and a specific offer.",
      target: [40, 80],
      frame: [
        { label: "Sympathy", hint: "*I was so sad to hear about Mr Krishnan.*" },
        { label: "A memory", hint: "*I'll always remember…*" },
        { label: "A specific offer", hint: "*Can I…? / I'll…*" },
        { label: "Close", hint: "*Thinking of you, …*" },
      ],
      parts: [
        { label: "Sympathy", pattern: /\b(?:sorry|so sad)\b/i, missing: "Say you're sorry: *I'm so sorry…*" },
        { label: "His name", pattern: /\bKrishnan\b/, missing: "Use his name." },
        { label: "A specific offer", pattern: /\b(?:can I|I'll|I can|shall I)\b/i, missing: "Make a specific offer: *Can I bring dinner on Friday?*" },
      ],
      checklist: ["Sympathy, simply.", "His name and a memory.", "A specific offer.", "None of the phrases to avoid."],
      model: ["Dear Mrs Lakshmi,", "I'm so sorry about Mr Krishnan. I'll always remember our chats about cricket at the gate; he always knew the latest score before anyone else.", "Can I bring you dinner on Friday evening? And please knock any time if you need anything from the shop.", "Thinking of you,\nAnu (flat 2B)"],
    },
    teach: {
      prompt: "Teach it: what do you say when someone's loved one has died?",
      model: "Keep it short and sincere: I'm so sorry for your loss. Use the person's name and share a small memory if you have one. Make a specific offer, like bringing dinner on Thursday, and check in again a few weeks later. At a funeral, a few words or quiet company are enough. Avoid She's in a better place, I know exactly how you feel, At least…, RIP on its own, and asking how it happened.",
    },
    exam: {
      sort: { question: "Kind or best avoided?", columns: ["kind", "best avoided"], rows: [["I'm so sorry for your loss.", 0], ["At least she lived a long life.", 1], ["I'll always remember his laugh.", 0], ["How did it happen?", 1]], why: "Sincere, not explaining." },
      tap: { question: "Tap the line to avoid.", text: "I'm so sorry about your father. [I know exactly how you feel.]", why: "*I can only imagine how hard this is.*" },
      fix: { question: "Type the polite word for someone's death: *I'm so sorry for your ___.*", answers: ["loss"], why: "*loss*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "condolences.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best first words to a friend whose father has died?",
      "options": [
        {
          "text": "At least he lived long.",
          "feedback": "Makes it smaller."
        },
        {
          "text": "Everything happens for a reason.",
          "feedback": "May not comfort."
        },
        {
          "text": "How did it happen?",
          "feedback": "Don't ask."
        },
        {
          "text": "I'm so sorry for your loss.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "condolences.p-name",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why use the person's name in a condolence?",
      "options": [
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "It doesn't matter.",
          "feedback": "It does."
        },
        {
          "text": "It shows you remember them as a person.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To fill space.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "condolences.p-know",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Instead of *I know exactly how you feel*, say:",
      "options": [
        {
          "text": "Same thing happened to me.",
          "feedback": "Turns to you."
        },
        {
          "text": "Don't feel bad.",
          "feedback": "Unhelpful."
        },
        {
          "text": "I feel it more.",
          "feedback": "No."
        },
        {
          "text": "I can only imagine how hard this is.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "condolences.p-offer",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which offer is most helpful?",
      "options": [
        {
          "text": "You'll be fine.",
          "feedback": "Not an offer."
        },
        {
          "text": "Can I bring dinner on Thursday?",
          "correct": true,
          "feedback": "Yes: specific."
        },
        {
          "text": "Let me know if you need anything.",
          "feedback": "Vague."
        },
        {
          "text": "Call me sometime.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "condolences.p-rip",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why is *RIP* alone not enough?",
      "options": [
        {
          "text": "It's rude.",
          "feedback": "Not rude, just short."
        },
        {
          "text": "It can feel cold and quick.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's spelt wrong.",
          "feedback": "No."
        },
        {
          "text": "It's too long.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "condolences.p-later",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When do grieving people often feel most alone?",
      "options": [
        {
          "text": "on the first day only",
          "feedback": "Not only."
        },
        {
          "text": "a few weeks later, when visitors stop",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "after one hour",
          "feedback": "No."
        },
        {
          "text": "never",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "condolences.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the line to avoid.",
      "text": "I'm so sorry. [She's in a better place now.]",
      "explanation": "May not comfort.",
      "form": "tap"
    },
    {
      "id": "condolences.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the memory.",
      "text": "I'm so sorry. [I'll always remember his laugh at the bus stop.]",
      "explanation": "A memory.",
      "form": "tap"
    },
    {
      "id": "condolences.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the question to avoid.",
      "text": "I'm so sorry about your mother. [How did it happen?]",
      "explanation": "Let them tell you.",
      "form": "tap"
    },
    {
      "id": "condolences.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the specific offer.",
      "text": "Thinking of you. [Can I pick up the children on Friday?]",
      "explanation": "Specific.",
      "form": "tap"
    },
    {
      "id": "condolences.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line that makes the loss smaller.",
      "text": "I'm sorry. [At least she lived a long life.]",
      "explanation": "Avoid *at least*.",
      "form": "tap"
    },
    {
      "id": "condolences.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the check-in.",
      "text": "[I'll call you next week, just to see how you are.]",
      "explanation": "Check in later.",
      "form": "tap"
    },
    {
      "id": "condolences.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Kind or avoid?",
      "columns": [
        "kind",
        "avoid"
      ],
      "rows": [
        {
          "label": "I'm so sorry for your loss.",
          "answer": [
            0
          ]
        },
        {
          "label": "At least he lived long.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thinking of you.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Kind words.",
      "form": "table"
    },
    {
      "id": "condolences.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Specific offer or vague?",
      "columns": [
        "specific",
        "vague"
      ],
      "rows": [
        {
          "label": "Can I bring dinner on Thursday?",
          "answer": [
            0
          ]
        },
        {
          "label": "Let me know if you need anything.",
          "answer": [
            1
          ]
        },
        {
          "label": "I can pick up the kids this week.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Specific.",
      "form": "table"
    },
    {
      "id": "condolences.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Kind or avoid?",
      "columns": [
        "kind",
        "avoid"
      ],
      "rows": [
        {
          "label": "I'll always remember her smile.",
          "answer": [
            0
          ]
        },
        {
          "label": "I know exactly how you feel.",
          "answer": [
            1
          ]
        },
        {
          "label": "I can only imagine how hard this is.",
          "answer": [
            0
          ]
        },
        {
          "label": "Everything happens for a reason.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Words.",
      "form": "table"
    },
    {
      "id": "condolences.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the polite word: *I'm so sorry for your ___.*",
      "fields": [
        {
          "answers": [
            "loss"
          ],
          "format": "text"
        }
      ],
      "explanation": "*loss*.",
      "form": "fix"
    },
    {
      "id": "condolences.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm so sorry for your loss."
      ],
      "explanation": "Sympathy.",
      "form": "fix"
    },
    {
      "id": "condolences.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Replace it and type it: *I know exactly how you feel.* (start *I can only*)",
      "fields": [
        {
          "answers": [
            "I can only imagine how hard this is.",
            "I can only imagine how you feel.",
            "I can only imagine."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Kinder.",
      "form": "fix"
    },
    {
      "id": "condolences.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it fuller and type it: *RIP* (to Arun, whose father died; start *I'm so sorry*)",
      "fields": [
        {
          "answers": [
            "I'm so sorry for your loss, Arun.",
            "I'm so sorry about your father, Arun.",
            "I'm so sorry for your loss."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Fuller.",
      "form": "fix"
    },
    {
      "id": "condolences.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'll always remember her kindness."
      ],
      "explanation": "A memory.",
      "form": "fix"
    },
    {
      "id": "condolences.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it specific and type it: *Let me know if you need anything.* (start *Can I bring*)",
      "fields": [
        {
          "answers": [
            "Can I bring dinner on Thursday?",
            "Can I bring you dinner on Thursday?",
            "Can I bring some food on Thursday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific.",
      "form": "fix"
    },
    {
      "id": "condolences.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two short, sincere things to say to someone grieving. [2]",
      "modelAnswer": "I'm so sorry for your loss.\nThinking of you and your family at this difficult time.",
      "form": "short"
    },
    {
      "id": "condolences.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two things not to say, and why. [2]",
      "modelAnswer": "At least she lived long: it makes the loss smaller.\nHow did it happen?: let them tell you if they want.",
      "form": "short"
    },
    {
      "id": "condolences.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What makes a condolence message helpful? [3]",
      "modelAnswer": "Short, sincere words and the person's name.\nA small memory if you have one.\nA specific offer, and checking in later.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
