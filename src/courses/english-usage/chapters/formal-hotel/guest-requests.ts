import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 42 (Work pack: hotels and hospitality). Requests, local tips and food needs.

export const guestRequests: Topic = {
  id: "guest-requests",
  ...usageLesson("guest-requests", {
    title: "Requests, recommendations and food needs",
    summary: "Helping guests with what they ask for during a stay: everyday requests (extra towels, housekeeping, a wake-up call) with a time (I'll send them up in ten minutes), recommending places by asking first what they like and giving two clear options with how to get there, food needs (vegetarian, vegan, Jain, halal, gluten-free, allergies): listening, asking exactly what the guest avoids, writing it down and passing it to the chef, honest answers about spice, explaining local dishes simply, and replying to a guest's email before arrival, with slips like Not possible, Jain means no onion only, It's not spicy (when it is) and the same tip for every guest.",
    workshop: "Choose helpful replies to requests, then answer a guest's email before arrival.",
    notes: [
      {
        heading: "Everyday requests, with a time",
        text: "- *Could I have some extra towels?* → **Of course. I'll send them up in ten minutes.**\n- **Would you like housekeeping to make up your room now, or later?**\n- **I'll book a wake-up call for 5:30.**\n- Can't do it? Say what you can: **I'm afraid the pool closes at 8, but the gym is open until 10.**\nA time turns *we'll see* into a promise.",
      },
      {
        heading: "Recommending places",
        text: "Ask first: **What kind of food do you like?** / **Are you interested in history, shopping or the beach?**\nThen give **two** clear options, with how to get there:\n- **The old harbour is a 15-minute walk from here. It's lovely at sunset.**\n- **For seafood, try the restaurant by the jetty. An auto should cost around ₹150; agree the fare before you get in.**\nOffer to write it down or show it on a map.",
      },
      {
        heading: "Food needs: listen, ask, pass it on",
        text: "Guests may need **vegetarian**, **vegan** (no animal products), **Jain** (often no onion, garlic or root vegetables), **halal**, **gluten-free** or **allergy-safe** food. People differ, so:\n- **Thank you for telling me. Could you tell me exactly what you avoid, so I can tell the chef?**\n- Write it down, and pass it to the kitchen.\n- **I'll check with the chef and confirm with you before dinner.**\nNever promise something is safe if you haven't checked. Pass on what the kitchen says.",
      },
      {
        heading: "Explaining local food and spice",
        text: "- Be honest about spice: **This one is quite spicy. This one is mild.**\n- Explain dishes simply, with a comparison: **Appam is a soft rice pancake, a bit like a thin bread. We usually eat it with stew.**\n- **Would you like to try a little first?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Not possible* → **I'm afraid…, but…**\n- *Jain means no onion only* → ask the guest exactly what they avoid\n- *It's not spicy* (when it is) → **It's quite spicy. Would you like a milder dish?**\n- *Sure, no nuts* without checking → **Let me check with the chef.**\n- The same recommendation for every guest → ask what they like first",
      },
    ],
    sheet: {
      definitions: [
        { term: "housekeeping", meaning: "The team that cleans the rooms." },
        { term: "wake-up call", meaning: "A phone call to wake a guest at a set time." },
        { term: "dietary requirements", meaning: "What someone can and can't eat." },
      ],
      points: ["Say when: *in ten minutes*.", "Ask what they like; give two options and how to get there.", "Food needs: ask exactly, write it down, tell the chef."],
      mistakes: ["Not possible.", "Jain means no onion only.", "It's not spicy (when it is)."],
      tip: "People with the same label can avoid different things: ask.",
    },
    choose: [
      { name: "towels", question: "A guest calls: *Could I have some extra towels?* Best reply?", right: ["Of course. I'll send them up in ten minutes.", "Yes: yes, plus a time."], wrong: [["Okay.", "When?"], ["Housekeeping is busy.", "No help."], ["Come and take them.", "Not service."]] },
      { name: "jain", question: "A guest says *I eat only Jain food.* Best reply?", right: ["Thank you. Could you tell me exactly what you avoid, so I can tell the chef?", "Yes: ask, then pass it on."], wrong: [["Okay, no onion.", "There may be more: ask."], ["We don't do that.", "Check first."], ["Just eat the veg dishes.", "Not enough."]] },
      { name: "recommend", question: "A guest asks *Where should I eat tonight?* Best first step?", right: ["Ask what kind of food they like.", "Yes: then give two options."], wrong: [["Send them to the same place as everyone.", "Ask first."], ["Say *anywhere is fine*.", "No help."], ["Give them a list of twenty places.", "Two clear options."]] },
    ],
    write: {
      task: "A guest, **Mr David Fernandes**, has emailed before his stay. He arrives on **18 March** on a flight landing at **11:40 pm**, would like an **airport pickup**, says his **wife has a nut allergy**, and asks for a **quiet room**. Reply (80–130 words): confirm the pickup (₹1,200, the driver will hold a sign with his name), say you've passed the allergy to the chef, and say what you can do about the quiet room.",
      target: [80, 130],
      work: true,
      frame: [
        { label: "Thanks", hint: "*Thank you for your email, and we look forward to…*" },
        { label: "The pickup", hint: "*I've booked an airport pickup… Our driver will…*" },
        { label: "The allergy", hint: "*I've passed… to our head chef, who will…*" },
        { label: "The quiet room, and close", hint: "*I've asked for… I can't promise…, but…*" },
      ],
      parts: [
        { label: "The pickup", pattern: /\bpick ?-?up\b/i, missing: "Confirm the airport pickup." },
        { label: "The cost", pattern: /1,?200/, missing: "Give the cost of the pickup: ₹1,200." },
        { label: "The allergy and the chef", pattern: /\b(?:chef|kitchen)\b/i, missing: "Say you've passed the nut allergy to the chef." },
        { label: "The quiet room", pattern: /\bquiet\b/i, missing: "Say what you can do about the quiet room." },
      ],
      checklist: ["Thanks and the arrival date.", "Pickup: time, where the driver waits, cost.", "The allergy passed to the chef, honestly.", "The quiet room: what I can and can't promise.", "A professional close."],
      model: [
        "Dear Mr Fernandes,",
        "Thank you for your email, and we look forward to welcoming you on 18 March.",
        "I've booked an airport pickup for your flight, which lands at 11:40 pm. Our driver will wait at the arrivals exit with a sign showing your name, and the cost of ₹1,200 can be added to your bill.",
        "I've also passed the details of your wife's nut allergy to our head chef, who will speak to you both at dinner about which dishes are safe.",
        "Finally, I've asked for a quiet room away from the lift. I can't promise it yet, but we'll do our best.",
        "Kind regards,\nAnjali Menon\nGuest Relations, Harbour View",
      ],
    },
    teach: {
      prompt: "Teach it: how do you help guests with requests and food needs?",
      model: "Say yes with a time: I'll send them up in ten minutes. If you can't do something, say what you can do instead. Before recommending a place, ask what the guest likes, then give two clear options and how to get there. For food needs, thank the guest, ask exactly what they avoid, write it down and pass it to the chef, and never promise a dish is safe until you've checked. Be honest about spice, and explain local dishes simply.",
    },
    exam: {
      sort: { question: "Helpful or not?", columns: ["helpful", "not helpful"], rows: [["I'll send them up in ten minutes.", 0], ["Not possible.", 1], ["Could you tell me exactly what you avoid?", 0], ["Sure, no nuts. (without checking)", 1]], why: "A time, a question, a check." },
      tap: { question: "Tap the dishonest answer.", text: "Guest: Is the pepper chicken spicy? Server: [No, not at all.] (It's very spicy.)", why: "*It's quite spicy. Would you like a milder dish?*" },
      fix: { question: "Add a time and type it: *Okay, towels will come.* (start *Of course. I'll send*)", answers: ["Of course. I'll send them up in ten minutes.", "Of course. I'll send them up in five minutes.", "Of course. I'll send them up now.", "Of course. I'll send some up in ten minutes."], why: "Yes, plus a time." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "guest-requests.p-towels",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Could I have extra towels?* Best reply?",
      "options": [
        {
          "text": "Okay.",
          "feedback": "When?"
        },
        {
          "text": "Of course. I'll send them up in ten minutes.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Busy now.",
          "feedback": "No help."
        },
        {
          "text": "Come and take.",
          "feedback": "Not service."
        }
      ]
    },
    {
      "id": "guest-requests.p-recommend",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Before recommending a restaurant, you:",
      "options": [
        {
          "text": "give twenty names",
          "feedback": "Two options."
        },
        {
          "text": "say *anywhere*",
          "feedback": "No help."
        },
        {
          "text": "ask what kind of food they like",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "send everyone to one place",
          "feedback": "Ask first."
        }
      ]
    },
    {
      "id": "guest-requests.p-jain",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A guest needs Jain food. You:",
      "options": [
        {
          "text": "ask exactly what they avoid and tell the chef",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "serve any veg dish",
          "feedback": "Not enough."
        },
        {
          "text": "assume no onion only",
          "feedback": "Ask."
        },
        {
          "text": "say *not possible*",
          "feedback": "Check first."
        }
      ]
    },
    {
      "id": "guest-requests.p-spice",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A dish is very spicy. A guest asks. You say:",
      "options": [
        {
          "text": "It's quite spicy. Would you like a milder dish?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Everyone eats it.",
          "feedback": "Not an answer."
        },
        {
          "text": "No, not at all.",
          "feedback": "Dishonest."
        },
        {
          "text": "A little.",
          "feedback": "Not honest."
        }
      ]
    },
    {
      "id": "guest-requests.p-wake",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A *wake-up call* is:",
      "options": [
        {
          "text": "a fire drill",
          "feedback": "No."
        },
        {
          "text": "an alarm in the corridor",
          "feedback": "No."
        },
        {
          "text": "a phone call to wake a guest at a set time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "breakfast in bed",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "guest-requests.p-cant",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The pool is closed. Best reply?",
      "options": [
        {
          "text": "Not possible.",
          "feedback": "Add an option."
        },
        {
          "text": "Come tomorrow.",
          "feedback": "No help."
        },
        {
          "text": "Closed.",
          "feedback": "Rough."
        },
        {
          "text": "I'm afraid the pool closes at 8, but the gym is open until 10.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "guest-requests.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the time.",
      "text": "Of course. I'll send them up [in ten minutes].",
      "explanation": "A time.",
      "form": "tap"
    },
    {
      "id": "guest-requests.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the question you ask first.",
      "text": "[What kind of food do you like?] Then I can suggest a place.",
      "explanation": "Ask first.",
      "form": "tap"
    },
    {
      "id": "guest-requests.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that needs changing.",
      "text": "Guest: Can I swim now? Receptionist: [Not possible.]",
      "explanation": "*I'm afraid…, but…*",
      "form": "tap"
    },
    {
      "id": "guest-requests.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap how to get there.",
      "text": "The harbour is lovely at sunset, and [it's a 15-minute walk from here].",
      "explanation": "Directions.",
      "form": "tap"
    },
    {
      "id": "guest-requests.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the promise made without checking.",
      "text": "Guest: My wife has a nut allergy. Server: [Sure, no nuts anywhere.]",
      "explanation": "*Let me check with the chef.*",
      "form": "tap"
    },
    {
      "id": "guest-requests.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the simple explanation.",
      "text": "[Appam is a soft rice pancake], usually eaten with stew.",
      "explanation": "Simple.",
      "form": "tap"
    },
    {
      "id": "guest-requests.p-sort-e",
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
          "label": "I'll send them up in ten minutes.",
          "answer": [
            0
          ]
        },
        {
          "label": "Not possible.",
          "answer": [
            1
          ]
        },
        {
          "label": "What kind of food do you like?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Service.",
      "form": "table"
    },
    {
      "id": "guest-requests.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which need?",
      "columns": [
        "vegan",
        "halal",
        "gluten-free"
      ],
      "rows": [
        {
          "label": "no animal products",
          "answer": [
            0
          ]
        },
        {
          "label": "prepared according to Islamic law",
          "answer": [
            1
          ]
        },
        {
          "label": "no wheat, barley or rye",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Food needs.",
      "form": "table"
    },
    {
      "id": "guest-requests.p-sort-d",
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
          "label": "writing a food need down",
          "answer": [
            0
          ]
        },
        {
          "label": "saying *not spicy* when it is",
          "answer": [
            1
          ]
        },
        {
          "label": "passing it to the chef",
          "answer": [
            0
          ]
        },
        {
          "label": "the same tip for every guest",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "guest-requests.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: the team that cleans the rooms.",
      "fields": [
        {
          "answers": [
            "housekeeping"
          ],
          "format": "text"
        }
      ],
      "explanation": "*housekeeping*.",
      "form": "fix"
    },
    {
      "id": "guest-requests.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'll send them up in ten minutes."
      ],
      "explanation": "A time.",
      "form": "fix"
    },
    {
      "id": "guest-requests.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Add a time and type it: *Okay, towels will come.* (start *Of course. I'll send*)",
      "fields": [
        {
          "answers": [
            "Of course. I'll send them up in ten minutes.",
            "Of course. I'll send them up now.",
            "Of course. I'll send them up in five minutes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A time.",
      "form": "fix"
    },
    {
      "id": "guest-requests.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Be honest and type it: *Not spicy at all.* (it's very spicy; start *It's quite spicy*)",
      "fields": [
        {
          "answers": [
            "It's quite spicy. Would you like a milder dish?",
            "It's quite spicy.",
            "It's quite spicy. Would you like something milder?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Honest.",
      "form": "fix"
    },
    {
      "id": "guest-requests.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you tell me exactly what you avoid?"
      ],
      "explanation": "Ask.",
      "form": "fix"
    },
    {
      "id": "guest-requests.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Ask exactly and type it: (a guest needs Jain food; start *Could you tell me*)",
      "fields": [
        {
          "answers": [
            "Could you tell me exactly what you avoid?",
            "Could you tell me exactly what you avoid, so I can tell the chef?",
            "Could you tell me what you avoid?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask.",
      "form": "fix"
    },
    {
      "id": "guest-requests.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should you answer a guest's request? [2]",
      "modelAnswer": "Say yes with a clear time, like ten minutes.\nIf you can't, say what you can do instead.",
      "form": "short"
    },
    {
      "id": "guest-requests.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you recommend a place to a guest? [2]",
      "modelAnswer": "Ask first what kind of food or places they like.\nGive two options and how to get to each one.",
      "form": "short"
    },
    {
      "id": "guest-requests.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you handle a guest's food needs? [3]",
      "modelAnswer": "Thank them and ask exactly what they avoid.\nWrite it down and pass it to the chef or kitchen.\nNever promise a dish is safe until you've checked.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
