import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 20 (Vocabulary and tone). Everyday phrasal verbs.

export const phrasalDaily: Topic = {
  id: "phrasal-daily",
  ...usageLesson("phrasal-daily", {
    title: "Everyday phrasal verbs: pick up, run out of, look forward to",
    summary: "Phrasal verbs for daily life (pick up, drop off, turn on/off/up/down, look after, look for, run out of, give up, find out, get along with, come across, throw away), pairs that are easy to mix up (look for / look after, turn on / turn up), and look forward to + -ing (looking forward to meeting you).",
    notes: [
      {
        heading: "Around the house and town",
        text: "- **pick up** = collect: I'll pick you up at six.\n- **drop off** = take someone somewhere and leave them: Drop me off at the station.\n- **turn on / off** = start / stop a machine: Turn off the fan.\n- **turn up / down** = louder / quieter: Turn the TV down.\n- **throw away** = put in the bin: Don't throw away the receipt.\n- **run out of** = have none left: We've run out of milk.",
      },
      {
        heading: "People and plans",
        text: "- **look after** = take care of: She looks after her grandmother.\n- **look for** = try to find: I'm looking for my keys.\n- **get along (with)** = have a good relationship: I get along well with my flatmate.\n- **find out** = learn a fact: I found out the results today.\n- **give up** = stop trying / stop a habit: He gave up smoking.\n- **come across** = find by chance: I came across an old photo.",
      },
      {
        heading: "look forward to + -ing",
        tone: "tip",
        text: "Here *to* is a preposition, so the verb after it takes **-ing**:\n- *I look forward to meet you.* ✗\n- **I look forward to meeting you.** ✓\n- **We're looking forward to the holiday.** ✓ (a noun is fine too)",
      },
      {
        heading: "Easy to mix up",
        text: "- **look for** (search) vs **look after** (care for)\n- **turn on** (start) vs **turn up** (louder)\n- **find out** (learn a fact) vs **find** (a lost thing): *I found out my keys* ✗ → **I found my keys** ✓",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Off the light* → **Turn off the light** / **Switch off the light**\n- *We have run out milk* → **We have run out of milk**\n- *Looking forward to hear from you* → **I look forward to hearing from you**\n- *I'm looking after a new job* → **I'm looking for a new job**",
      },
    ],
    sheet: {
      definitions: [
        { term: "run out of", meaning: "have none left: We've run out of sugar." },
        { term: "look forward to", meaning: "be happy about something coming; + -ing: looking forward to seeing you." },
      ],
      points: ["look for = search; look after = care for.", "turn on/off = start/stop; turn up/down = louder/quieter.", "look forward to + -ing."],
      mistakes: ["Off the light", "run out milk", "look forward to meet"],
      tip: "After *look forward to*, always -ing.",
    },
    choose: [
      { name: "forward", question: "I look forward to ___ from you.", right: ["hearing", "Yes: *to* here takes -ing."], wrong: [["hear", "After *look forward to*: -ing."], ["heard", "Wrong form."], ["be hearing", "Just *hearing*."]] },
      { name: "for", question: "My grandmother is ill, so I'm ___ her this week.", right: ["looking after", "Yes: taking care of."], wrong: [["looking for", "That means searching."], ["looking into", "That means investigating."], ["looking at", "That means watching."]] },
      { name: "out", question: "Can you buy some rice? We've ___ it.", right: ["run out of", "Yes."], wrong: [["run out", "Needs *of* before the thing."], ["run off", "That means run away."], ["run over", "That means hit with a vehicle."]] },
    ],
    message: {
      prompt: "A family group message. Tap every sentence with a **phrasal-verb mistake**. There are 4.",
      segments: [
        ok("Hi everyone!", "Correct.", true),
        ok("Can someone pick up Amma from the station at five?", "Correct: *pick up* = collect."),
        ok("Her train arrives at 4:45.", "Correct."),
        err(1, "Also, we have run out milk and bread.", "Mistake: **run out of** milk and bread.", true),
        err(2, "Please off the geyser when you leave.", "Mistake: **turn off** / **switch off** the geyser."),
        err(3, "I'm looking after my blue umbrella. Has anyone seen it?", "Mistake: **looking for** (searching)."),
        err(4, "Looking forward to see you all on Sunday!", "Mistake: **looking forward to seeing** you."),
      ],
      ideas: ["run out of", "turn off", "looking for", "looking forward to seeing"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I found out my phone under the sofa.*", answers: ["I found my phone under the sofa."], why: "*find* a lost thing; *find out* a fact." },
      { name: "fix2", question: "Correct the sentence and type it: *Please down the music; the baby is asleep.*", answers: ["Please turn down the music; the baby is asleep.", "Please turn the music down; the baby is asleep."], why: "*turn down* = quieter." },
    ],
    teach: {
      prompt: "Teach it: explain look for, look after and look forward to.",
      model: "Look for means try to find something, as in 'I'm looking for my keys'. Look after means take care of someone or something, as in 'She looks after her grandmother'. Look forward to means feel happy about something that's coming; the to is a preposition, so the next verb takes -ing: 'I look forward to meeting you', not 'to meet you'.",
    },
    exam: {
      sort: { question: "Which phrasal verb fits?", columns: ["turn down", "throw away", "give up"], rows: [["make quieter", 0], ["put in the bin", 1], ["stop trying", 2], ["refuse an offer", 0]], why: "*turn down* also means refuse: He turned down the job." },
      tap: { question: "Tap the wrong word.", text: "We're looking forward to [visit] Jaipur.", why: "*visiting*." },
      fix: { question: "Correct the sentence and type it: *The shop has run out sugar.*", answers: ["The shop has run out of sugar."], why: "*run out of*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "phrasal-daily.p-forward",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "We look forward to ___ you.",
      "options": [
        {
          "text": "be seen",
          "feedback": "Wrong."
        },
        {
          "text": "see",
          "feedback": "After *look forward to*: -ing."
        },
        {
          "text": "saw",
          "feedback": "Wrong form."
        },
        {
          "text": "seeing",
          "correct": true,
          "feedback": "Yes: -ing after *look forward to*."
        }
      ]
    },
    {
      "id": "phrasal-daily.p-after",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Who will ___ the dog while we're away?",
      "options": [
        {
          "text": "look after",
          "correct": true,
          "feedback": "Yes: take care of."
        },
        {
          "text": "look up",
          "feedback": "That means search in a book or online."
        },
        {
          "text": "look for",
          "feedback": "That means search."
        },
        {
          "text": "look into",
          "feedback": "That means investigate."
        }
      ]
    },
    {
      "id": "phrasal-daily.p-ranout",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "We can't make tea. We've ___ milk.",
      "options": [
        {
          "text": "run out of",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "run over",
          "feedback": "That means hit with a vehicle."
        },
        {
          "text": "run into",
          "feedback": "That means meet by chance."
        },
        {
          "text": "run out",
          "feedback": "Needs *of* before the thing."
        }
      ]
    },
    {
      "id": "phrasal-daily.p-down",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The baby's asleep. Please ___ the TV.",
      "options": [
        {
          "text": "turn up",
          "feedback": "That makes it louder."
        },
        {
          "text": "turn on",
          "feedback": "That starts it."
        },
        {
          "text": "turn in",
          "feedback": "That means hand in or go to bed."
        },
        {
          "text": "turn down",
          "correct": true,
          "feedback": "Yes: make quieter."
        }
      ]
    },
    {
      "id": "phrasal-daily.p-found",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I found up my wallet in the car.",
          "feedback": "Not a phrase."
        },
        {
          "text": "I found out my wallet in the car.",
          "feedback": "*find out* is for facts."
        },
        {
          "text": "I found off my wallet in the car.",
          "feedback": "Not a phrase."
        },
        {
          "text": "I found my wallet in the car.",
          "correct": true,
          "feedback": "Yes: *find* a lost thing."
        }
      ]
    },
    {
      "id": "phrasal-daily.p-along",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "My new flatmate is friendly. We ___ well.",
      "options": [
        {
          "text": "get along",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "get up",
          "feedback": "That means rise from bed."
        },
        {
          "text": "get over",
          "feedback": "That means recover."
        },
        {
          "text": "get by",
          "feedback": "That means manage with little."
        }
      ]
    },
    {
      "id": "phrasal-daily.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I'm looking forward to [meet] you.",
      "explanation": "*meeting*.",
      "form": "tap"
    },
    {
      "id": "phrasal-daily.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the missing-word mistake.",
      "text": "We've run out [sugar].",
      "explanation": "*run out of sugar*.",
      "form": "tap"
    },
    {
      "id": "phrasal-daily.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong phrase.",
      "text": "Please [off] the fan before you leave.",
      "explanation": "*turn off* / *switch off*.",
      "form": "tap"
    },
    {
      "id": "phrasal-daily.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I'm looking [after] my glasses. Have you seen them?",
      "explanation": "*looking for* = searching.",
      "form": "tap"
    },
    {
      "id": "phrasal-daily.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "I found [out] my keys under the bed.",
      "explanation": "*find* (a thing), not *find out* (a fact).",
      "form": "tap"
    },
    {
      "id": "phrasal-daily.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Turn [up] the music, it's too loud!",
      "explanation": "*turn down* = quieter.",
      "form": "tap"
    },
    {
      "id": "phrasal-daily.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "look for or look after?",
      "columns": [
        "look for",
        "look after"
      ],
      "rows": [
        {
          "label": "search for keys",
          "answer": [
            0
          ]
        },
        {
          "label": "care for a baby",
          "answer": [
            1
          ]
        },
        {
          "label": "try to find a job",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "for = search; after = care.",
      "form": "table"
    },
    {
      "id": "phrasal-daily.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which phrasal verb fits?",
      "columns": [
        "throw away",
        "give up",
        "pick up"
      ],
      "rows": [
        {
          "label": "put in the bin",
          "answer": [
            0
          ]
        },
        {
          "label": "stop trying",
          "answer": [
            1
          ]
        },
        {
          "label": "collect someone",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Everyday meanings.",
      "form": "table"
    },
    {
      "id": "phrasal-daily.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I came across an old photo.",
          "answer": [
            0
          ]
        },
        {
          "label": "I look forward to hear from you.",
          "answer": [
            1
          ]
        },
        {
          "label": "We get along well.",
          "answer": [
            0
          ]
        },
        {
          "label": "We have run out milk.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "-ing after *look forward to*; *run out of*.",
      "form": "table"
    },
    {
      "id": "phrasal-daily.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Off the light, please.*",
      "fields": [
        {
          "answers": [
            "Turn off the light, please.",
            "Switch off the light, please.",
            "Turn the light off, please.",
            "Switch the light off, please."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*turn off* / *switch off*.",
      "form": "fix"
    },
    {
      "id": "phrasal-daily.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We've run out rice.*",
      "fields": [
        {
          "answers": [
            "We've run out of rice."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*run out of*.",
      "form": "fix"
    },
    {
      "id": "phrasal-daily.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I look forward to meet you.*",
      "fields": [
        {
          "answers": [
            "I look forward to meeting you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "-ing after *to*.",
      "form": "fix"
    },
    {
      "id": "phrasal-daily.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She is looking after a new flat.*",
      "fields": [
        {
          "answers": [
            "She is looking for a new flat."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*looking for* = searching.",
      "form": "fix"
    },
    {
      "id": "phrasal-daily.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I found out my phone in the kitchen.*",
      "fields": [
        {
          "answers": [
            "I found my phone in the kitchen."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*find* a thing.",
      "form": "fix"
    },
    {
      "id": "phrasal-daily.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Looking forward to hear from you.*",
      "fields": [
        {
          "answers": [
            "I look forward to hearing from you.",
            "Looking forward to hearing from you.",
            "I'm looking forward to hearing from you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "-ing after *to*.",
      "form": "fix"
    },
    {
      "id": "phrasal-daily.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *look for* and *look after*? [2]",
      "modelAnswer": "Look for means try to find something.\nLook after means take care of someone or something.",
      "form": "short"
    },
    {
      "id": "phrasal-daily.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *I look forward to meet you* wrong? [2]",
      "modelAnswer": "In look forward to, to is a preposition.\nSo the verb after it takes -ing: I look forward to meeting you.",
      "form": "short"
    },
    {
      "id": "phrasal-daily.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain *turn on*, *turn up* and *turn down*, with an example of one. [3]",
      "modelAnswer": "Turn on means start a machine.\nTurn up means make louder; turn down means make quieter (or refuse).\nFor example: Please turn down the TV.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
