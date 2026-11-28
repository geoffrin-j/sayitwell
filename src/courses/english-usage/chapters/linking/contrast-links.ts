import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure). Contrast: although, however, despite, whereas.

export const contrastLinks: Topic = {
  id: "contrast-links",
  ...usageLesson("contrast-links", {
    title: "Although, however, despite: showing the other side",
    summary: "Linking ideas that pull against each other, as an argument needs: although / even though + a sentence, despite / in spite of + a noun or -ing, however between two sentences (with a full stop or semicolon before it and a comma after), and whereas / while for comparing two things; and slips like Although… but, despite of, despite it was raining and a comma before however.",
    notes: [
      {
        heading: "Why contrast words matter",
        text: "A good argument shows the other side, then answers it. Contrast words do that:\n- **Although** online classes are convenient, many students find them hard to focus on.\nThey are what make speech and writing sound thoughtful, not one-sided.",
      },
      {
        heading: "Four ways to show contrast",
        text: "1. **although / even though** + a sentence: **Although** it was raining, we went out.\n2. **despite / in spite of** + a noun or -ing: **Despite** the rain, we went out. / **Despite** feeling tired, she kept going.\n3. **however** between two sentences: It was raining. **However**, we went out.\n4. **whereas / while** to compare two things: Delhi is dry, **whereas** Kochi is humid.",
      },
      {
        heading: "One contrast word, not two",
        tone: "tip",
        text: "In many Indian languages, *although* and *but* come as a pair. In English, use **one** of them:\n- *Although it was late, but we stayed.* ✗\n- **Although it was late, we stayed.** ✓ / **It was late, but we stayed.** ✓",
      },
      {
        heading: "Punctuating however",
        text: "**However** joins two full sentences, so it needs a full stop or semicolon before it and a comma after it:\n- *I was tired, however I went.* ✗ (comma splice; see Unit 16)\n- **I was tired. However, I went.** ✓ / **I was tired; however, I went.** ✓",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Although he is rich, but he is not happy.* → **Although he is rich, he is not happy.**\n- *Despite of the traffic, we reached on time.* → **Despite the traffic, …** / **In spite of the traffic, …**\n- *Despite it was raining, the match went on.* → **Although it was raining, …** / **Despite the rain, …**\n- *The plan is good, however it's expensive.* → **The plan is good. However, it's expensive.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "although / even though", meaning: "+ a sentence." },
        { term: "despite / in spite of", meaning: "+ a noun or -ing (no of after despite)." },
        { term: "However,", meaning: "Starts a new sentence (or after ;)." },
        { term: "whereas / while", meaning: "Compare two things." },
      ],
      points: ["One contrast word, not although… but.", "despite the rain; although it rained.", "Full stop or ; before However, comma after."],
      mistakes: ["Although… but", "despite of", "despite it was raining", ", however"],
      tip: "Say one thing you like about your town, then the other side with although.",
    },
    choose: [
      { name: "although", question: "Which is correct?", right: ["Although the flat is small, it's very bright.", "Yes: one contrast word."], wrong: [["Although the flat is small, but it's very bright.", "Not both *although* and *but*."], ["Despite the flat is small, it's very bright.", "*despite* + a noun."], ["However the flat is small, it's very bright.", "*However* starts a new sentence."]] },
      { name: "despite", question: "Which is correct?", right: ["Despite the heavy traffic, we arrived on time.", "Yes."], wrong: [["Despite of the heavy traffic, we arrived on time.", "No *of* after *despite*."], ["Despite there was heavy traffic, we arrived on time.", "*despite* + a noun; or *although there was…*"], ["In spite the heavy traffic, we arrived on time.", "*in spite of*."]] },
      { name: "however", question: "Which is punctuated correctly?", right: ["The hotel was cheap. However, it was very noisy.", "Yes."], wrong: [["The hotel was cheap, however it was very noisy.", "Comma splice."], ["The hotel was cheap however, it was very noisy.", "Needs a full stop or ; before *However*."], ["The hotel was cheap. However it was, very noisy.", "Comma in the wrong place."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then say something about your town with although.",
      lines: ["Although it was raining, we went out.", "Despite the rain, we went out.", "It was expensive. However, it was worth it.", "Delhi is dry, whereas Kochi is humid.", "Even though I was tired, I finished the report."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["Despite the rain, the match went on."], why: "*Despite* + a noun." },
      { name: "ord2", question: "Put the words in order.", answers: ["Although I was tired, I kept going."], why: "*Although* + a sentence; no *but*." },
    ],
    message: {
      prompt: "A short opinion on working from home. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Working from home has clear benefits.", "Correct.", true),
        err(1, "Although it saves travel time, but it can feel lonely.", "**Although it saves travel time, it can feel lonely.**"),
        err(2, "Despite of the comfort, many people miss their colleagues.", "**Despite the comfort, …**"),
        err(3, "Meetings online are quick, however they are less personal.", "**Meetings online are quick. However, they are less personal.**"),
        err(4, "Despite it is flexible, it needs discipline.", "**Although it is flexible, …** / **Despite its flexibility, …**"),
        ok("In my view, a mix of both works best.", "Correct.", true),
      ],
      ideas: ["Although… but → one contrast word", "Despite of → Despite", ", however → . However,", "Despite it is → Although it is"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Although she was ill, but she came to work.*", answers: ["Although she was ill, she came to work.", "She was ill, but she came to work.", "Even though she was ill, she came to work."], why: "One contrast word." },
      { name: "fix2", question: "Correct the sentence and type it: *Despite of the cost, we bought it.*", answers: ["Despite the cost, we bought it.", "In spite of the cost, we bought it."], why: "*despite* (no *of*) / *in spite of*." },
    ],
    teach: {
      prompt: "Teach it: how do you show the other side of an argument?",
      model: "Use contrast words. Although and even though are followed by a sentence: Although it was raining, we went out. Despite and in spite of are followed by a noun or -ing: Despite the rain. However joins two sentences, so it needs a full stop or semicolon before it and a comma after it. Whereas and while compare two things. Use only one contrast word: not although… but. And say despite, not despite of.",
    },
    exam: {
      sort: { question: "although or despite?", columns: ["although", "despite"], rows: [["___ it was late", 0], ["___ the delay", 1], ["___ feeling ill", 1], ["___ she was ill", 0]], why: "although + a sentence; despite + a noun or -ing." },
      tap: { question: "Tap the extra word.", text: "Although the food was good, [but] the service was slow.", why: "One contrast word." },
      fix: { question: "Correct the sentence and type it: *Despite it was cold, we swam.*", answers: ["Although it was cold, we swam.", "Even though it was cold, we swam.", "Despite the cold, we swam.", "In spite of the cold, we swam."], why: "*although* + a sentence, or *despite* + a noun." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "contrast-links.p-although",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*___ it was late, we kept working.*",
      "options": [
        {
          "text": "Despite",
          "feedback": "+ a noun."
        },
        {
          "text": "Although",
          "correct": true,
          "feedback": "Yes: + a sentence."
        },
        {
          "text": "In spite of",
          "feedback": "+ a noun."
        },
        {
          "text": "However",
          "feedback": "Starts a new sentence."
        }
      ]
    },
    {
      "id": "contrast-links.p-despite",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*___ the rain, the match went on.*",
      "options": [
        {
          "text": "Despite of",
          "feedback": "No *of*."
        },
        {
          "text": "Despite",
          "correct": true,
          "feedback": "Yes: + a noun."
        },
        {
          "text": "Although",
          "feedback": "+ a sentence."
        },
        {
          "text": "However",
          "feedback": "Starts a new sentence."
        }
      ]
    },
    {
      "id": "contrast-links.p-but",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "However he is rich, he lives simply.",
          "feedback": "Not here."
        },
        {
          "text": "Although he is rich, but he lives simply.",
          "feedback": "Not both."
        },
        {
          "text": "Although he is rich, he lives simply.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Despite he is rich, he lives simply.",
          "feedback": "*despite* + a noun."
        }
      ]
    },
    {
      "id": "contrast-links.p-however",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is punctuated correctly?",
      "options": [
        {
          "text": "It was cheap. However it broke, in a week.",
          "feedback": "Comma in the wrong place."
        },
        {
          "text": "It was cheap. However, it broke in a week.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It was cheap, however it broke in a week.",
          "feedback": "Comma splice."
        },
        {
          "text": "It was cheap however, it broke in a week.",
          "feedback": "Needs a full stop or ;."
        }
      ]
    },
    {
      "id": "contrast-links.p-whereas",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*My brother loves cricket, ___ I prefer football.*",
      "options": [
        {
          "text": "whereas",
          "correct": true,
          "feedback": "Yes: comparing two things."
        },
        {
          "text": "in spite of",
          "feedback": "+ a noun."
        },
        {
          "text": "despite",
          "feedback": "+ a noun."
        },
        {
          "text": "although but",
          "feedback": "Not both."
        }
      ]
    },
    {
      "id": "contrast-links.p-ing",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Despite she felt ill, she went to work.",
          "feedback": "*although she felt ill*."
        },
        {
          "text": "Despite feeling ill, she went to work.",
          "correct": true,
          "feedback": "Yes: *despite* + -ing."
        },
        {
          "text": "Despite of feeling ill, she went to work.",
          "feedback": "No *of*."
        },
        {
          "text": "Despite to feel ill, she went to work.",
          "feedback": "*feeling*."
        }
      ]
    },
    {
      "id": "contrast-links.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "Although it was cold, [but] we swam.",
      "explanation": "One contrast word.",
      "form": "tap"
    },
    {
      "id": "contrast-links.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "Despite [of] the delay, we arrived on time.",
      "explanation": "*Despite the delay*.",
      "form": "tap"
    },
    {
      "id": "contrast-links.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "[Despite] it was raining, they played.",
      "explanation": "*Although*.",
      "form": "tap"
    },
    {
      "id": "contrast-links.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that needs a full stop before it.",
      "text": "The food was good, [however] the service was slow.",
      "explanation": "*. However,*",
      "form": "tap"
    },
    {
      "id": "contrast-links.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong words.",
      "text": "[In spite] the cost, we booked the hotel.",
      "explanation": "*In spite of*.",
      "form": "tap"
    },
    {
      "id": "contrast-links.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "Even though she studied hard, [still but] she failed.",
      "explanation": "*Even though she studied hard, she failed.*",
      "form": "tap"
    },
    {
      "id": "contrast-links.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "although or despite?",
      "columns": [
        "although",
        "despite"
      ],
      "rows": [
        {
          "label": "___ it rained",
          "answer": [
            0
          ]
        },
        {
          "label": "___ the rain",
          "answer": [
            1
          ]
        },
        {
          "label": "___ he was tired",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "although + sentence; despite + noun.",
      "form": "table"
    },
    {
      "id": "contrast-links.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "Despite the noise, I slept.",
          "answer": [
            0
          ]
        },
        {
          "label": "Despite of the noise, I slept.",
          "answer": [
            1
          ]
        },
        {
          "label": "Although it was noisy, I slept.",
          "answer": [
            0
          ]
        },
        {
          "label": "Although it was noisy, but I slept.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "No of; one contrast word.",
      "form": "table"
    },
    {
      "id": "contrast-links.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which fits?",
      "columns": [
        "however",
        "whereas",
        "in spite of"
      ],
      "rows": [
        {
          "label": "starts a new sentence",
          "answer": [
            0
          ]
        },
        {
          "label": "compares two things",
          "answer": [
            1
          ]
        },
        {
          "label": "+ a noun",
          "answer": [
            2
          ]
        },
        {
          "label": "+ -ing",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Contrast words.",
      "form": "table"
    },
    {
      "id": "contrast-links.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Although it was hot, but we walked.*",
      "fields": [
        {
          "answers": [
            "Although it was hot, we walked.",
            "It was hot, but we walked.",
            "Even though it was hot, we walked."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One contrast word.",
      "form": "fix"
    },
    {
      "id": "contrast-links.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Although it was late, we stayed."
      ],
      "explanation": "One contrast word.",
      "form": "fix"
    },
    {
      "id": "contrast-links.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Despite of the traffic, we reached early.*",
      "fields": [
        {
          "answers": [
            "Despite the traffic, we reached early.",
            "In spite of the traffic, we reached early."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *of* after *despite*.",
      "form": "fix"
    },
    {
      "id": "contrast-links.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Despite it was late, she called.*",
      "fields": [
        {
          "answers": [
            "Although it was late, she called.",
            "Even though it was late, she called.",
            "Despite the late hour, she called."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*although* + a sentence.",
      "form": "fix"
    },
    {
      "id": "contrast-links.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Despite the noise, I fell asleep."
      ],
      "explanation": "*Despite* + a noun.",
      "form": "fix"
    },
    {
      "id": "contrast-links.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the punctuation and type it: *The plan is good, however it's expensive.*",
      "fields": [
        {
          "answers": [
            "The plan is good. However, it's expensive.",
            "The plan is good; however, it's expensive.",
            "The plan is good. However, it is expensive.",
            "The plan is good; however, it is expensive."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*. However,*",
      "form": "fix"
    },
    {
      "id": "contrast-links.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *although* and *despite*? Give an example of each. [2]",
      "modelAnswer": "Although is followed by a sentence: Although it rained, we went out.\nDespite is followed by a noun or -ing: Despite the rain, we went out.",
      "form": "short"
    },
    {
      "id": "contrast-links.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *Although…, but…* wrong in English? [2]",
      "modelAnswer": "English uses only one contrast word in a sentence.\nSay Although it was late, we stayed, or It was late, but we stayed.",
      "form": "short"
    },
    {
      "id": "contrast-links.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a short argument (2–3 sentences) about mobile phones using *although* and *however*. [3]",
      "modelAnswer": "Although phones help us stay in touch, they can be distracting.\nMany students check them during class.\nHowever, used well, they are useful for learning.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
