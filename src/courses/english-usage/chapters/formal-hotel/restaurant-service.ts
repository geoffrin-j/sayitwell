import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 42 (Work pack: hotels and hospitality). Serving tables.

export const restaurantService: Topic = {
  id: "restaurant-service",
  ...usageLesson("restaurant-service", {
    title: "Serving tables: taking orders and checking back",
    summary: "The English of a waiter or server in a hotel restaurant, a café or a cruise-ship dining room: greeting and seating (A table for two? This way, please), offering drinks, asking if guests are ready (or would like a few more minutes), taking the order and asking how they'd like it (mild, medium or spicy?), asking about allergies and saying Let me check with the kitchen instead of guessing, repeating the order back, recommending without pushing, saying a dish is finished with an alternative, checking back, and the bill, with slips like What you want?, It is not there, No egg, I think and taking plates while someone is still eating.",
    workshop: "Choose the best server lines, then take a table's order with the coach.",
    notes: [
      {
        heading: "Greet and seat",
        text: "- **Good evening. A table for two? This way, please.**\n- **Here are the menus. Can I get you something to drink while you decide?**\n- Not ready? **No problem. I'll give you a few more minutes.**",
      },
      {
        heading: "Taking the order",
        text: "- **Are you ready to order?** / **What would you like?**\n- **How would you like the fish curry: mild, medium or spicy?**\n- **Would you like rice or parotta with that?**\nThen **repeat it back**: **So that's one fish curry, medium, with two parottas, and one veg biryani. Anything else?** It catches mistakes before they reach the kitchen.",
      },
      {
        heading: "Allergies and food needs",
        text: "- Ask early: **Does anyone have any allergies, or is there anything you don't eat?**\n- If a guest asks *Does this have nuts?* and you're not completely sure: **Let me check with the kitchen.**\n- Write it on the order and tell the chef.\nNever guess about nuts, egg, gluten, meat or fish. Follow your restaurant's rules, and if in doubt, ask.",
      },
      {
        heading: "Recommend, check back, the bill",
        text: "- Suggest, don't push: **The prawn fry is very popular today.** / **If you like spicy food, try the pepper chicken.**\n- A dish is finished: **I'm sorry, the fish curry is finished today. Can I suggest the prawn curry instead?**\n- **Check back** two minutes after the food arrives: **How is everything?**\n- **Can I get you anything else? Some dessert?**\n- **Here's your bill. You can pay at the table, by card or UPI.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *What you want?* → **What would you like?**\n- *It is not there* → **I'm sorry, it's finished today. Can I suggest…?**\n- *No egg, I think* → **Let me check with the kitchen.**\n- Not repeating the order back\n- Taking plates while someone is still eating → wait, or ask **May I take this?**\n- Pushing the most expensive dish every time",
      },
    ],
    sheet: {
      definitions: [
        { term: "allergy", meaning: "The body reacts badly to a food: *a nut allergy*." },
        { term: "check back", meaning: "Return to the table to see if everything is fine." },
      ],
      points: ["Ask how they'd like it, and about allergies.", "Repeat the order back.", "Finished? Say sorry and suggest another dish."],
      mistakes: ["What you want?", "It is not there.", "No egg, I think."],
      tip: "Not sure what's in a dish? *Let me check with the kitchen.*",
    },
    choose: [
      { name: "ready", question: "The guests have had the menus for five minutes. Best line?", right: ["Are you ready to order, or would you like a few more minutes?", "Yes: polite and no pressure."], wrong: [["Tell, sir.", "Rough."], ["What you want?", "*What would you like?*"], ["Order now, please.", "Pushy."]] },
      { name: "nuts", question: "A guest asks if the cutlet has nuts. You're not sure. What do you say?", right: ["Let me check with the kitchen.", "Yes: never guess."], wrong: [["No, I don't think so.", "A guess can make someone ill."], ["It's fine, don't worry.", "You don't know."], ["Everyone eats it.", "Not an answer."]] },
      { name: "finished", question: "The fish curry is finished for today. Best reply?", right: ["I'm sorry, the fish curry is finished today. Can I suggest the prawn curry instead?", "Yes: sorry plus an alternative."], wrong: [["It is not there.", "No alternative."], ["Fish is over.", "Rough."], ["Order something else.", "No help."]] },
    ],
    talk: {
      task: "You're a server in a hotel restaurant. A family is ready to order. Listen, then answer: ask how they'd like the curry, deal with the allergy carefully, and repeat the order back.",
      seconds: [25, 60],
      ask: [
        "Guest: Hello! We'd like one chicken biryani, one fish curry meal and a masala dosa, please.",
        "Guest: Oh, and our son is allergic to nuts.",
      ],
      cues: [
        { label: "How they'd like it", hint: "*How would you like the fish curry: mild, medium or spicy?*" },
        { label: "The allergy", hint: "*Thank you for telling me. I'll check with the kitchen…*" },
        { label: "Repeat the order", hint: "*So that's one…, one… and one…*" },
        { label: "Drinks", hint: "*Can I get you anything to drink?*" },
      ],
      parts: [
        { label: "Asking about spice", pattern: /\b(?:mild|medium|spicy)\b/i, missing: "Ask how they'd like the curry: *mild, medium or spicy?*" },
        { label: "Checking the allergy", pattern: /\b(?:check with the kitchen|tell the chef|tell the kitchen|ask the kitchen|ask the chef)\b/i, missing: "Say you'll check with the kitchen about the nut allergy." },
        { label: "Repeating the order", pattern: /\bso,? that's\b|\bto confirm\b|\bjust to check\b/i, missing: "Repeat the order back: *So that's one chicken biryani…*" },
      ],
      checklist: ["I asked how they'd like the curry.", "I didn't guess about the nuts.", "I repeated the whole order.", "I was polite and calm."],
      model: [
        "Of course. How would you like the fish curry: mild, medium or spicy?",
        "And thank you for telling me about the nut allergy. I'll check with the kitchen which dishes are safe for your son, and I'll tell the chef before anything is cooked.",
        "So that's one chicken biryani, one fish curry meal and one masala dosa. Can I get you anything to drink?",
      ],
    },
    teach: {
      prompt: "Teach it: how do you take a restaurant order well?",
      model: "Greet the guests, give them the menus and offer drinks while they decide. When they're ready, ask what they'd like and how they'd like it, for example mild, medium or spicy. Ask early about allergies, and if you aren't sure what's in a dish, say Let me check with the kitchen instead of guessing. Repeat the order back before you leave the table. If a dish is finished, say sorry and suggest another one. Check back soon after the food arrives, and bring the bill when they ask.",
    },
    exam: {
      sort: { question: "Good server or not?", columns: ["good", "not good"], rows: [["Let me check with the kitchen.", 0], ["No egg, I think.", 1], ["So that's one biryani and two teas.", 0], ["What you want?", 1]], why: "Careful and polite." },
      tap: { question: "Tap the guess that could be dangerous.", text: "Guest: Is there egg in the cake? Server: [No, I don't think so.]", why: "*Let me check with the kitchen.*" },
      fix: { question: "Make it polite and type it: *What you want?* (start *What would*)", answers: ["What would you like?", "What would you like to order?", "What would you like, sir?", "What would you like, madam?"], why: "*What would you like?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "restaurant-service.p-ready",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to ask if guests are ready?",
      "options": [
        {
          "text": "Are you ready to order, or would you like a few more minutes?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Order now.",
          "feedback": "Pushy."
        },
        {
          "text": "Tell, sir.",
          "feedback": "Rough."
        },
        {
          "text": "What you want?",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "restaurant-service.p-how",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best question about a curry?",
      "options": [
        {
          "text": "Spicy okay?",
          "feedback": "Rough."
        },
        {
          "text": "Nothing: just bring it",
          "feedback": "Ask."
        },
        {
          "text": "Eat it spicy.",
          "feedback": "No."
        },
        {
          "text": "How would you like it: mild, medium or spicy?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "restaurant-service.p-allergy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When should you ask about allergies?",
      "options": [
        {
          "text": "after they've eaten",
          "feedback": "Too late."
        },
        {
          "text": "only if they look ill",
          "feedback": "Ask everyone."
        },
        {
          "text": "never",
          "feedback": "Ask."
        },
        {
          "text": "early, when taking the order",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "restaurant-service.p-unsure",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You don't know if a dish has egg. You say:",
      "options": [
        {
          "text": "Let me check with the kitchen.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Eat and see.",
          "feedback": "Dangerous."
        },
        {
          "text": "Probably not.",
          "feedback": "A guess."
        },
        {
          "text": "No egg, I think.",
          "feedback": "Never guess."
        }
      ]
    },
    {
      "id": "restaurant-service.p-repeat",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why repeat the order back?",
      "options": [
        {
          "text": "It catches mistakes before the kitchen starts.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To sell more.",
          "feedback": "No."
        },
        {
          "text": "It's a rule.",
          "feedback": "Not the reason."
        },
        {
          "text": "To waste time.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "restaurant-service.p-checkback",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Check back* means:",
      "options": [
        {
          "text": "go back to the kitchen",
          "feedback": "No."
        },
        {
          "text": "check the bill",
          "feedback": "No."
        },
        {
          "text": "look behind you",
          "feedback": "No."
        },
        {
          "text": "return to the table to see if everything is fine",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "restaurant-service.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the rough question.",
      "text": "Good evening. [What you want?]",
      "explanation": "*What would you like?*",
      "form": "tap"
    },
    {
      "id": "restaurant-service.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the drinks offer.",
      "text": "Here are the menus. [Can I get you something to drink?]",
      "explanation": "Offer.",
      "form": "tap"
    },
    {
      "id": "restaurant-service.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the guess.",
      "text": "Guest: Any nuts in this? Server: [No, I think.]",
      "explanation": "*Let me check with the kitchen.*",
      "form": "tap"
    },
    {
      "id": "restaurant-service.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the repeat-back.",
      "text": "[So that's one fish curry and two parottas.] Anything else?",
      "explanation": "Repeating.",
      "form": "tap"
    },
    {
      "id": "restaurant-service.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line with no alternative.",
      "text": "Guest: The fish curry, please. Server: [It is not there.]",
      "explanation": "*It's finished today. Can I suggest…?*",
      "form": "tap"
    },
    {
      "id": "restaurant-service.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the check-back.",
      "text": "[How is everything?] Can I get you anything else?",
      "explanation": "Checking back.",
      "form": "tap"
    },
    {
      "id": "restaurant-service.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good server or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "What would you like?",
          "answer": [
            0
          ]
        },
        {
          "label": "What you want?",
          "answer": [
            1
          ]
        },
        {
          "label": "Let me check with the kitchen.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Polite and careful.",
      "form": "table"
    },
    {
      "id": "restaurant-service.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which stage?",
      "columns": [
        "order",
        "food needs",
        "after"
      ],
      "rows": [
        {
          "label": "How would you like it?",
          "answer": [
            0
          ]
        },
        {
          "label": "Any allergies?",
          "answer": [
            1
          ]
        },
        {
          "label": "How is everything?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Stages.",
      "form": "table"
    },
    {
      "id": "restaurant-service.p-sort-d",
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
          "label": "repeating the order back",
          "answer": [
            0
          ]
        },
        {
          "label": "guessing about nuts",
          "answer": [
            1
          ]
        },
        {
          "label": "suggesting a dish",
          "answer": [
            0
          ]
        },
        {
          "label": "taking plates while someone eats",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "restaurant-service.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *Let me check with the ___.*",
      "fields": [
        {
          "answers": [
            "kitchen"
          ],
          "format": "text"
        }
      ],
      "explanation": "*kitchen*.",
      "form": "fix"
    },
    {
      "id": "restaurant-service.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Are you ready to order?"
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "restaurant-service.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *What you want?* (start *What would*)",
      "fields": [
        {
          "answers": [
            "What would you like?",
            "What would you like to order?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "restaurant-service.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add an alternative and type it: *It is not there.* (start *I'm sorry, the fish curry is finished*)",
      "fields": [
        {
          "answers": [
            "I'm sorry, the fish curry is finished today. Can I suggest the prawn curry?",
            "I'm sorry, the fish curry is finished today.",
            "I'm sorry, the fish curry is finished. Can I suggest the prawn curry instead?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Alternative.",
      "form": "fix"
    },
    {
      "id": "restaurant-service.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let me check with the kitchen."
      ],
      "explanation": "Safe.",
      "form": "fix"
    },
    {
      "id": "restaurant-service.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it safe and type it: *No egg, I think.* (start *Let me*)",
      "fields": [
        {
          "answers": [
            "Let me check with the kitchen.",
            "Let me check with the chef."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Never guess.",
      "form": "fix"
    },
    {
      "id": "restaurant-service.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why should a server never guess about allergies? [2]",
      "modelAnswer": "A wrong guess can make a guest seriously ill.\nSay Let me check with the kitchen instead.",
      "form": "short"
    },
    {
      "id": "restaurant-service.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you do after taking an order? [2]",
      "modelAnswer": "Repeat the whole order back to the table.\nTell the kitchen about any allergies or requests.",
      "form": "short"
    },
    {
      "id": "restaurant-service.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three habits of a good server. [3]",
      "modelAnswer": "Ask how guests would like a dish and about allergies.\nRepeat the order back before leaving the table.\nCheck back soon after the food arrives.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
