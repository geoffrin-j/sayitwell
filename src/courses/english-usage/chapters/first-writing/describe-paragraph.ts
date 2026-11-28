import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories), gap check 4. Describing a place or person in a paragraph.

export const describeParagraph: Topic = {
  id: "describe-paragraph",
  ...usageLesson("describe-paragraph", {
    title: "Describing a place or a person in a paragraph",
    summary: "Writing a short description someone can picture: a first sentence that says what or who it is and your main feeling (My favourite place is the beach at Cherai, because it's so peaceful), three or four details using the senses (what you see, hear, smell), where things are (next to, in front of, at the end of), describing words in the right place, a last sentence that comes back to the feeling, and slips like There is a beach is there, very much beautiful and a list of facts with no feeling.",
    workshop: "Choose the best first sentence, add details, then describe a place you know.",
    notes: [
      {
        heading: "First sentence: what and how you feel",
        text: "- **My favourite place is the beach at Cherai, because it's so peaceful.**\n- **My grandmother is the kindest person I know.**\nThe reader knows at once **what** you're describing and **why** it matters to you.",
      },
      {
        heading: "Details the reader can picture",
        text: "Use the senses and specific things:\n- **See**: *tall coconut trees, small fishing boats, a red lighthouse*\n- **Hear**: *the waves, children laughing, a radio playing old songs*\n- **Smell / taste**: *fried fish, salty air, fresh coffee*\nOne specific detail is worth more than three general ones: *a blue door with a brass bell* beats *a nice house*.",
      },
      {
        heading: "Where things are",
        text: "- **next to / opposite / behind / in front of**\n- **at the end of** the road, **on the left**, **in the corner**\n- *There's a small tea shop **at the end of** the beach, **next to** the lighthouse.*",
      },
      {
        heading: "End with the feeling",
        text: "Come back to your first sentence: *Whenever I feel stressed, I go there and sit by the water for an hour.* / *I hope I'm as patient as her one day.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *There is a beach is there* → **There's a beach.**\n- *very much beautiful* → **really beautiful**\n- *It is a nice place. It is good. It is beautiful.* → specific details instead\n- *a house big* → **a big house**\n- A list of facts with no feeling",
      },
    ],
    sheet: {
      definitions: [{ term: "detail", meaning: "One small, specific fact: *a red lighthouse*." }],
      points: ["First sentence: what and how you feel.", "Specific details: see, hear, smell.", "Where things are; end with the feeling."],
      mistakes: ["There is … is there", "very much beautiful", "nice, good, beautiful"],
      tip: "One specific detail beats three general words.",
    },
    choose: [
      { name: "first", question: "Best first sentence for a description?", right: ["My favourite place is the old library in our town, because it's so quiet.", "Yes: what and how you feel."], wrong: [["There is a library is there.", "Repeats *there is*."], ["Library.", "Not a sentence."], ["It is a nice, good, beautiful place.", "Vague."]] },
      { name: "detail", question: "Which detail helps the reader picture it?", right: ["a blue door with a brass bell", "Yes: specific."], wrong: [["a nice door", "Vague."], ["a good door", "Vague."], ["a door", "No detail."]] },
      { name: "end", question: "Best last sentence for a description of a grandmother?", right: ["I hope I'm as patient as her one day.", "Yes: back to the feeling."], wrong: [["That's all.", "Flat."], ["The end.", "Flat."], ["She is 78 years.", "A fact, not an ending."]] },
    ],
    write: {
      task: "Describe a place you love (60–100 words): a beach, a park, a market, a room, a temple, a café. Say what it is and how you feel about it, give three specific details (what you see, hear or smell), say where things are, and end with the feeling.",
      target: [60, 100],
      frame: [
        { label: "What and why", hint: "*My favourite place is…, because…*" },
        { label: "Details", hint: "see, hear, smell: specific things" },
        { label: "Where", hint: "*next to, at the end of, in front of*" },
        { label: "End", hint: "back to the feeling" },
      ],
      parts: [
        { label: "Favourite / love", pattern: /\b(?:favourite|love|special)\b/i, missing: "Say how you feel about it in the first sentence." },
        { label: "Where things are", pattern: /\b(?:next to|opposite|behind|in front of|at the end of|on the left|on the right|in the corner|near)\b/i, missing: "Say where something is: *next to, at the end of…*" },
      ],
      checklist: ["The first sentence says what and how I feel.", "At least three specific details.", "I said where things are.", "My last sentence comes back to the feeling.", "No *very much beautiful*."],
      model: ["My favourite place is the beach at Cherai, because it's so peaceful in the evening. Tall coconut trees lean over the sand, and small fishing boats sit in a line at the water's edge. You can hear the waves and children laughing, and the air smells of salt and fried fish. There's a tiny tea shop at the end of the beach, next to an old red lighthouse. Whenever I feel stressed, I go there and sit by the water until the sun goes down."],
    },
    teach: {
      prompt: "Teach it: how do you describe a place or a person in writing?",
      model: "Start with what or who it is and how you feel: My favourite place is the beach at Cherai, because it's so peaceful. Then give specific details the reader can picture, using the senses: what you see, hear and smell. Say where things are with next to, opposite or at the end of. End by coming back to the feeling. Avoid vague words like nice and good, and slips like very much beautiful.",
    },
    exam: {
      sort: { question: "Specific detail or vague?", columns: ["specific", "vague"], rows: [["a red lighthouse", 0], ["a nice place", 1], ["the smell of fresh coffee", 0], ["a good view", 1]], why: "Specific details." },
      tap: { question: "Tap the mistake.", text: "The park is [very much beautiful] in the morning.", why: "*really beautiful*." },
      fix: { question: "Correct it and type it: *There is a temple is there near my house.*", answers: ["There is a temple near my house.", "There's a temple near my house."], why: "One *there is*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "describe-paragraph.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should the first sentence of a description do?",
      "options": [
        {
          "text": "ask a question",
          "feedback": "Not needed."
        },
        {
          "text": "say nothing yet",
          "feedback": "Start clearly."
        },
        {
          "text": "list every fact",
          "feedback": "Too much."
        },
        {
          "text": "say what it is and how you feel about it",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "describe-paragraph.p-specific",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which detail is most specific?",
      "options": [
        {
          "text": "a good view",
          "feedback": "Vague."
        },
        {
          "text": "a nice place",
          "feedback": "Vague."
        },
        {
          "text": "a red lighthouse at the end of the beach",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a beautiful thing",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "describe-paragraph.p-senses",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which detail uses a sense other than sight?",
      "options": [
        {
          "text": "tall coconut trees",
          "feedback": "Sight."
        },
        {
          "text": "a red lighthouse",
          "feedback": "Sight."
        },
        {
          "text": "the smell of fried fish",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "small boats",
          "feedback": "Sight."
        }
      ]
    },
    {
      "id": "describe-paragraph.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which phrase says where something is?",
      "options": [
        {
          "text": "really lovely",
          "feedback": "A feeling."
        },
        {
          "text": "every evening",
          "feedback": "A time."
        },
        {
          "text": "at the end of the road",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "very old",
          "feedback": "A description."
        }
      ]
    },
    {
      "id": "describe-paragraph.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best last sentence for a description of a park?",
      "options": [
        {
          "text": "The park has a gate.",
          "feedback": "A random fact."
        },
        {
          "text": "Whenever I feel stressed, I go there and sit under the old banyan tree.",
          "correct": true,
          "feedback": "Yes: back to the feeling."
        },
        {
          "text": "The end.",
          "feedback": "Flat."
        },
        {
          "text": "That's all.",
          "feedback": "Flat."
        }
      ]
    },
    {
      "id": "describe-paragraph.p-beautiful",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "It's very much beautiful.",
          "feedback": "No *much*."
        },
        {
          "text": "It's beautiful very.",
          "feedback": "Order."
        },
        {
          "text": "It's really beautiful.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's too much beautiful.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "describe-paragraph.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague word.",
      "text": "It's a [nice] place with a red lighthouse.",
      "explanation": "Be specific.",
      "form": "tap"
    },
    {
      "id": "describe-paragraph.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "The view is [very much beautiful].",
      "explanation": "*really beautiful*.",
      "form": "tap"
    },
    {
      "id": "describe-paragraph.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the detail that uses hearing.",
      "text": "Tall trees, [the sound of the waves], and small boats.",
      "explanation": "Hearing.",
      "form": "tap"
    },
    {
      "id": "describe-paragraph.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "There is a temple [is there] near my house.",
      "explanation": "One *there is*.",
      "form": "tap"
    },
    {
      "id": "describe-paragraph.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that says where.",
      "text": "There's a tea shop [next to the lighthouse].",
      "explanation": "Where.",
      "form": "tap"
    },
    {
      "id": "describe-paragraph.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "We live in [a house big] near the river.",
      "explanation": "*a big house*.",
      "form": "tap"
    },
    {
      "id": "describe-paragraph.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Specific or vague?",
      "columns": [
        "specific",
        "vague"
      ],
      "rows": [
        {
          "label": "a blue door with a brass bell",
          "answer": [
            0
          ]
        },
        {
          "label": "a nice house",
          "answer": [
            1
          ]
        },
        {
          "label": "the smell of fresh coffee",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Specific details.",
      "form": "table"
    },
    {
      "id": "describe-paragraph.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which sense?",
      "columns": [
        "sight",
        "hearing",
        "smell"
      ],
      "rows": [
        {
          "label": "a red lighthouse",
          "answer": [
            0
          ]
        },
        {
          "label": "children laughing",
          "answer": [
            1
          ]
        },
        {
          "label": "salty air",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Senses.",
      "form": "table"
    },
    {
      "id": "describe-paragraph.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which part of the description?",
      "columns": [
        "first sentence",
        "detail",
        "ending"
      ],
      "rows": [
        {
          "label": "My favourite place is the old library, because it's so quiet.",
          "answer": [
            0
          ]
        },
        {
          "label": "Wooden shelves reach up to the ceiling.",
          "answer": [
            1
          ]
        },
        {
          "label": "I hope it never closes.",
          "answer": [
            2
          ]
        },
        {
          "label": "The room smells of old paper.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "describe-paragraph.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *The park is very much beautiful.*",
      "fields": [
        {
          "answers": [
            "The park is really beautiful.",
            "The park is very beautiful."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *much*.",
      "form": "fix"
    },
    {
      "id": "describe-paragraph.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "My favourite place is the old library."
      ],
      "explanation": "First sentence.",
      "form": "fix"
    },
    {
      "id": "describe-paragraph.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *There is a temple is there near my house.*",
      "fields": [
        {
          "answers": [
            "There is a temple near my house.",
            "There's a temple near my house."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One *there is*.",
      "form": "fix"
    },
    {
      "id": "describe-paragraph.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We stayed in a house big near the river.*",
      "fields": [
        {
          "answers": [
            "We stayed in a big house near the river."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a big house*.",
      "form": "fix"
    },
    {
      "id": "describe-paragraph.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "There's a small tea shop next to the lighthouse."
      ],
      "explanation": "Where things are.",
      "form": "fix"
    },
    {
      "id": "describe-paragraph.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it specific and type it: *It's a nice café.* (use *small* and *by the river*)",
      "fields": [
        {
          "answers": [
            "It's a small café by the river.",
            "It is a small café by the river."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific.",
      "form": "fix"
    },
    {
      "id": "describe-paragraph.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What does a good first sentence of a description say? [2]",
      "modelAnswer": "What or who you're describing.\nHow you feel about it, and why.",
      "form": "short"
    },
    {
      "id": "describe-paragraph.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two specific details for a beach. [2]",
      "modelAnswer": "Small fishing boats lined up on the sand.\nThe smell of salt and fried fish.",
      "form": "short"
    },
    {
      "id": "describe-paragraph.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three tips for a good description. [3]",
      "modelAnswer": "Use specific details, not nice or good.\nUse the senses: see, hear, smell.\nSay where things are, and end with the feeling.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
