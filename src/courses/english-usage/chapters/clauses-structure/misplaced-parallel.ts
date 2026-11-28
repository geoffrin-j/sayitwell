import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Misplaced descriptions (dangling modifiers) and parallel lists.

export const misplacedParallel: Topic = {
  id: "misplaced-parallel",
  ...usageLesson("misplaced-parallel", {
    title: "Misplaced descriptions and uneven lists",
    summary: "Keeping a description next to what it describes (Walking home, I saw the rain start, not Walking home, the rain started), and keeping lists in the same form (reading, writing and speaking, not reading, to write and speak).",
    notes: [
      {
        heading: "Who is doing it?",
        text: "An opening phrase like *Walking home…* or *After finishing lunch…* describes the **subject that comes right after the comma**:\n- *Walking home, the rain started.* ✗ (the rain was walking home?)\n- **Walking home, I got caught in the rain.** ✓\n- *After finishing the report, the computer crashed.* ✗ → **After I finished the report, the computer crashed.** ✓",
      },
      {
        heading: "Put descriptions next to what they describe",
        text: "- *I saw a dog on the way to work with three legs.* ✗ → **On the way to work, I saw a dog with three legs.** ✓\n- *She almost ate the whole cake.* (she nearly started?) → **She ate almost the whole cake.** ✓",
      },
      {
        heading: "Keep lists in the same form",
        text: "Items joined by *and / or* should match in form (**parallel**):\n- *I like reading, writing and to speak.* ✗ → **I like reading, writing and speaking.** ✓\n- *The job involves planning, to organise events and you manage a team.* ✗ → **The job involves planning, organising events and managing a team.** ✓\n- In CVs and slides, start every bullet the same way: **Managed…, Trained…, Reduced…**",
      },
      {
        heading: "Fix both",
        tone: "example",
        text: "*Being a beginner, the course was hard for me, it covered grammar, to write emails and speaking.*\n→ **As a beginner, I found the course hard. It covered grammar, email writing and speaking.**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *Walking home, the rain started* → **Walking home, I…**\n- *Having finished dinner, the dishes were washed* → **Having finished dinner, we washed the dishes**\n- *reading, writing and to speak* → **reading, writing and speaking**" },
    ],
    sheet: {
      definitions: [
        { term: "Misplaced description", meaning: "A phrase that seems to describe the wrong thing: Walking home, the rain started." },
        { term: "Parallel list", meaning: "Items in the same form: reading, writing and speaking." },
      ],
      points: ["After an opening -ing phrase, the next word must be who did it.", "CV bullets: start each the same way."],
      mistakes: ["Walking home, the rain…", "reading, writing and to speak"],
      tip: "Ask: who is doing the -ing?",
    },
    choose: [
      { name: "who", question: "Which sentence is correct?", right: ["Looking out of the window, I saw a rainbow.", "Yes. *I* was looking."], wrong: [["Looking out of the window, a rainbow appeared.", "The rainbow wasn't looking."], ["Looking out of the window, the rainbow was seen.", "Who was looking?"], ["A rainbow, looking out of the window, I saw.", "Confused."]] },
      { name: "parallel", question: "Which CV line is best?", right: ["Responsible for hiring, training and supporting new staff.", "Yes. All -ing forms."], wrong: [["Responsible for hiring, to train and support new staff.", "Mixed forms."], ["Responsible for hiring, training and to support new staff.", "Mixed forms."], ["Responsible to hire, training and supporting new staff.", "Mixed forms."]] },
    ],
    message: {
      prompt: "Lines from a job application. Tap every sentence with a **misplaced description or uneven list**. There are 4.",
      segments: [
        err(1, "Having worked in sales for five years, my communication skills are strong.", "Mistake: *my skills* didn't work in sales: **Having worked in sales for five years, I have strong communication skills.**", true),
        ok("I enjoy meeting customers and solving their problems.", "Correct: parallel."),
        err(2, "My duties included answering calls, to prepare invoices and I trained new staff.", "Uneven list: **answering calls, preparing invoices and training new staff**."),
        err(3, "While working at the bank, the manager praised my reports.", "Mistake: the manager wasn't working at the bank: **While I was working at the bank, the manager praised my reports.**", true),
        err(4, "I am skilled in Excel, writing reports and to present.", "Uneven list: **Excel, report writing and presenting**."),
        ok("I look forward to hearing from you.", "Correct."),
      ],
      ideas: ["Having worked…, my skills → I", "answering, to prepare, I trained → -ing", "While working…, the manager → While I was working", "Excel, writing reports and to present → parallel"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Running for the bus, my phone fell out of my pocket.*", answers: ["While I was running for the bus, my phone fell out of my pocket.", "As I was running for the bus, my phone fell out of my pocket.", "When I was running for the bus, my phone fell out of my pocket."], why: "Say who was running." },
      { name: "fix2", question: "Make the list parallel and type it: *She likes cooking, to paint and gardening.*", answers: ["She likes cooking, painting and gardening."], why: "All -ing forms." },
    ],
    teach: {
      prompt: "Teach it: what are misplaced descriptions and uneven lists, and how do you fix them?",
      model: "An opening phrase like 'Walking home,' describes whatever comes straight after the comma, so make sure it's the person who did it: 'Walking home, I got caught in the rain', not 'Walking home, the rain started'. Keep descriptions next to what they describe. In lists, keep every item in the same form, such as reading, writing and speaking, and start CV bullets the same way.",
    },
    exam: {
      sort: { question: "Correct or not?", columns: ["Correct", "Wrong"], rows: [["Tired after work, I went to bed early.", 0], ["Tired after work, the bed looked inviting.", 1], ["I like swimming, cycling and running.", 0], ["I like swimming, to cycle and running.", 1]], why: "Who is tired? Lists match." },
      tap: { question: "Tap the item that breaks the pattern.", text: "The course teaches listening, speaking and [to write].", why: "*writing*." },
      fix: { question: "Correct the sentence and type it: *After finishing my exams, the holiday began.*", answers: ["After I finished my exams, the holiday began.", "After my exams finished, the holiday began.", "After finishing my exams, I began my holiday."], why: "Say who finished." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "misplaced-parallel.p-who",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Walking home, the rainbow was seen.",
          "feedback": "Who walked?"
        },
        {
          "text": "Walking home, a rainbow appeared.",
          "feedback": "The rainbow wasn't walking."
        },
        {
          "text": "A rainbow walking home I saw.",
          "feedback": "Confused."
        },
        {
          "text": "Walking home, I saw a rainbow.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "misplaced-parallel.p-list",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I enjoy reading, writing and cooking.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I enjoy reading, to write and cook.",
          "feedback": "Mixed forms."
        },
        {
          "text": "I enjoy reading, writing and to cook.",
          "feedback": "Mixed forms."
        },
        {
          "text": "I enjoy to read, writing and cooking.",
          "feedback": "Mixed forms."
        }
      ]
    },
    {
      "id": "misplaced-parallel.p-cv",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which CV line is best?",
      "options": [
        {
          "text": "I managed, training, reduce.",
          "feedback": "Mixed forms."
        },
        {
          "text": "Managed a team, training staff and cost reduction.",
          "feedback": "Mixed forms."
        },
        {
          "text": "Managing a team, trained staff, and to reduce costs.",
          "feedback": "Mixed forms."
        },
        {
          "text": "Managed a team, trained new staff and reduced costs.",
          "correct": true,
          "feedback": "Yes. Parallel verbs."
        }
      ]
    },
    {
      "id": "misplaced-parallel.p-after",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "After finishing my work, I went home.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "After finishing, my work went home.",
          "feedback": "Confused."
        },
        {
          "text": "After finishing my work, home was next.",
          "feedback": "Who finished?"
        },
        {
          "text": "After finishing my work, the office closed.",
          "feedback": "The office didn't finish work."
        }
      ]
    },
    {
      "id": "misplaced-parallel.p-almost",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is clearest?",
      "options": [
        {
          "text": "She ate the whole almost pizza.",
          "feedback": "Wrong place."
        },
        {
          "text": "Almost she ate the whole pizza.",
          "feedback": "Wrong place."
        },
        {
          "text": "She almost ate the whole pizza.",
          "feedback": "Means she nearly started."
        },
        {
          "text": "She ate almost the whole pizza.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "misplaced-parallel.p-being",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Being a new employee, the system was confusing.",
          "feedback": "The system isn't a new employee."
        },
        {
          "text": "As a new employee, I found the system confusing.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "As a new employee, the system confused.",
          "feedback": "Who?"
        },
        {
          "text": "New employee, the system confusing.",
          "feedback": "Fragment."
        }
      ]
    },
    {
      "id": "misplaced-parallel.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the item that breaks the pattern.",
      "text": "She likes swimming, dancing and [to sing].",
      "explanation": "*singing*.",
      "form": "tap"
    },
    {
      "id": "misplaced-parallel.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the item that breaks the pattern.",
      "text": "The job involves planning, organising and [to manage].",
      "explanation": "*managing*.",
      "form": "tap"
    },
    {
      "id": "misplaced-parallel.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the item that breaks the pattern.",
      "text": "We need someone who is honest, reliable and [works hard].",
      "explanation": "*hard-working*.",
      "form": "tap"
    },
    {
      "id": "misplaced-parallel.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the item that breaks the pattern.",
      "text": "Responsibilities: answering calls, booking rooms and [to order supplies].",
      "explanation": "*ordering supplies*.",
      "form": "tap"
    },
    {
      "id": "misplaced-parallel.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the words that should be the subject after the opening phrase.",
      "text": "Running for the bus, [my bag] fell open.",
      "explanation": "Who was running? *I*: *Running for the bus, I dropped my bag.*",
      "form": "tap"
    },
    {
      "id": "misplaced-parallel.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the item that breaks the pattern.",
      "text": "Our goals are to grow sales, to cut costs and [improving service].",
      "explanation": "*to improve service*.",
      "form": "tap"
    },
    {
      "id": "misplaced-parallel.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Parallel or not?",
      "columns": [
        "Parallel",
        "Not parallel"
      ],
      "rows": [
        {
          "label": "reading, writing and speaking",
          "answer": [
            0
          ]
        },
        {
          "label": "reading, to write and speaking",
          "answer": [
            1
          ]
        },
        {
          "label": "to plan, to write and to check",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Same form.",
      "form": "table"
    },
    {
      "id": "misplaced-parallel.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Correct or misplaced?",
      "columns": [
        "Correct",
        "Misplaced"
      ],
      "rows": [
        {
          "label": "Tired after work, I slept early.",
          "answer": [
            0
          ]
        },
        {
          "label": "Tired after work, the bed looked great.",
          "answer": [
            1
          ]
        },
        {
          "label": "Smiling, she opened the door.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Who is described?",
      "form": "table"
    },
    {
      "id": "misplaced-parallel.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "Having read the report, I agreed.",
          "answer": [
            0
          ]
        },
        {
          "label": "Having read the report, the decision was easy.",
          "answer": [
            1
          ]
        },
        {
          "label": "He is skilled in Excel, Word and PowerPoint.",
          "answer": [
            0
          ]
        },
        {
          "label": "She is skilled in Excel, writing and to present.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Opening phrases; parallel lists.",
      "form": "table"
    },
    {
      "id": "misplaced-parallel.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it parallel and type it: *I like cooking, to paint and reading.*",
      "fields": [
        {
          "answers": [
            "I like cooking, painting and reading."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "All -ing.",
      "form": "fix"
    },
    {
      "id": "misplaced-parallel.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it parallel and type it: *The course teaches listening, speaking and how to write.*",
      "fields": [
        {
          "answers": [
            "The course teaches listening, speaking and writing."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "All -ing.",
      "form": "fix"
    },
    {
      "id": "misplaced-parallel.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it by starting *While I was walking*, and type it: *Walking to school, the rain started.*",
      "fields": [
        {
          "answers": [
            "While I was walking to school, the rain started.",
            "While I was walking to school, it started to rain."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say who was walking.",
      "form": "fix"
    },
    {
      "id": "misplaced-parallel.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it parallel and type it: *She is kind, patient and has intelligence.*",
      "fields": [
        {
          "answers": [
            "She is kind, patient and intelligent."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "All adjectives.",
      "form": "fix"
    },
    {
      "id": "misplaced-parallel.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it so it ends *we handed in our papers*, and type it: *Having finished the exam, the papers were collected.*",
      "fields": [
        {
          "answers": [
            "Having finished the exam, we handed in our papers."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say who finished.",
      "form": "fix"
    },
    {
      "id": "misplaced-parallel.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it parallel and type it: *My duties were checking stock, to order supplies and I helped customers.*",
      "fields": [
        {
          "answers": [
            "My duties were checking stock, ordering supplies and helping customers."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "All -ing.",
      "form": "fix"
    },
    {
      "id": "misplaced-parallel.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is a parallel list? Give an example. [2]",
      "modelAnswer": "A list where every item has the same form.\nFor example: reading, writing and speaking.",
      "form": "short"
    },
    {
      "id": "misplaced-parallel.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is wrong with *Walking home, the rain started*? [2]",
      "modelAnswer": "The opening phrase describes the subject that follows.\nThe rain wasn't walking home, so say Walking home, I got caught in the rain.",
      "form": "short"
    },
    {
      "id": "misplaced-parallel.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should CV bullet points be parallel? Give an example. [3]",
      "modelAnswer": "Parallel bullets are easier and faster to read.\nThey look professional and consistent.\nFor example: Managed a team; trained new staff; reduced costs.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
