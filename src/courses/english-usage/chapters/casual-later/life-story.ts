import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 41 (Casual: hosting and later life). Telling your life story.

export const lifeStory: Topic = {
  id: "life-story",
  ...usageLesson("life-story", {
    title: "Telling your life story",
    summary: "Writing or telling the story of your life, or a part of it, for your grandchildren, a community booklet, a retirement speech or a family album: choosing a thread (work, a place, a lesson) instead of everything, a few turning points with real details (the year, the place, what someone said), moving through time clearly (In 1985…, Ten years later…, By the time I retired…), mixing the past simple with used to for habits (We used to walk four kilometres to school), what you felt and learnt, and an ending for the reader, with slips like a list of dates and jobs with no story, I was born in… (as the only opening), and mixing tenses.",
    workshop: "Choose a thread and turning points, then write part of a life story.",
    notes: [
      {
        heading: "Choose a thread",
        text: "A whole life is too much. Choose **one thread**:\n- **work**: *forty years on the railways*\n- **a place**: *the house where I grew up*\n- **a lesson**: *how I learnt to start again*\nEverything you include should belong to that thread.",
      },
      {
        heading: "Turning points, with real details",
        text: "Pick **three or four moments** when things changed, and give real details:\n- **In June 1985, I got my first job as a clerk at Kottayam station. My father walked me there on the first day and said, \"Be honest, and be on time.\"**\nThe year, the place, a person, the words they said.",
      },
      {
        heading: "Moving through time",
        text: "- **In 1985, … Ten years later, … By the time I retired, …**\n- **used to** for habits: *We **used to** walk four kilometres to school.*\n- **past simple** for single events: *In 1992, I **moved** to Chennai.*\n- **would** for repeated memories: *Every Sunday, my mother **would** make appam.*",
      },
      {
        heading: "Feelings, lessons, and an ending",
        text: "- What you **felt**: *I was terrified, and very proud.*\n- What you **learnt**: *That day taught me that…*\n- An ending for the reader: **If there's one thing I'd tell my grandchildren, it's…**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- A list of dates and jobs with no story\n- Starting with *I was born in…* and listing everything after\n- Mixing past and present by accident\n- No feelings or lessons\n- Trying to include every year",
      },
    ],
    sheet: {
      definitions: [
        { term: "thread", meaning: "One theme that runs through a story." },
        { term: "turning point", meaning: "A moment when things changed." },
      ],
      points: ["One thread, not everything.", "Three or four turning points, with real details.", "Clear time words; used to and would for memories; feelings, lessons, an ending."],
      mistakes: ["a list of dates", "I was born… and everything after", "no feelings"],
      tip: "The year, the place, a person, what they said.",
    },
    choose: [
      { name: "thread", question: "Which is a good thread for a short life story?", right: ["forty years working on the railways", "Yes: one thread."], wrong: [["everything from birth to now", "Too much."], ["a list of all my jobs", "No story."], ["the weather each year", "Not a thread."]] },
      { name: "detail", question: "Which turning point has real details?", right: ["In June 1985, my father walked me to Kottayam station and said, \"Be honest, and be on time.\"", "Yes."], wrong: [["I got a job.", "No details."], ["Things changed.", "Vague."], ["Life went on.", "Vague."]] },
      { name: "usedto", question: "Which is correct for a childhood habit?", right: ["We used to walk four kilometres to school.", "Yes."], wrong: [["We use to walk four kilometres to school.", "*used to*."], ["We were used to walk to school.", "Wrong form."], ["We are walking to school in 1970.", "Tense."]] },
    ],
    write: {
      ideas: "story",
      task: "Write part of your life story (100–160 words), or an imagined one, around **one thread**: your first job, a move to a new place, or a lesson you learnt. Include one or two turning points with real details, what you felt, and an ending for the reader.",
      target: [100, 160],
      frame: [
        { label: "The thread", hint: "*This is the story of…*" },
        { label: "Turning point", hint: "*In 1985, … said, \"…\"*" },
        { label: "Habits and change", hint: "*I used to… Ten years later, …*" },
        { label: "Feelings and ending", hint: "*I felt… If there's one thing I'd tell…*" },
      ],
      checklist: ["One thread.", "A turning point with the year, the place and a person.", "Time words; used to for habits.", "What I felt and learnt.", "An ending for the reader."],
      model: ["This is the story of my forty years on the railways.", "In June 1985, I got my first job as a clerk at Kottayam station. My father walked me there on the first morning and said, \"Be honest, and be on time.\" I was terrified, and very proud.", "For years, I used to catch the 6:10 bus, and I would sell tickets to the same faces every morning. Suddenly, in 1998, I was transferred to Chennai, where I knew nobody and spoke very little Tamil.", "In the end, those years in Chennai taught me that kindness travels further than language.", "If there's one thing I'd tell my grandchildren, it's my father's advice: be honest, and be on time."],
    },
    teach: {
      prompt: "Teach it: how do you tell the story of your life?",
      model: "Choose one thread, like your work, a place or a lesson, instead of everything. Pick three or four turning points and give real details: the year, the place, a person and what they said. Move through time with clear time words, use used to and would for habits and repeated memories, and the past simple for single events. Say what you felt and learnt, and end with something for the reader, like the one thing you'd tell your grandchildren. Avoid a list of dates and jobs.",
    },
    exam: {
      sort: { question: "Story or list?", columns: ["story", "list"], rows: [["My father walked me to the station and said…", 0], ["1985: clerk. 1998: Chennai. 2020: retired.", 1], ["I was terrified, and very proud.", 0], ["Born 1963. School. College. Job.", 1]], why: "Details and feelings." },
      tap: { question: "Tap the mistake.", text: "As children, we [use to] walk four kilometres to school.", why: "*used to*." },
      fix: { question: "Type the missing word: a moment when things changed is *a turning ___*", answers: ["point"], why: "*turning point*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "life-story.p-thread",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to start planning a life story?",
      "options": [
        {
          "text": "start with birth and go on",
          "feedback": "A list."
        },
        {
          "text": "list every year",
          "feedback": "Too much."
        },
        {
          "text": "write only dates",
          "feedback": "No story."
        },
        {
          "text": "choose one thread",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "life-story.p-detail",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which turning point has real details?",
      "options": [
        {
          "text": "Things changed.",
          "feedback": "Vague."
        },
        {
          "text": "In June 1985, my father walked me to Kottayam station.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Life happened.",
          "feedback": "Vague."
        },
        {
          "text": "I got a job.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "life-story.p-usedto",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct for a past habit?",
      "options": [
        {
          "text": "We used to walk to school.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We are used walk.",
          "feedback": "No."
        },
        {
          "text": "We use to walk to school.",
          "feedback": "*used to*."
        },
        {
          "text": "We walking to school.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "life-story.p-would",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Every Sunday, my mother would make appam* means:",
      "options": [
        {
          "text": "She made it every Sunday (a repeated memory).",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She'll make it next Sunday.",
          "feedback": "No."
        },
        {
          "text": "She never made it.",
          "feedback": "No."
        },
        {
          "text": "She wanted to make it.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "life-story.p-feel",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why include feelings?",
      "options": [
        {
          "text": "To make it longer.",
          "feedback": "No."
        },
        {
          "text": "They aren't needed.",
          "feedback": "They are."
        },
        {
          "text": "They bring the story to life for the reader.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a rule.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "life-story.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Good ending for grandchildren?",
      "options": [
        {
          "text": "1963 to 2026.",
          "feedback": "A list."
        },
        {
          "text": "That's all, I'm old.",
          "feedback": "Flat."
        },
        {
          "text": "The end.",
          "feedback": "Flat."
        },
        {
          "text": "If there's one thing I'd tell you, it's: be honest, and be on time.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "life-story.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the thread.",
      "text": "[This is the story of my forty years on the railways.]",
      "explanation": "Thread.",
      "form": "tap"
    },
    {
      "id": "life-story.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "As children, we [use to] play by the river.",
      "explanation": "*used to*.",
      "form": "tap"
    },
    {
      "id": "life-story.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the real detail.",
      "text": "My father said, [\"Be honest, and be on time.\"]",
      "explanation": "Real words.",
      "form": "tap"
    },
    {
      "id": "life-story.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the feeling.",
      "text": "I got the job, and [I was terrified, and very proud].",
      "explanation": "Feeling.",
      "form": "tap"
    },
    {
      "id": "life-story.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the lesson.",
      "text": "[Those years taught me that kindness travels further than language.]",
      "explanation": "Lesson.",
      "form": "tap"
    },
    {
      "id": "life-story.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the list-like line.",
      "text": "[1985: clerk. 1998: Chennai. 2020: retired.]",
      "explanation": "Tell a story.",
      "form": "tap"
    },
    {
      "id": "life-story.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Story or list?",
      "columns": [
        "story",
        "list"
      ],
      "rows": [
        {
          "label": "My father walked me to the station.",
          "answer": [
            0
          ]
        },
        {
          "label": "1985, 1998, 2020.",
          "answer": [
            1
          ]
        },
        {
          "label": "I was terrified and proud.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Story.",
      "form": "table"
    },
    {
      "id": "life-story.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which form?",
      "columns": [
        "used to (habit)",
        "past simple (one event)"
      ],
      "rows": [
        {
          "label": "We used to walk to school.",
          "answer": [
            0
          ]
        },
        {
          "label": "In 1998, I moved to Chennai.",
          "answer": [
            1
          ]
        },
        {
          "label": "I used to catch the 6:10 bus.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Forms.",
      "form": "table"
    },
    {
      "id": "life-story.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "one thread",
          "answer": [
            0
          ]
        },
        {
          "label": "every year of your life",
          "answer": [
            1
          ]
        },
        {
          "label": "real names and words",
          "answer": [
            0
          ]
        },
        {
          "label": "no feelings at all",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "life-story.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *a turning ___*.",
      "fields": [
        {
          "answers": [
            "point"
          ],
          "format": "text"
        }
      ],
      "explanation": "*point*.",
      "form": "fix"
    },
    {
      "id": "life-story.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "We used to walk to school."
      ],
      "explanation": "Habit.",
      "form": "fix"
    },
    {
      "id": "life-story.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We use to walk four kilometres to school.*",
      "fields": [
        {
          "answers": [
            "We used to walk four kilometres to school."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*used to*.",
      "form": "fix"
    },
    {
      "id": "life-story.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a story and type it: *1985: job.* (start *In June 1985, I*)",
      "fields": [
        {
          "answers": [
            "In June 1985, I got my first job.",
            "In June 1985, I got my first job at Kottayam station.",
            "In June 1985, I started my first job."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Story.",
      "form": "fix"
    },
    {
      "id": "life-story.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "This is the story of my years on the railways."
      ],
      "explanation": "Thread.",
      "form": "fix"
    },
    {
      "id": "life-story.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write an ending for grandchildren and type it: (start *If there's one thing*)",
      "fields": [
        {
          "answers": [
            "If there's one thing I'd tell you, it's to be honest.",
            "If there's one thing I'd tell my grandchildren, it's to be honest and on time.",
            "If there's one thing I'd tell you, it's to be kind."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ending.",
      "form": "fix"
    },
    {
      "id": "life-story.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why choose one thread for a life story? [2]",
      "modelAnswer": "A whole life is too much to tell.\nOne thread keeps the story clear and interesting.",
      "form": "short"
    },
    {
      "id": "life-story.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What makes a turning point vivid? [2]",
      "modelAnswer": "Real details: the year and the place.\nA person and the words they said.",
      "form": "short"
    },
    {
      "id": "life-story.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Which forms help when telling memories? [3]",
      "modelAnswer": "Used to for past habits: we used to walk to school.\nWould for repeated memories: my mother would make appam.\nPast simple for single events: in 1998, I moved.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
