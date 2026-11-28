import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 3. Jobs and work: What do you do?

export const jobsWork: Topic = {
  id: "jobs-work",
  ...usageLesson("jobs-work", {
    title: "What do you do? Jobs and work",
    summary: "Talking about your job in everyday conversation: What do you do? → I'm a nurse / I work in sales / I work for a bank / I run a small shop / I'm looking for a job; job words (salary, shift, overtime, a day off, full-time, part-time, self-employed, retired); where and how (I work from home, I work night shifts); asking back; and slips like I am doing job in a bank, I am working as nurse, What is your job profile? and My salary is less.",
    notes: [
      {
        heading: "What do you do?",
        text: "*What do you do?* means *What's your job?* Answers:\n- **I'm a nurse / a teacher / an electrician.** (*a* or *an* before the job)\n- **I work in sales / IT / a hospital.**\n- **I work for a bank / an IT company.**\n- **I run a small shop.** / **I'm self-employed.**\n- **I'm a student.** / **I'm looking for a job.** / **I'm retired.**",
      },
      {
        heading: "Job words",
        text: "- **salary** (monthly pay), **wages** (daily or weekly pay)\n- **a shift** (a block of working time): *I'm on the night shift this week.*\n- **overtime** (extra hours), **a day off**, **leave**\n- **full-time / part-time**, **permanent / temporary / on contract**\n- **a colleague** (someone you work with), **my manager / boss**",
      },
      {
        heading: "Saying more",
        text: "Answer + a detail + a question:\n- *I'm a nurse at the district hospital. I mostly work nights. What about you?*\n- *I work in sales for a car company. It's busy, but I enjoy it. And you?*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am doing job in a bank* → **I work in a bank.** / **I work for a bank.**\n- *I am working as nurse* → **I'm a nurse.** / **I work as a nurse.**\n- *What is your job profile?* (in conversation) → **What do you do?**\n- *My salary is less* → **My salary is low.** / **I don't earn much.**\n- *I am a engineer* → **I'm an engineer.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "shift", meaning: "A block of working time: day shift, night shift." },
        { term: "self-employed", meaning: "Working for yourself, not for a company." },
        { term: "colleague", meaning: "Someone you work with." },
      ],
      points: ["What do you do? = What's your job?", "I'm a / an…; I work in / for…; I run…", "Answer + a detail + a question."],
      mistakes: ["I am doing job in", "working as nurse", "My salary is less"],
      tip: "*a nurse*, *an engineer*: don't drop *a*.",
    },
    choose: [
      { name: "what-do", question: "*What do you do?* means:", right: ["What's your job?", "Yes."], wrong: [["What are you doing now?", "That's *What are you doing?*"], ["What do you like?", "No."], ["What did you do yesterday?", "No."]] },
      { name: "answer", question: "Which answer is natural?", right: ["I work for an IT company in Kochi.", "Yes."], wrong: [["I am doing job in IT company.", "Not natural."], ["My job profile is IT.", "Too formal and odd."], ["I am IT.", "No."]] },
      { name: "an", question: "Which is correct?", right: ["I'm an electrician.", "Yes: *an* before a vowel sound."], wrong: [["I'm electrician.", "Needs *an*."], ["I'm a electrician.", "*an*."], ["I'm the electrician job.", "No."]] },
    ],
    fixes: [
      { name: "job", question: "Make it natural and type it: *I am doing job in a bank.*", answers: ["I work in a bank.", "I work for a bank.", "I work at a bank."], why: "*I work in / for / at a bank.*" },
      { name: "nurse", question: "Correct it and type it: *I am working as nurse.*", answers: ["I'm a nurse.", "I am a nurse.", "I work as a nurse.", "I'm working as a nurse.", "I am working as a nurse."], why: "Needs *a*." },
    ],
    teach: {
      prompt: "Teach it: how do you talk about your job?",
      model: "What do you do? means What's your job? Answer with I'm a nurse, I work in sales, I work for a bank, I run a small shop, I'm self-employed, or I'm looking for a job. Use a or an before the job. Useful words are salary, shift, overtime, a day off, full-time and part-time. Add a detail and ask back: I'm a nurse at the district hospital. What about you? Don't say I am doing job in a bank.",
    },
    exam: {
      sort: { question: "Natural or not?", columns: ["natural", "not natural"], rows: [["I work for a bank.", 0], ["I am doing job in bank.", 1], ["I'm on the night shift.", 0], ["My salary is less.", 1]], why: "Natural job phrases." },
      tap: { question: "Tap the mistake.", text: "I'm [a engineer] at a cement factory.", why: "*an engineer*." },
      fix: { question: "Type the word: someone you work with.", answers: ["colleague"], why: "*colleague*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "jobs-work.p-means",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*What do you do?* means:",
      "options": [
        {
          "text": "What are you doing now?",
          "feedback": "Different question."
        },
        {
          "text": "Where do you live?",
          "feedback": "No."
        },
        {
          "text": "What do you like?",
          "feedback": "No."
        },
        {
          "text": "What's your job?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "jobs-work.p-an",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'm the engineer job.",
          "feedback": "No."
        },
        {
          "text": "I'm engineer.",
          "feedback": "Needs *an*."
        },
        {
          "text": "I'm an engineer.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm a engineer.",
          "feedback": "*an*."
        }
      ]
    },
    {
      "id": "jobs-work.p-work-for",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is natural?",
      "options": [
        {
          "text": "I am IT company.",
          "feedback": "No."
        },
        {
          "text": "I am doing job in IT company.",
          "feedback": "No."
        },
        {
          "text": "My job profile is IT.",
          "feedback": "No."
        },
        {
          "text": "I work for an IT company.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "jobs-work.p-shift",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*I'm on the night shift* means:",
      "options": [
        {
          "text": "I work at night this week.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I sleep at night.",
          "feedback": "No."
        },
        {
          "text": "I lost my job.",
          "feedback": "No."
        },
        {
          "text": "I'm moving house at night.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "jobs-work.p-self",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Someone who works for themselves is:",
      "options": [
        {
          "text": "self-employed",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "retired",
          "feedback": "Stopped working."
        },
        {
          "text": "unemployed",
          "feedback": "No job."
        },
        {
          "text": "a colleague",
          "feedback": "Someone you work with."
        }
      ]
    },
    {
      "id": "jobs-work.p-salary",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Natural way to say you don't earn much?",
      "options": [
        {
          "text": "My salary is small amount.",
          "feedback": "No."
        },
        {
          "text": "Less salary is there.",
          "feedback": "No."
        },
        {
          "text": "My salary is less.",
          "feedback": "Not natural."
        },
        {
          "text": "My salary is quite low.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "jobs-work.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "I'm [a engineer] at a cement factory.",
      "explanation": "*an engineer*.",
      "form": "tap"
    },
    {
      "id": "jobs-work.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "I [am doing job] in a bank.",
      "explanation": "*work*.",
      "form": "tap"
    },
    {
      "id": "jobs-work.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "She is working as [nurse] in Dubai.",
      "explanation": "*a nurse*.",
      "form": "tap"
    },
    {
      "id": "jobs-work.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unnatural question.",
      "text": "Nice to meet you. [What is your job profile?]",
      "explanation": "*What do you do?*",
      "form": "tap"
    },
    {
      "id": "jobs-work.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "[My salary is less], so I work overtime.",
      "explanation": "*My salary is low*.",
      "form": "tap"
    },
    {
      "id": "jobs-work.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word for extra hours.",
      "text": "I worked [overtime] on Saturday.",
      "explanation": "*overtime*.",
      "form": "tap"
    },
    {
      "id": "jobs-work.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "I'm a nurse.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am doing job.",
          "answer": [
            1
          ]
        },
        {
          "label": "I work in sales.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Job phrases.",
      "form": "table"
    },
    {
      "id": "jobs-work.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Match the word.",
      "columns": [
        "self-employed",
        "retired",
        "part-time"
      ],
      "rows": [
        {
          "label": "works for themselves",
          "answer": [
            0
          ]
        },
        {
          "label": "has stopped working",
          "answer": [
            1
          ]
        },
        {
          "label": "works some of the week",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Job words.",
      "form": "table"
    },
    {
      "id": "jobs-work.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "a or an?",
      "columns": [
        "a",
        "an"
      ],
      "rows": [
        {
          "label": "___ teacher",
          "answer": [
            0
          ]
        },
        {
          "label": "___ electrician",
          "answer": [
            1
          ]
        },
        {
          "label": "___ driver",
          "answer": [
            0
          ]
        },
        {
          "label": "___ accountant",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*an* before a vowel sound.",
      "form": "table"
    },
    {
      "id": "jobs-work.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: someone you work with.",
      "fields": [
        {
          "answers": [
            "colleague"
          ],
          "format": "text"
        }
      ],
      "explanation": "*colleague*.",
      "form": "fix"
    },
    {
      "id": "jobs-work.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What do you do?"
      ],
      "explanation": "Asking about a job.",
      "form": "fix"
    },
    {
      "id": "jobs-work.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *I am doing job in a bank.*",
      "fields": [
        {
          "answers": [
            "I work in a bank.",
            "I work for a bank.",
            "I work at a bank."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I work in / for / at*.",
      "form": "fix"
    },
    {
      "id": "jobs-work.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am working as nurse.*",
      "fields": [
        {
          "answers": [
            "I'm a nurse.",
            "I am a nurse.",
            "I work as a nurse.",
            "I'm working as a nurse.",
            "I am working as a nurse."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Needs *a*.",
      "form": "fix"
    },
    {
      "id": "jobs-work.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I work for a small IT company."
      ],
      "explanation": "Saying where you work.",
      "form": "fix"
    },
    {
      "id": "jobs-work.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it natural and type it: *My salary is less.*",
      "fields": [
        {
          "answers": [
            "My salary is low.",
            "My salary is quite low.",
            "I don't earn much."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*low*.",
      "form": "fix"
    },
    {
      "id": "jobs-work.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to answer What do you do? [2]",
      "modelAnswer": "I'm a nurse at the district hospital.\nI work in sales, or I work for a bank.",
      "form": "short"
    },
    {
      "id": "jobs-work.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do shift and overtime mean? [2]",
      "modelAnswer": "A shift is a block of working time, like the night shift.\nOvertime is extra hours beyond your normal work.",
      "form": "short"
    },
    {
      "id": "jobs-work.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Answer What do you do? with the answer, a detail and a question. [3]",
      "modelAnswer": "I'm a teacher at a primary school.\nI teach maths to ten-year-olds, and I love it.\nThen ask back: what about you, what do you do?",
      "form": "short"
    },
  ],
  // practice-bank:end
};
