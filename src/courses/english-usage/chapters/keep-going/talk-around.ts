import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories). Keeping going when a word is missing.

export const talkAround: Topic = {
  id: "talk-around",
  ...usageLesson("talk-around", {
    title: "When you forget a word: talk around it",
    summary: "What fluent speakers do when a word won't come: describe it instead (It's a thing you use to…, It's a kind of…, It's like a… but…, It's the opposite of…, the person who…, the place where…), use a short thinking phrase (Let me think, Well…, What I mean is…), and ask What's it called?; and slips like stopping completely, What you call it?, filling every gap with um or like, and switching to another language.",
    notes: [
      {
        heading: "Don't stop: describe it",
        text: "Everyone forgets words, in every language. Fluent speakers don't stop; they **describe** the thing, and the listener usually says the word for them:\n- *I need a… a… thing you use to cut paper.* — **Scissors?** — *Yes!*",
      },
      {
        heading: "Six describing patterns",
        text: "1. **It's a thing you use to** cut paper. (an object)\n2. **It's a kind of** fruit, small and sour. (a type)\n3. **It's like** a bag, **but** for your laptop. (compare)\n4. **It's the opposite of** cheap. (expensive)\n5. **the person who** fixes pipes (a plumber)\n6. **the place where** you post letters (a post office)",
      },
      {
        heading: "Thinking phrases buy you time",
        text: "Instead of silence, say one of these while you think:\n- **Let me think…**\n- **Well…**\n- **What I mean is…** (to try again)\n- **How do you say it… ?**\nThen ask: **What's it called?** / **What's the word for…?**",
      },
      {
        heading: "Use them, don't overuse them",
        tone: "tip",
        text: "One thinking phrase helps; a filler in every sentence makes you sound unsure. Avoid long *ummm…* and putting *like* or *you know* in every line. A short pause is fine: listeners wait.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Stopping and saying nothing → **It's a thing you use to…**\n- *What you call it?* → **What's it called?** / **What do you call it?**\n- *It is having like a… like a…* → **It's like a bag, but for your laptop.**\n- *The person who is fixing pipes* (as a description) → **the person who fixes pipes**",
      },
    ],
    sheet: {
      definitions: [
        { term: "It's a thing you use to…", meaning: "Describe an object by its use." },
        { term: "It's like a… but…", meaning: "Compare it to something known." },
        { term: "the person who / the place where", meaning: "Describe people and places." },
        { term: "What's it called?", meaning: "Ask the listener for the word." },
      ],
      points: ["Describe, don't stop.", "One thinking phrase, not one in every line.", "What's it called?"],
      mistakes: ["silence", "What you call it?", "um… like… you know… in every line"],
      tip: "Pick three things in your room and describe each one without saying its name.",
    },
    choose: [
      { name: "thing", question: "You forget the word *umbrella*. Best way to keep going?", right: ["It's a thing you use when it rains.", "Yes: describe it by its use."], wrong: [["…(silence)", "The conversation stops."], ["Rain thing, rain thing.", "Unclear."], ["I can't say. Leave it.", "Gives up too soon."]] },
      { name: "called", question: "Which is correct?", right: ["What's it called?", "Yes."], wrong: [["What you call it?", "Needs *do*: *What do you call it?*"], ["What it is called?", "*What's it called?*"], ["How it is called?", "*What's it called?*"]] },
      { name: "person", question: "You forget *electrician*. Best description?", right: ["the person who fixes wires and lights", "Yes."], wrong: [["the place where fixes lights", "A person, not a place."], ["the thing who fixes lights", "*person who*."], ["the person which is fixing lights", "*who fixes*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then describe three things around you without naming them.",
      lines: ["It's a thing you use to cut paper.", "It's a kind of fruit, small and sour.", "It's like a bag, but for your laptop.", "Let me think… what's it called?", "It's the place where you post letters."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["It's a thing you use to cook."], why: "*It's a thing you use to…*" },
      { name: "ord2", question: "Put the words in order.", answers: ["What's the word for it?"], why: "Ask the listener for the word." },
    ],
    message: {
      prompt: "Anu at a hardware shop, forgetting a word. Tap every line from Anu with a **mistake**. There are 4.",
      segments: [
        ok("Shopkeeper: What do you need?", "Shopkeeper.", true),
        err(1, "Anu: I need a… what you call it?", "**What's it called?** / **What do you call it?**", true),
        err(2, "Anu: It's a thing you use for to open a bottle.", "**It's a thing you use to open a bottle.**", true),
        ok("Shopkeeper: A bottle opener?", "Shopkeeper.", true),
        err(3, "Anu: No, it's like a… like a… like a… knife.", "Too many fillers: **It's like a small knife, but it folds.**", true),
        ok("Shopkeeper: Ah, a penknife!", "Shopkeeper.", true),
        err(4, "Anu: Yes! And also the thing which is fixing a loose screw.", "**…the thing you use to tighten a screw.** (a screwdriver)", true),
      ],
      ideas: ["what you call it → What's it called?", "use for to open → use to open", "like a… like a… → It's like a small knife, but…", "the thing which is fixing → the thing you use to tighten"],
    },
    fixes: [
      { name: "fix1", question: "Correct the question and type it: *What you call it?*", answers: ["What's it called?", "What is it called?", "What do you call it?"], why: "*What's it called?*" },
      { name: "fix2", question: "Describe it without its name and type it: *a fridge* (start with It's a thing you use to…)", answers: ["It's a thing you use to keep food cold.", "It's a thing you use to keep food cool.", "It's a thing you use to keep food fresh.", "It's a thing you use to keep things cold."], why: "*It's a thing you use to keep food cold.*" },
    ],
    teach: {
      prompt: "Teach it: what should you do when you forget a word?",
      model: "Don't stop. Describe the thing and the listener will usually give you the word. Use patterns like It's a thing you use to…, It's a kind of…, It's like a… but…, It's the opposite of…, the person who…, and the place where…. While you think, use a short phrase like Let me think or What I mean is, then ask What's it called? Use one thinking phrase, not um or like in every sentence.",
    },
    exam: {
      sort: { question: "Thing, person or place?", columns: ["thing", "person", "place"], rows: [["It's a thing you use to cut paper.", 0], ["the person who flies a plane", 1], ["the place where you buy medicine", 2], ["It's a thing you use to call people.", 0]], why: "Describe by use, by job or by what happens there." },
      tap: { question: "Tap the extra word.", text: "It's a thing you use [for] to dry your hair.", why: "*use to dry*." },
      fix: { question: "Describe it and type it: *a pharmacy* (start with It's the place where…)", answers: ["It's the place where you buy medicine.", "It's the place where you buy medicines.", "It's the place where you get medicine.", "It's the place where you get medicines."], why: "*the place where you buy medicine*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "talk-around.p-called",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "What's it called?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "What you call it?",
          "feedback": "Needs *do*."
        },
        {
          "text": "What it is called?",
          "feedback": "*What's it called?*"
        },
        {
          "text": "How it is called?",
          "feedback": "*What's it called?*"
        }
      ]
    },
    {
      "id": "talk-around.p-use",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You forget *key*. Best description?",
      "options": [
        {
          "text": "It's a place where you open a lock.",
          "feedback": "A thing, not a place."
        },
        {
          "text": "It's open lock thing.",
          "feedback": "Not clear."
        },
        {
          "text": "It's a thing you use to open a lock.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's the person who opens a lock.",
          "feedback": "A thing, not a person."
        }
      ]
    },
    {
      "id": "talk-around.p-place",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You forget *bakery*. Best description?",
      "options": [
        {
          "text": "Bread place, cake place.",
          "feedback": "Not clear."
        },
        {
          "text": "It's the thing you use to buy bread.",
          "feedback": "A place, not a thing."
        },
        {
          "text": "It's the person who bread.",
          "feedback": "Not correct."
        },
        {
          "text": "It's the place where you buy bread and cakes.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talk-around.p-like",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You forget *scooter*. Which uses *like… but…*?",
      "options": [
        {
          "text": "It's the opposite of a motorbike.",
          "feedback": "It isn't."
        },
        {
          "text": "It's a motorbike exactly.",
          "feedback": "Not *like… but…*."
        },
        {
          "text": "It's a kind of food.",
          "feedback": "Wrong type."
        },
        {
          "text": "It's like a motorbike, but smaller.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talk-around.p-thinking",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which phrase buys time naturally?",
      "options": [
        {
          "text": "Like, like, like…",
          "feedback": "Sounds unsure."
        },
        {
          "text": "Let me think…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ummmmmm…",
          "feedback": "Too long."
        },
        {
          "text": "…(long silence)",
          "feedback": "The listener may give up."
        }
      ]
    },
    {
      "id": "talk-around.p-opposite",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You forget *expensive*. Best description?",
      "options": [
        {
          "text": "It's a kind of cheap.",
          "feedback": "Says the opposite."
        },
        {
          "text": "It's the opposite of cheap.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's the person who is cheap.",
          "feedback": "Not correct."
        },
        {
          "text": "It's the place where it's cheap.",
          "feedback": "Not clear."
        }
      ]
    },
    {
      "id": "talk-around.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "It's a thing you use [for] to open tins.",
      "explanation": "*use to open*.",
      "form": "tap"
    },
    {
      "id": "talk-around.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[What] you call it?",
      "explanation": "*What do you call it?* / *What's it called?*",
      "form": "tap"
    },
    {
      "id": "talk-around.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "It's the [place] who delivers letters.",
      "explanation": "*person who*.",
      "form": "tap"
    },
    {
      "id": "talk-around.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "It's the person who [is fixing] cars.",
      "explanation": "*fixes*.",
      "form": "tap"
    },
    {
      "id": "talk-around.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word: it's somewhere you go.",
      "text": "It's the [thing] where you wash clothes for money.",
      "explanation": "*place* (a laundry).",
      "form": "tap"
    },
    {
      "id": "talk-around.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that should be a describing pattern.",
      "text": "It's [same] a bag, but for your laptop.",
      "explanation": "*like*.",
      "form": "tap"
    },
    {
      "id": "talk-around.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Thing, person or place?",
      "columns": [
        "thing",
        "person",
        "place"
      ],
      "rows": [
        {
          "label": "a thing you use to write",
          "answer": [
            0
          ]
        },
        {
          "label": "the person who cuts hair",
          "answer": [
            1
          ]
        },
        {
          "label": "the place where you see films",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Describe by use, job or place.",
      "form": "table"
    },
    {
      "id": "talk-around.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Helpful or not?",
      "columns": [
        "helpful",
        "not helpful"
      ],
      "rows": [
        {
          "label": "Let me think…",
          "answer": [
            0
          ]
        },
        {
          "label": "…(silence)",
          "answer": [
            1
          ]
        },
        {
          "label": "What's it called?",
          "answer": [
            0
          ]
        },
        {
          "label": "Like, like, like…",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Short thinking phrases help; silence and fillers don't.",
      "form": "table"
    },
    {
      "id": "talk-around.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which pattern?",
      "columns": [
        "It's like a… but…",
        "It's the opposite of…",
        "It's a kind of…"
      ],
      "rows": [
        {
          "label": "a scooter: a motorbike, smaller",
          "answer": [
            0
          ]
        },
        {
          "label": "expensive: cheap",
          "answer": [
            1
          ]
        },
        {
          "label": "a guava: fruit",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Compare, opposite, type.",
      "form": "table"
    },
    {
      "id": "talk-around.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the question and type it: *What you call it?*",
      "fields": [
        {
          "answers": [
            "What's it called?",
            "What is it called?",
            "What do you call it?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*What's it called?*",
      "form": "fix"
    },
    {
      "id": "talk-around.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It's a kind of fruit."
      ],
      "explanation": "*It's a kind of…* gives the type.",
      "form": "fix"
    },
    {
      "id": "talk-around.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Describe it and type it: *a teacher* (start with the person who…)",
      "fields": [
        {
          "answers": [
            "The person who teaches students.",
            "The person who teaches children.",
            "The person who teaches in a school.",
            "The person who teaches."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*the person who teaches…*",
      "form": "fix"
    },
    {
      "id": "talk-around.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *It's a thing you use for to cut vegetables.*",
      "fields": [
        {
          "answers": [
            "It's a thing you use to cut vegetables."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*use to cut*.",
      "form": "fix"
    },
    {
      "id": "talk-around.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "It's like a bag, but smaller."
      ],
      "explanation": "*It's like a… but…*",
      "form": "fix"
    },
    {
      "id": "talk-around.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Describe it and type it: *a hospital* (start with It's the place where…)",
      "fields": [
        {
          "answers": [
            "It's the place where doctors treat sick people.",
            "It's the place where you go when you're ill.",
            "It's the place where sick people go.",
            "It's the place where doctors work."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*the place where…*",
      "form": "fix"
    },
    {
      "id": "talk-around.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you do when you forget a word? Give one pattern. [2]",
      "modelAnswer": "Don't stop; describe the thing so the listener can help.\nFor example: It's a thing you use to cut paper.",
      "form": "short"
    },
    {
      "id": "talk-around.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you avoid a filler in every sentence? [2]",
      "modelAnswer": "One thinking phrase helps you, but fillers in every line make you sound unsure.\nA short pause is fine; listeners will wait.",
      "form": "short"
    },
    {
      "id": "talk-around.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe three things without naming them: a thing, a person and a place. [3]",
      "modelAnswer": "A thing: It's a thing you use to keep food cold.\nA person: the person who fixes pipes.\nA place: the place where you post letters.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
