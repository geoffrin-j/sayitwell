import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). Loaded words: how word choice pushes a view.

export const loadedWords: Topic = {
  id: "loaded-words",
  ...usageLesson("loaded-words", {
    title: "Loaded words: same event, different story",
    summary: "Noticing how word choice pushes a reader: neutral words versus loaded ones (crowd / mob, said / claimed, rose / skyrocketed, protest / riot, plan / scheme), what each version makes you feel, and how to find the facts underneath; comparing two short reports of the same event; and why journalists choose neutral words (a first step towards reporting responsibly).",
    workshop: "Read two reports of the same event. Compare the words, then find the facts.",
    notes: [
      {
        heading: "Same facts, different feeling",
        text: "Two reports can share the same facts but use different words, and leave you feeling very differently:\n- *A **crowd** gathered outside the office.* (neutral)\n- *A **mob** gathered outside the office.* (frightening, negative)\nWords that carry a strong feeling are **loaded**.",
      },
      {
        heading: "Neutral and loaded pairs",
        text: "- crowd → **mob** · protest → **riot** · plan → **scheme**\n- said → **claimed** (doubt) / **admitted** (fault) / **revealed** (a secret)\n- rose → **soared**, **skyrocketed**; fell → **crashed**, **plunged**\n- workers on strike → **workers holding the city to ransom**\nLoaded words aren't always wrong, but they show a **view**, not just facts.",
      },
      {
        heading: "Find the facts underneath",
        tone: "tip",
        text: "Strip out the loaded words and ask: **Who did what, where, when, how many?** That's what you can check. Then decide for yourself how to feel. Good reporting uses **neutral** words and lets readers judge: that's one of the first rules of journalism.",
      },
    ],
    sheet: {
      definitions: [
        { term: "loaded word", meaning: "A word that carries a strong feeling or view." },
        { term: "neutral word", meaning: "States the fact without pushing a feeling." },
        { term: "claimed", meaning: "Said, but suggests doubt." },
      ],
      points: ["Compare: crowd / mob, rose / skyrocketed.", "Find who, what, where, when, how many.", "Good reporting uses neutral words."],
      mistakes: ["taking loaded words as facts", "missing doubt in claimed", "feeling before checking"],
      tip: "Rewrite one loaded sentence with neutral words.",
    },
    read: {
      label: "Two reports",
      title: "The same event, two ways",
      intro: "Both reports describe the same event (invented for this lesson). Compare the words.",
      text: "Report A: About 200 auto drivers held a protest outside the transport office on Tuesday, asking for a fare increase. Traffic on MG Road was slow for two hours. A spokesperson for the drivers said fuel costs had risen sharply. The transport office said it would meet the drivers next week.\n\nReport B: A mob of angry auto drivers brought the city to a standstill on Tuesday, demanding yet another fare hike. Helpless commuters were trapped on MG Road for hours. The drivers' leader claimed fuel costs had skyrocketed. Officials have promised talks, but residents are fed up.",
    },
    choose: [
      { name: "neutral", question: "Which report uses more neutral words?", right: ["Report A", "Yes: protest, said, risen sharply."], wrong: [["Report B", "Mob, claimed, skyrocketed are loaded."], ["Both equally", "B is much more loaded."], ["Neither", "A is mostly neutral."]] },
      { name: "claimed", question: "Report B says the leader *claimed* fuel costs had skyrocketed. What does *claimed* suggest?", right: ["that the writer doubts it", "Yes."], wrong: [["that it's definitely true", "Opposite."], ["that he admitted a fault", "That's *admitted*."], ["nothing; it means said", "It adds doubt."]] },
      { name: "facts", question: "Which is a fact both reports share?", right: ["Auto drivers protested on Tuesday about fares, and traffic on MG Road was affected.", "Yes: the facts underneath."], wrong: [["Residents are fed up.", "Only Report B, and an opinion."], ["The drivers were a mob.", "A loaded word, only in B."], ["Commuters were trapped for many hours.", "A says two hours of slow traffic."]] },
    ],
    teach: {
      prompt: "Teach it: what are loaded words, and how should you read them?",
      model: "Loaded words carry a strong feeling or view, while neutral words just state the fact. A crowd and a mob, said and claimed, rose and skyrocketed can describe the same thing but make you feel very differently. Claimed suggests doubt. When you read, strip out the loaded words and ask who did what, where, when and how many: that's what you can check. Good reporting uses neutral words and lets readers judge for themselves.",
    },
    exam: {
      sort: { question: "Neutral or loaded?", columns: ["neutral", "loaded"], rows: [["crowd", 0], ["mob", 1], ["rose", 0], ["skyrocketed", 1]], why: "Loaded words push a feeling." },
      tap: { question: "Tap the loaded word.", text: "Prices of onions [soared] this week, according to traders.", why: "*soared*: neutral would be *rose sharply*." },
      fix: { question: "Type a neutral word for *mob*.", answers: ["crowd", "group"], why: "*crowd*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "loaded-words.p-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is neutral?",
      "options": [
        {
          "text": "A mob gathered outside.",
          "feedback": "Loaded."
        },
        {
          "text": "A gang descended outside.",
          "feedback": "Loaded."
        },
        {
          "text": "A crowd gathered outside.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A horde stormed outside.",
          "feedback": "Loaded."
        }
      ]
    },
    {
      "id": "loaded-words.p-claimed",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*The minister claimed the roads were repaired.* *Claimed* suggests:",
      "options": [
        {
          "text": "a secret",
          "feedback": "That's *revealed*."
        },
        {
          "text": "doubt",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a fault",
          "feedback": "That's *admitted*."
        },
        {
          "text": "certainty",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "loaded-words.p-rose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the neutral way to report a price rise?",
      "options": [
        {
          "text": "Prices went crazy by 10%.",
          "feedback": "Loaded."
        },
        {
          "text": "Prices rose by 10%.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Prices exploded by 10%.",
          "feedback": "Loaded."
        },
        {
          "text": "Prices skyrocketed by 10%.",
          "feedback": "Loaded."
        }
      ]
    },
    {
      "id": "loaded-words.p-scheme",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*The government's scheme* vs *the government's plan*. Which can sound negative?",
      "options": [
        {
          "text": "neither",
          "feedback": "Scheme can be loaded."
        },
        {
          "text": "scheme (in some contexts, a trick)",
          "correct": true,
          "feedback": "Yes: in India *scheme* is often neutral (a welfare scheme), but it can suggest a trick."
        },
        {
          "text": "both equally",
          "feedback": "Plan is neutral."
        },
        {
          "text": "plan",
          "feedback": "Neutral."
        }
      ]
    },
    {
      "id": "loaded-words.p-facts",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "To find the facts under a loaded report, ask:",
      "options": [
        {
          "text": "is it long?",
          "feedback": "No."
        },
        {
          "text": "who shared it?",
          "feedback": "Not the facts."
        },
        {
          "text": "who did what, where, when and how many?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "how does it make me feel?",
          "feedback": "That's the loading."
        }
      ]
    },
    {
      "id": "loaded-words.p-journalist",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why do good reporters choose neutral words?",
      "options": [
        {
          "text": "to make news boring",
          "feedback": "No."
        },
        {
          "text": "because loaded words are wrong English",
          "feedback": "They're correct English, but they push a view."
        },
        {
          "text": "to save space",
          "feedback": "No."
        },
        {
          "text": "to let readers judge for themselves",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "loaded-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the loaded word.",
      "text": "A [mob] waited at the gate.",
      "explanation": "Neutral: *crowd*.",
      "form": "tap"
    },
    {
      "id": "loaded-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the loaded word.",
      "text": "Fuel prices [skyrocketed] this year.",
      "explanation": "Neutral: *rose sharply*.",
      "form": "tap"
    },
    {
      "id": "loaded-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that adds doubt.",
      "text": "The company [claimed] its product was safe.",
      "explanation": "*claimed*.",
      "form": "tap"
    },
    {
      "id": "loaded-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the loaded word.",
      "text": "Students held a [riot] outside the college, carrying placards and chanting.",
      "explanation": "Peaceful placards: *protest*.",
      "form": "tap"
    },
    {
      "id": "loaded-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the loaded phrase.",
      "text": "Striking workers [held the city to ransom] on Monday.",
      "explanation": "Neutral: *went on strike*.",
      "form": "tap"
    },
    {
      "id": "loaded-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the loaded word.",
      "text": "Shares [crashed] by 2% on Friday.",
      "explanation": "2% isn't a crash: *fell*.",
      "form": "tap"
    },
    {
      "id": "loaded-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Neutral or loaded?",
      "columns": [
        "neutral",
        "loaded"
      ],
      "rows": [
        {
          "label": "said",
          "answer": [
            0
          ]
        },
        {
          "label": "claimed",
          "answer": [
            1
          ]
        },
        {
          "label": "fell",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Loaded words push a feeling.",
      "form": "table"
    },
    {
      "id": "loaded-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Neutral or loaded?",
      "columns": [
        "neutral",
        "loaded"
      ],
      "rows": [
        {
          "label": "protest",
          "answer": [
            0
          ]
        },
        {
          "label": "riot",
          "answer": [
            1
          ]
        },
        {
          "label": "rose",
          "answer": [
            0
          ]
        },
        {
          "label": "soared",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Loaded words push a feeling.",
      "form": "table"
    },
    {
      "id": "loaded-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "What does the loaded word add?",
      "columns": [
        "doubt",
        "fear",
        "drama"
      ],
      "rows": [
        {
          "label": "claimed",
          "answer": [
            0
          ]
        },
        {
          "label": "mob",
          "answer": [
            1
          ]
        },
        {
          "label": "skyrocketed",
          "answer": [
            2
          ]
        },
        {
          "label": "alleged",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Each loaded word adds a feeling.",
      "form": "table"
    },
    {
      "id": "loaded-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type a neutral word for *mob*.",
      "fields": [
        {
          "answers": [
            "crowd",
            "group"
          ],
          "format": "text"
        }
      ],
      "explanation": "*crowd*.",
      "form": "fix"
    },
    {
      "id": "loaded-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type a neutral word for *skyrocketed*.",
      "fields": [
        {
          "answers": [
            "rose",
            "increased",
            "went up"
          ],
          "format": "text"
        }
      ],
      "explanation": "*rose*.",
      "form": "fix"
    },
    {
      "id": "loaded-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type a neutral word for *claimed*.",
      "fields": [
        {
          "answers": [
            "said",
            "stated"
          ],
          "format": "text"
        }
      ],
      "explanation": "*said*.",
      "form": "fix"
    },
    {
      "id": "loaded-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type a neutral word for *riot* (a peaceful event with placards).",
      "fields": [
        {
          "answers": [
            "protest",
            "demonstration"
          ],
          "format": "text"
        }
      ],
      "explanation": "*protest*.",
      "form": "fix"
    },
    {
      "id": "loaded-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type a neutral word for *crashed* (prices fell by 2%).",
      "fields": [
        {
          "answers": [
            "fell",
            "dropped",
            "decreased"
          ],
          "format": "text"
        }
      ],
      "explanation": "*fell*.",
      "form": "fix"
    },
    {
      "id": "loaded-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type a neutral word for *scheme* when you mean a plan.",
      "fields": [
        {
          "answers": [
            "plan",
            "programme"
          ],
          "format": "text"
        }
      ],
      "explanation": "*plan*.",
      "form": "fix"
    },
    {
      "id": "loaded-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a loaded word? Give an example with its neutral partner. [2]",
      "modelAnswer": "A word that carries a strong feeling or view.\nFor example, mob is loaded and crowd is neutral.",
      "form": "short"
    },
    {
      "id": "loaded-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you find the facts in a report full of loaded words? [2]",
      "modelAnswer": "Strip out the loaded words.\nAsk who did what, where, when and how many.",
      "form": "short"
    },
    {
      "id": "loaded-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Rewrite *An angry mob of drivers brought the city to a standstill* with neutral words, and explain one change. [3]",
      "modelAnswer": "About 200 drivers protested, and traffic slowed in the city.\nMob became drivers or a crowd, because mob suggests danger.\nBrought the city to a standstill became traffic slowed, which can be checked.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
