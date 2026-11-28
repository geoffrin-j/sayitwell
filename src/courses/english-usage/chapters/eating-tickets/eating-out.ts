import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 3. Eating out: ordering at a café or restaurant.

export const eatingOut: Topic = {
  id: "eating-out",
  ...usageLesson("eating-out", {
    title: "Eating out: Could I have…? Can I get it packed?",
    summary: "Ordering at a café, a hotel or a restaurant: getting a table (A table for three, please), ordering (Could I have a masala dosa and a coffee, please? I'll have the same), asking about food (Is it spicy? Is this veg? What do you recommend?), changing an order (Could I have it without onion?), takeaway (Can I get it packed? / Takeaway, please), asking for the bill and paying, and slips like Give one tea, One plate meals, Parcel it and Bill please.",
    notes: [
      {
        heading: "Getting a table and ordering",
        text: "- **A table for three, please.**\n- **Could I have** a masala dosa and a coffee, **please**?\n- **I'll have** the fish curry meal.\n- **I'll have the same.** (as the person before you)\n- **Could we have some water, please?**",
      },
      {
        heading: "Asking about the food",
        text: "- **Is it spicy?** / **Could you make it less spicy?**\n- **Is this vegetarian?** / **Does it have egg in it?**\n- **What do you recommend?**\n- **Could I have it without onion?**\n- **How long will it take?**",
      },
      {
        heading: "Takeaway, the bill, paying",
        text: "- **Can I get it packed, please?** / **Takeaway, please.** / **To take away, please.**\n- **Could we have the bill, please?** (British) / **the check** (American)\n- **Can I pay by card / UPI?**\n- **Keep the change.** (when you don't want the coins back)",
      },
      {
        heading: "If something's wrong",
        text: "Calm and polite works best:\n- **Excuse me, I ordered the veg biryani, but this is chicken.**\n- **Sorry, this is a bit cold. Could you heat it up, please?**\n- **I think there's a mistake in the bill.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Give one tea* → **Could I have a tea, please?**\n- *One plate meals* → **One meal, please.** / **A thali, please.**\n- *Parcel it* → **Can I get it packed, please?**\n- *Bill please* (alone) → **Could we have the bill, please?**\n- *Less spicy, ok?* → **Could you make it less spicy, please?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "takeaway", meaning: "Food you take home: *Can I get it packed? / Takeaway, please.*" },
        { term: "recommend", meaning: "Suggest something good: *What do you recommend?*" },
      ],
      points: ["Could I have…, please? / I'll have…", "Is it spicy? Is this vegetarian? What do you recommend?", "Can I get it packed? Could we have the bill, please?"],
      mistakes: ["Give one tea", "Parcel it", "Bill please"],
      tip: "*Could I have…, please?* works everywhere.",
    },
    choose: [
      { name: "order", question: "Most polite way to order?", right: ["Could I have a coffee, please?", "Yes."], wrong: [["Give one coffee.", "Too direct."], ["One coffee bring.", "No."], ["Coffee me.", "No."]] },
      { name: "packed", question: "You want to take your food home. What do you say?", right: ["Can I get it packed, please?", "Yes."], wrong: [["Parcel it.", "Too direct."], ["Make it parcel.", "No."], ["Pack and give.", "No."]] },
      { name: "wrong", question: "You ordered veg biryani, but got chicken. Best line?", right: ["Excuse me, I ordered the veg biryani, but this is chicken.", "Yes: calm and clear."], wrong: [["What is this nonsense?", "Rude."], ["Take it.", "Unclear."], ["eat it and say nothing", "You can ask politely."]] },
    ],
    fixes: [
      { name: "tea", question: "Make it polite and type it: *Give one tea.*", answers: ["Could I have a tea, please?", "Could I have one tea, please?", "Can I have a tea, please?", "Could I have a cup of tea, please?"], why: "*Could I have…, please?*" },
      { name: "bill", question: "Make it polite and type it: *Bill please.*", answers: ["Could we have the bill, please?", "Could I have the bill, please?", "Can we have the bill, please?", "Can I have the bill, please?"], why: "*Could we have the bill, please?*" },
    ],
    teach: {
      prompt: "Teach it: how do you order food politely?",
      model: "Ask for a table: A table for three, please. Order with Could I have…, please? or I'll have…, and say I'll have the same if you want what someone else ordered. Ask Is it spicy? Is this vegetarian? or What do you recommend? To take food home, say Can I get it packed, please? At the end, say Could we have the bill, please? and ask if you can pay by card or UPI. Don't say Give one tea or Parcel it.",
    },
    exam: {
      sort: { question: "Polite or too direct?", columns: ["polite", "too direct"], rows: [["Could I have a dosa, please?", 0], ["Give one dosa.", 1], ["Can I get it packed, please?", 0], ["Parcel it.", 1]], why: "Could I have…, please?" },
      tap: { question: "Tap the part to make polite.", text: "Waiter, [bring water].", why: "*Could we have some water, please?*" },
      fix: { question: "Type the missing word: *What do you ___?* (asking the waiter to suggest a dish)", answers: ["recommend"], why: "*recommend*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "eating-out.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Polite way to order?",
      "options": [
        {
          "text": "Could I have a coffee, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "One coffee me.",
          "feedback": "No."
        },
        {
          "text": "Coffee bring.",
          "feedback": "No."
        },
        {
          "text": "Give one coffee.",
          "feedback": "Too direct."
        }
      ]
    },
    {
      "id": "eating-out.p-same",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your friend ordered fish curry. You want the same. Say:",
      "options": [
        {
          "text": "Give same.",
          "feedback": "Too direct."
        },
        {
          "text": "Me also fish.",
          "feedback": "No."
        },
        {
          "text": "Same to same.",
          "feedback": "No."
        },
        {
          "text": "I'll have the same, please.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "eating-out.p-spicy",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You can't eat very hot food. Ask:",
      "options": [
        {
          "text": "Less spicy, ok?",
          "feedback": "Too short."
        },
        {
          "text": "No chilli put.",
          "feedback": "No."
        },
        {
          "text": "Could you make it less spicy, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Spicy don't.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "eating-out.p-packed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You want to take it home. Say:",
      "options": [
        {
          "text": "Make parcel.",
          "feedback": "No."
        },
        {
          "text": "Can I get it packed, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Parcel it.",
          "feedback": "Too direct."
        },
        {
          "text": "Pack and give.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "eating-out.p-bill",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "At the end of the meal:",
      "options": [
        {
          "text": "How much we eat?",
          "feedback": "No."
        },
        {
          "text": "Give bill.",
          "feedback": "Too direct."
        },
        {
          "text": "Bill please.",
          "feedback": "A bit short."
        },
        {
          "text": "Could we have the bill, please?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "eating-out.p-recommend",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You don't know what to order. Ask the waiter:",
      "options": [
        {
          "text": "What is good, tell.",
          "feedback": "No."
        },
        {
          "text": "Which is best item?",
          "feedback": "Less natural."
        },
        {
          "text": "What do you recommend?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Recommend me.",
          "feedback": "Too direct."
        }
      ]
    },
    {
      "id": "eating-out.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the direct order.",
      "text": "Waiter: *What would you like?* Me: [Give one tea.]",
      "explanation": "*Could I have a tea, please?*",
      "form": "tap"
    },
    {
      "id": "eating-out.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the direct request.",
      "text": "This is delicious. [Parcel the rest.]",
      "explanation": "*Could I get the rest packed?*",
      "form": "tap"
    },
    {
      "id": "eating-out.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the part to make polite.",
      "text": "Excuse me, [bring water].",
      "explanation": "*Could we have some water, please?*",
      "form": "tap"
    },
    {
      "id": "eating-out.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the question about the food.",
      "text": "[Is this vegetarian?] It looks like it has egg.",
      "explanation": "Asking about food.",
      "form": "tap"
    },
    {
      "id": "eating-out.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the calm complaint.",
      "text": "[Excuse me, I ordered the veg biryani, but this is chicken.]",
      "explanation": "Calm and clear.",
      "form": "tap"
    },
    {
      "id": "eating-out.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unnatural order.",
      "text": "[One plate meals], please.",
      "explanation": "*One meal / a thali, please*.",
      "form": "tap"
    },
    {
      "id": "eating-out.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Polite or too direct?",
      "columns": [
        "polite",
        "too direct"
      ],
      "rows": [
        {
          "label": "Could I have a dosa, please?",
          "answer": [
            0
          ]
        },
        {
          "label": "Give one dosa.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll have the fish curry.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Ordering.",
      "form": "table"
    },
    {
      "id": "eating-out.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Ordering, asking about food, or paying?",
      "columns": [
        "ordering",
        "asking",
        "paying"
      ],
      "rows": [
        {
          "label": "I'll have the thali.",
          "answer": [
            0
          ]
        },
        {
          "label": "Is it spicy?",
          "answer": [
            1
          ]
        },
        {
          "label": "Can I pay by UPI?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Restaurant phrases.",
      "form": "table"
    },
    {
      "id": "eating-out.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "Can I get it packed?",
          "answer": [
            0
          ]
        },
        {
          "label": "Parcel it.",
          "answer": [
            1
          ]
        },
        {
          "label": "Keep the change.",
          "answer": [
            0
          ]
        },
        {
          "label": "Bill bring.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Restaurant phrases.",
      "form": "table"
    },
    {
      "id": "eating-out.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *What do you ___?* (asking the waiter to suggest)",
      "fields": [
        {
          "answers": [
            "recommend"
          ],
          "format": "text"
        }
      ],
      "explanation": "*recommend*.",
      "form": "fix"
    },
    {
      "id": "eating-out.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could I have a coffee, please?"
      ],
      "explanation": "Ordering.",
      "form": "fix"
    },
    {
      "id": "eating-out.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Give one tea.*",
      "fields": [
        {
          "answers": [
            "Could I have a tea, please?",
            "Could I have one tea, please?",
            "Can I have a tea, please?",
            "Could I have a cup of tea, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could I have…, please?*",
      "form": "fix"
    },
    {
      "id": "eating-out.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Bill please.*",
      "fields": [
        {
          "answers": [
            "Could we have the bill, please?",
            "Could I have the bill, please?",
            "Can we have the bill, please?",
            "Can I have the bill, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could we have the bill, please?*",
      "form": "fix"
    },
    {
      "id": "eating-out.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you make it less spicy, please?"
      ],
      "explanation": "Asking for a change.",
      "form": "fix"
    },
    {
      "id": "eating-out.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it polite and type it: *Parcel it.*",
      "fields": [
        {
          "answers": [
            "Can I get it packed, please?",
            "Could I get it packed, please?",
            "Could you pack it, please?",
            "Can you pack it, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Can I get it packed?*",
      "form": "fix"
    },
    {
      "id": "eating-out.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two polite ways to order food. [2]",
      "modelAnswer": "Could I have a masala dosa, please?\nI'll have the fish curry meal.",
      "form": "short"
    },
    {
      "id": "eating-out.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two questions to ask about the food. [2]",
      "modelAnswer": "Is it spicy? or Is this vegetarian?\nWhat do you recommend?",
      "form": "short"
    },
    {
      "id": "eating-out.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What do you say to get a table, take food home and pay? [3]",
      "modelAnswer": "A table for three, please.\nCan I get it packed, please?\nCould we have the bill, please? Can I pay by UPI?",
      "form": "short"
    },
  ],
  // practice-bank:end
};
