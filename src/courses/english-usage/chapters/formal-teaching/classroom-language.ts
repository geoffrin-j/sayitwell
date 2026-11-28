import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 45 (Work pack: teaching). Classroom instructions, checking understanding and calm behaviour management.

export const classroomLanguage: Topic = {
  id: "classroom-language",
  ...usageLesson("classroom-language", {
    title: "Classroom English: instructions, checks and calm control",
    summary: "The English a teacher uses all day in an English-medium classroom, a coaching centre or a tuition class: short instructions with a time and a reason (Open your books at page 34. You have five minutes), pair and group work, checking understanding with real questions instead of Understood?, praise that names the effort, correcting a mistake kindly, and calm behaviour language (Arjun, eyes on the board, please. Thank you), with slips like Open page number 34, Who all have finished?, Keep quiet!, Don't do mischief, Understood? and Come to board.",
    workshop: "Listen to the start of a lesson, then choose the clearest classroom lines.",
    notes: [
      {
        heading: "Instructions: short, in order, with a time",
        text: "- **Open your books at page 34.** (not *Open page number 34*)\n- **Work in pairs. You have five minutes.**\n- **First, read the paragraph. Then underline the verbs.**\n- **When you've finished, put your pens down.**\nGive one instruction at a time, and show the first example yourself.",
      },
      {
        heading: "Check understanding, for real",
        text: "*Understood?* gets a chorus of *Yes, miss*. Ask questions that show it:\n- **What do you have to do first?**\n- **How long do you have?**\n- **Meera, can you tell us the instruction in your own words?**\nThis is a **concept check**: a question that shows whether students really understand.",
      },
      {
        heading: "Praise and correcting kindly",
        text: "- Praise the effort, specifically: **You checked every answer. Well done.**\n- Correct the work, not the child: **Nearly! Look again at the second line.**\n- Repeat the right version naturally: *He go to school.* → **Yes, he goes to school every day.**\nNever laugh at a mistake, and don't let the class laugh either.",
      },
      {
        heading: "Calm behaviour language",
        text: "Short, calm, using the name, and saying **what to do**, not what not to do:\n- **Arjun, eyes on the board, please. Thank you.**\n- **Everyone, voices off for one minute.**\n- **I'll wait until everyone is ready.**\nNot *Keep quiet!* or *Don't do mischief!* shouted across the room. Talk to a student privately about serious behaviour.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Open page number 34* → **Open your books at page 34.**\n- *Who all have finished?* → **Who has finished?** / **Hands up if you've finished.**\n- *Understood?* → **What do you have to do first?**\n- *Keep quiet!* → **Voices off for one minute, please.**\n- *Come to board* → **Come to the board, please.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "pair work", meaning: "Students working together in twos." },
        { term: "concept check", meaning: "A question that shows whether students really understand." },
      ],
      points: ["One instruction at a time, with a time limit.", "Check with a real question, not *Understood?*", "Calm: the name, then what to do."],
      mistakes: ["Open page number 34.", "Who all have finished?", "Keep quiet!"],
      tip: "Say what to do (*eyes on the board*), not what not to do.",
    },
    listen: {
      title: "The start of a lesson",
      intro: "Play the start of the lesson. Listen for the instructions, the time limit, and how the teacher checks.",
      rate: 0.9,
      lines: [
        "Teacher: Good morning, everyone. Please open your books at page thirty-four.",
        "Teacher: Today we're looking at the past tense. First, read the short story on the page on your own.",
        "Teacher: Then, with your partner, underline every verb in the past tense. You have five minutes.",
        "Teacher: Meera, what do you have to do first?",
        "Meera: Read the story on our own.",
        "Teacher: Good. And then, Ravi?",
        "Ravi: Underline the past tense verbs with a partner.",
        "Teacher: Exactly. And how long do you have?",
        "Ravi: Five minutes.",
        "Teacher: Perfect. Off you go.",
      ],
    },
    choose: [
      { name: "open", question: "Best way to start the task?", right: ["Please open your books at page 34.", "Yes."], wrong: [["Open page number 34.", "*at page 34*."], ["Page 34, open, fast.", "Rough."], ["Open books, see 34.", "Not natural."]] },
      { name: "check", question: "In the lesson, how did the teacher check the instructions?", right: ["She asked students what to do first, then next, and how long they had.", "Yes: real questions."], wrong: [["She asked *Understood?*", "No."], ["She read the instructions twice.", "She asked questions."], ["She didn't check.", "She did."]] },
      { name: "understood", question: "Best way to check understanding?", right: ["What do you have to do first?", "Yes: they have to show it."], wrong: [["Understood?", "Everyone says yes."], ["Clear?", "Checks nothing."], ["Any doubts?", "Few will say."]] },
      { name: "calm", question: "Arjun is talking during the lesson. Best line?", right: ["Arjun, eyes on the board, please. Thank you.", "Yes: name, what to do, calm."], wrong: [["Keep quiet!", "Shouted, no name."], ["Don't do mischief!", "Says what not to do."], ["Arjun, get out.", "Too much for talking."]] },
    ],
    teach: {
      prompt: "Teach it: how should a teacher give instructions and keep a class calm?",
      model: "Give short instructions, one at a time and in order, with a time limit: Open your books at page 34. Work in pairs. You have five minutes. Then check understanding with a real question, like What do you have to do first?, instead of Understood? Praise effort specifically and correct the work kindly, never the child. To manage behaviour, stay calm, use the student's name and say what to do: Arjun, eyes on the board, please.",
    },
    exam: {
      sort: { question: "Good classroom English or not?", columns: ["good", "not good"], rows: [["Open your books at page 34.", 0], ["Open page number 34.", 1], ["What do you have to do first?", 0], ["Who all have finished?", 1]], why: "Natural and clear." },
      tap: { question: "Tap the check that checks nothing.", text: "Work in pairs for five minutes. [Understood?]", why: "*What do you have to do first?*" },
      fix: { question: "Make it natural and type it: *Who all have finished?* (start *Who has*)", answers: ["Who has finished?", "Who has finished already?"], why: "*Who has finished?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "classroom-language.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Open your books at page 34.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Page 34 open.",
          "feedback": "Not natural."
        },
        {
          "text": "Open the page 34 number.",
          "feedback": "No."
        },
        {
          "text": "Open page number 34.",
          "feedback": "*at page 34*."
        }
      ]
    },
    {
      "id": "classroom-language.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A good instruction includes:",
      "options": [
        {
          "text": "only *Start*",
          "feedback": "What? How long?"
        },
        {
          "text": "ten steps at once",
          "feedback": "One at a time."
        },
        {
          "text": "a threat",
          "feedback": "No."
        },
        {
          "text": "what to do and how long they have",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "classroom-language.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to check instructions?",
      "options": [
        {
          "text": "Okay?",
          "feedback": "Checks nothing."
        },
        {
          "text": "Clear?",
          "feedback": "Checks nothing."
        },
        {
          "text": "Understood?",
          "feedback": "Everyone says yes."
        },
        {
          "text": "What do you have to do first?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "classroom-language.p-concept",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A *concept check* is:",
      "options": [
        {
          "text": "a question that shows if students really understand",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a homework check",
          "feedback": "No."
        },
        {
          "text": "a fine",
          "feedback": "No."
        },
        {
          "text": "a test at the end of the year",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "classroom-language.p-calm",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best behaviour line?",
      "options": [
        {
          "text": "Shut up.",
          "feedback": "Never."
        },
        {
          "text": "Arjun, eyes on the board, please. Thank you.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Don't do mischief!",
          "feedback": "What not to do."
        },
        {
          "text": "Keep quiet!",
          "feedback": "Shouted, no name."
        }
      ]
    },
    {
      "id": "classroom-language.p-correct",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A student says *He go to school.* Best reply?",
      "options": [
        {
          "text": "Everyone, he made a mistake.",
          "feedback": "Embarrassing."
        },
        {
          "text": "Yes, he goes to school every day.",
          "correct": true,
          "feedback": "Yes: the right version, kindly."
        },
        {
          "text": "Wrong! Sit down.",
          "feedback": "Harsh."
        },
        {
          "text": "Ha, ha.",
          "feedback": "Never laugh."
        }
      ]
    },
    {
      "id": "classroom-language.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Open [page number] 34.",
      "explanation": "*your books at page 34*.",
      "form": "tap"
    },
    {
      "id": "classroom-language.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the time limit.",
      "text": "Work in pairs. [You have five minutes.]",
      "explanation": "Time.",
      "form": "tap"
    },
    {
      "id": "classroom-language.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the check that checks nothing.",
      "text": "Read the story, then answer. [Understood?]",
      "explanation": "*What do you have to do first?*",
      "form": "tap"
    },
    {
      "id": "classroom-language.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase to change.",
      "text": "[Who all have] finished?",
      "explanation": "*Who has finished?*",
      "form": "tap"
    },
    {
      "id": "classroom-language.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the shouted line.",
      "text": "[Keep quiet!] We're starting.",
      "explanation": "*Voices off for one minute, please.*",
      "form": "tap"
    },
    {
      "id": "classroom-language.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the specific praise.",
      "text": "[You checked every answer.] Well done.",
      "explanation": "Specific.",
      "form": "tap"
    },
    {
      "id": "classroom-language.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good classroom English or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Open your books at page 34.",
          "answer": [
            0
          ]
        },
        {
          "label": "Open page number 34.",
          "answer": [
            1
          ]
        },
        {
          "label": "Work in pairs.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Natural.",
      "form": "table"
    },
    {
      "id": "classroom-language.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Instruction, check or praise?",
      "columns": [
        "instruction",
        "check",
        "praise"
      ],
      "rows": [
        {
          "label": "Work in pairs for five minutes.",
          "answer": [
            0
          ]
        },
        {
          "label": "What do you have to do first?",
          "answer": [
            1
          ]
        },
        {
          "label": "You checked every answer. Well done.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Types.",
      "form": "table"
    },
    {
      "id": "classroom-language.p-sort-d",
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
          "label": "using the student's name, calmly",
          "answer": [
            0
          ]
        },
        {
          "label": "shouting across the room",
          "answer": [
            1
          ]
        },
        {
          "label": "showing the first example",
          "answer": [
            0
          ]
        },
        {
          "label": "Don't do mischief!",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "classroom-language.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: students working in twos. *___ work*",
      "fields": [
        {
          "answers": [
            "pair"
          ],
          "format": "text"
        }
      ],
      "explanation": "*pair work*.",
      "form": "fix"
    },
    {
      "id": "classroom-language.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Open your books at page 34."
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "classroom-language.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *Who all have finished?* (start *Who has*)",
      "fields": [
        {
          "answers": [
            "Who has finished?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "classroom-language.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a real check and type it: *Understood?* (start *What do you have*)",
      "fields": [
        {
          "answers": [
            "What do you have to do first?",
            "What do you have to do?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A real check.",
      "form": "fix"
    },
    {
      "id": "classroom-language.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "What do you have to do first?"
      ],
      "explanation": "Check.",
      "form": "fix"
    },
    {
      "id": "classroom-language.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it calm and type it: *Keep quiet!* (start *Voices off*)",
      "fields": [
        {
          "answers": [
            "Voices off for one minute, please.",
            "Voices off, please.",
            "Voices off for one minute."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Calm.",
      "form": "fix"
    },
    {
      "id": "classroom-language.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should a teacher give instructions? [2]",
      "modelAnswer": "One instruction at a time, short and in order.\nWith a time limit and the first example shown.",
      "form": "short"
    },
    {
      "id": "classroom-language.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why avoid asking *Understood?* [2]",
      "modelAnswer": "Students usually just say yes together.\nIt doesn't show whether they really understand.",
      "form": "short"
    },
    {
      "id": "classroom-language.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should a teacher manage behaviour calmly? [3]",
      "modelAnswer": "Stay calm and use the student's name.\nSay what to do, not what not to do.\nTalk privately about serious behaviour.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
