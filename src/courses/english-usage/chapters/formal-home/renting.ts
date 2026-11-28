import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 28 (Formal: running a life). Renting a home: agreements, repairs, the deposit.

export const renting: Topic = {
  id: "renting",
  ...usageLesson("renting", {
    title: "Renting a home: agreements and repairs",
    summary: "The English of renting: the words in a rental agreement (landlord, tenant, monthly rent, security deposit, notice period, lock-in period, maintenance charges, terms and conditions), questions to ask before signing (Is maintenance included in the rent? Who pays for repairs?), asking for a repair in writing with dates and photos, and asking for the deposit back when you leave, with slips like The owner is not giving my advance back and Please repair the tap urgently fast.",
    workshop: "Match the agreement words, choose the right questions, then write a repair request to your landlord.",
    notes: [
      {
        heading: "Words in a rental agreement",
        text: "- **landlord / owner** and **tenant**: who owns, who rents\n- **monthly rent** and **due date**: how much, and by which day\n- **security deposit** (often called *advance*): money you pay at the start and get back at the end, minus any damage\n- **notice period**: how long before leaving you must tell them (often one month)\n- **lock-in period**: months you must stay before you can leave without paying extra\n- **maintenance charges**: for the building's cleaning, lift, security\n- **terms and conditions**: the rules both sides agree to",
      },
      {
        heading: "Ask before you sign",
        text: "- **Is maintenance included in the rent?**\n- **Who pays for repairs: plumbing, electrical, painting?**\n- **How much is the deposit, and when will I get it back?**\n- **Is there a lock-in period?**\n- **Could we write down the condition of the flat before I move in?** (photos with dates help later)\nGet the answers **in the agreement**, not just spoken.",
      },
      {
        heading: "Asking for a repair",
        text: "Write a short message or email, so there's a record:\n1. **What's broken, and where**: *the kitchen tap is leaking*\n2. **Since when**, and **the effect**: *since 3 October; water is collecting under the sink*\n3. **What you're asking**: *Could you arrange for a plumber this week?*\n4. **Proof**: *I've attached two photos.*\nPolite and firm. Follow up if there's no reply in a few days.",
      },
      {
        heading: "Leaving and the deposit",
        text: "Give notice **in writing** on time: *As per our agreement, I'm giving one month's notice. I'll move out on 30 November.* Ask: **Could we check the flat together before I return the keys?** and **When can I expect the deposit to be returned?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *The owner is not giving my advance back* → **The landlord hasn't returned my security deposit.**\n- *Please repair the tap urgently fast* → **Could you arrange a repair this week, please?**\n- Agreeing to things only by speaking: get them in writing\n- Leaving without giving notice in writing",
      },
    ],
    sheet: {
      definitions: [
        { term: "security deposit", meaning: "Money paid at the start, returned at the end, minus damage." },
        { term: "notice period", meaning: "How long before leaving you must tell the landlord." },
        { term: "lock-in period", meaning: "Months you must stay before you can leave without paying extra." },
        { term: "tenant", meaning: "The person who rents the home." },
      ],
      points: ["Know the agreement words.", "Ask before you sign, and get answers in writing.", "Repair request: what, since when, the effect, what you ask, proof."],
      mistakes: ["*owner is not giving my advance*", "spoken agreements only", "no notice in writing"],
      tip: "Photograph the flat on the day you move in.",
    },
    choose: [
      { name: "deposit", question: "What is a security deposit?", right: ["money you pay at the start and get back at the end, minus damage", "Yes."], wrong: [["the first month's rent", "Different."], ["a fee for the agent", "Different."], ["money you never get back", "You should get it back."]] },
      { name: "lockin", question: "Your agreement has a six-month lock-in period. What does it mean?", right: ["You can't leave in the first six months without paying extra.", "Yes."], wrong: [["The door locks after six months.", "No."], ["The rent is fixed for six years.", "No."], ["You must give six months' notice.", "That's a notice period."]] },
      { name: "ask", question: "Best question before signing?", right: ["Who pays for repairs: plumbing, electrical, painting?", "Yes: it avoids arguments later."], wrong: [["Is the building old?", "You can see that."], ["Can I sign quickly?", "Read first."], ["Do you like tenants?", "Not useful."]] },
    ],
    fixes: [
      { name: "advance", question: "Make it clear and formal, and type it: *The owner is not giving my advance back.*", answers: ["The landlord hasn't returned my security deposit.", "The landlord has not returned my security deposit.", "My landlord hasn't returned my security deposit.", "My landlord has not returned my security deposit."], why: "*landlord*, *returned*, *security deposit*." },
    ],
    write: {
      ideas: "request",
      task: "Write a message (60–120 words) to your landlord, **Mr Varghese**. The **bathroom geyser** stopped working on **8 November**, and you've had no hot water since. Ask him to arrange a repair this week. Mention that you've attached a photo.",
      target: [60, 120],
      work: true,
      frame: [
        { label: "What's broken", hint: "*the bathroom geyser has stopped working*" },
        { label: "Since when + effect", hint: "*since 8 November; no hot water*" },
        { label: "What you ask", hint: "*Could you arrange…this week?*" },
        { label: "Proof + close", hint: "*I've attached a photo.* *Thank you.*" },
      ],
      parts: [
        { label: "Since when", pattern: /\b8\s+November\b|\bNovember\s+8\b/i, missing: "Say when it stopped: 8 November." },
        { label: "What you ask", pattern: /\b(?:could|can|would)\s+you\b[^.?]*\b(?:arrange|repair|fix|send)\b/i, missing: "Ask clearly: *Could you arrange a repair this week?*" },
        { label: "Proof", pattern: /\battach(?:ed)?\b/i, missing: "Mention the photo you've attached." },
      ],
      checklist: ["What's broken, and where.", "Since when, and the effect.", "A clear, polite request with a time.", "I mentioned the photo.", "Polite and calm."],
      model: ["Dear Mr Varghese,", "I'm writing to let you know that the geyser in the bathroom stopped working on 8 November. Unfortunately, we have had no hot water since then, which is difficult for the children.", "Could you please arrange for an electrician to repair it this week? I'm at home after 5 pm on weekdays and all day on Saturday.", "I've attached a photo of the geyser and the switch. Please let me know when the electrician can come.", "Thank you for your help.", "Best regards,\nSuresh Pillai (Flat 3B)"],
    },
    teach: {
      prompt: "Teach it: what English do you need when you rent a home?",
      model: "Know the words in a rental agreement: landlord and tenant, monthly rent, security deposit, notice period, lock-in period and maintenance charges. Before you sign, ask whether maintenance is included, who pays for repairs and when you'll get the deposit back, and get the answers in writing. Ask for repairs in a written message: what's broken, since when, the effect, what you're asking for and a photo. When you leave, give notice in writing and ask when the deposit will be returned.",
    },
    exam: {
      sort: { question: "Match the word to its meaning.", columns: ["money returned at the end", "time to tell before leaving", "the person who rents"], rows: [["security deposit", 0], ["notice period", 1], ["tenant", 2]], why: "Agreement words." },
      tap: { question: "Tap the part that should be in writing.", text: "The owner said repairs are his job, [but we only agreed it by speaking].", why: "Put it in the agreement." },
      fix: { question: "Type the word for the person who owns a rented home.", answers: ["landlord", "owner", "landlady"], why: "*landlord*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "renting.p-deposit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A security deposit is:",
      "options": [
        {
          "text": "the first month's rent",
          "feedback": "Different."
        },
        {
          "text": "a fee you never get back",
          "feedback": "You should get it back."
        },
        {
          "text": "the agent's fee",
          "feedback": "Different."
        },
        {
          "text": "money you pay at the start and get back at the end, minus damage",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "renting.p-notice",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A one-month notice period means:",
      "options": [
        {
          "text": "the landlord visits monthly",
          "feedback": "No."
        },
        {
          "text": "rent is due monthly",
          "feedback": "Different."
        },
        {
          "text": "you must tell the landlord a month before you leave",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "you can stay only one month",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "renting.p-tenant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Who is the tenant?",
      "options": [
        {
          "text": "the neighbour",
          "feedback": "No."
        },
        {
          "text": "the owner",
          "feedback": "That's the landlord."
        },
        {
          "text": "the person who rents the home",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the agent",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "renting.p-writing",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why should agreements about repairs be in writing?",
      "options": [
        {
          "text": "because speaking is rude",
          "feedback": "No."
        },
        {
          "text": "it's faster",
          "feedback": "No."
        },
        {
          "text": "so there's a record if you disagree later",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "there's no reason",
          "feedback": "There is."
        }
      ]
    },
    {
      "id": "renting.p-repair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which repair request is best?",
      "options": [
        {
          "text": "Something is wrong in the kitchen.",
          "feedback": "Vague."
        },
        {
          "text": "The kitchen tap has been leaking since 3 October. Could you arrange a plumber this week? I've attached a photo.",
          "correct": true,
          "feedback": "Yes: what, since when, request, proof."
        },
        {
          "text": "Tap broken. Fix.",
          "feedback": "No details, and rude."
        },
        {
          "text": "Please repair urgently fast.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "renting.p-leave",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You're moving out. What should you do about the notice?",
      "options": [
        {
          "text": "just leave the keys",
          "feedback": "Give notice."
        },
        {
          "text": "nothing",
          "feedback": "Give notice."
        },
        {
          "text": "tell the neighbour",
          "feedback": "Tell the landlord."
        },
        {
          "text": "give it in writing, on time",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "renting.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the person who owns the flat.",
      "text": "[The landlord], Mr Varghese, lives upstairs.",
      "explanation": "*landlord*.",
      "form": "tap"
    },
    {
      "id": "renting.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the money you get back at the end.",
      "text": "I paid two months' rent and [a security deposit of ₹40,000].",
      "explanation": "*security deposit*.",
      "form": "tap"
    },
    {
      "id": "renting.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague request.",
      "text": "The geyser stopped on 8 November. [Please do something fast.]",
      "explanation": "*Could you arrange a repair this week?*",
      "form": "tap"
    },
    {
      "id": "renting.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the part that should be in writing.",
      "text": "He said he'd pay for painting, [but we only agreed it by speaking].",
      "explanation": "Put it in the agreement.",
      "form": "tap"
    },
    {
      "id": "renting.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the lock-in detail.",
      "text": "The rent is ₹15,000, and [we can't leave in the first six months without paying extra].",
      "explanation": "That's a lock-in period.",
      "form": "tap"
    },
    {
      "id": "renting.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the proof.",
      "text": "The ceiling is leaking. [I've attached three photos.]",
      "explanation": "Proof helps.",
      "form": "tap"
    },
    {
      "id": "renting.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Landlord or tenant?",
      "columns": [
        "landlord",
        "tenant"
      ],
      "rows": [
        {
          "label": "owns the flat",
          "answer": [
            0
          ]
        },
        {
          "label": "rents the flat",
          "answer": [
            1
          ]
        },
        {
          "label": "returns the deposit",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Who's who.",
      "form": "table"
    },
    {
      "id": "renting.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Match the word.",
      "columns": [
        "security deposit",
        "notice period",
        "lock-in period"
      ],
      "rows": [
        {
          "label": "money back at the end",
          "answer": [
            0
          ]
        },
        {
          "label": "time to tell before leaving",
          "answer": [
            1
          ]
        },
        {
          "label": "months before you can leave without paying extra",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Agreement words.",
      "form": "table"
    },
    {
      "id": "renting.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which part of a repair request?",
      "columns": [
        "what's broken",
        "since when + effect",
        "request",
        "proof"
      ],
      "rows": [
        {
          "label": "The bathroom geyser has stopped working.",
          "answer": [
            0
          ]
        },
        {
          "label": "since 8 November; no hot water",
          "answer": [
            1
          ]
        },
        {
          "label": "Could you arrange a repair this week?",
          "answer": [
            2
          ]
        },
        {
          "label": "I've attached a photo.",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Four parts.",
      "form": "table"
    },
    {
      "id": "renting.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for the person who rents a home.",
      "fields": [
        {
          "answers": [
            "tenant"
          ],
          "format": "text"
        }
      ],
      "explanation": "*tenant*.",
      "form": "fix"
    },
    {
      "id": "renting.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Is maintenance included in the rent?"
      ],
      "explanation": "Ask before signing.",
      "form": "fix"
    },
    {
      "id": "renting.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it clear and formal, and type it: *The owner is not giving my advance back.*",
      "fields": [
        {
          "answers": [
            "The landlord hasn't returned my security deposit.",
            "The landlord has not returned my security deposit.",
            "My landlord hasn't returned my security deposit.",
            "My landlord has not returned my security deposit."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*landlord*, *returned*, *security deposit*.",
      "form": "fix"
    },
    {
      "id": "renting.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Please repair the tap urgently fast.* (start *Could you*)",
      "fields": [
        {
          "answers": [
            "Could you arrange a repair this week, please?",
            "Could you please arrange a repair this week?",
            "Could you arrange for a plumber this week, please?",
            "Could you please arrange for a plumber this week?",
            "Could you repair the tap this week, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite, with a time.",
      "form": "fix"
    },
    {
      "id": "renting.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "When can I expect the deposit to be returned?"
      ],
      "explanation": "When you leave.",
      "form": "fix"
    },
    {
      "id": "renting.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Is maintenance include in the rent?*",
      "fields": [
        {
          "answers": [
            "Is maintenance included in the rent?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*included*.",
      "form": "fix"
    },
    {
      "id": "renting.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two questions to ask before signing a rental agreement. [2]",
      "modelAnswer": "Is maintenance included in the rent?\nWho pays for repairs?",
      "form": "short"
    },
    {
      "id": "renting.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do *notice period* and *lock-in period* mean? [2]",
      "modelAnswer": "Notice period: how long before leaving you must tell the landlord.\nLock-in period: months you must stay before you can leave without paying extra.",
      "form": "short"
    },
    {
      "id": "renting.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should a written repair request include? [3]",
      "modelAnswer": "What's broken and where, since when, and the effect.\nA clear, polite request with a time.\nProof, such as a photo.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
