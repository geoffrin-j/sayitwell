import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation (docs/english.md): v and w, often merged by speakers of many Indian languages.

export const vW: Topic = {
  id: "v-w",
  ...usageLesson("v-w", {
    title: "Sounds: v and w",
    summary: "Hearing and saying the difference between v (top teeth on the bottom lip: very, vest, village) and w (round lips, no teeth: wet, west, window), which many Indian languages treat as one sound, with listen-and-repeat practice.",
    workshop: "Listen and choose the word you hear, then practise saying the pairs.",
    notes: [
      {
        heading: "Why it matters",
        text: "Many Indian languages have one sound between English **v** and **w**, so *vest* and *west*, or *vine* and *wine*, can sound the same. Listeners elsewhere may hear the wrong word. The fix is all about your **lips and teeth**.",
      },
      {
        heading: "How to make each sound",
        text: "- **v**: rest your **top teeth lightly on your bottom lip** and push air out with your voice on. You should feel a buzz on your lip. *very, vest, village, seven, have*\n- **w**: **round your lips** like a small *o*, **no teeth touching**, then open into the vowel. *wet, west, window, away, quick*\nCheck in a mirror: for **v** you see your top teeth; for **w** you don't.",
      },
      {
        heading: "Pairs to practise",
        text: "- **vest / west** · **vine / wine** · **veil / whale** · **vet / wet** · **verse / worse**\n- Sentences: *We have very good weather.* · *I'll wait for the van at the west gate.*",
      },
      {
        heading: "Spelling tips",
        tone: "example",
        text: "- *wh* is usually said like **w**: *what, where, when, white*.\n- *qu* has a **w** sound: *quick* = *kwick*.\n- Silent **w**: *write, wrong, answer, two*.",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *wery* for **very** (in speech and in spelling)\n- *vest* for **west**, *vine* for **wine**\n- Biting the lip for **w** (*vindow* for **window**)" },
    ],
    sheet: {
      definitions: [
        { term: "v", meaning: "Top teeth on bottom lip, voice on: very, vest." },
        { term: "w", meaning: "Round lips, no teeth: wet, west, window." },
      ],
      points: ["Mirror test: teeth visible = v.", "wh is usually w: what, where.", "Silent w: write, wrong, answer."],
      mistakes: ["wery for very", "vest / west mixed", "vindow for window"],
      tip: "v = teeth on lip; w = round lips.",
    },
    choose: [
      { name: "vest", question: "Listen. Which word do you hear?", say: "vest", right: ["vest", "Yes: teeth on lip, a v."], wrong: [["west", "*west* starts with round lips: w."], ["best", "That starts with b."], ["rest", "That starts with r."]] },
      { name: "wine", question: "Listen. Which word do you hear?", say: "wine", right: ["wine", "Yes: round lips, a w."], wrong: [["vine", "*vine* has teeth on the lip: v."], ["fine", "That starts with f."], ["line", "That starts with l."]] },
      { name: "worse", question: "Listen. Which word do you hear?", say: "worse", right: ["worse", "Yes: w."], wrong: [["verse", "*verse* starts with v."], ["purse", "That starts with p."], ["nurse", "That starts with n."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. Watch your lips and teeth: v = teeth on lip, w = round lips.",
      lines: ["very well", "vest and west", "We have very good weather.", "I'll wait for the van at the west gate.", "Which village is the view from?"],
    },
    teach: {
      prompt: "Teach it: how do you say v and w differently?",
      model: "For v, rest your top teeth lightly on your bottom lip and push air out with your voice on, so you feel a buzz, as in very and vest. For w, round your lips like a small o with no teeth touching, then open into the vowel, as in wet and west. In a mirror you see your top teeth for v but not for w. Wh is usually a w sound, as in what, and some w's are silent, as in write.",
    },
    exam: {
      sort: { question: "Which sound does each word start with?", columns: ["v", "w"], rows: [["village", 0], ["window", 1], ["vote", 0], ["what", 1]], why: "*wh* is usually w." },
      tap: { question: "Tap the word with a silent w.", text: "Please [write] your answer on the white board.", why: "*write*: the w is silent." },
      fix: { question: "Correct the spelling and type it: *The food was wery good.*", answers: ["The food was very good."], why: "*very* starts with v." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "v-w.p-vet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "bet",
          "feedback": "That starts with b."
        },
        {
          "text": "vet",
          "correct": true,
          "feedback": "Yes: teeth on the lip, a v."
        },
        {
          "text": "set",
          "feedback": "That starts with s."
        },
        {
          "text": "wet",
          "feedback": "*wet* starts with round lips: w."
        }
      ],
      "say": "vet"
    },
    {
      "id": "v-w.p-wail",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "pale",
          "feedback": "That starts with p."
        },
        {
          "text": "sail",
          "feedback": "That starts with s."
        },
        {
          "text": "whale",
          "correct": true,
          "feedback": "Yes: round lips, a w sound."
        },
        {
          "text": "veil",
          "feedback": "*veil* starts with v."
        }
      ],
      "say": "whale"
    },
    {
      "id": "v-w.p-vary",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "merry",
          "feedback": "That starts with m."
        },
        {
          "text": "very",
          "correct": true,
          "feedback": "Yes: v."
        },
        {
          "text": "berry",
          "feedback": "That starts with b."
        },
        {
          "text": "wary",
          "feedback": "*wary* starts with w."
        }
      ],
      "say": "very"
    },
    {
      "id": "v-w.p-west",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Which word do you hear?",
      "options": [
        {
          "text": "vest",
          "feedback": "*vest* starts with v."
        },
        {
          "text": "west",
          "correct": true,
          "feedback": "Yes: w."
        },
        {
          "text": "rest",
          "feedback": "That starts with r."
        },
        {
          "text": "best",
          "feedback": "That starts with b."
        }
      ],
      "say": "west"
    },
    {
      "id": "v-w.p-lips",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How do you make the w sound?",
      "options": [
        {
          "text": "Close your lips and open them.",
          "feedback": "That's b or p."
        },
        {
          "text": "Put your tongue between your teeth.",
          "feedback": "That's th."
        },
        {
          "text": "Round your lips; teeth don't touch them.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Put your top teeth on your bottom lip.",
          "feedback": "That's v."
        }
      ]
    },
    {
      "id": "v-w.p-sentence",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Which sentence do you hear?",
      "options": [
        {
          "text": "We wisited a willage in the vest.",
          "feedback": "The v and w are swapped."
        },
        {
          "text": "Ve visited a village in the west.",
          "feedback": "*We* starts with w."
        },
        {
          "text": "We visited a village in the west.",
          "correct": true,
          "feedback": "Yes: v, v, w."
        },
        {
          "text": "We visited a willage in the west.",
          "feedback": "*village* starts with v."
        }
      ],
      "say": "We visited a village in the west."
    },
    {
      "id": "v-w.p-tap-e1",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two words that start with a v sound.",
      "text": "I [visit] my aunt every [Vijayadashami].",
      "explanation": "v: teeth on lip.",
      "form": "tap"
    },
    {
      "id": "v-w.p-tap-e2",
      "kind": "tap",
      "marks": 2,
      "level": "easy",
      "question": "Tap the two words that start with a w sound.",
      "text": "[Will] you open the [window]?",
      "explanation": "w: round lips.",
      "form": "tap"
    },
    {
      "id": "v-w.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that starts with a w sound, though it's spelt with o.",
      "text": "I have [one] brother and two sisters.",
      "explanation": "*one* is said *wun*.",
      "form": "tap"
    },
    {
      "id": "v-w.p-tap-a2",
      "kind": "tap",
      "marks": 2,
      "level": "average",
      "question": "Tap the two words with a v sound.",
      "text": "We [moved] to a new house with a [view].",
      "explanation": "*moved*, *view*.",
      "form": "tap"
    },
    {
      "id": "v-w.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word spelt with *wh* that starts with a w sound.",
      "text": "Tell me [what] you need by Friday.",
      "explanation": "*what*: w.",
      "form": "tap"
    },
    {
      "id": "v-w.p-tap-d2",
      "kind": "tap",
      "marks": 3,
      "level": "difficult",
      "question": "Tap the three words with a v sound.",
      "text": "Our [vendor] [delivered] the [vegetables] late.",
      "explanation": "v: teeth on lip.",
      "form": "tap"
    },
    {
      "id": "v-w.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "v or w sound at the start?",
      "columns": [
        "v",
        "w"
      ],
      "rows": [
        {
          "label": "van",
          "answer": [
            0
          ]
        },
        {
          "label": "wall",
          "answer": [
            1
          ]
        },
        {
          "label": "voice",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Listen to the first sound.",
      "form": "table"
    },
    {
      "id": "v-w.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "v or w sound at the start?",
      "columns": [
        "v",
        "w"
      ],
      "rows": [
        {
          "label": "one",
          "answer": [
            1
          ]
        },
        {
          "label": "why",
          "answer": [
            1
          ]
        },
        {
          "label": "video",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "*one* and *why* start with w.",
      "form": "table"
    },
    {
      "id": "v-w.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which sound does the word contain?",
      "columns": [
        "v",
        "w",
        "both"
      ],
      "rows": [
        {
          "label": "view",
          "answer": [
            0
          ]
        },
        {
          "label": "wave",
          "answer": [
            2
          ]
        },
        {
          "label": "away",
          "answer": [
            1
          ]
        },
        {
          "label": "reviewed",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "*wave* has w then v.",
      "form": "table"
    },
    {
      "id": "v-w.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "This learner writes the way they speak. Correct the spelling and type it: *It is wery hot.*",
      "fields": [
        {
          "answers": [
            "It is very hot."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*very*.",
      "form": "fix"
    },
    {
      "id": "v-w.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the spelling and type it: *Ve are late.*",
      "fields": [
        {
          "answers": [
            "We are late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*We*.",
      "form": "fix"
    },
    {
      "id": "v-w.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the spelling and type it: *I wisited Wellore.*",
      "fields": [
        {
          "answers": [
            "I visited Vellore."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*visited*, *Vellore*.",
      "form": "fix"
    },
    {
      "id": "v-w.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the spelling and type it: *The van vill vait.*",
      "fields": [
        {
          "answers": [
            "The van will wait."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*will wait*.",
      "form": "fix"
    },
    {
      "id": "v-w.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the spelling and type it: *Ve vent to a wery big willage.*",
      "fields": [
        {
          "answers": [
            "We went to a very big village."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Swap each one.",
      "form": "fix"
    },
    {
      "id": "v-w.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the spelling and type it: *Vhat is the wenue?*",
      "fields": [
        {
          "answers": [
            "What is the venue?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*What*, *venue*.",
      "form": "fix"
    },
    {
      "id": "v-w.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How is a v sound made differently from a w sound? [2]",
      "modelAnswer": "For v, the top teeth touch the bottom lip.\nFor w, the lips are rounded and the teeth don't touch them.",
      "form": "short"
    },
    {
      "id": "v-w.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two pairs of words that differ only by v and w. [2]",
      "modelAnswer": "vest and west.\nvet and wet (or very and wary).",
      "form": "short"
    },
    {
      "id": "v-w.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why does mixing up v and w matter at work, and how can you practise? [3]",
      "modelAnswer": "Listeners may hear the wrong word, such as west for vest.\nIt can make speech harder to follow on calls.\nPractise pairs slowly, checking the teeth for v and round lips for w, then speed up.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
