import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation: common sound swaps (z/j/s, f/p, sh/s) and softer t and d.

export const soundSwaps: Topic = {
  id: "sound-swaps",
  ...usageLesson("sound-swaps", {
    title: "Sound swaps: zero not jero, fan not pan",
    summary: "Sounds that get swapped by speakers of many Indian languages, and how to make each one: z (a buzzing s: zero, zoo, busy, not jero or sero), f (top teeth on the lip: fan, coffee, not pan or kopi), sh and s (sheet and seat are different words), and English t and d (tongue on the ridge behind the teeth, lighter than the hard Indian t and d); listen-and-choose and listen-and-repeat practice. Check which swaps you make; most speakers make only one or two.",
    workshop: "Listen and choose the word you hear, then practise the pairs.",
    notes: [
      {
        heading: "Find your swaps",
        text: "Speakers of different Indian languages swap different sounds. Most people make only **one or two** of these. Record yourself saying the pairs below and listen: those are the ones to practise.",
      },
      {
        heading: "z: a buzzing s",
        text: "Make an **s**, then switch your voice on: you'll feel a buzz. That's **z**.\n- **zero**, **zoo**, **zip**, **busy**, **easy**, **lazy**, **is** (*iz*), **was** (*woz*)\n- Not *jero* / *joo* (a j sound) or *sero* (no buzz).\n- Pairs: **zip / sip**, **zeal / seal**, **buzz / bus**",
      },
      {
        heading: "f: teeth on the lip",
        text: "Rest your **top teeth on your bottom lip** and blow (no voice). Not lips together, which makes **p**.\n- **fan**, **fine**, **coffee**, **office**, **phone** (*ph* = f)\n- Pairs: **fan / pan**, **fine / pine**, **fair / pair**",
      },
      {
        heading: "sh and s; t and d",
        text: "- **sh**: lips pushed forward, tongue back: **she**, **sheet**, **shock**. **s**: lips spread, tongue forward: **see**, **seat**, **sock**. *sheet* and *seat* are different words.\n- **t** and **d**: the tip of your tongue taps the **ridge just behind your top teeth**, lightly. The Indian **ṭ** and **ḍ** (tongue curled back) sound heavy in English; keep them light: **time**, **today**, **don't**.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *jero*, *joo* → **zero**, **zoo**\n- *pan* for **fan**, *kopi* for **coffee**\n- *seat* for **sheet** (or the other way round)\n- a heavy, curled-back *ṭ* in **time**, **today**" },
    ],
    sheet: {
      definitions: [
        { term: "z", meaning: "s with voice on: zero, busy, is." },
        { term: "f", meaning: "Top teeth on bottom lip: fan, phone." },
        { term: "sh / s", meaning: "sheet ≠ seat." },
        { term: "t, d", meaning: "Light tap on the ridge behind the teeth." },
      ],
      points: ["Most people swap only one or two sounds.", "Record yourself on the pairs.", "ph is usually f: phone, photo."],
      mistakes: ["jero / sero for zero", "pan for fan", "seat for sheet", "heavy curled-back t"],
      tip: "Put a hand on your throat: z buzzes, s doesn't.",
    },
    choose: [
      { name: "zip", question: "Listen. Which word do you hear?", say: "zip", right: ["zip", "Yes: a buzzing z."], wrong: [["sip", "*sip* starts with s, no buzz."], ["chip", "That starts with ch."], ["ship", "That starts with sh."]] },
      { name: "fan", question: "Listen. Which word do you hear?", say: "fan", right: ["fan", "Yes: teeth on lip, f."], wrong: [["pan", "*pan*: lips together, p."], ["van", "That starts with v."], ["ban", "That starts with b."]] },
      { name: "sheet", question: "Listen. Which word do you hear?", say: "sheet", right: ["sheet", "Yes: sh."], wrong: [["seat", "*seat* starts with s."], ["cheat", "That starts with ch."], ["feet", "That starts with f."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Feel the buzz on z, teeth on lip for f.",
      lines: ["zero, zoo, busy, easy", "fan, fine, coffee, phone", "she sells sea shells", "Is the zoo open today?", "Find the file in the office, please."],
    },
    teach: {
      prompt: "Teach it: which sounds get swapped, and how do you fix them?",
      model: "Speakers of many Indian languages swap a few sounds, but most people only swap one or two, so record yourself and find yours. Z is an s with your voice on, so it buzzes: zero, not jero. F is made with your top teeth on your bottom lip: fan, not pan. Sh pushes the lips forward, s spreads them: sheet and seat are different words. English t and d are a light tap of the tongue on the ridge behind your top teeth, not the heavy curled-back sound.",
    },
    exam: {
      sort: { question: "Which sound does each word start with?", columns: ["z", "f", "sh"], rows: [["zero", 0], ["phone", 1], ["shop", 2], ["zone", 0]], why: "*ph* = f." },
      tap: { question: "Tap the word that starts with an f sound, though it's spelt with ph.", text: "I left my [phone] at the office.", why: "*phone*: ph = f." },
      fix: { question: "This learner writes the way they speak. Type the correct word: *jero*", answers: ["zero"], why: "*zero*: a buzzing z.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "sound-swaps.p-zoo",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "shoe",
          "feedback": "That starts with sh."
        },
        {
          "text": "zoo",
          "correct": true,
          "feedback": "Yes: a buzzing z."
        },
        {
          "text": "sue",
          "feedback": "*sue* starts with s."
        },
        {
          "text": "Jew",
          "feedback": "That starts with j."
        }
      ],
      "say": "zoo"
    },
    {
      "id": "sound-swaps.p-fine",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "line",
          "feedback": "That starts with l."
        },
        {
          "text": "vine",
          "feedback": "That starts with v."
        },
        {
          "text": "pine",
          "feedback": "*pine*: lips together, p."
        },
        {
          "text": "fine",
          "correct": true,
          "feedback": "Yes: f."
        }
      ],
      "say": "fine"
    },
    {
      "id": "sound-swaps.p-seat",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "sheet",
          "feedback": "*sheet* starts with sh."
        },
        {
          "text": "feet",
          "feedback": "That starts with f."
        },
        {
          "text": "cheat",
          "feedback": "That starts with ch."
        },
        {
          "text": "seat",
          "correct": true,
          "feedback": "Yes: s."
        }
      ],
      "say": "seat"
    },
    {
      "id": "sound-swaps.p-z",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How do you make a z sound?",
      "options": [
        {
          "text": "Put your tongue between your teeth.",
          "feedback": "That's th."
        },
        {
          "text": "Make a j sound.",
          "feedback": "That's a different sound."
        },
        {
          "text": "Make an s, then switch your voice on.",
          "correct": true,
          "feedback": "Yes: it buzzes."
        },
        {
          "text": "Close your lips.",
          "feedback": "That's p or b."
        }
      ]
    },
    {
      "id": "sound-swaps.p-f",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How do you make an f sound?",
      "options": [
        {
          "text": "Top teeth on the bottom lip, then blow.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Round your lips.",
          "feedback": "That's w."
        },
        {
          "text": "Both lips together, then open.",
          "feedback": "That's p."
        },
        {
          "text": "Tongue on the ridge behind the teeth.",
          "feedback": "That's t or d."
        }
      ]
    },
    {
      "id": "sound-swaps.p-ph",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*phone* starts with which sound?",
      "options": [
        {
          "text": "v",
          "feedback": "No."
        },
        {
          "text": "f",
          "correct": true,
          "feedback": "Yes: ph = f."
        },
        {
          "text": "p and h",
          "feedback": "No."
        },
        {
          "text": "p",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "sound-swaps.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that starts with a z sound.",
      "text": "The number is [zero].",
      "explanation": "z: a buzzing s.",
      "form": "tap"
    },
    {
      "id": "sound-swaps.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that starts with an f sound, spelt ph.",
      "text": "Please send a [photo].",
      "explanation": "ph = f.",
      "form": "tap"
    },
    {
      "id": "sound-swaps.p-tap-a1",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words with a z sound (spelt s).",
      "text": "She [is] very [busy] today.",
      "explanation": "*is* = iz; *busy* = bizy.",
      "form": "tap"
    },
    {
      "id": "sound-swaps.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that starts with sh.",
      "text": "I need a clean [sheet] for the bed.",
      "explanation": "sh, not s.",
      "form": "tap"
    },
    {
      "id": "sound-swaps.p-tap-d1",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three words with an f sound.",
      "text": "My [friend] left his [phone] at the [office].",
      "explanation": "f, ph, ff.",
      "form": "tap"
    },
    {
      "id": "sound-swaps.p-tap-d2",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two words with a z sound.",
      "text": "It's [easy] to find the [zoo].",
      "explanation": "*easy* = eezy; *zoo*.",
      "form": "tap"
    },
    {
      "id": "sound-swaps.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "z or s sound?",
      "columns": [
        "z",
        "s"
      ],
      "rows": [
        {
          "label": "zoo",
          "answer": [
            0
          ]
        },
        {
          "label": "sun",
          "answer": [
            1
          ]
        },
        {
          "label": "zip",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "z buzzes.",
      "form": "table"
    },
    {
      "id": "sound-swaps.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "f or p sound at the start?",
      "columns": [
        "f",
        "p"
      ],
      "rows": [
        {
          "label": "fan",
          "answer": [
            0
          ]
        },
        {
          "label": "pan",
          "answer": [
            1
          ]
        },
        {
          "label": "phone",
          "answer": [
            0
          ]
        },
        {
          "label": "pine",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "ph = f.",
      "form": "table"
    },
    {
      "id": "sound-swaps.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which sound?",
      "columns": [
        "z",
        "f",
        "sh"
      ],
      "rows": [
        {
          "label": "busy (s)",
          "answer": [
            0
          ]
        },
        {
          "label": "coffee (ff)",
          "answer": [
            1
          ]
        },
        {
          "label": "sugar (s)",
          "answer": [
            2
          ]
        },
        {
          "label": "is (s)",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "*sugar* starts with sh.",
      "form": "table"
    },
    {
      "id": "sound-swaps.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Type the correct word: *jero*",
      "fields": [
        {
          "answers": [
            "zero"
          ],
          "format": "text"
        }
      ],
      "explanation": "*zero*.",
      "form": "fix"
    },
    {
      "id": "sound-swaps.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Type the correct word: *pan* (the machine that cools the room)",
      "fields": [
        {
          "answers": [
            "fan"
          ],
          "format": "text"
        }
      ],
      "explanation": "*fan*.",
      "form": "fix"
    },
    {
      "id": "sound-swaps.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "This learner writes the way they speak. Type the correct word: *kopi*",
      "fields": [
        {
          "answers": [
            "coffee"
          ],
          "format": "text"
        }
      ],
      "explanation": "*coffee*.",
      "form": "fix"
    },
    {
      "id": "sound-swaps.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "This learner writes the way they speak. Type the correct word: *seet* (for the bed)",
      "fields": [
        {
          "answers": [
            "sheet"
          ],
          "format": "text"
        }
      ],
      "explanation": "*sheet*.",
      "form": "fix"
    },
    {
      "id": "sound-swaps.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "This learner writes the way they speak. Type the correct word: *ijy* (not difficult)",
      "fields": [
        {
          "answers": [
            "easy"
          ],
          "format": "text"
        }
      ],
      "explanation": "*easy*.",
      "form": "fix"
    },
    {
      "id": "sound-swaps.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "This learner writes the way they speak. Type the correct word: *offis*",
      "fields": [
        {
          "answers": [
            "office"
          ],
          "format": "text"
        }
      ],
      "explanation": "*office*.",
      "form": "fix"
    },
    {
      "id": "sound-swaps.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you make z and f sounds? [2]",
      "modelAnswer": "Z is an s with your voice on, so it buzzes.\nF is top teeth on the bottom lip, then blow.",
      "form": "short"
    },
    {
      "id": "sound-swaps.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why record yourself saying sound pairs? [2]",
      "modelAnswer": "Most people swap only one or two sounds.\nRecording shows which ones you need to practise.",
      "form": "short"
    },
    {
      "id": "sound-swaps.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe how English t and d are made, and how they differ from a hard Indian t. [3]",
      "modelAnswer": "The tip of the tongue lightly taps the ridge just behind the top teeth.\nThe Indian hard t curls the tongue back and sounds heavy.\nKeep English t and d light: time, today, don't.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
