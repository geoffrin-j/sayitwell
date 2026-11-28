import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories), gap check 4. Describing a photo.

export const describePhoto: Topic = {
  id: "describe-photo",
  ...usageLesson("describe-photo", {
    title: "Describing a photo",
    summary: "Describing a photo in writing (or aloud), as in a post, a message, an interview task or an exam: what it shows overall (This is a photo of… / It shows…), where things are (in the foreground, in the background, on the left, in the middle), what people are doing now (present continuous: Two children are flying a kite), guesses about the story (It looks like… / They seem to be… / I think it was taken…), how it makes you feel, and slips like In this photo we can able to see, A man is stand and Backside of the picture.",
    workshop: "Choose the right position words, fix the slips, then describe a photo from your own phone.",
    notes: [
      {
        heading: "Start with the whole picture",
        text: "- **This is a photo of** my grandmother's house in Pala.\n- **It shows** a busy market in the evening.\n- **This photo was taken** at my cousin's wedding last May.\nOne sentence, so the reader knows what they're looking at.",
      },
      {
        heading: "Where things are",
        text: "- **In the foreground** (at the front) / **In the background** (at the back)\n- **On the left / on the right / in the middle**\n- **In the top / bottom corner**\n- **Next to, behind, in front of**\n*In the foreground, there's a small boat. In the background, you can see the hills.*\nNot *backside of the picture*: say **at the back** or **in the background**.",
      },
      {
        heading: "People and actions: happening now",
        text: "A photo freezes a moment, so use the present continuous:\n- *Two children **are flying** a kite.*\n- *An old man **is sitting** on a bench and **reading** a newspaper.*\n- *Everyone **is laughing**.*",
      },
      {
        heading: "Guesses and feelings",
        text: "You don't know everything about a photo, so guess carefully:\n- **It looks like** a festival. / **They seem to be** waiting for a bus.\n- **I think** it was taken in the morning, **because** the light is soft.\n- **It makes me feel** calm. / **I love this photo because**…",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *In this photo we can able to see* → **In this photo, you can see…**\n- *A man is stand* → **A man is standing.**\n- *Backside of the picture* → **In the background**\n- *In the front side* → **In the foreground** / **At the front**\n- Saying a guess as a fact: *They are brothers* → **They look like brothers.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "foreground", meaning: "The front part of a photo." },
        { term: "background", meaning: "The back part of a photo." },
      ],
      points: ["This is a photo of… / It shows…", "In the foreground, in the background, on the left.", "Present continuous for actions; It looks like… for guesses."],
      mistakes: ["can able to see", "is stand", "backside of the picture"],
      tip: "Guess carefully: *It looks like… / They seem to be…*",
    },
    choose: [
      { name: "start", question: "Best first sentence?", right: ["This is a photo of a busy fish market in the early morning.", "Yes."], wrong: [["In this photo we can able to see fish.", "Not natural."], ["Photo.", "Not a sentence."], ["There are many things.", "Vague."]] },
      { name: "back", question: "The hills are at the back of the photo. Which is correct?", right: ["In the background, you can see the hills.", "Yes."], wrong: [["Backside of the picture, hills.", "Not natural."], ["In the backside, there are hills.", "*In the background*."], ["Behind side, hills are seeing.", "No."]] },
      { name: "action", question: "Which describes an action in the photo?", right: ["A woman is selling flowers on the left.", "Yes: present continuous."], wrong: [["A woman sell flowers on the left.", "*is selling*."], ["A woman is sell flowers.", "*selling*."], ["A woman sold flowers.", "Past: a photo shows now."]] },
    ],
    write: {
      task: "Choose a photo on your phone (a place, a family event, a street, a meal). Describe it (60–100 words) for someone who can't see it: what it shows, where things are, what people are doing, one careful guess, and how it makes you feel.",
      target: [60, 100],
      frame: [
        { label: "The whole picture", hint: "*This is a photo of… / It shows…*" },
        { label: "Where things are", hint: "*In the foreground… In the background… On the left…*" },
        { label: "People and actions", hint: "*… is …ing*" },
        { label: "A guess and a feeling", hint: "*It looks like… I love this photo because…*" },
      ],
      parts: [
        { label: "What it shows", pattern: /\b(?:photo of|it shows|this photo|picture of)\b/i, missing: "Start with what the photo shows: *This is a photo of…*" },
        { label: "Where things are", pattern: /\b(?:foreground|background|on the left|on the right|in the middle|in the corner)\b/i, missing: "Say where things are: *in the foreground, on the left…*" },
        { label: "A careful guess", pattern: /\b(?:looks like|seems? to|I think|probably|might)\b/i, missing: "Add a careful guess: *It looks like… / They seem to be…*" },
      ],
      checklist: ["What the photo shows, in one sentence.", "Where things are.", "Actions with is / are …ing.", "A careful guess.", "How it makes me feel."],
      model: ["This is a photo of the beach at Kozhikode, which I took last December. In the foreground, two children are building a sandcastle, and their father is watching them. On the right, a man is selling roasted peanuts from a small cart. In the background, the sun is setting over the sea, and the sky is orange and pink. It looks like a weekend, because the beach is crowded. I love this photo because it reminds me of a happy, slow evening."],
    },
    teach: {
      prompt: "Teach it: how do you describe a photo?",
      model: "Start with the whole picture: This is a photo of… or It shows…. Say where things are with in the foreground, in the background, on the left, on the right and in the middle. Use the present continuous for what people are doing: two children are flying a kite. Guess carefully with It looks like or They seem to be, and end with how the photo makes you feel. Don't write we can able to see or backside of the picture.",
    },
    exam: {
      sort: { question: "Front or back of the photo?", columns: ["front", "back"], rows: [["in the foreground", 0], ["in the background", 1], ["at the front", 0], ["far away, at the back", 1]], why: "Position words." },
      tap: { question: "Tap the mistake.", text: "In this photo, [we can able to see] a temple.", why: "*you can see*." },
      fix: { question: "Correct it and type it: *A man is stand near the gate.*", answers: ["A man is standing near the gate."], why: "*is standing*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "describe-photo.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best first sentence?",
      "options": [
        {
          "text": "In this photo we can able to see fish.",
          "feedback": "Not natural."
        },
        {
          "text": "This is a photo of a busy fish market.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Photo.",
          "feedback": "Not a sentence."
        },
        {
          "text": "Many things are there.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "describe-photo.p-front",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The front part of a photo is:",
      "options": [
        {
          "text": "the upside",
          "feedback": "No."
        },
        {
          "text": "the front side",
          "feedback": "Not natural."
        },
        {
          "text": "the background",
          "feedback": "The back."
        },
        {
          "text": "the foreground",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "describe-photo.p-back",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The hills are far away at the back. Which is correct?",
      "options": [
        {
          "text": "Backside of the picture, hills.",
          "feedback": "Not natural."
        },
        {
          "text": "In the backside, there are hills.",
          "feedback": "*background*."
        },
        {
          "text": "Behind side hills.",
          "feedback": "No."
        },
        {
          "text": "In the background, you can see the hills.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "describe-photo.p-action",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which describes an action in a photo?",
      "options": [
        {
          "text": "Two children fly kite.",
          "feedback": "*are flying a kite*."
        },
        {
          "text": "Two children flew a kite.",
          "feedback": "Past."
        },
        {
          "text": "Two children are flying a kite.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Two children is flying a kite.",
          "feedback": "*are*."
        }
      ]
    },
    {
      "id": "describe-photo.p-guess",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is a careful guess?",
      "options": [
        {
          "text": "They wait bus.",
          "feedback": "No."
        },
        {
          "text": "They seem to be waiting for a bus.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Everyone knows they're late.",
          "feedback": "Over-claim."
        },
        {
          "text": "They are definitely brothers.",
          "feedback": "Too sure."
        }
      ]
    },
    {
      "id": "describe-photo.p-able",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "In this photo, temple we see.",
          "feedback": "No."
        },
        {
          "text": "In this photo, we can able to see a temple.",
          "feedback": "*can see*."
        },
        {
          "text": "In this photo, we are able see a temple.",
          "feedback": "No."
        },
        {
          "text": "In this photo, you can see a temple.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "describe-photo.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "In this photo, [we can able to see] a temple.",
      "explanation": "*you can see*.",
      "form": "tap"
    },
    {
      "id": "describe-photo.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "A man [is stand] near the gate.",
      "explanation": "*is standing*.",
      "form": "tap"
    },
    {
      "id": "describe-photo.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unnatural phrase.",
      "text": "[Backside of the picture], there are mountains.",
      "explanation": "*In the background*.",
      "form": "tap"
    },
    {
      "id": "describe-photo.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the position phrase.",
      "text": "[On the left], a woman is selling flowers.",
      "explanation": "Where.",
      "form": "tap"
    },
    {
      "id": "describe-photo.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the guess said as a fact.",
      "text": "Two men are talking. [They are brothers.]",
      "explanation": "*They look like brothers.*",
      "form": "tap"
    },
    {
      "id": "describe-photo.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the feeling.",
      "text": "The sun is setting. [It makes me feel calm.]",
      "explanation": "A feeling.",
      "form": "tap"
    },
    {
      "id": "describe-photo.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Front or back?",
      "columns": [
        "front",
        "back"
      ],
      "rows": [
        {
          "label": "in the foreground",
          "answer": [
            0
          ]
        },
        {
          "label": "in the background",
          "answer": [
            1
          ]
        },
        {
          "label": "at the front",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Position words.",
      "form": "table"
    },
    {
      "id": "describe-photo.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Fact you can see, or a guess?",
      "columns": [
        "what you see",
        "a guess"
      ],
      "rows": [
        {
          "label": "A boy is holding a ball.",
          "answer": [
            0
          ]
        },
        {
          "label": "It looks like a holiday.",
          "answer": [
            1
          ]
        },
        {
          "label": "There are three chairs.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "See vs guess.",
      "form": "table"
    },
    {
      "id": "describe-photo.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "An old man is sitting on a bench.",
          "answer": [
            0
          ]
        },
        {
          "label": "An old man is sit on a bench.",
          "answer": [
            1
          ]
        },
        {
          "label": "It looks like a wedding.",
          "answer": [
            0
          ]
        },
        {
          "label": "Backside there is a temple.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Forms.",
      "form": "table"
    },
    {
      "id": "describe-photo.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for the front part of a photo.",
      "fields": [
        {
          "answers": [
            "foreground"
          ],
          "format": "text"
        }
      ],
      "explanation": "*foreground*.",
      "form": "fix"
    },
    {
      "id": "describe-photo.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "This is a photo of my village."
      ],
      "explanation": "The whole picture.",
      "form": "fix"
    },
    {
      "id": "describe-photo.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *A man is stand near the gate.*",
      "fields": [
        {
          "answers": [
            "A man is standing near the gate."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is standing*.",
      "form": "fix"
    },
    {
      "id": "describe-photo.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *In this photo, we can able to see a river.*",
      "fields": [
        {
          "answers": [
            "In this photo, you can see a river.",
            "In this photo, we can see a river.",
            "In this photo you can see a river."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*can see*.",
      "form": "fix"
    },
    {
      "id": "describe-photo.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "In the background, you can see the hills."
      ],
      "explanation": "Position.",
      "form": "fix"
    },
    {
      "id": "describe-photo.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a careful guess and type it: *They are brothers.* (start *They look*)",
      "fields": [
        {
          "answers": [
            "They look like brothers."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*They look like…*",
      "form": "fix"
    },
    {
      "id": "describe-photo.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to start describing a photo. [2]",
      "modelAnswer": "This is a photo of my grandmother's house.\nIt shows a busy market in the evening.",
      "form": "short"
    },
    {
      "id": "describe-photo.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give four phrases for where things are in a photo. [2]",
      "modelAnswer": "In the foreground, and in the background.\nOn the left, and in the middle.",
      "form": "short"
    },
    {
      "id": "describe-photo.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why use the present continuous and careful guesses when describing a photo? [3]",
      "modelAnswer": "A photo shows a moment, so actions are happening now.\nFor example: two children are flying a kite.\nYou can't know everything, so guess carefully: It looks like…",
      "form": "short"
    },
  ],
  // practice-bank:end
};
