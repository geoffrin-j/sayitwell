import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 43 (Work pack: shops and retail). Stock, shifts and working in a shop team.

export const shopTeam: Topic = {
  id: "shop-team",
  ...usageLesson("shop-team", {
    title: "Stock, shifts and the shop team",
    summary: "The English behind the counter: stock words (in stock, running low, restock the shelves, a short delivery, damaged in transit, the expiry date, a stock count), short messages to a manager (what, how many, and what you suggest: We're down to four bags of the 5 kg rice; shall I order 30 more?), reporting a short or damaged delivery, opening and closing the till, handing over to the next shift, asking to swap a shift, and safety and problems (a spill, out-of-date food, something you think you saw: tell your manager, never accuse a customer), with slips like Stock is over, Delivery came less, Change my shift and I will do the needful for stock.",
    workshop: "Match the stock words, choose clear messages, then write to your manager about a delivery.",
    notes: [
      {
        heading: "Stock words",
        text: "- **in stock / out of stock**; **running low** (almost finished)\n- **restock** the shelves; **a stock count** (counting everything)\n- **a delivery**; **a short delivery** (fewer items than ordered); **damaged in transit** (broken on the way)\n- **a price tag / a shelf label**; **the expiry date** (the last date to sell or use it)",
      },
      {
        heading: "Messages to your manager",
        text: "Short and exact: **what**, **how many**, and **what you suggest**:\n- **We're down to four bags of the 5 kg rice, and we usually sell twenty a week. Shall I order thirty more?**\n- **Today's tea delivery was short: we ordered 40 boxes and got 32. I've noted it on the delivery note.**\nNot *Stock is over* or *Delivery came less*.",
      },
      {
        heading: "Opening, closing and handover",
        text: "- **I've counted the till: ₹18,450, which matches the system.**\n- **The shelves in aisle 3 still need restocking.** (for the next shift)\n- **Could I swap my Saturday shift with Meera's Sunday shift? She's agreed.**\nAsk early, and say it's arranged with the other person.",
      },
      {
        heading: "Safety and problems",
        text: "- **There's a spill in aisle 2. I'll put a sign out and clean it now.**\n- **Some yoghurt on the shelf has passed its expiry date. I've taken it off.**\n- If you think you saw something wrong, like shoplifting, **don't accuse anyone**. Tell your manager or security quietly: **Could I have a word? I'd like to report something I noticed.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Stock is over* → **We're out of…** / **We're running low on…**\n- *Delivery came less* → **The delivery was short.**\n- *Change my shift* → **Could I swap my shift with…?**\n- *I will do the needful for stock* → say exactly what you'll do\n- Accusing a customer of stealing",
      },
    ],
    sheet: {
      definitions: [
        { term: "running low", meaning: "Almost finished: *We're running low on milk.*" },
        { term: "short delivery", meaning: "A delivery with fewer items than ordered." },
        { term: "expiry date", meaning: "The last date to sell or use something." },
      ],
      points: ["What, how many, what you suggest.", "Short or damaged delivery: note it and report it.", "Problems: act safely; never accuse a customer."],
      mistakes: ["Stock is over.", "Delivery came less.", "Change my shift."],
      tip: "A number makes a message clear: *4 left; we sell 20 a week.*",
    },
    choose: [
      { name: "low", question: "Best message to your manager about rice?", right: ["We're down to four bags of the 5 kg rice. Shall I order thirty more?", "Yes: what, how many, a suggestion."], wrong: [["Rice stock is over, do the needful.", "Vague."], ["Rice problem.", "What problem?"], ["No rice.", "How many? What next?"]] },
      { name: "short", question: "You ordered 40 boxes; 32 came. Best line?", right: ["The delivery was short: we ordered 40 boxes and got 32.", "Yes: exact."], wrong: [["Delivery came less.", "Not natural."], ["Some boxes are not there.", "How many?"], ["Supplier cheated.", "Report the facts."]] },
      { name: "steal", question: "You think you saw a customer put something in their bag. What do you do?", right: ["Tell your manager or security quietly.", "Yes: never accuse."], wrong: [["Shout *Thief!*", "Never."], ["Grab their bag.", "Unsafe and wrong."], ["Tell other customers.", "No."]] },
    ],
    write: {
      task: "Write a message (40–90 words) to your manager, **Priya**. Today's delivery from the tea supplier was **short: 40 boxes ordered, 32 received**. **Three boxes of biscuits** were **damaged**. You've **noted both on the delivery note** and **taken photos**. Ask whether to **call the supplier**.",
      target: [40, 90],
      work: true,
      frame: [
        { label: "The short delivery", hint: "*Today's delivery from… was short: we ordered… and received…*" },
        { label: "The damage", hint: "*Three boxes of biscuits were also damaged…*" },
        { label: "What you've done", hint: "*I've noted… and taken photos.*" },
        { label: "Your question", hint: "*Shall I call the supplier…?*" },
      ],
      parts: [
        { label: "The numbers", pattern: /\b40\b[^.]*\b32\b|\b32\b[^.]*\b40\b/, missing: "Give the numbers: 40 ordered, 32 received." },
        { label: "The damage", pattern: /\bdamaged\b/i, missing: "Say three boxes of biscuits were damaged." },
        { label: "What you've done", pattern: /\b(?:noted|photo)/i, missing: "Say what you've done: noted it and taken photos." },
        { label: "A question", pattern: /\b(?:shall I|should I|do you want me to|would you like me to)\b/i, missing: "Ask what to do next: *Shall I call the supplier?*" },
      ],
      checklist: ["Exact numbers.", "The damage, clearly.", "What I've already done.", "A clear question.", "Short and polite."],
      model: [
        "Hi Priya,",
        "Today's delivery from the tea supplier was short: we ordered 40 boxes and received 32.",
        "Three boxes of biscuits were also damaged, so I've kept them aside and taken photos.",
        "I've noted both problems on the delivery note, and the driver signed it.",
        "Shall I call the supplier this afternoon to ask for the missing boxes and a replacement?",
        "Thanks,\nArun",
      ],
    },
    teach: {
      prompt: "Teach it: how do you report stock problems in a shop?",
      model: "Use clear stock words: running low, out of stock, a short delivery, damaged in transit, the expiry date. Tell your manager exactly what, how many and what you suggest, like We're down to four bags; shall I order thirty more? If a delivery is short or damaged, note it on the delivery note, take photos and report it with the numbers. Hand over clearly to the next shift, and ask early to swap a shift. If you see a problem like a spill or out-of-date food, deal with it safely, and if you suspect shoplifting, tell your manager quietly instead of accusing anyone.",
    },
    exam: {
      sort: { question: "Clear shop message or not?", columns: ["clear", "not clear"], rows: [["We're down to four bags. Shall I order thirty?", 0], ["Stock is over.", 1], ["The delivery was short: 32 of 40.", 0], ["Delivery came less.", 1]], why: "Exact numbers and a suggestion." },
      tap: { question: "Tap the vague part.", text: "Hi Priya, [rice stock is over], please do the needful.", why: "*We're down to four bags of rice. Shall I order more?*" },
      fix: { question: "Make it clear and type it: *Delivery came less.* (start *The delivery was*)", answers: ["The delivery was short.", "The delivery was short today."], why: "*a short delivery*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "shop-team.p-low",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Running low* means:",
      "options": [
        {
          "text": "on a low shelf",
          "feedback": "No."
        },
        {
          "text": "running away",
          "feedback": "No."
        },
        {
          "text": "almost finished",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "cheap",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "shop-team.p-short",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A *short delivery* is:",
      "options": [
        {
          "text": "fewer items than ordered",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a late delivery",
          "feedback": "Not quite."
        },
        {
          "text": "small boxes",
          "feedback": "No."
        },
        {
          "text": "a quick delivery",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "shop-team.p-message",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A good stock message to a manager says:",
      "options": [
        {
          "text": "only *problem*",
          "feedback": "Vague."
        },
        {
          "text": "nothing until asked",
          "feedback": "Tell them."
        },
        {
          "text": "what, how many, and what you suggest",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Stock is over.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "shop-team.p-expiry",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Yoghurt has passed its expiry date. You:",
      "options": [
        {
          "text": "sell it quickly",
          "feedback": "Never."
        },
        {
          "text": "eat it",
          "feedback": "No."
        },
        {
          "text": "take it off the shelf and tell your manager",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "hide it at the back",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "shop-team.p-swap",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best way to ask to swap a shift?",
      "options": [
        {
          "text": "Change my shift.",
          "feedback": "Rough."
        },
        {
          "text": "Could I swap my Saturday shift with Meera's Sunday? She's agreed.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I won't come Saturday.",
          "feedback": "Ask."
        },
        {
          "text": "Meera will come, okay?",
          "feedback": "Ask first."
        }
      ]
    },
    {
      "id": "shop-team.p-steal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You suspect shoplifting. You:",
      "options": [
        {
          "text": "tell your manager or security quietly",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "shout at the customer",
          "feedback": "Never."
        },
        {
          "text": "grab their bag",
          "feedback": "Unsafe."
        },
        {
          "text": "announce it",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "shop-team.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague line.",
      "text": "Hi Priya, [stock is over].",
      "explanation": "*We're out of…*",
      "form": "tap"
    },
    {
      "id": "shop-team.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the number.",
      "text": "We're down to [four bags] of rice.",
      "explanation": "A number.",
      "form": "tap"
    },
    {
      "id": "shop-team.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the suggestion.",
      "text": "We sell twenty a week. [Shall I order thirty more?]",
      "explanation": "Suggestion.",
      "form": "tap"
    },
    {
      "id": "shop-team.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that needs changing.",
      "text": "[Delivery came less.] Please check.",
      "explanation": "*The delivery was short.*",
      "form": "tap"
    },
    {
      "id": "shop-team.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what you've already done.",
      "text": "The boxes were damaged, so [I've kept them aside and taken photos].",
      "explanation": "Action.",
      "form": "tap"
    },
    {
      "id": "shop-team.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unsafe action.",
      "text": "I saw a man take a pen, so [I grabbed his bag].",
      "explanation": "Tell your manager quietly.",
      "form": "tap"
    },
    {
      "id": "shop-team.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Clear or not clear?",
      "columns": [
        "clear",
        "not clear"
      ],
      "rows": [
        {
          "label": "We're down to four bags.",
          "answer": [
            0
          ]
        },
        {
          "label": "Stock is over.",
          "answer": [
            1
          ]
        },
        {
          "label": "The delivery was short.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Exact.",
      "form": "table"
    },
    {
      "id": "shop-team.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which word?",
      "columns": [
        "running low",
        "out of stock",
        "short delivery"
      ],
      "rows": [
        {
          "label": "two left",
          "answer": [
            0
          ]
        },
        {
          "label": "none left",
          "answer": [
            1
          ]
        },
        {
          "label": "32 of 40 arrived",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Stock words.",
      "form": "table"
    },
    {
      "id": "shop-team.p-sort-d",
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
          "label": "noting a problem on the delivery note",
          "answer": [
            0
          ]
        },
        {
          "label": "accusing a customer",
          "answer": [
            1
          ]
        },
        {
          "label": "putting a sign by a spill",
          "answer": [
            0
          ]
        },
        {
          "label": "Change my shift.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "shop-team.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the two words: almost finished. *We're ___ ___ on milk.*",
      "fields": [
        {
          "answers": [
            "running low"
          ],
          "format": "text"
        }
      ],
      "explanation": "*running low*.",
      "form": "fix"
    },
    {
      "id": "shop-team.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The delivery was short."
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "shop-team.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it clear and type it: *Delivery came less.* (start *The delivery was*)",
      "fields": [
        {
          "answers": [
            "The delivery was short.",
            "The delivery was short today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "shop-team.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Ask politely and type it: *Change my shift.* (start *Could I swap*)",
      "fields": [
        {
          "answers": [
            "Could I swap my shift with Meera?",
            "Could I swap my Saturday shift with Meera's Sunday shift?",
            "Could I swap my shift?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "shop-team.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Shall I order thirty more?"
      ],
      "explanation": "Suggestion.",
      "form": "fix"
    },
    {
      "id": "shop-team.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add a number and a suggestion and type it: *Rice stock is over.* (start *We're down to four bags*)",
      "fields": [
        {
          "answers": [
            "We're down to four bags of rice. Shall I order thirty more?",
            "We're down to four bags of rice. Shall I order more?",
            "We're down to four bags. Shall I order thirty more?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Exact.",
      "form": "fix"
    },
    {
      "id": "shop-team.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should a stock message to your manager include? [2]",
      "modelAnswer": "What is low or missing, and how many are left.\nWhat you suggest, like ordering more.",
      "form": "short"
    },
    {
      "id": "shop-team.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do you do about a short or damaged delivery? [2]",
      "modelAnswer": "Note it on the delivery note and take photos.\nReport it to your manager with the numbers.",
      "form": "short"
    },
    {
      "id": "shop-team.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do if you suspect shoplifting? [3]",
      "modelAnswer": "Don't accuse the customer or touch their bag.\nStay calm and keep yourself safe.\nTell your manager or security quietly.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
