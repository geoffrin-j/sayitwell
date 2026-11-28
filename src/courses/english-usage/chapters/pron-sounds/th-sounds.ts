import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation (docs/english.md): the two th sounds.

export const thSounds: Topic = {
  id: "th-sounds",
  ...usageLesson("th-sounds", {
    title: "Sounds: th",
    summary: "Saying the two th sounds (thin, three, think with no voice; this, that, mother with voice) by putting the tongue lightly between the teeth, instead of t or d (tree for three, dat for that), with listen-and-repeat practice.",
    workshop: "Listen and choose the word you hear, then practise saying th.",
    notes: [
      {
        heading: "Two th sounds",
        text: "English has two **th** sounds, and many speakers replace them with **t** or **d** (*tree* for *three*, *dis* for *this*). Both th sounds use the same tongue position:\n- **Voiceless th**: *think, three, thank, month, birthday* (just air, like a soft hiss)\n- **Voiced th**: *this, that, the, mother, together* (the same, with your voice humming)",
      },
      {
        heading: "How to make it",
        text: "1. Put the **tip of your tongue lightly between your teeth** (you can see it a little).\n2. **Blow air** gently over the tongue.\n3. For *this / that*, **add your voice** (feel a buzz in your throat).\nDon't tap the tongue behind the teeth: that makes **t** or **d**.",
      },
      {
        heading: "Pairs to practise",
        text: "- **three / tree** · **thank / tank** · **thin / tin** · **thought / taught** · **they / day** · **then / den**\n- Sentence: *I think these three things are worth thanking them for.*",
      },
      {
        heading: "Small words matter",
        tone: "example",
        text: "*the, this, that, they, there, then* are among the most common words in English. Saying them with a clear voiced **th** makes your whole speech sound clearer, even if other sounds aren't perfect yet.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *tree* for **three**, *tank you* for **thank you**\n- *dis, dat* for **this, that**\n- *mont* for **month**" },
    ],
    sheet: {
      definitions: [
        { term: "th", meaning: "Tongue tip lightly between the teeth, then blow air: think (no voice), this (voice)." },
      ],
      points: ["Not t or d: three ≠ tree, this ≠ dis.", "the, this, that: practise these most."],
      mistakes: ["tree for three", "tank you", "dis / dat"],
      tip: "Tongue out a little, then blow.",
    },
    choose: [
      { name: "three", question: "Listen. Which word do you hear?", say: "three", right: ["three", "Yes: th."], wrong: [["tree", "*tree* starts with t."], ["free", "That starts with f."], ["see", "That starts with s."]] },
      { name: "thought", question: "Listen. Which word do you hear?", say: "thought", right: ["thought", "Yes: th."], wrong: [["taught", "*taught* starts with t."], ["fought", "That starts with f."], ["sort", "That starts with s."]] },
      { name: "then", question: "Listen. Which word do you hear?", say: "then", right: ["then", "Yes: voiced th."], wrong: [["den", "*den* starts with d."], ["ten", "*ten* starts with t."], ["when", "That starts with w."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. Tongue tip lightly between your teeth for every th.",
      lines: ["thank you", "three thin things", "This is the third month.", "I think they're over there.", "My mother and father are together."],
    },
    teach: {
      prompt: "Teach it: how do you say the th sound?",
      model: "Put the tip of your tongue lightly between your teeth so a little shows, and blow air gently over it. That makes the voiceless th in think and three. For the voiced th in this, that and mother, do the same but add your voice so you feel a buzz. Don't tap your tongue behind your teeth, because that makes t or d, so three would sound like tree.",
    },
    exam: {
      sort: { question: "Voiceless or voiced th?", columns: ["Voiceless (think)", "Voiced (this)"], rows: [["thank", 0], ["they", 1], ["month", 0], ["mother", 1]], why: "Voiced th has a buzz." },
      tap: { question: "Tap the word that should start with a th sound but is often said with t.", text: "I bought [three] books for my brother.", why: "*three*, not *tree*." },
      fix: { question: "Correct the spelling and type it: *Tank you for your help.*", answers: ["Thank you for your help."], why: "*Thank*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "th-sounds.p-three",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "free",
          "feedback": "That starts with f."
        },
        {
          "text": "three",
          "correct": true,
          "feedback": "Yes: th, tongue between the teeth."
        },
        {
          "text": "tree",
          "feedback": "*tree* starts with t."
        },
        {
          "text": "sree",
          "feedback": "Not a word."
        }
      ],
      "say": "three"
    },
    {
      "id": "th-sounds.p-thin",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "thin",
          "correct": true,
          "feedback": "Yes: th."
        },
        {
          "text": "fin",
          "feedback": "That starts with f."
        },
        {
          "text": "sin",
          "feedback": "That starts with s."
        },
        {
          "text": "tin",
          "feedback": "*tin* starts with t."
        }
      ],
      "say": "thin"
    },
    {
      "id": "th-sounds.p-they",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "they",
          "correct": true,
          "feedback": "Yes: voiced th."
        },
        {
          "text": "day",
          "feedback": "*day* starts with d."
        },
        {
          "text": "say",
          "feedback": "That starts with s."
        },
        {
          "text": "pay",
          "feedback": "That starts with p."
        }
      ],
      "say": "they"
    },
    {
      "id": "th-sounds.p-tank",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "tank",
          "feedback": "*tank* starts with t."
        },
        {
          "text": "thank",
          "correct": true,
          "feedback": "Yes: th."
        },
        {
          "text": "sank",
          "feedback": "That starts with s."
        },
        {
          "text": "bank",
          "feedback": "That starts with b."
        }
      ],
      "say": "thank"
    },
    {
      "id": "th-sounds.p-voiced",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word has the voiced th (as in *this*)?",
      "options": [
        {
          "text": "three",
          "feedback": "Voiceless th."
        },
        {
          "text": "mother",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "think",
          "feedback": "Voiceless th."
        },
        {
          "text": "bath",
          "feedback": "Voiceless th."
        }
      ]
    },
    {
      "id": "th-sounds.p-sentence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Which sentence do you hear?",
      "options": [
        {
          "text": "I tink they're over there.",
          "feedback": "*think* starts with th."
        },
        {
          "text": "I tink dey're over dere.",
          "feedback": "Every th became t or d."
        },
        {
          "text": "I think they're over there.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I think dey're over there.",
          "feedback": "*they're* starts with th."
        }
      ],
      "say": "I think they're over there."
    },
    {
      "id": "th-sounds.p-tap-e1",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two words that start with th.",
      "text": "[Thank] you for [three] files.",
      "explanation": "Tongue between the teeth.",
      "form": "tap"
    },
    {
      "id": "th-sounds.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word with a voiced th.",
      "text": "My [brother] works in Pune.",
      "explanation": "*brother*.",
      "form": "tap"
    },
    {
      "id": "th-sounds.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word with a voiceless th.",
      "text": "Happy [birthday], Meena!",
      "explanation": "*birthday*.",
      "form": "tap"
    },
    {
      "id": "th-sounds.p-tap-a2",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words with a voiced th.",
      "text": "[This] is [their] office.",
      "explanation": "*this*, *their*.",
      "form": "tap"
    },
    {
      "id": "th-sounds.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word with a voiceless th.",
      "text": "This [month] was busy.",
      "explanation": "*month*: just air. *This* is voiced.",
      "form": "tap"
    },
    {
      "id": "th-sounds.p-tap-d2",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three words with th.",
      "text": "[Both] of [them] are [thirty].",
      "explanation": "All three have th.",
      "form": "tap"
    },
    {
      "id": "th-sounds.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Voiceless (think) or voiced (this)?",
      "columns": [
        "voiceless",
        "voiced"
      ],
      "rows": [
        {
          "label": "three",
          "answer": [
            0
          ]
        },
        {
          "label": "that",
          "answer": [
            1
          ]
        },
        {
          "label": "thing",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Touch your throat: voiced buzzes.",
      "form": "table"
    },
    {
      "id": "th-sounds.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Voiceless or voiced?",
      "columns": [
        "voiceless",
        "voiced"
      ],
      "rows": [
        {
          "label": "the",
          "answer": [
            1
          ]
        },
        {
          "label": "month",
          "answer": [
            0
          ]
        },
        {
          "label": "other",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Small words like *the* are voiced.",
      "form": "table"
    },
    {
      "id": "th-sounds.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Voiceless or voiced?",
      "columns": [
        "voiceless",
        "voiced"
      ],
      "rows": [
        {
          "label": "bath",
          "answer": [
            0
          ]
        },
        {
          "label": "bathe",
          "answer": [
            1
          ]
        },
        {
          "label": "teeth",
          "answer": [
            0
          ]
        },
        {
          "label": "weather",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*bath* vs *bathe*.",
      "form": "table"
    },
    {
      "id": "th-sounds.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Correct the spelling and type it: *I tink so.*",
      "fields": [
        {
          "answers": [
            "I think so."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*think*.",
      "form": "fix"
    },
    {
      "id": "th-sounds.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the spelling and type it: *Dis is my bag.*",
      "fields": [
        {
          "answers": [
            "This is my bag."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*This*.",
      "form": "fix"
    },
    {
      "id": "th-sounds.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the spelling and type it: *Tank you for coming.*",
      "fields": [
        {
          "answers": [
            "Thank you for coming."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Thank*.",
      "form": "fix"
    },
    {
      "id": "th-sounds.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the spelling and type it: *Dey are over dere.*",
      "fields": [
        {
          "answers": [
            "They are over there."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*They*, *there*.",
      "form": "fix"
    },
    {
      "id": "th-sounds.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the spelling and type it: *My broder is tirty.*",
      "fields": [
        {
          "answers": [
            "My brother is thirty."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*brother*, *thirty*.",
      "form": "fix"
    },
    {
      "id": "th-sounds.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the spelling and type it: *De tree men left togeder.*",
      "fields": [
        {
          "answers": [
            "The three men left together."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*The three … together*.",
      "form": "fix"
    },
    {
      "id": "th-sounds.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you make a th sound? [2]",
      "modelAnswer": "Put the tip of your tongue lightly between your teeth.\nBlow air out gently over the tongue.",
      "form": "short"
    },
    {
      "id": "th-sounds.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between the th in *think* and in *this*? [2]",
      "modelAnswer": "In think the th is voiceless: just air.\nIn this it is voiced: the throat buzzes.",
      "form": "short"
    },
    {
      "id": "th-sounds.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why does saying *tree* for *three* cause problems, and how can you practise? [3]",
      "modelAnswer": "It changes the word, so the listener may hear tree or tin.\nNumbers like three and thirty are common at work.\nPractise pairs like tree/three slowly with the tongue between the teeth.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
