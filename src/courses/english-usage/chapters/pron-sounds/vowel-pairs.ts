import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation (docs/english.md): long and short vowels.

export const vowelPairs: Topic = {
  id: "vowel-pairs",
  ...usageLesson("vowel-pairs", {
    title: "Long and short vowels: ship or sheep?",
    summary: "Hearing and saying pairs of vowels that change the meaning: short i and long ee (ship / sheep, live / leave), short u and long oo (full / fool, pull / pool), and short o and long or (cot / caught), with listen-and-repeat practice.",
    workshop: "Listen and choose the word you hear, then practise the pairs.",
    notes: [
      {
        heading: "Length changes the word",
        text: "English uses **short** and **long** vowels to make different words. If they sound the same, *I want to leave* can sound like *I want to live*, and *a sheet of paper* can be misheard. Make **long** vowels clearly longer and **short** vowels quick and relaxed.",
      },
      {
        heading: "The pairs",
        text: "- **short i / long ee**: *ship / sheep*, *live / leave*, *fill / feel*, *bit / beat*, *sit / seat* (long *ee*: smile slightly and hold it)\n- **short u / long oo**: *full / fool*, *pull / pool*, *look / Luke* (long *oo*: round lips and hold it)\n- **short o / long or**: *cot / caught*, *not / nought*, *shot / short* (long *or*: hold it)",
      },
      {
        heading: "Practise in sentences",
        text: "- *Please sit in this seat.*\n- *Don't be a fool; the glass is full.*\n- *I'll leave the place where I live.*",
      },
      {
        heading: "A useful test",
        tone: "example",
        text: "Say *I need a sheet of paper.* If the vowel in *sheet* is short, it can be misheard as a different word. Hold the **ee** in *sheet*, *beach* and *peace* long and clear.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *live* and *leave* sound the same\n- *full* and *fool* sound the same\n- *sheet*, *beach* said with a short vowel" },
    ],
    sheet: {
      definitions: [
        { term: "Long vowels", meaning: "Held longer: sheep, leave, fool, pool, caught." },
        { term: "Short vowels", meaning: "Quick and relaxed: ship, live, full, pull, cot." },
      ],
      points: ["ee: smile and hold. oo: round lips and hold.", "Practise in short sentences."],
      mistakes: ["live / leave the same", "full / fool the same"],
      tip: "Long vowels: hold them for longer than feels natural.",
    },
    choose: [
      { name: "sheep", question: "Listen. Which word do you hear?", say: "sheep", right: ["sheep", "Yes: long ee."], wrong: [["ship", "*ship* has a short i."], ["shop", "Different vowel."], ["shape", "Different vowel."]] },
      { name: "live", question: "Listen. Which word do you hear?", say: "live", right: ["live", "Yes: short i."], wrong: [["leave", "*leave* has a long ee."], ["love", "Different vowel."], ["life", "Different vowel."]] },
      { name: "pool", question: "Listen. Which word do you hear?", say: "pool", right: ["pool", "Yes: long oo."], wrong: [["pull", "*pull* has a short u."], ["pole", "Different vowel."], ["pile", "Different vowel."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. Hold the long vowels; keep the short ones quick.",
      lines: ["ship and sheep", "live and leave", "full and fool", "Please sit in this seat.", "I'll leave the place where I live."],
    },
    teach: {
      prompt: "Teach it: why do long and short vowels matter, and how do you make them different?",
      model: "In English, vowel length can change the word: ship and sheep, live and leave, full and fool are different words. Make long vowels clearly longer, smiling slightly and holding the ee in sheep, or rounding your lips and holding the oo in pool. Keep short vowels quick and relaxed. Practising them in short sentences helps.",
    },
    exam: {
      sort: { question: "Short or long vowel?", columns: ["Short", "Long"], rows: [["ship", 0], ["seat", 1], ["full", 0], ["fool", 1]], why: "Long vowels are held." },
      tap: { question: "Tap the word with a long ee sound.", text: "Please put a clean [sheet] on the bed.", why: "*sheet*: long ee." },
      fix: { question: "Type the word with a long vowel that means *to go away from a place*: *live* or *leave*?", answers: ["leave"], why: "*leave*: long ee.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "vowel-pairs.p-ship",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "chip",
          "feedback": "That starts with ch."
        },
        {
          "text": "shop",
          "feedback": "Different vowel."
        },
        {
          "text": "ship",
          "correct": true,
          "feedback": "Yes: short i."
        },
        {
          "text": "sheep",
          "feedback": "*sheep* has a long ee."
        }
      ],
      "say": "ship"
    },
    {
      "id": "vowel-pairs.p-leave",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "lave",
          "feedback": "Not common."
        },
        {
          "text": "love",
          "feedback": "Different vowel."
        },
        {
          "text": "leave",
          "correct": true,
          "feedback": "Yes: long ee."
        },
        {
          "text": "live",
          "feedback": "*live* has a short i."
        }
      ],
      "say": "leave"
    },
    {
      "id": "vowel-pairs.p-full",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "fool",
          "feedback": "*fool* has a long oo."
        },
        {
          "text": "fill",
          "feedback": "Short i."
        },
        {
          "text": "fall",
          "feedback": "Different vowel."
        },
        {
          "text": "full",
          "correct": true,
          "feedback": "Yes: short u."
        }
      ],
      "say": "full"
    },
    {
      "id": "vowel-pairs.p-pool",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "pool",
          "correct": true,
          "feedback": "Yes: long oo."
        },
        {
          "text": "pull",
          "feedback": "*pull* has a short u."
        },
        {
          "text": "pal",
          "feedback": "Different vowel."
        },
        {
          "text": "pole",
          "feedback": "Different vowel."
        }
      ],
      "say": "pool"
    },
    {
      "id": "vowel-pairs.p-caught",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "cot",
          "feedback": "*cot* has a short o."
        },
        {
          "text": "coat",
          "feedback": "Different vowel."
        },
        {
          "text": "caught",
          "correct": true,
          "feedback": "Yes: long or."
        },
        {
          "text": "cut",
          "feedback": "Different vowel."
        }
      ],
      "say": "caught"
    },
    {
      "id": "vowel-pairs.p-sentence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Which sentence do you hear?",
      "options": [
        {
          "text": "Please seat in the sit by the window.",
          "feedback": "Swapped."
        },
        {
          "text": "Please sit in the seat by the window.",
          "correct": true,
          "feedback": "Yes: sit (short), seat (long)."
        },
        {
          "text": "Please seat in the seat by the window.",
          "feedback": "*sit* is short."
        },
        {
          "text": "Please sit in the sit by the window.",
          "feedback": "*seat* is long."
        }
      ],
      "say": "Please sit in the seat by the window."
    },
    {
      "id": "vowel-pairs.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word with a long ee.",
      "text": "I [need] a pen.",
      "explanation": "*need*: long ee.",
      "form": "tap"
    },
    {
      "id": "vowel-pairs.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word with a short i.",
      "text": "Please [fill] in the form.",
      "explanation": "*fill*: short i.",
      "form": "tap"
    },
    {
      "id": "vowel-pairs.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word with a long oo.",
      "text": "Can you [choose] a date?",
      "explanation": "*choose*: long oo.",
      "form": "tap"
    },
    {
      "id": "vowel-pairs.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word with a short u (as in *full*).",
      "text": "I [took] the early train.",
      "explanation": "*took*: short.",
      "form": "tap"
    },
    {
      "id": "vowel-pairs.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words with a long ee.",
      "text": "We'll [meet] next [week] to check it.",
      "explanation": "*meet*, *week*.",
      "form": "tap"
    },
    {
      "id": "vowel-pairs.p-tap-d2",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words with a short i.",
      "text": "Please [sit] down and [fill] the form.",
      "explanation": "*sit*, *fill*; *Please* has a long ee.",
      "form": "tap"
    },
    {
      "id": "vowel-pairs.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Short i or long ee?",
      "columns": [
        "short i",
        "long ee"
      ],
      "rows": [
        {
          "label": "bit",
          "answer": [
            0
          ]
        },
        {
          "label": "beat",
          "answer": [
            1
          ]
        },
        {
          "label": "hill",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "ee is longer.",
      "form": "table"
    },
    {
      "id": "vowel-pairs.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Short u (full) or long oo (fool)?",
      "columns": [
        "short u",
        "long oo"
      ],
      "rows": [
        {
          "label": "book",
          "answer": [
            0
          ]
        },
        {
          "label": "food",
          "answer": [
            1
          ]
        },
        {
          "label": "look",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "*-ook* is usually short.",
      "form": "table"
    },
    {
      "id": "vowel-pairs.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Short or long vowel?",
      "columns": [
        "short",
        "long"
      ],
      "rows": [
        {
          "label": "still",
          "answer": [
            0
          ]
        },
        {
          "label": "steal",
          "answer": [
            1
          ]
        },
        {
          "label": "good",
          "answer": [
            0
          ]
        },
        {
          "label": "school",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Length changes the word.",
      "form": "table"
    },
    {
      "id": "vowel-pairs.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "The vowel is wrong. Correct the word and type the sentence: *I want to live at six.* (go away)",
      "fields": [
        {
          "answers": [
            "I want to leave at six."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*leave*: long ee.",
      "form": "fix"
    },
    {
      "id": "vowel-pairs.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the word and type the sentence: *Please seat down.*",
      "fields": [
        {
          "answers": [
            "Please sit down."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*sit*: short i.",
      "form": "fix"
    },
    {
      "id": "vowel-pairs.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the word and type the sentence: *The glass is fool.*",
      "fields": [
        {
          "answers": [
            "The glass is full."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*full*: short.",
      "form": "fix"
    },
    {
      "id": "vowel-pairs.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the word and type the sentence: *We swam in the pull.*",
      "fields": [
        {
          "answers": [
            "We swam in the pool."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*pool*: long.",
      "form": "fix"
    },
    {
      "id": "vowel-pairs.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the word and type the sentence: *I feel the bin with leaves.* (fill a box)",
      "fields": [
        {
          "answers": [
            "I fill the bin with leaves."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*fill*: short i.",
      "form": "fix"
    },
    {
      "id": "vowel-pairs.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the word and type the sentence: *He cot the ball.*",
      "fields": [
        {
          "answers": [
            "He caught the ball."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*caught*: long.",
      "form": "fix"
    },
    {
      "id": "vowel-pairs.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two pairs where only the vowel length changes the word. [2]",
      "modelAnswer": "ship and sheep.\nfull and fool (or live and leave).",
      "form": "short"
    },
    {
      "id": "vowel-pairs.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can you check you're making a long ee? [2]",
      "modelAnswer": "Spread your lips as if smiling.\nHold the sound longer than the short i.",
      "form": "short"
    },
    {
      "id": "vowel-pairs.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why do vowel pairs matter, with an example from work? [3]",
      "modelAnswer": "Many Indian languages don't separate these vowels.\nIn English they change the word, e.g. I'll leave at five vs I'll live at five.\nThe listener may misunderstand, so practise the pairs in sentences.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
