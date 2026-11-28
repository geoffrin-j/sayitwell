import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). A clear paragraph: topic sentence, support, closing line.

export const paragraphs: Topic = {
  id: "paragraphs",
  ...usageLesson("paragraphs", {
    title: "A clear paragraph: one idea, well supported",
    summary: "Writing a paragraph readers can follow: one main idea, said in the first sentence (the topic sentence); two or three sentences that support it with reasons, details or an example; and a closing line that rounds it off; keeping to one idea per paragraph; and writing your own paragraph with a plan frame and the free writing checker.",
    workshop: "Read the model paragraph, answer a few questions, then write your own.",
    notes: [
      {
        heading: "One paragraph, one idea",
        text: "A paragraph is a group of sentences about **one** idea. When the idea changes, start a new paragraph. Readers rely on this: they read the first sentence to know what the paragraph is about (that's how skimming works; see Unit 11).",
      },
      {
        heading: "The three parts",
        text: "1. **Topic sentence:** the main idea, first. *I take the metro to work for three reasons.*\n2. **Support:** two or three sentences with reasons, details or an example. *It's fast… It's cheaper… I can read on the way…*\n3. **Closing line:** rounds it off, often by returning to the idea. *For me, it's the easiest way to start the day.*",
      },
      {
        heading: "Making support specific",
        tone: "tip",
        text: "Vague support doesn't convince anyone:\n- *The metro is good and nice.* → **The metro takes 25 minutes; the bus takes over an hour.**\nNumbers, names, places and a short example make a paragraph believable (and the checker will point out *nice* and *good* used more than once).",
      },
      {
        heading: "Common problems",
        tone: "mistake",
        text: "- No topic sentence: the reader has to guess the point.\n- Two ideas in one paragraph: split it.\n- A list of short sentences with no link: join some with *because*, *so*, *also* (Unit 8).\n- A closing line that starts a new topic: keep it on the same idea.",
      },
    ],
    sheet: {
      definitions: [
        { term: "topic sentence", meaning: "The main idea, first." },
        { term: "support", meaning: "Reasons, details, an example." },
        { term: "closing line", meaning: "Rounds off the same idea." },
      ],
      points: ["One paragraph, one idea.", "Topic sentence first.", "Specific support: numbers, names, an example."],
      mistakes: ["no topic sentence", "two ideas in one paragraph", "vague support"],
      tip: "Plan three things: the idea, two pieces of support, the closing line.",
    },
    read: {
      label: "Model paragraph",
      title: "Why I take the metro to work",
      intro: "Read this paragraph. Find the topic sentence, the support and the closing line.",
      text: "I take the metro to work for three reasons. First, it's fast: the journey from Aluva to Kaloor takes 25 minutes, while the bus can take over an hour in traffic. Second, it's cheaper than taking my scooter once I count fuel and parking. Also, I can read or plan my day on the way instead of watching the road. For me, the metro is the easiest way to start a working day.",
    },
    choose: [
      { name: "topic", question: "Which is the topic sentence?", right: ["I take the metro to work for three reasons.", "Yes: the main idea, first."], wrong: [["Second, it's cheaper than taking my scooter.", "Support."], ["The journey takes 25 minutes.", "A detail."], ["For me, the metro is the easiest way to start a working day.", "The closing line."]] },
      { name: "support", question: "Which sentence makes the support specific?", right: ["The journey takes 25 minutes, while the bus can take over an hour.", "Yes: numbers make it believable."], wrong: [["The metro is good.", "Vague."], ["I like it.", "Vague."], ["It's nice.", "Vague."]] },
      { name: "split", question: "A paragraph about the metro suddenly talks about your favourite food. What should you do?", right: ["Start a new paragraph for the new idea.", "Yes: one paragraph, one idea."], wrong: [["Keep it; more ideas are better.", "Readers lose the point."], ["Add it to the topic sentence.", "No."], ["Delete the topic sentence.", "No."]] },
    ],
    write: {
      task: "Write one paragraph (60–100 words) about **one** of these: why you like your town, a good habit you have, or your favourite festival. Start with a topic sentence, give two or three specific details, and end with a closing line.",
      target: [60, 100],
      frame: [
        { label: "Topic sentence", hint: "the main idea: *I love Onam because…*" },
        { label: "Support 1", hint: "a reason or detail, with a number, name or place" },
        { label: "Support 2", hint: "another reason, or a short example" },
        { label: "Closing line", hint: "back to the idea: *For me, …*" },
      ],
      checklist: ["The first sentence says the main idea.", "At least two sentences give specific support (a number, name, place or example).", "Everything is about one idea.", "The last sentence rounds it off without starting a new topic."],
      model: ["I love Onam because it brings my whole family together. My uncles travel from Chennai and Bengaluru, and for three days our house is full. On the main day, my mother and aunts cook a sadya with more than twenty dishes, and the children make a pookalam at the door. In the evening, we play cards and tell old stories until late. For me, Onam is less about the food and more about being together."],
    },
    teach: {
      prompt: "Teach it: how do you write a clear paragraph?",
      model: "Keep to one idea. Start with a topic sentence that says the main idea, then give two or three sentences of specific support: reasons, details, numbers, names or a short example. End with a closing line that rounds off the same idea, often by returning to it. If the idea changes, start a new paragraph. Vague support like good and nice doesn't convince anyone, so be specific.",
    },
    exam: {
      sort: { question: "Which part of a paragraph?", columns: ["topic sentence", "support", "closing line"], rows: [["My village is a great place to grow up.", 0], ["There are fields and a river close to every house.", 1], ["For me, there's nowhere better.", 2], ["Everyone knows their neighbours.", 1]], why: "Main idea, support, rounding off." },
      tap: { question: "Tap the sentence that starts a new idea and should go in a new paragraph.", text: "Cycling keeps me fit. I ride 10 km a day. [My sister is getting married next month.] Cycling also saves money.", why: "A different idea." },
      fix: { question: "Type the name of the sentence that gives the main idea of a paragraph: the ___ sentence.", answers: ["topic"], why: "*topic sentence*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "paragraphs.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A paragraph should be about:",
      "options": [
        {
          "text": "one main idea",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "anything you think of",
          "feedback": "One idea."
        },
        {
          "text": "exactly five sentences",
          "feedback": "No fixed number."
        },
        {
          "text": "as many ideas as possible",
          "feedback": "One idea per paragraph."
        }
      ]
    },
    {
      "id": "paragraphs.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where does the topic sentence usually go?",
      "options": [
        {
          "text": "last",
          "feedback": "That's the closing line."
        },
        {
          "text": "in the middle",
          "feedback": "Usually first."
        },
        {
          "text": "first",
          "correct": true,
          "feedback": "Yes: readers know the point at once."
        },
        {
          "text": "anywhere",
          "feedback": "Usually first."
        }
      ]
    },
    {
      "id": "paragraphs.p-topic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the best topic sentence for a paragraph about your college canteen?",
      "options": [
        {
          "text": "I went there yesterday.",
          "feedback": "A detail, not the main idea."
        },
        {
          "text": "Canteens exist in many places.",
          "feedback": "Too general."
        },
        {
          "text": "Our college canteen is the best place to relax between classes.",
          "correct": true,
          "feedback": "Yes: it states the main idea."
        },
        {
          "text": "It has tea.",
          "feedback": "A detail."
        }
      ]
    },
    {
      "id": "paragraphs.p-specific",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which support is the most specific?",
      "options": [
        {
          "text": "It is very nice.",
          "feedback": "Vague."
        },
        {
          "text": "Everything there is fine.",
          "feedback": "Vague."
        },
        {
          "text": "The food is good.",
          "feedback": "Vague."
        },
        {
          "text": "A plate of meals costs only ₹40, and the queue moves fast.",
          "correct": true,
          "feedback": "Yes: numbers and a detail."
        }
      ]
    },
    {
      "id": "paragraphs.p-closing",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which closing line fits a paragraph about the canteen?",
      "options": [
        {
          "text": "Also, the library is quiet.",
          "feedback": "A new topic."
        },
        {
          "text": "Tea costs ₹10.",
          "feedback": "Support, not a close."
        },
        {
          "text": "The bus leaves at five.",
          "feedback": "A new topic."
        },
        {
          "text": "For most of us, it's the heart of college life.",
          "correct": true,
          "feedback": "Yes: it returns to the idea."
        }
      ]
    },
    {
      "id": "paragraphs.p-newidea",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Halfway through a paragraph about your job, you want to write about your hobby. What should you do?",
      "options": [
        {
          "text": "Add it to the same paragraph.",
          "feedback": "One idea per paragraph."
        },
        {
          "text": "Start a new paragraph.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Put it in the topic sentence.",
          "feedback": "No."
        },
        {
          "text": "Leave out the closing line.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "paragraphs.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the topic sentence.",
      "text": "[Walking is the easiest exercise there is.] You need no equipment. You can do it anywhere.",
      "explanation": "The main idea, first.",
      "form": "tap"
    },
    {
      "id": "paragraphs.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the closing line.",
      "text": "Our street has a small library. It opens at seven. [For a quiet street, it's a real treasure.]",
      "explanation": "It rounds off the idea.",
      "form": "tap"
    },
    {
      "id": "paragraphs.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague support.",
      "text": "My town is lovely. [It is very nice.] The river runs past the temple, and the market opens at six.",
      "explanation": "Vague: say what is nice.",
      "form": "tap"
    },
    {
      "id": "paragraphs.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the specific detail.",
      "text": "The new bus service helps students. [It runs every 15 minutes from the station.] It is useful.",
      "explanation": "A number makes it specific.",
      "form": "tap"
    },
    {
      "id": "paragraphs.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the sentence that doesn't belong.",
      "text": "Morning walks wake me up. I walk 3 km by the lake. [My cousin works in Dubai.] I come home ready for the day.",
      "explanation": "A new idea.",
      "form": "tap"
    },
    {
      "id": "paragraphs.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the closing line that starts a new topic.",
      "text": "Tea is part of every day in our office. We stop at 11 and at 4. [Coffee prices have gone up too.]",
      "explanation": "It should round off the tea idea.",
      "form": "tap"
    },
    {
      "id": "paragraphs.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which part of a paragraph?",
      "columns": [
        "topic sentence",
        "support",
        "closing line"
      ],
      "rows": [
        {
          "label": "Cycling to work has changed my life.",
          "answer": [
            0
          ]
        },
        {
          "label": "I ride 8 km each way.",
          "answer": [
            1
          ]
        },
        {
          "label": "I won't go back to the bus.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Idea, support, close.",
      "form": "table"
    },
    {
      "id": "paragraphs.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Vague or specific?",
      "columns": [
        "vague",
        "specific"
      ],
      "rows": [
        {
          "label": "The hall was nice.",
          "answer": [
            0
          ]
        },
        {
          "label": "The hall seats 300 people.",
          "answer": [
            1
          ]
        },
        {
          "label": "Things were good.",
          "answer": [
            0
          ]
        },
        {
          "label": "The tickets sold out in two hours.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Numbers, names, details.",
      "form": "table"
    },
    {
      "id": "paragraphs.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Belongs, or a new idea?",
      "columns": [
        "belongs",
        "new idea"
      ],
      "rows": [
        {
          "label": "Topic: my village is peaceful. — There is no traffic noise at night.",
          "answer": [
            0
          ]
        },
        {
          "label": "Topic: my village is peaceful. — My brother is studying engineering.",
          "answer": [
            1
          ]
        },
        {
          "label": "Topic: my village is peaceful. — People sit by the pond in the evening.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "One paragraph, one idea.",
      "form": "table"
    },
    {
      "id": "paragraphs.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: a paragraph has one main ___.",
      "fields": [
        {
          "answers": [
            "idea"
          ],
          "format": "text"
        }
      ],
      "explanation": "One main idea.",
      "form": "fix"
    },
    {
      "id": "paragraphs.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The topic sentence comes first."
      ],
      "explanation": "Topic sentence first.",
      "form": "fix"
    },
    {
      "id": "paragraphs.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make this support specific and type it: *The bus is slow.* (use: takes 90 minutes)",
      "fields": [
        {
          "answers": [
            "The bus takes 90 minutes.",
            "The bus takes ninety minutes.",
            "The bus is slow: it takes 90 minutes.",
            "The bus is slow; it takes 90 minutes.",
            "The bus is slow and takes 90 minutes."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A number makes it specific.",
      "form": "fix"
    },
    {
      "id": "paragraphs.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the two words that often start a closing line (F… m…): ___, the metro is the best way to travel.",
      "fields": [
        {
          "answers": [
            "For me",
            "for me"
          ],
          "format": "text"
        }
      ],
      "explanation": "*For me, …*",
      "form": "fix"
    },
    {
      "id": "paragraphs.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "For me, the market is the best part of town."
      ],
      "explanation": "A closing line returning to the idea.",
      "form": "fix"
    },
    {
      "id": "paragraphs.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a topic sentence for a paragraph about why you enjoy cooking. Type it (start with *I enjoy cooking because*).",
      "fields": [
        {
          "answers": [
            "I enjoy cooking because it relaxes me.",
            "I enjoy cooking because it helps me relax.",
            "I enjoy cooking because I can try new dishes.",
            "I enjoy cooking because it makes my family happy.",
            "I enjoy cooking because it is creative."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The main idea, with a reason.",
      "form": "fix"
    },
    {
      "id": "paragraphs.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the three parts of a clear paragraph? [2]",
      "modelAnswer": "A topic sentence first, which gives the main idea.\nThen support with details, and a closing line.",
      "form": "short"
    },
    {
      "id": "paragraphs.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should support be specific? Give an example. [2]",
      "modelAnswer": "Vague words like good and nice don't convince readers.\nFor example, it takes 25 minutes is better than it is fast.",
      "form": "short"
    },
    {
      "id": "paragraphs.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Your paragraph about your hostel also talks about your favourite film. What's wrong, and how do you fix it? [3]",
      "modelAnswer": "The paragraph has two ideas instead of one.\nReaders lose the main point of the paragraph.\nMove the film to a new paragraph of its own.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
