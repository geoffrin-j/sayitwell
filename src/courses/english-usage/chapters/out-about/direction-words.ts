import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases). Asking for and giving directions; buses and autos.

export const directionWords: Topic = {
  id: "direction-words",
  ...usageLesson("direction-words", {
    title: "Directions: How do I get to the station?",
    summary: "Five phrases for finding your way: Excuse me, how do I get to…?, Go straight on, Turn left / right, It's next to / opposite… and Which bus goes to…?; asking an auto driver (Could you take me to…? Could you stop here, please?); and slips like Where is the way to the station?, Which bus to go Kochi?, take left and Stop here only.",
    notes: [
      {
        heading: "Five key phrases",
        text: "1. **Excuse me, how do I get to** the station?\n2. **Go straight on** (for two minutes).\n3. **Turn left / right** at the signal.\n4. It's **next to** the bank / **opposite** the temple.\n5. **Which bus goes to** Kakkanad?",
      },
      {
        heading: "Asking the way",
        tone: "example",
        text: "**Anu:** Excuse me, how do I get to the post office?\n**Man:** Go straight on, then turn right at the signal. It's opposite the bus stand.\n**Anu:** Is it far?\n**Man:** No, about five minutes on foot.\n**Anu:** Thanks a lot!",
      },
      {
        heading: "Place words",
        text: "- **next to** = beside\n- **opposite** = on the other side, facing it\n- **between** the bank **and** the school\n- **on the corner**\n- **at the end of** the road\n- **near** = close to (*near the station*, not *near to the station*)",
      },
      {
        heading: "In an auto or taxi",
        tone: "tip",
        text: "- **Could you take me to** the railway station, please?\n- **How much will it be?**\n- **Could you stop here, please?** (not *Stop here only*; see Unit 14)\n- **Turn left at the next signal.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Where is the way to the station?* → **How do I get to the station?**\n- *Which bus to go Kochi?* → **Which bus goes to Kochi?**\n- *Go straight and take left.* → **Go straight on and turn left.** / **take a left** / **take the next left**\n- *Stop here only.* → **Could you stop here, please?**",
      },
    ],
    sheet: {
      definitions: [
        { term: "How do I get to…?", meaning: "Ask the way." },
        { term: "Go straight on / Turn left", meaning: "Give directions." },
        { term: "next to / opposite", meaning: "Beside / on the other side, facing it." },
        { term: "Which bus goes to…?", meaning: "Ask about buses." },
      ],
      points: ["Excuse me first.", "turn left, or take the next left.", "Could you stop here, please?"],
      mistakes: ["Where is the way to…?", "Which bus to go…?", "take left (no a)", "Stop here only"],
      tip: "Ask the way in English once this week, even if you know it.",
    },
    choose: [
      { name: "get", question: "You're lost. Best question?", right: ["Excuse me, how do I get to the bus stand?", "Yes."], wrong: [["Where is the way to bus stand?", "Not natural."], ["Bus stand which way going?", "Not natural."], ["How to go bus stand?", "Not a full question."]] },
      { name: "opposite", question: "The temple is on one side of the road; the bank is right across from it. The bank is ___ the temple.", right: ["opposite", "Yes."], wrong: [["next to", "That means beside."], ["between", "That needs two places."], ["near to", "Just *near*, and it doesn't say *across*."]] },
      { name: "bus", question: "Which is correct?", right: ["Which bus goes to Vyttila?", "Yes."], wrong: [["Which bus to go Vyttila?", "Needs *goes to*."], ["Which bus is going Vyttila?", "Needs *to*."], ["Vyttila which bus?", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Start every question with Excuse me.",
      lines: ["Excuse me, how do I get to the station?", "Go straight on, then turn left.", "It's opposite the temple.", "Which bus goes to Kakkanad?", "Could you stop here, please?"],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["How do I get to the station?"], why: "*How do I get to…?*" },
      { name: "ord2", question: "Put the words in order.", answers: ["Turn right at the signal."], why: "*Turn right at…*" },
    ],
    message: {
      prompt: "Directions sent to a guest. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("From the metro station, go straight on for five minutes.", "Correct.", true),
        err(1, "Then take left at the big signal.", "**turn left** / **take a left**."),
        err(2, "Our building is near to the petrol pump.", "**near the petrol pump**."),
        err(3, "It's opposite to the blue church.", "**opposite the blue church** (no *to*)."),
        ok("Our flat is on the second floor.", "Correct."),
        err(4, "If you take an auto, tell him stop here only, at the gate.", "**ask him to stop at the gate**."),
      ],
      ideas: ["take left → turn left", "near to → near", "opposite to → opposite", "stop here only → stop at the gate"],
    },
    fixes: [
      { name: "fix1", question: "Correct the question and type it: *Which bus to go Thrissur?*", answers: ["Which bus goes to Thrissur?"], why: "*Which bus goes to…?*" },
      { name: "fix2", question: "Make it polite and type it: *Stop here only.* (to an auto driver)", answers: ["Could you stop here, please?", "Could you stop here?", "Please stop here.", "Can you stop here, please?", "Could you please stop here?"], why: "*Could you stop here, please?*" },
    ],
    listen: {
      title: "Asking the way",
      intro: "Play the conversation. Listen for how Arun asks and what the woman tells him.",
      rate: 0.88,
      lines: [
        "Arun: Excuse me, how do I get to the post office?",
        "Woman: Go straight on to the traffic lights, then turn left.",
        "Arun: Turn left at the lights?",
        "Woman: Yes. It's next to the bank, opposite the bus stand.",
        "Arun: Is it far?",
        "Woman: No, about five minutes on foot.",
        "Arun: Thank you so much!",
      ],
    },
    teach: {
      prompt: "Teach it: how do you ask for and give directions in English?",
      model: "Start with Excuse me, then ask How do I get to the station? Give directions with Go straight on and Turn left or Turn right at the signal. Say where a place is with next to, opposite, between and near (no to after near or opposite). For buses, ask Which bus goes to Kochi? In an auto, say Could you take me to the station? and Could you stop here, please?",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["Correct", "Wrong"], rows: [["It's opposite the bank.", 0], ["It's opposite to the bank.", 1], ["It's near the station.", 0], ["It's near to the station.", 1]], why: "No *to* after opposite or near." },
      tap: { question: "Tap the wrong word.", text: "Go straight and [take] left at the school.", why: "*turn left* (or *take a left*)." },
      fix: { question: "Correct the question and type it: *Where is the way to the hospital?*", answers: ["How do I get to the hospital?", "Excuse me, how do I get to the hospital?", "Which way is the hospital?", "Where is the hospital?"], why: "*How do I get to…?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "direction-words.p-excuse",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to start asking a stranger?",
      "options": [
        {
          "text": "Oi, …",
          "feedback": "Rude."
        },
        {
          "text": "Listen, …",
          "feedback": "Too blunt."
        },
        {
          "text": "Excuse me, …",
          "correct": true,
          "feedback": "Yes: polite."
        },
        {
          "text": "Hey you, …",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "direction-words.p-straight",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Go straight on* means:",
      "options": [
        {
          "text": "Turn left.",
          "feedback": "No."
        },
        {
          "text": "Keep going in the same direction.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Turn round.",
          "feedback": "No."
        },
        {
          "text": "Stop here.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "direction-words.p-next",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The bakery is right beside the bank. It's ___ the bank.",
      "options": [
        {
          "text": "near to",
          "feedback": "Just *near*."
        },
        {
          "text": "between",
          "feedback": "Needs two places."
        },
        {
          "text": "opposite",
          "feedback": "That's across the road."
        },
        {
          "text": "next to",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "direction-words.p-between",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The pharmacy is with the school on one side and the bank on the other. It's ___ the school and the bank.",
      "options": [
        {
          "text": "opposite",
          "feedback": "Across the road."
        },
        {
          "text": "in between of",
          "feedback": "Not correct."
        },
        {
          "text": "next",
          "feedback": "*next to* one place."
        },
        {
          "text": "between",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "direction-words.p-auto",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "To an auto driver. Most polite?",
      "options": [
        {
          "text": "Railway station go.",
          "feedback": "Too blunt."
        },
        {
          "text": "Could you take me to the railway station, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Take railway station.",
          "feedback": "Not natural."
        },
        {
          "text": "You go to railway station.",
          "feedback": "An order."
        }
      ]
    },
    {
      "id": "direction-words.p-left",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Turn to left at the signal.",
          "feedback": "No *to*."
        },
        {
          "text": "Take left at the signal.",
          "feedback": "*turn left* / *take a left*."
        },
        {
          "text": "Left turn at the signal.",
          "feedback": "Not natural."
        },
        {
          "text": "Turn left at the signal.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "direction-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "It's near [to] the hospital.",
      "explanation": "*near the hospital*.",
      "form": "tap"
    },
    {
      "id": "direction-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "The shop is opposite [to] the park.",
      "explanation": "*opposite the park*.",
      "form": "tap"
    },
    {
      "id": "direction-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to change.",
      "text": "Which bus [to] go Aluva?",
      "explanation": "*Which bus goes to Aluva?*",
      "form": "tap"
    },
    {
      "id": "direction-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "Stop here [only], please.",
      "explanation": "*Could you stop here, please?*",
      "form": "tap"
    },
    {
      "id": "direction-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Go straight on and turn [to] right at the temple.",
      "explanation": "*turn right*.",
      "form": "tap"
    },
    {
      "id": "direction-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit: it's across the road.",
      "text": "The ATM is [next] to the bank, on the other side of the road.",
      "explanation": "*opposite* the bank.",
      "form": "tap"
    },
    {
      "id": "direction-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Asking or telling the way?",
      "columns": [
        "asking",
        "telling"
      ],
      "rows": [
        {
          "label": "How do I get to the station?",
          "answer": [
            0
          ]
        },
        {
          "label": "Go straight on.",
          "answer": [
            1
          ]
        },
        {
          "label": "Turn left at the signal.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Questions ask; instructions tell.",
      "form": "table"
    },
    {
      "id": "direction-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "near the station",
          "answer": [
            0
          ]
        },
        {
          "label": "near to the station",
          "answer": [
            1
          ]
        },
        {
          "label": "opposite the temple",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "No to after near or opposite.",
      "form": "table"
    },
    {
      "id": "direction-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which place word?",
      "columns": [
        "next to",
        "opposite",
        "between"
      ],
      "rows": [
        {
          "label": "beside it",
          "answer": [
            0
          ]
        },
        {
          "label": "across the road, facing it",
          "answer": [
            1
          ]
        },
        {
          "label": "with one place on each side",
          "answer": [
            2
          ]
        },
        {
          "label": "right beside the door",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Place words.",
      "form": "table"
    },
    {
      "id": "direction-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *It's near to the school.*",
      "fields": [
        {
          "answers": [
            "It's near the school.",
            "It is near the school."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*near* (no *to*).",
      "form": "fix"
    },
    {
      "id": "direction-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It's next to the bank."
      ],
      "explanation": "*next to* = beside.",
      "form": "fix"
    },
    {
      "id": "direction-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the question and type it: *Which bus to go Kakkanad?*",
      "fields": [
        {
          "answers": [
            "Which bus goes to Kakkanad?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*goes to*.",
      "form": "fix"
    },
    {
      "id": "direction-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The bank is opposite to the church.*",
      "fields": [
        {
          "answers": [
            "The bank is opposite the church."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *to*.",
      "form": "fix"
    },
    {
      "id": "direction-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Excuse me, which bus goes to Kochi?"
      ],
      "explanation": "*Which bus goes to…?*",
      "form": "fix"
    },
    {
      "id": "direction-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it polite and type it: *Stop here only.*",
      "fields": [
        {
          "answers": [
            "Could you stop here, please?",
            "Could you stop here?",
            "Please stop here.",
            "Can you stop here, please?",
            "Could you please stop here?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could you stop here, please?*",
      "form": "fix"
    },
    {
      "id": "direction-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give a question to ask the way and an answer that gives directions. [2]",
      "modelAnswer": "Excuse me, how do I get to the station?\nGo straight on, then turn left at the signal.",
      "form": "short"
    },
    {
      "id": "direction-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between *next to* and *opposite*? [2]",
      "modelAnswer": "Next to means beside, on the same side.\nOpposite means on the other side, facing it.",
      "form": "short"
    },
    {
      "id": "direction-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write directions from a bus stop to a shop in three steps. [3]",
      "modelAnswer": "Go straight on for two minutes.\nTurn right at the signal.\nThe shop is opposite the temple, next to the bank.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
