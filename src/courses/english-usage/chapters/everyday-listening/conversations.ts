import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 12 (Listening). Following a short conversation between two people.

export const conversations: Topic = {
  id: "conversations",
  ...usageLesson("conversations", {
    title: "Short conversations: who wants what?",
    summary: "Following a two-person conversation: who the speakers are and where they are, what each person wants, what problem comes up, and what they agree in the end; listening for turn signals (Sorry?, So…, Actually…, Right, then…), offers and answers; and not getting lost when they change their minds, with a conversation at a mobile repair shop, two voices.",
    workshop: "Play the conversation. Listen for who wants what, the problem, and what they agree.",
    notes: [
      {
        heading: "Who, where, what, and the end",
        text: "1. **Who** are they, and **where**? (a shop, an office, a phone call)\n2. **What does each person want?**\n3. **What's the problem?** (a price, a delay, something missing)\n4. **What do they agree in the end?** The last few lines usually give the answer.",
      },
      {
        heading: "Small words that steer a conversation",
        text: "- **Actually, …** = a correction or a surprise: *Actually, it'll take two days.*\n- **So…** / **Right, then…** = summing up or deciding: *So, Friday then?*\n- **Sorry?** / **Pardon?** = I didn't hear\n- **How about…?** / **What if…?** = an offer or suggestion\n- **That's fine** / **Deal** = agreeing",
      },
      {
        heading: "When they change their minds",
        tone: "tip",
        text: "Conversations often go: plan A → a problem (**but**, **actually**, **unfortunately**) → plan B. Don't lock onto the first thing you hear. Wait for **So…** or **OK, then…**: that's usually the final answer.",
      },
    ],
    sheet: {
      definitions: [
        { term: "Actually, …", meaning: "A correction or surprise is coming." },
        { term: "So… / Right, then…", meaning: "Summing up or deciding." },
        { term: "How about…?", meaning: "An offer or suggestion." },
      ],
      points: ["Who, where, what each wants, what they agree.", "Wait for the final answer.", "Listen for actually, so, how about."],
      mistakes: ["locking onto the first plan", "mixing up who says what", "missing the final agreement"],
      tip: "Play it once for who and where, once for the final agreement.",
    },
    listen: {
      title: "At a mobile repair shop",
      intro: "Two people: a customer, Anu, and the shopkeeper, Ravi. Each has a different voice.",
      rate: 0.92,
      lines: [
        "Anu: Hi. My phone screen is cracked. Can you fix it today?",
        "Ravi: Let me see. Yes, I can replace the screen. It'll cost two thousand five hundred rupees.",
        "Anu: That's a bit much. Is there a cheaper option?",
        "Ravi: There's a cheaper screen for eighteen hundred, but it's not original.",
        "Anu: OK, I'll take the original one. Can I collect it this evening?",
        "Ravi: Actually, the original screen isn't in stock. It'll come tomorrow morning.",
        "Anu: So, I can collect it tomorrow afternoon?",
        "Ravi: Yes, any time after twelve. Deal?",
        "Anu: Deal. Thanks.",
      ],
    },
    choose: [
      { name: "screen", question: "Which screen does Anu choose?", right: ["the original one, for ₹2,500", "Yes."], wrong: [["the cheaper one, for ₹1,800", "She asks about it but chooses the original."], ["no screen; she leaves", "She agrees a deal."], ["a new phone", "Not mentioned."]] },
      { name: "problem", question: "What's the problem?", right: ["The original screen isn't in stock today.", "Yes: *Actually, …*"], wrong: [["The shop is closing.", "Not said."], ["The phone can't be fixed.", "It can."], ["Anu has no money.", "Not said."]] },
      { name: "when", question: "When will Anu collect the phone?", right: ["tomorrow afternoon, after twelve", "Yes: the final agreement."], wrong: [["this evening", "That was her first plan."], ["tomorrow morning", "That's when the screen arrives."], ["today at twelve", "Tomorrow."]] },
    ],
    teach: {
      prompt: "Teach it: how do you follow a short conversation?",
      model: "Work out who the speakers are and where they are, what each person wants, what problem comes up, and what they agree in the end. The last few lines usually give the answer. Listen for small words that steer it: actually means a correction or surprise, so and right, then mean summing up or deciding, and how about is an offer. Don't lock onto the first plan; wait for the final agreement.",
    },
    exam: {
      sort: { question: "What does the word signal?", columns: ["a correction or surprise", "summing up or deciding", "an offer"], rows: [["Actually, …", 0], ["So, Friday then?", 1], ["How about tomorrow?", 2], ["Right, then…", 1]], why: "Turn signals." },
      tap: { question: "Tap the word that signals a change of plan.", text: "Sure, it's ready. [Actually], wait, the battery needs a day more.", why: "*Actually* = a correction." },
      fix: { question: "From the repair shop: how much does the cheaper screen cost? Type the amount.", answers: ["₹1,800", "₹1800", "1800", "1,800", "eighteen hundred", "Rs 1800"], why: "*eighteen hundred*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "conversations.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Where are they?",
      "options": [
        {
          "text": "at a station",
          "feedback": "No."
        },
        {
          "text": "at a bank",
          "feedback": "No."
        },
        {
          "text": "at a restaurant",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "at a hospital",
          "feedback": "No."
        }
      ],
      "say": "Can I see the menu, please? And a glass of water."
    },
    {
      "id": "conversations.p-want",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. What does the customer want?",
      "options": [
        {
          "text": "a refund",
          "feedback": "No."
        },
        {
          "text": "a bigger size",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a discount",
          "feedback": "No."
        },
        {
          "text": "a different colour",
          "feedback": "No."
        }
      ],
      "say": "This shirt is nice, but it's a bit tight. Do you have it in large?"
    },
    {
      "id": "conversations.p-problem",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. What's the problem?",
      "options": [
        {
          "text": "The price went up.",
          "feedback": "No."
        },
        {
          "text": "The shop is closed.",
          "feedback": "No."
        },
        {
          "text": "The order is wrong.",
          "feedback": "No."
        },
        {
          "text": "The delivery will be late.",
          "correct": true,
          "feedback": "Yes."
        }
      ],
      "say": "Actually, your order will reach on Monday, not Saturday. Sorry about that."
    },
    {
      "id": "conversations.p-agree",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. What do they agree?",
      "options": [
        {
          "text": "to meet at 6 at the café",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "to meet at 5",
          "feedback": "Six."
        },
        {
          "text": "to meet at the station",
          "feedback": "The café."
        },
        {
          "text": "not to meet",
          "feedback": "They agree to meet."
        }
      ],
      "say": "So, six o'clock at the café then? Great, see you there."
    },
    {
      "id": "conversations.p-actually",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Actually, …* in a conversation usually signals:",
      "options": [
        {
          "text": "a question",
          "feedback": "No."
        },
        {
          "text": "a correction or surprise",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "goodbye",
          "feedback": "No."
        },
        {
          "text": "agreement",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "conversations.p-final",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where do you usually hear the final agreement?",
      "options": [
        {
          "text": "in the middle",
          "feedback": "Usually near the end."
        },
        {
          "text": "near the end, often after So… or OK, then…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "in the first line",
          "feedback": "That's often the start."
        },
        {
          "text": "never",
          "feedback": "Usually near the end."
        }
      ]
    },
    {
      "id": "conversations.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the offer.",
      "text": "I can't come today. — [How about tomorrow?]",
      "explanation": "*How about…?*",
      "form": "tap"
    },
    {
      "id": "conversations.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the agreement.",
      "text": "Tomorrow at ten? — [That's fine.]",
      "explanation": "Agreeing.",
      "form": "tap"
    },
    {
      "id": "conversations.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that signals a change.",
      "text": "It's ready now. [Actually], it needs one more hour.",
      "explanation": "*Actually*.",
      "form": "tap"
    },
    {
      "id": "conversations.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the summing-up word.",
      "text": "[So], we meet at the gate at five?",
      "explanation": "*So*.",
      "form": "tap"
    },
    {
      "id": "conversations.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the final plan.",
      "text": "Saturday? No, I'm busy. Sunday? Hmm… [OK, Sunday at four.]",
      "explanation": "The final agreement.",
      "form": "tap"
    },
    {
      "id": "conversations.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the request for a repeat.",
      "text": "The total is ₹845. — [Sorry?] — Eight hundred and forty-five.",
      "explanation": "*Sorry?*",
      "form": "tap"
    },
    {
      "id": "conversations.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Offer or agreement?",
      "columns": [
        "offer",
        "agreement"
      ],
      "rows": [
        {
          "label": "How about Friday?",
          "answer": [
            0
          ]
        },
        {
          "label": "That's fine.",
          "answer": [
            1
          ]
        },
        {
          "label": "What if we meet earlier?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Offers and agreements.",
      "form": "table"
    },
    {
      "id": "conversations.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What does it signal?",
      "columns": [
        "correction",
        "summing up",
        "didn't hear"
      ],
      "rows": [
        {
          "label": "Actually, …",
          "answer": [
            0
          ]
        },
        {
          "label": "So, …",
          "answer": [
            1
          ]
        },
        {
          "label": "Pardon?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Turn signals.",
      "form": "table"
    },
    {
      "id": "conversations.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "First plan or final plan?",
      "columns": [
        "first plan",
        "final plan"
      ],
      "rows": [
        {
          "label": "Let's go on Saturday.",
          "answer": [
            0
          ]
        },
        {
          "label": "OK then, Sunday it is.",
          "answer": [
            1
          ]
        },
        {
          "label": "Maybe the morning?",
          "answer": [
            0
          ]
        },
        {
          "label": "Deal: Sunday at four.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Wait for the final answer.",
      "form": "table"
    },
    {
      "id": "conversations.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word that often signals a correction: ___, it'll take two days.",
      "fields": [
        {
          "answers": [
            "Actually",
            "actually"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Actually*.",
      "form": "fix"
    },
    {
      "id": "conversations.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the one-word agreement often used to close a deal: ___!",
      "fields": [
        {
          "answers": [
            "Deal",
            "deal"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Deal*.",
      "form": "fix"
    },
    {
      "id": "conversations.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*Can we meet at 4? — I'm busy then. — 5? — OK, 5 it is.* Type the agreed time.",
      "fields": [
        {
          "answers": [
            "5",
            "five",
            "5 pm",
            "5pm"
          ],
          "format": "text"
        }
      ],
      "explanation": "Five.",
      "form": "fix"
    },
    {
      "id": "conversations.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*Tea or coffee? — Coffee, please. Actually, make it tea.* Type the final choice.",
      "fields": [
        {
          "answers": [
            "tea"
          ],
          "format": "text"
        }
      ],
      "explanation": "Tea.",
      "form": "fix"
    },
    {
      "id": "conversations.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*The bus? It's full. The train? There's one at 6. — Great, the train then.* Type how they'll travel.",
      "fields": [
        {
          "answers": [
            "train",
            "by train",
            "the train"
          ],
          "format": "text"
        }
      ],
      "explanation": "The train.",
      "form": "fix"
    },
    {
      "id": "conversations.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*Two tickets? — Yes. Actually, three: my sister's coming.* Type the number of tickets.",
      "fields": [
        {
          "answers": [
            "3",
            "three"
          ],
          "format": "text"
        }
      ],
      "explanation": "Three.",
      "form": "fix"
    },
    {
      "id": "conversations.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What four things should you follow in a short conversation? [2]",
      "modelAnswer": "Who the speakers are and where they are.\nWhat each wants, the problem, and what they agree.",
      "form": "short"
    },
    {
      "id": "conversations.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why shouldn't you lock onto the first plan you hear? [2]",
      "modelAnswer": "Conversations often change: a problem comes up, then plan B.\nWait for So… or OK, then… for the final answer.",
      "form": "short"
    },
    {
      "id": "conversations.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three small words or phrases that steer a conversation, and what each signals. [3]",
      "modelAnswer": "Actually signals a correction or surprise.\nSo or Right, then signals summing up or deciding.\nHow about…? signals an offer or suggestion.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
