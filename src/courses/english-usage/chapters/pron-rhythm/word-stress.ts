import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well pronunciation (docs/english.md): word stress.

export const wordStress: Topic = {
  id: "word-stress",
  ...usageLesson("word-stress", {
    title: "Word stress: PHOtograph, phoTOgrapher",
    summary: "Putting the stress on the right syllable, which makes English easier to understand than perfect sounds: common patterns (most two-syllable nouns stress the first syllable, most verbs the second), word families that move the stress (PHOtograph, phoTOgrapher, photoGRAPHic), and pairs like REcord / reCORD.",
    workshop: "Listen and choose where the stress is, then practise saying the words.",
    notes: [
      {
        heading: "Why stress matters most",
        text: "In English, one syllable of each longer word is **stronger**: louder, longer and higher. If the stress is in the wrong place, listeners may not recognise the word at all, even if every sound is right. *deVELopment*, not *DEvelopment*; *comPUter*, not *COMputer*.",
      },
      {
        heading: "Useful patterns",
        text: "- Most **two-syllable nouns and adjectives** stress the **first** syllable: **TA**ble, **HAP**py, **OF**fice, **MO**ney\n- Most **two-syllable verbs** stress the **second**: be**GIN**, de**CIDE**, re**PLY**, ex**PLAIN**\n- Words ending **-tion, -sion, -ic** stress the syllable **just before**: infor**MA**tion, de**CI**sion, eco**NOM**ic\n- Same spelling, different jobs: **RE**cord (noun) / re**CORD** (verb), **PRE**sent (noun) / pre**SENT** (verb), **OB**ject / ob**JECT**",
      },
      {
        heading: "Word families move the stress",
        text: "- **PHO**tograph · pho**TO**grapher · photo**GRA**phic\n- **E**conomy? No: e**CO**nomy · eco**NO**mic\n- **AC**ademy? No: a**CA**demy · aca**DE**mic",
      },
      {
        heading: "Common workplace words",
        tone: "example",
        text: "de**VEL**opment · **MAN**agement · **CA**tegory · **COL**league · **HO**tel? No: ho**TEL** · **E**vent? No: e**VENT** · **COM**fortable · **IN**teresting",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *DEvelopment* → **deVELopment**\n- *HOtel* → **hoTEL**\n- *comFORtable* → **COMfortable**\n- *photoGRAPHer* → **phoTOgrapher**" },
      {
        heading: "On your own",
        tone: "tip",
        text: "A learner's dictionary shows the stress: the mark ˈ comes just before the strong syllable, so /ɪˈkɒnəmi/ is e-CON-o-my. Check the stress whenever you learn a new long word.",
      },
    ],
    sheet: {
      definitions: [{ term: "Word stress", meaning: "One syllable is louder, longer and higher: deVELopment." }],
      points: ["Two-syllable nouns: first syllable. Verbs: second.", "-tion / -ic: stress just before.", "REcord (noun) / reCORD (verb)."],
      mistakes: ["DEvelopment", "HOtel", "comFORtable"],
      tip: "Clap the syllables and make one clap louder.",
    },
    choose: [
      { name: "develop", question: "Listen. Where is the stress in *development*?", say: "development", right: ["de-VEL-op-ment", "Yes. Second syllable."], wrong: [["DE-vel-op-ment", "Not the first."], ["de-vel-OP-ment", "Not the third."], ["de-vel-op-MENT", "Not the last."]] },
      { name: "record-verb", question: "\"Please ___ the meeting.\" How is *record* stressed here?", say: "Please record the meeting.", right: ["re-CORD (a verb)", "Yes. Verbs stress the second syllable."], wrong: [["RE-cord", "That's the noun."], ["RE-CORD", "Only one syllable is stressed."], ["No stress", "Every word has a stressed syllable."]] },
      { name: "photographer", question: "Listen. Where is the stress in *photographer*?", say: "photographer", right: ["pho-TO-gra-pher", "Yes. Second syllable."], wrong: [["PHO-to-gra-pher", "That's like *photograph*: the stress moves."], ["pho-to-GRA-pher", "Not the third."], ["pho-to-gra-PHER", "Not the last."]] },
    ],
    speak: {
      prompt: "Listen to each word, then say it, making the stressed syllable (in capitals in your head) louder and longer.",
      lines: ["development", "photograph, photographer, photographic", "information", "comfortable", "Please record the record."],
    },
    teach: {
      prompt: "Teach it: what is word stress and why does it matter?",
      model: "In longer English words one syllable is stressed, said louder, longer and higher, as in deVELopment. Wrong stress can make a word hard to recognise even if the sounds are right. Most two-syllable nouns stress the first syllable and most verbs the second, so REcord is a noun and reCORD a verb. Words ending in -tion or -ic stress the syllable just before, and stress can move within a word family: PHOtograph, phoTOgrapher.",
    },
    exam: {
      sort: { question: "Noun or verb, by its stress?", columns: ["Noun (first syllable)", "Verb (second syllable)"], rows: [["PREsent", 0], ["preSENT", 1], ["OBject", 0], ["obJECT", 1]], why: "Nouns stress the first; verbs the second." },
      tap: { question: "Tap the word usually stressed on its second syllable.", text: "We stayed in a small [hotel] near the office.", why: "*hoTEL*." },
      fix: { question: "Type the person who takes photographs (stress: pho-TO-gra-pher).", answers: ["photographer"], why: "*photographer*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "word-stress.p-photo",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Where is the stress in *photograph*?",
      "options": [
        {
          "text": "PHO-to-graph",
          "correct": true,
          "feedback": "Yes: first syllable."
        },
        {
          "text": "pho-to-GRAPH",
          "feedback": "No."
        },
        {
          "text": "No stress",
          "feedback": "Every word has stress."
        },
        {
          "text": "pho-TO-graph",
          "feedback": "That's the pattern of *photographer*."
        }
      ],
      "say": "photograph"
    },
    {
      "id": "word-stress.p-photoer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Listen. Where is the stress in *photographer*?",
      "options": [
        {
          "text": "pho-TO-gra-pher",
          "correct": true,
          "feedback": "Yes: second syllable."
        },
        {
          "text": "PHO-to-gra-pher",
          "feedback": "The stress moves."
        },
        {
          "text": "pho-to-GRA-pher",
          "feedback": "No."
        },
        {
          "text": "pho-to-gra-PHER",
          "feedback": "No."
        }
      ],
      "say": "photographer"
    },
    {
      "id": "word-stress.p-hotel",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Listen. Where is the stress in *hotel*?",
      "options": [
        {
          "text": "HO-tel",
          "feedback": "An exception: ho-TEL."
        },
        {
          "text": "ho-TEL",
          "correct": true,
          "feedback": "Yes: second syllable."
        },
        {
          "text": "No stress",
          "feedback": "No."
        },
        {
          "text": "Both equally",
          "feedback": "One is stronger."
        }
      ],
      "say": "hotel"
    },
    {
      "id": "word-stress.p-noun",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*I'd like a REcord of the meeting.* Here *record* is…",
      "options": [
        {
          "text": "a noun (stress first)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "both",
          "feedback": "One here."
        },
        {
          "text": "a verb (stress second)",
          "feedback": "Nouns: REcord."
        },
        {
          "text": "an adjective",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "word-stress.p-verb",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is the verb?",
      "options": [
        {
          "text": "re-CORD",
          "correct": true,
          "feedback": "Yes: verbs often stress the second syllable."
        },
        {
          "text": "PRE-sent (a gift)",
          "feedback": "Noun."
        },
        {
          "text": "RE-cord",
          "feedback": "That's the noun."
        },
        {
          "text": "OB-ject (a thing)",
          "feedback": "Noun."
        }
      ]
    },
    {
      "id": "word-stress.p-develop",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Listen. Where is the stress in *development*?",
      "options": [
        {
          "text": "de-vel-OP-ment",
          "feedback": "No."
        },
        {
          "text": "de-VEL-op-ment",
          "correct": true,
          "feedback": "Yes: second syllable."
        },
        {
          "text": "DE-vel-op-ment",
          "feedback": "No."
        },
        {
          "text": "de-vel-op-MENT",
          "feedback": "No."
        }
      ],
      "say": "development"
    },
    {
      "id": "word-stress.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word stressed on the second syllable.",
      "text": "Let's [begin] the meeting.",
      "explanation": "*be-GIN*.",
      "form": "tap"
    },
    {
      "id": "word-stress.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word stressed on the first syllable.",
      "text": "Bring your [doctor] the report.",
      "explanation": "*DOC-tor*.",
      "form": "tap"
    },
    {
      "id": "word-stress.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word stressed on the second syllable.",
      "text": "We need to [discuss] the plan.",
      "explanation": "*dis-CUSS*.",
      "form": "tap"
    },
    {
      "id": "word-stress.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the verb stressed on the second syllable.",
      "text": "They will [present] the results.",
      "explanation": "Verb: *pre-SENT*.",
      "form": "tap"
    },
    {
      "id": "word-stress.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word stressed on the first syllable.",
      "text": "She'll [manage] it alone.",
      "explanation": "*MAN-age*.",
      "form": "tap"
    },
    {
      "id": "word-stress.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word stressed on the third syllable.",
      "text": "This is an [economic] report.",
      "explanation": "*e-co-NOM-ic*.",
      "form": "tap"
    },
    {
      "id": "word-stress.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Stress on the first or second syllable?",
      "columns": [
        "first",
        "second"
      ],
      "rows": [
        {
          "label": "table",
          "answer": [
            0
          ]
        },
        {
          "label": "return",
          "answer": [
            1
          ]
        },
        {
          "label": "window",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Most two-syllable nouns: first.",
      "form": "table"
    },
    {
      "id": "word-stress.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Stress on the first or second syllable?",
      "columns": [
        "first",
        "second"
      ],
      "rows": [
        {
          "label": "decide",
          "answer": [
            1
          ]
        },
        {
          "label": "office",
          "answer": [
            0
          ]
        },
        {
          "label": "prefer",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Many verbs: second.",
      "form": "table"
    },
    {
      "id": "word-stress.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Noun or verb from the stress?",
      "columns": [
        "noun",
        "verb"
      ],
      "rows": [
        {
          "label": "an OB-ject",
          "answer": [
            0
          ]
        },
        {
          "label": "to ob-JECT",
          "answer": [
            1
          ]
        },
        {
          "label": "a PRO-duce stall",
          "answer": [
            0
          ]
        },
        {
          "label": "to pro-DUCE",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Nouns first, verbs second.",
      "form": "table"
    },
    {
      "id": "word-stress.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word from the family with stress on the second syllable: *photograph, photographer, photographic*",
      "fields": [
        {
          "answers": [
            "photographer"
          ],
          "format": "text"
        }
      ],
      "explanation": "*pho-TO-gra-pher*.",
      "form": "fix"
    },
    {
      "id": "word-stress.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word stressed on the second syllable: *hotel, doctor*",
      "fields": [
        {
          "answers": [
            "hotel"
          ],
          "format": "text"
        }
      ],
      "explanation": "*ho-TEL*.",
      "form": "fix"
    },
    {
      "id": "word-stress.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the verb form, stressed on the second syllable, in this sentence: *Please (record) the call.*",
      "fields": [
        {
          "answers": [
            "Please record the call."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*re-CORD*.",
      "form": "fix"
    },
    {
      "id": "word-stress.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word stressed on the first syllable: *suggest, comfortable*",
      "fields": [
        {
          "answers": [
            "comfortable"
          ],
          "format": "text"
        }
      ],
      "explanation": "*COM-for-ta-ble*.",
      "form": "fix"
    },
    {
      "id": "word-stress.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word stressed on the third syllable: *economy, economic*",
      "fields": [
        {
          "answers": [
            "economic"
          ],
          "format": "text"
        }
      ],
      "explanation": "*e-co-NOM-ic*.",
      "form": "fix"
    },
    {
      "id": "word-stress.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word stressed on the second syllable: *develop, company*",
      "fields": [
        {
          "answers": [
            "develop"
          ],
          "format": "text"
        }
      ],
      "explanation": "*de-VEL-op*.",
      "form": "fix"
    },
    {
      "id": "word-stress.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is word stress important? [2]",
      "modelAnswer": "Listeners recognise words mostly by their stress.\nWrong stress can make a word hard to understand even if the sounds are right.",
      "form": "short"
    },
    {
      "id": "word-stress.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give a pattern for stress in two-syllable nouns and verbs, with examples. [2]",
      "modelAnswer": "Most two-syllable nouns stress the first syllable, e.g. TA-ble.\nMany verbs stress the second, e.g. de-CIDE.",
      "form": "short"
    },
    {
      "id": "word-stress.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How does the stress move in *photograph*, *photographer* and *photographic*? [3]",
      "modelAnswer": "PHO-to-graph stresses the first syllable.\npho-TO-gra-pher stresses the second.\npho-to-GRAPH-ic stresses the third.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
