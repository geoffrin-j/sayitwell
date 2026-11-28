import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 30 (Formal: work beyond the basics). Negotiating: price, deadlines, salary.

export const negotiating: Topic = {
  id: "negotiating",
  ...usageLesson("negotiating", {
    title: "Negotiating: price, deadlines and salary",
    summary: "The English of reaching a deal that works for both sides, with a supplier, a client or an employer: knowing your limit before you start, asking openly (What flexibility do you have on price?), making conditional offers (If you can deliver by Friday, we could pay the full price), trading rather than just giving in (We can agree to that if…), saying no without ending the talk (That's more than we can do, but what we could do is…), taking time (Can I come back to you tomorrow?), confirming the deal in writing, and slips like Give final price, This is my last and final offer every five minutes, and accepting the first number.",
    workshop: "Listen to a supplier negotiation, then choose the best conditional offers.",
    notes: [
      {
        heading: "Before you start",
        text: "Know three things:\n1. **What you want** (your ideal)\n2. **Your limit** (the most you'll pay, or the least you'll accept)\n3. **What you can give** in return (a bigger order, faster payment, a longer contract)",
      },
      {
        heading: "Ask, don't demand",
        text: "- **What flexibility do you have on price?**\n- **Is there any room on the delivery date?**\n- **How did you arrive at that figure?**\nNot *Give final price*: it sounds like a market, and closes the conversation.",
      },
      {
        heading: "Trade with if",
        text: "Don't just give in: **trade**.\n- **If you can deliver by Friday, we could pay the full price.**\n- **If we order 500 instead of 300, could you reduce the price per piece?**\n- **We can agree to that, if payment is within 15 days.**",
      },
      {
        heading: "Say no, keep talking",
        text: "- **That's more than we can do, but what we could do is…**\n- **I understand, but that's outside our budget.**\n- **Can I come back to you tomorrow?** (take time; don't decide under pressure)\nWhen you agree: **So, to confirm: 500 pieces at ₹180, delivered by 20 May. I'll send that in writing today.**",
      },
      {
        heading: "A salary offer",
        text: "- **Thank you, I'm really pleased with the offer. Is there any flexibility on the salary?**\n- **Based on my experience and the market, I was hoping for something closer to ₹45,000.**\n- **If the salary is fixed, could we review it after six months?**\nPolite, with a reason, never a threat.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Give final price* → **What flexibility do you have on price?**\n- Accepting the first number without asking\n- Giving something without getting something back → **If you…, we could…**\n- *This is my last and final offer* (then changing it)\n- No written confirmation",
      },
    ],
    sheet: {
      definitions: [
        { term: "flexibility", meaning: "Room to change: *Is there any flexibility on price?*" },
        { term: "come back to you", meaning: "Reply later after thinking: *Can I come back to you tomorrow?*" },
      ],
      points: ["Know your ideal, your limit and what you can give.", "Ask openly; trade with *If you…, we could…*", "Say no and keep talking; confirm in writing."],
      mistakes: ["Give final price", "accepting the first number", "giving without getting"],
      tip: "Never give without getting something back.",
    },
    listen: {
      title: "Talking to a supplier",
      intro: "Play the conversation. Listen for how Meera asks, trades and confirms.",
      rate: 0.9,
      lines: [
        "Supplier: For 300 printed bags, the price is two hundred rupees each.",
        "Meera: Thanks. What flexibility do you have on price?",
        "Supplier: Not much, I'm afraid. Material costs have gone up.",
        "Meera: I understand. If we order 500 instead of 300, could you reduce it to one hundred and eighty?",
        "Supplier: For 500, I could do one hundred and eighty-five.",
        "Meera: And if we pay within ten days?",
        "Supplier: All right. One hundred and eighty for 500, paid within ten days.",
        "Meera: Great. So, to confirm: 500 bags at one hundred and eighty rupees, delivered by 20 May. I'll send that in writing today.",
      ],
    },
    choose: [
      { name: "deal", question: "What was the final deal?", right: ["500 bags at ₹180, paid within ten days", "Yes."], wrong: [["300 bags at ₹200", "The first offer."], ["500 bags at ₹185", "Before the faster payment."], ["300 bags at ₹180", "No."]] },
      { name: "trade", question: "What did Meera give to get a lower price?", right: ["a bigger order and faster payment", "Yes: she traded."], wrong: [["nothing", "She traded."], ["a threat", "No."], ["a complaint", "No."]] },
      { name: "ask", question: "Best way to open a price talk?", right: ["What flexibility do you have on price?", "Yes."], wrong: [["Give final price.", "Closes the talk."], ["Your price is a joke.", "Rude."], ["accept the first price", "Ask first."]] },
    ],
    fixes: [
      { name: "final", question: "Make it a good opening and type it: *Give final price.* (start *What flexibility*)", answers: ["What flexibility do you have on price?", "What flexibility do you have on the price?"], why: "Ask openly." },
      { name: "if", question: "Make it a trade and type it: *Reduce the price.* (start *If we order 500*)", answers: ["If we order 500, could you reduce the price?", "If we order 500, could you reduce the price per piece?", "If we order 500, can you reduce the price?"], why: "*If…, could you…?*" },
    ],
    teach: {
      prompt: "Teach it: how do you negotiate well in English?",
      model: "Before you start, know your ideal, your limit and what you can offer in return. Ask openly: What flexibility do you have on price? Trade instead of giving in, using if: If you deliver by Friday, we could pay the full price. Say no without ending the talk: That's more than we can do, but what we could do is… Take time if you need it: Can I come back to you tomorrow? When you agree, repeat the deal and confirm it in writing.",
    },
    exam: {
      sort: { question: "Good negotiating move or not?", columns: ["good", "not good"], rows: [["If you can deliver by Friday, we could pay in full.", 0], ["Give final price.", 1], ["Can I come back to you tomorrow?", 0], ["accepting the first number at once", 1]], why: "Ask, trade, take time." },
      tap: { question: "Tap the trade.", text: "I understand. [If we pay within ten days, could you do ₹180?]", why: "*If…, could you…?*" },
      fix: { question: "Type the word: room to change. *Is there any ___ on price?*", answers: ["flexibility"], why: "*flexibility*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "negotiating.p-before",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before negotiating, know:",
      "options": [
        {
          "text": "only your ideal",
          "feedback": "Know your limit too."
        },
        {
          "text": "their salary",
          "feedback": "No."
        },
        {
          "text": "nothing",
          "feedback": "Prepare."
        },
        {
          "text": "your ideal, your limit, and what you can give",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "negotiating.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best opening question about price?",
      "options": [
        {
          "text": "Give final price.",
          "feedback": "Closes the talk."
        },
        {
          "text": "Your price is a joke.",
          "feedback": "Rude."
        },
        {
          "text": "What flexibility do you have on price?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Reduce it.",
          "feedback": "Too direct."
        }
      ]
    },
    {
      "id": "negotiating.p-trade",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a trade?",
      "options": [
        {
          "text": "Reduce it or else.",
          "feedback": "A threat."
        },
        {
          "text": "Please reduce the price.",
          "feedback": "No trade."
        },
        {
          "text": "If we order 500, could you reduce the price?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We'll pay whatever.",
          "feedback": "No trade."
        }
      ]
    },
    {
      "id": "negotiating.p-no",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How do you say no and keep talking?",
      "options": [
        {
          "text": "No. Bye.",
          "feedback": "Ends it."
        },
        {
          "text": "That's stupid.",
          "feedback": "Rude."
        },
        {
          "text": "That's more than we can do, but what we could do is…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Never.",
          "feedback": "Ends it."
        }
      ]
    },
    {
      "id": "negotiating.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You're not sure about an offer. Say:",
      "options": [
        {
          "text": "Decide for me.",
          "feedback": "No."
        },
        {
          "text": "Can I come back to you tomorrow?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "silence for ten minutes",
          "feedback": "Odd."
        },
        {
          "text": "Okay, fine, whatever.",
          "feedback": "Don't decide under pressure."
        }
      ]
    },
    {
      "id": "negotiating.p-salary",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Polite way to ask about salary?",
      "options": [
        {
          "text": "This salary is an insult.",
          "feedback": "Rude."
        },
        {
          "text": "I'll leave if you don't pay more.",
          "feedback": "A threat."
        },
        {
          "text": "I'm really pleased with the offer. Is there any flexibility on the salary?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Give more salary.",
          "feedback": "Too direct."
        }
      ]
    },
    {
      "id": "negotiating.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the closed opening.",
      "text": "Thanks for the quote. [Give final price.]",
      "explanation": "*What flexibility do you have?*",
      "form": "tap"
    },
    {
      "id": "negotiating.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the trade.",
      "text": "[If you deliver by Friday, we could pay in full.]",
      "explanation": "*If you…, we could…*",
      "form": "tap"
    },
    {
      "id": "negotiating.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that keeps the talk open.",
      "text": "₹150 is too low. [But what we could do is ₹170 for 500.]",
      "explanation": "No, then an option.",
      "form": "tap"
    },
    {
      "id": "negotiating.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the request for time.",
      "text": "That's interesting. [Can I come back to you tomorrow?]",
      "explanation": "Taking time.",
      "form": "tap"
    },
    {
      "id": "negotiating.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the confirmation.",
      "text": "[So, to confirm: 500 bags at ₹180, delivered by 20 May.]",
      "explanation": "Confirming.",
      "form": "tap"
    },
    {
      "id": "negotiating.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the threat.",
      "text": "Is there flexibility on salary? [Otherwise I'll join your competitor.]",
      "explanation": "Never threaten.",
      "form": "tap"
    },
    {
      "id": "negotiating.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good move or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "asking what flexibility they have",
          "answer": [
            0
          ]
        },
        {
          "label": "Give final price.",
          "answer": [
            1
          ]
        },
        {
          "label": "taking time to think",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Moves.",
      "form": "table"
    },
    {
      "id": "negotiating.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Trade or just giving in?",
      "columns": [
        "trade",
        "giving in"
      ],
      "rows": [
        {
          "label": "If you deliver by Friday, we'll pay in full.",
          "answer": [
            0
          ]
        },
        {
          "label": "Okay, whatever you say.",
          "answer": [
            1
          ]
        },
        {
          "label": "If we order more, could you lower the price?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Trade.",
      "form": "table"
    },
    {
      "id": "negotiating.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good move or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "confirming the deal in writing",
          "answer": [
            0
          ]
        },
        {
          "label": "accepting the first number",
          "answer": [
            1
          ]
        },
        {
          "label": "knowing your limit",
          "answer": [
            0
          ]
        },
        {
          "label": "*This is my last and final offer* every five minutes",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Moves.",
      "form": "table"
    },
    {
      "id": "negotiating.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: room to change. *Is there any ___ on price?*",
      "fields": [
        {
          "answers": [
            "flexibility"
          ],
          "format": "text"
        }
      ],
      "explanation": "*flexibility*.",
      "form": "fix"
    },
    {
      "id": "negotiating.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What flexibility do you have on price?"
      ],
      "explanation": "Opening.",
      "form": "fix"
    },
    {
      "id": "negotiating.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a good opening and type it: *Give final price.* (start *What flexibility*)",
      "fields": [
        {
          "answers": [
            "What flexibility do you have on price?",
            "What flexibility do you have on the price?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask openly.",
      "form": "fix"
    },
    {
      "id": "negotiating.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a trade and type it: *Reduce the price.* (start *If we order 500*)",
      "fields": [
        {
          "answers": [
            "If we order 500, could you reduce the price?",
            "If we order 500, could you reduce the price per piece?",
            "If we order 500, can you reduce the price?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Trade.",
      "form": "fix"
    },
    {
      "id": "negotiating.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Can I come back to you tomorrow?"
      ],
      "explanation": "Taking time.",
      "form": "fix"
    },
    {
      "id": "negotiating.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask about salary politely and type it: *Give more salary.* (start *Is there any*)",
      "fields": [
        {
          "answers": [
            "Is there any flexibility on the salary?",
            "Is there any flexibility on salary?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "negotiating.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you know before you negotiate? [2]",
      "modelAnswer": "Your ideal result and your limit.\nWhat you can give in return.",
      "form": "short"
    },
    {
      "id": "negotiating.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why trade instead of giving in? Give an example. [2]",
      "modelAnswer": "You get something back for what you give.\nIf you deliver by Friday, we could pay in full.",
      "form": "short"
    },
    {
      "id": "negotiating.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you say no in a negotiation without ending it? [3]",
      "modelAnswer": "Say it politely: That's more than we can do.\nOffer an option: but what we could do is…\nTake time if needed: Can I come back to you tomorrow?",
      "form": "short"
    },
  ],
  // practice-bank:end
};
