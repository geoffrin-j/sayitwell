import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure). The passive: is made, was built, has been delayed.

export const passiveVoice: Topic = {
  id: "passive-voice",
  ...usageLesson("passive-voice", {
    title: "The passive: was built, has been delayed",
    summary: "Putting the thing first when the doer doesn't matter or isn't known: be + past participle in every tense (is made, was built, has been delayed, will be sent); by + the doer only when it matters; using it for processes, news and reports (The road was closed due to flooding); and slips like The meeting was happened, The letter was wrote, The house is built in 1990 (for the past), I am graduated and It is informed that.",
    notes: [
      {
        heading: "Active or passive?",
        text: "**Active:** the doer comes first. *The workers **built** the bridge in 2010.*\n**Passive:** the thing comes first. *The bridge **was built** in 2010.*\nUse the passive when the doer doesn't matter, isn't known, or is obvious:\n- My phone **was stolen**. (we don't know who)\n- Rice **is grown** in Kerala. (the process matters, not who)",
      },
      {
        heading: "be + past participle, in every tense",
        text: "- now: Tea **is grown** in Munnar.\n- past: The bridge **was built** in 2010.\n- present perfect: The flight **has been delayed**.\n- future: Your parcel **will be delivered** tomorrow.\n- with can / must: The form **must be signed**.\nOnly **be** changes; the past participle stays the same.",
      },
      {
        heading: "Adding the doer, and due to",
        text: "- Add **by** + the doer only when it's important: *The film **was directed by** a young woman from Thrissur.*\n- Give a reason with **due to** / **because of**: *The road **was closed due to** flooding.*",
      },
      {
        heading: "Verbs that can't be passive",
        tone: "tip",
        text: "Verbs with no object can't be passive: **happen**, **arrive**, **die**, **graduate**, **sleep**:\n- *The accident was happened.* ✗ → **The accident happened.** ✓\n- *I am graduated in 2020.* ✗ → **I graduated in 2020.** ✓\nOfficial-sounding passives like *It is informed that…* are old-fashioned: say **Please note that…**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *The meeting was happened yesterday.* → **The meeting happened yesterday.**\n- *The letter was wrote last week.* → **The letter was written last week.**\n- *This temple is built in 1650.* → **This temple was built in 1650.**\n- *The results will announce tomorrow.* → **The results will be announced tomorrow.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Passive", meaning: "be + past participle: was built, is made." },
        { term: "by + doer", meaning: "Only when it matters." },
        { term: "due to", meaning: "A reason: closed due to flooding." },
        { term: "No passive", meaning: "happen, arrive, die, graduate." },
      ],
      points: ["Thing first when the doer doesn't matter.", "Only be changes with the tense.", "Past events: was / were + participle."],
      mistakes: ["was happened", "was wrote", "is built (for the past)", "will announce (for will be announced)"],
      tip: "Read one news headline and turn it into a full passive sentence.",
    },
    choose: [
      { name: "built", question: "Which is correct?", right: ["The Mattancherry Palace was built in the 16th century.", "Yes: past passive."], wrong: [["The Mattancherry Palace is built in the 16th century.", "Past: *was built*."], ["The Mattancherry Palace was build in the 16th century.", "Past participle: *built*."], ["The Mattancherry Palace built in the 16th century.", "Needs *was*."]] },
      { name: "happened", question: "Which is correct?", right: ["The accident happened at night.", "Yes: *happen* can't be passive."], wrong: [["The accident was happened at night.", "*happen* has no passive."], ["The accident has happen at night.", "Not correct."], ["The accident is happened at night.", "*happen* has no passive."]] },
      { name: "delayed", question: "An airport notice. Which is correct?", right: ["Flight AI 504 has been delayed due to bad weather.", "Yes."], wrong: [["Flight AI 504 has delayed due to bad weather.", "Passive: *has been delayed*."], ["Flight AI 504 is delay due to bad weather.", "*has been delayed* / *is delayed*."], ["Flight AI 504 has been delay due to bad weather.", "*delayed*."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. These are common in news and announcements.",
      lines: ["My phone was stolen on the bus.", "Tea is grown in Munnar.", "The flight has been delayed.", "Your parcel will be delivered tomorrow.", "The road was closed due to flooding."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["The bridge was built in 2010."], why: "Past passive: *was built*." },
      { name: "ord2", question: "Put the words in order.", answers: ["The results will be announced tomorrow."], why: "Future passive: *will be announced*." },
    ],
    message: {
      prompt: "A notice from a college office. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Notice to all students", "Correct.", true),
        err(1, "It is informed that the exam timetable has changed.", "Old-fashioned: **Please note that the exam timetable has changed.**"),
        err(2, "The new timetable will put on the board on Monday.", "**…will be put on the board…**"),
        ok("Exams will be held in the main hall.", "Correct."),
        err(3, "Last year, many hall tickets were forgot at home.", "**…were forgotten…**"),
        err(4, "The fire drill was happened last week, so please know the exits.", "**The fire drill happened last week, …**"),
      ],
      ideas: ["It is informed that → Please note that", "will put → will be put", "were forgot → were forgotten", "was happened → happened"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The meeting was happened on Monday.*", answers: ["The meeting happened on Monday.", "The meeting took place on Monday.", "The meeting was held on Monday."], why: "*happen* has no passive." },
      { name: "fix2", question: "Make it passive and type it: *Someone stole my bike.*", answers: ["My bike was stolen.", "My bike has been stolen."], why: "*My bike was stolen.*" },
    ],
    teach: {
      prompt: "Teach it: what is the passive and when do you use it?",
      model: "The passive puts the thing first: The bridge was built in 2010, instead of The workers built the bridge. Use it when the doer doesn't matter, isn't known or is obvious, as in news, notices and processes. Make it with be plus the past participle, and change only be for the tense: is made, was built, has been delayed, will be sent. Add by and the doer only when it matters. Verbs like happen, arrive and graduate have no passive, so say The accident happened, not was happened.",
    },
    exam: {
      sort: { question: "Active or passive?", columns: ["active", "passive"], rows: [["They built the bridge.", 0], ["The bridge was built.", 1], ["Someone stole my phone.", 0], ["My phone was stolen.", 1]], why: "Passive: be + past participle, thing first." },
      tap: { question: "Tap the wrong word.", text: "The report was [wrote] by our team.", why: "*written*." },
      fix: { question: "Correct the sentence and type it: *The results will announce on Friday.*", answers: ["The results will be announced on Friday."], why: "*will be announced*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "passive-voice.p-built",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*The temple ___ in 1650.*",
      "options": [
        {
          "text": "was built",
          "correct": true,
          "feedback": "Yes: past passive."
        },
        {
          "text": "was build",
          "feedback": "*built*."
        },
        {
          "text": "built",
          "feedback": "Needs *was*."
        },
        {
          "text": "is built",
          "feedback": "Past: *was*."
        }
      ]
    },
    {
      "id": "passive-voice.p-happened",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The accident is happened near the bridge.",
          "feedback": "*happen* has no passive."
        },
        {
          "text": "The accident has happen near the bridge.",
          "feedback": "Not correct."
        },
        {
          "text": "The accident was happened near the bridge.",
          "feedback": "*happen* has no passive."
        },
        {
          "text": "The accident happened near the bridge.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "passive-voice.p-delivered",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Your parcel ___ tomorrow.*",
      "options": [
        {
          "text": "will delivered",
          "feedback": "Needs *be*."
        },
        {
          "text": "will deliver",
          "feedback": "The parcel doesn't deliver."
        },
        {
          "text": "will be delivered",
          "correct": true,
          "feedback": "Yes: future passive."
        },
        {
          "text": "is deliver",
          "feedback": "Not correct."
        }
      ]
    },
    {
      "id": "passive-voice.p-grown",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Coffee is grew in Wayanad.",
          "feedback": "*grown*."
        },
        {
          "text": "Coffee is growing by Wayanad.",
          "feedback": "Not the same meaning."
        },
        {
          "text": "Coffee is grown in Wayanad.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Coffee grown in Wayanad is.",
          "feedback": "Wrong order."
        }
      ]
    },
    {
      "id": "passive-voice.p-graduated",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I was graduated in 2021.",
          "feedback": "Old-fashioned; say *I graduated*."
        },
        {
          "text": "I graduated in 2021.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I have graduate in 2021.",
          "feedback": "Not correct."
        },
        {
          "text": "I am graduated in 2021.",
          "feedback": "*graduate* isn't passive here."
        }
      ]
    },
    {
      "id": "passive-voice.p-note",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Most modern way to start a notice?",
      "options": [
        {
          "text": "Please note that the office will close at 4 pm.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It is hereby informed office closes 4 pm.",
          "feedback": "Old-fashioned and unclear."
        },
        {
          "text": "Informed that office will close.",
          "feedback": "Not a full sentence."
        },
        {
          "text": "It is informed that the office will close at 4 pm.",
          "feedback": "Old-fashioned."
        }
      ]
    },
    {
      "id": "passive-voice.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The bridge was [build] in 2010.",
      "explanation": "*built*.",
      "form": "tap"
    },
    {
      "id": "passive-voice.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "The meeting [was] happened on Monday.",
      "explanation": "*The meeting happened…*",
      "form": "tap"
    },
    {
      "id": "passive-voice.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The letter was [wrote] by the manager.",
      "explanation": "*written*.",
      "form": "tap"
    },
    {
      "id": "passive-voice.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "This fort [is] built in 1500.",
      "explanation": "Past: *was*.",
      "form": "tap"
    },
    {
      "id": "passive-voice.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the place where a word is missing.",
      "text": "The results will [announced] next week.",
      "explanation": "*will be announced*.",
      "form": "tap"
    },
    {
      "id": "passive-voice.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "I [am] graduated from Calicut University.",
      "explanation": "*I graduated…*",
      "form": "tap"
    },
    {
      "id": "passive-voice.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Active or passive?",
      "columns": [
        "active",
        "passive"
      ],
      "rows": [
        {
          "label": "They built the bridge.",
          "answer": [
            0
          ]
        },
        {
          "label": "The bridge was built.",
          "answer": [
            1
          ]
        },
        {
          "label": "My phone was stolen.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Passive: be + past participle.",
      "form": "table"
    },
    {
      "id": "passive-voice.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Can it be passive?",
      "columns": [
        "yes",
        "no"
      ],
      "rows": [
        {
          "label": "build",
          "answer": [
            0
          ]
        },
        {
          "label": "happen",
          "answer": [
            1
          ]
        },
        {
          "label": "arrive",
          "answer": [
            1
          ]
        },
        {
          "label": "deliver",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "happen and arrive have no passive.",
      "form": "table"
    },
    {
      "id": "passive-voice.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which tense?",
      "columns": [
        "is made",
        "was made",
        "will be made"
      ],
      "rows": [
        {
          "label": "now, every day",
          "answer": [
            0
          ]
        },
        {
          "label": "last year",
          "answer": [
            1
          ]
        },
        {
          "label": "next week",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Only be changes.",
      "form": "table"
    },
    {
      "id": "passive-voice.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The accident was happened at night.*",
      "fields": [
        {
          "answers": [
            "The accident happened at night."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*happen* has no passive.",
      "form": "fix"
    },
    {
      "id": "passive-voice.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "My phone was stolen yesterday."
      ],
      "explanation": "Past passive: *was stolen*.",
      "form": "fix"
    },
    {
      "id": "passive-voice.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it passive and type it: *Someone stole my wallet.*",
      "fields": [
        {
          "answers": [
            "My wallet was stolen.",
            "My wallet has been stolen."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*was stolen*.",
      "form": "fix"
    },
    {
      "id": "passive-voice.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *The results will announce on Friday.*",
      "fields": [
        {
          "answers": [
            "The results will be announced on Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*will be announced*.",
      "form": "fix"
    },
    {
      "id": "passive-voice.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "The road was closed due to flooding."
      ],
      "explanation": "Passive + *due to*.",
      "form": "fix"
    },
    {
      "id": "passive-voice.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it modern and type it: *It is informed that the bank is closed on Monday.*",
      "fields": [
        {
          "answers": [
            "Please note that the bank is closed on Monday.",
            "Please note that the bank will be closed on Monday.",
            "The bank is closed on Monday.",
            "The bank will be closed on Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Please note that…*",
      "form": "fix"
    },
    {
      "id": "passive-voice.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the passive? Give an example. [2]",
      "modelAnswer": "The thing comes first and the verb is be plus the past participle.\nFor example: The bridge was built in 2010.",
      "form": "short"
    },
    {
      "id": "passive-voice.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When is the passive a good choice? [2]",
      "modelAnswer": "When the doer doesn't matter, isn't known or is obvious.\nFor example in news, notices and processes: My phone was stolen.",
      "form": "short"
    },
    {
      "id": "passive-voice.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct three: *was happened*, *was wrote*, *will announce* (for results). [3]",
      "modelAnswer": "Was happened becomes happened (no passive).\nWas wrote becomes was written.\nWill announce becomes will be announced.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
