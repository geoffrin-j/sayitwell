import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation (docs/english.md): the three sounds of -ed.

export const edEndings: Topic = {
  id: "ed-endings",
  ...usageLesson("ed-endings", {
    title: "Saying -ed endings: walked, played, wanted",
    summary: "Saying past-tense -ed endings the way they're heard: t after voiceless sounds (walked = walkt), d after voiced sounds (played = playd), and an extra syllable id only after t or d (wanted, needed), instead of always adding a full ed syllable.",
    workshop: "Listen and choose how the ending sounds, then practise saying past tenses.",
    notes: [
      {
        heading: "Three sounds, one spelling",
        text: "The *-ed* ending is spelt the same but said in three ways. Saying *walk-ed* as two syllables is a very common mistake.\n- **/t/** after voiceless sounds (*p, k, s, sh, ch, f*): *walked* = **walkt**, *helped* = **helpt**, *washed* = **washt**, *watched* = **watcht**\n- **/d/** after voiced sounds (vowels, *b, g, l, m, n, v, z*): *played* = **playd**, *called* = **calld**, *opened* = **opend**\n- **/ɪd/**, an **extra syllable**, only after **t** or **d**: *wanted* = **want-id**, *needed* = **need-id**, *started*, *decided*",
      },
      {
        heading: "The quick test",
        text: "Does the verb end in a **t** or **d** sound? Then add a syllable: *want → wanted*. Otherwise, **no extra syllable**: *walk → walked* (one syllable), *play → played* (one syllable).",
      },
      {
        heading: "Count the syllables",
        tone: "example",
        text: "- *looked*: 1 syllable (lookt) · *loaded*: 2 (load-id)\n- *jumped*: 1 (jumpt) · *painted*: 2 (paint-id)\n- *cleaned*: 1 (cleand) · *ended*: 2 (end-id)",
      },
      { heading: "Memory trick", tone: "tip", text: "Only **t** and **d** get the extra *-id*: wan**t**ed, nee**d**ed." },
      { heading: "Common mistakes", tone: "mistake", text: "- *walk-ed*, *ask-ed* (two syllables) → **walkt, askt**\n- *play-ed* → **playd**\n- dropping the ending altogether: *Yesterday I walk* → **walked**" },
    ],
    sheet: {
      definitions: [
        { term: "/t/", meaning: "After p, k, s, sh, ch, f: walked, helped, watched." },
        { term: "/d/", meaning: "After voiced sounds: played, called, opened." },
        { term: "/ɪd/", meaning: "Extra syllable only after t or d: wanted, needed." },
      ],
      points: ["Only t and d add a syllable.", "Don't drop the ending in the past tense."],
      mistakes: ["walk-ed", "play-ed", "dropping -ed"],
      tip: "Ends in t or d? Add -id. Otherwise, no new syllable.",
    },
    choose: [
      { name: "walked", question: "Listen. How many syllables does this word have?", say: "walked", right: ["One (walkt)", "Yes. After k, -ed is just /t/."], wrong: [["Two (walk-ed)", "No extra syllable after k."], ["Three", "No."], ["None", "No."]] },
      { name: "wanted", question: "Listen. How many syllables does this word have?", say: "wanted", right: ["Two (want-id)", "Yes. After t, -ed adds a syllable."], wrong: [["One", "After t, there's an extra syllable."], ["Three", "No."], ["None", "No."]] },
      { name: "played", question: "Which ending sound does *played* have?", say: "played", right: ["/d/ (playd)", "Yes. After a vowel: /d/."], wrong: [["/t/", "After a voiced sound it's /d/."], ["/ɪd/ (play-id)", "Only after t or d."], ["No ending sound", "The ending is heard."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. Only wanted, needed and started get an extra syllable.",
      lines: ["I walked to work.", "She played and laughed.", "We wanted to start early.", "He watched the match and cheered.", "They needed help, so I helped them."],
    },
    teach: {
      prompt: "Teach it: how do you pronounce the -ed ending?",
      model: "The -ed ending has three sounds. After voiceless sounds like p, k, s, sh, ch and f it sounds like t, so walked is said walkt. After voiced sounds, including vowels, it sounds like d, so played is said playd. Only after t or d does it add an extra syllable, id, as in wanted and needed. So don't say walk-ed with two syllables.",
    },
    exam: {
      sort: { question: "How does the -ed sound?", columns: ["/t/", "/d/", "/ɪd/ (extra syllable)"], rows: [["helped", 0], ["opened", 1], ["decided", 2], ["washed", 0]], why: "Only t or d add a syllable." },
      tap: { question: "Tap the verb whose -ed adds an extra syllable.", text: "She cooked, cleaned and [painted] all day.", why: "*painted* ends in t: paint-id." },
      fix: { question: "Type the past tense of *start* (it has two syllables).", answers: ["started"], why: "*started*: start-id.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "ed-endings.p-walked",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. How does the ending of *walked* sound?",
      "options": [
        {
          "text": "an extra syllable, id",
          "feedback": "Only after t or d."
        },
        {
          "text": "t",
          "correct": true,
          "feedback": "Yes: walkt."
        },
        {
          "text": "d",
          "feedback": "After k (voiceless): t."
        },
        {
          "text": "ed, like *bed*",
          "feedback": "Never."
        }
      ],
      "say": "walked"
    },
    {
      "id": "ed-endings.p-played",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. How does the ending of *played* sound?",
      "options": [
        {
          "text": "an extra syllable, id",
          "feedback": "Only after t or d."
        },
        {
          "text": "t",
          "feedback": "After a vowel (voiced): d."
        },
        {
          "text": "d",
          "correct": true,
          "feedback": "Yes: playd."
        },
        {
          "text": "ed, like *bed*",
          "feedback": "Never."
        }
      ],
      "say": "played"
    },
    {
      "id": "ed-endings.p-wanted",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. How does the ending of *wanted* sound?",
      "options": [
        {
          "text": "t",
          "feedback": "After t: an extra syllable."
        },
        {
          "text": "d",
          "feedback": "After t: an extra syllable."
        },
        {
          "text": "nothing",
          "feedback": "It's always heard."
        },
        {
          "text": "an extra syllable, id",
          "correct": true,
          "feedback": "Yes: wan-tid."
        }
      ],
      "say": "wanted"
    },
    {
      "id": "ed-endings.p-syll",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many syllables in *asked*?",
      "options": [
        {
          "text": "2",
          "feedback": "No extra syllable after k."
        },
        {
          "text": "1",
          "correct": true,
          "feedback": "Yes: askt."
        },
        {
          "text": "0",
          "feedback": "No."
        },
        {
          "text": "3",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "ed-endings.p-needed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word has an extra syllable?",
      "options": [
        {
          "text": "called",
          "feedback": "One syllable: calld."
        },
        {
          "text": "watched",
          "feedback": "One syllable: watcht."
        },
        {
          "text": "needed",
          "correct": true,
          "feedback": "Yes: after d."
        },
        {
          "text": "stopped",
          "feedback": "One syllable: stopt."
        }
      ]
    },
    {
      "id": "ed-endings.p-sentence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Which word in the sentence has an extra syllable?",
      "options": [
        {
          "text": "started",
          "correct": true,
          "feedback": "Yes: star-tid."
        },
        {
          "text": "worked",
          "feedback": "workt."
        },
        {
          "text": "finished",
          "feedback": "finisht."
        },
        {
          "text": "called",
          "feedback": "calld."
        }
      ],
      "say": "I started at nine, worked all day, finished at six and called home."
    },
    {
      "id": "ed-endings.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that ends with a t sound.",
      "text": "I [helped] my friend.",
      "explanation": "*helped* = helpt.",
      "form": "tap"
    },
    {
      "id": "ed-endings.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word with an extra syllable.",
      "text": "She [waited] for an hour.",
      "explanation": "*waited*: after t.",
      "form": "tap"
    },
    {
      "id": "ed-endings.p-tap-a1",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words with an extra syllable.",
      "text": "We [decided] and [visited] Agra.",
      "explanation": "After d and t.",
      "form": "tap"
    },
    {
      "id": "ed-endings.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that ends with a d sound.",
      "text": "They [cleaned] the room.",
      "explanation": "*cleaned* = cleand.",
      "form": "tap"
    },
    {
      "id": "ed-endings.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word with an extra syllable.",
      "text": "I asked, laughed and [shouted].",
      "explanation": "Only *shouted*: after t.",
      "form": "tap"
    },
    {
      "id": "ed-endings.p-tap-d2",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words with a t ending.",
      "text": "He [fixed] it and [washed] up, then rested.",
      "explanation": "*fixed*, *washed*; *rested* has id.",
      "form": "tap"
    },
    {
      "id": "ed-endings.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which ending?",
      "columns": [
        "t",
        "d",
        "id"
      ],
      "rows": [
        {
          "label": "jumped",
          "answer": [
            0
          ]
        },
        {
          "label": "opened",
          "answer": [
            1
          ]
        },
        {
          "label": "ended",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Voiceless: t; voiced: d; t/d: id.",
      "form": "table"
    },
    {
      "id": "ed-endings.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which ending?",
      "columns": [
        "t",
        "d",
        "id"
      ],
      "rows": [
        {
          "label": "missed",
          "answer": [
            0
          ]
        },
        {
          "label": "lived",
          "answer": [
            1
          ]
        },
        {
          "label": "added",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Check the last sound.",
      "form": "table"
    },
    {
      "id": "ed-endings.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which ending?",
      "columns": [
        "t",
        "d",
        "id"
      ],
      "rows": [
        {
          "label": "reached",
          "answer": [
            0
          ]
        },
        {
          "label": "showed",
          "answer": [
            1
          ]
        },
        {
          "label": "printed",
          "answer": [
            2
          ]
        },
        {
          "label": "booked",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Three rules.",
      "form": "table"
    },
    {
      "id": "ed-endings.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the past tense of the verb in the sentence: *Yesterday I (walk) to work.*",
      "fields": [
        {
          "answers": [
            "Yesterday I walked to work."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*walked*: said walkt.",
      "form": "fix"
    },
    {
      "id": "ed-endings.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the past tense: *She (play) well.*",
      "fields": [
        {
          "answers": [
            "She played well."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*played*: said playd.",
      "form": "fix"
    },
    {
      "id": "ed-endings.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the past tense: *We (want) to stay.*",
      "fields": [
        {
          "answers": [
            "We wanted to stay."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*wanted*: an extra syllable.",
      "form": "fix"
    },
    {
      "id": "ed-endings.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the past tense: *He (stop) and (look).*",
      "fields": [
        {
          "answers": [
            "He stopped and looked."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Both said with t.",
      "form": "fix"
    },
    {
      "id": "ed-endings.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the past tense: *They (decide) and (book) tickets.*",
      "fields": [
        {
          "answers": [
            "They decided and booked tickets."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "id, then t.",
      "form": "fix"
    },
    {
      "id": "ed-endings.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the past tense: *I (finish), (check) and (submit) it.*",
      "fields": [
        {
          "answers": [
            "I finished, checked and submitted it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "t, t, id.",
      "form": "fix"
    },
    {
      "id": "ed-endings.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When does *-ed* add an extra syllable? Give an example. [2]",
      "modelAnswer": "Only after a t or d sound.\nFor example: wanted, needed.",
      "form": "short"
    },
    {
      "id": "ed-endings.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does *walked* end with a t sound? [2]",
      "modelAnswer": "The k before -ed is voiceless.\nSo -ed sounds like t: walkt.",
      "form": "short"
    },
    {
      "id": "ed-endings.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the three -ed sounds with one example each. [3]",
      "modelAnswer": "t after voiceless sounds like k, p, s, sh, ch: walked.\nd after voiced sounds and vowels: played.\nAn extra syllable id after t or d: wanted.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
