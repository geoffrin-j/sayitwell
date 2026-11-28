import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 39 (Formal: studying and finding work). Emailing a professor or a college office.

export const emailingProfessor: Topic = {
  id: "emailing-professor",
  ...usageLesson("emailing-professor", {
    title: "Emailing a professor or college office",
    summary: "Writing to a lecturer, a professor, a supervisor or an admissions office so you get a helpful reply: a clear subject (MSc application: question about the field placement), the right greeting (Dear Dr Menon, Dear Professor Shah, Dear Admissions team), who you are in one line, one clear question or request, what you've already checked, thanks and a polite close; asking for an extension or a meeting with a reason and a new date; following up after a week; and slips like Respected Sir, Hi sir, I am having one doubt, messages with no subject, and Please reply urgently.",
    workshop: "Choose good subjects and greetings, then write an email to a professor.",
    notes: [
      {
        heading: "Subject and greeting",
        text: "- **Subject**: specific: *MSc application: question about the field placement* / *Extension request: Assignment 2, PH501*\n- **Greeting**: **Dear Dr Menon,** / **Dear Professor Shah,** / **Dear Admissions team,**\nNot *Respected Sir* (old-fashioned) or *Hi sir* (too casual and mixed).",
      },
      {
        heading: "Who you are, and one clear question",
        text: "- **I'm a second-year BSc Nursing student in your Community Health class (Group B).**\n- **I have a question about…** (not *I am having one doubt*)\n- Say what you've **already checked**: *I've read the course handbook, but couldn't find…*\n- One email, one main question.",
      },
      {
        heading: "Asking for an extension or a meeting",
        text: "- **Reason, request, new date**: *Because of a family emergency last week, I wasn't able to finish Assignment 2. Would it be possible to submit it by Monday 16 March instead of Friday?*\n- **Could we meet for ten minutes this week? I'm free on Tuesday or Thursday afternoon.**",
      },
      {
        heading: "Close, and follow up",
        text: "- **Thank you for your time.** / **Best regards, Anu Thomas (Roll No. 23BN041)**\n- No reply after about a week? Reply to your own email: **I'm just following up on my email below. I'd be grateful for any advice.**\nNot *Please reply urgently*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Respected Sir* / *Hi sir* → **Dear Dr Menon,**\n- *I am having one doubt* → **I have a question about…**\n- No subject line\n- Not saying who you are\n- *Please reply urgently* → a polite follow-up after a week",
      },
    ],
    sheet: {
      definitions: [
        { term: "extension", meaning: "Extra time to finish a piece of work." },
        { term: "follow up", meaning: "Write again politely when there's no reply." },
      ],
      points: ["Specific subject; Dear Dr / Professor + surname.", "Who you are; one clear question; what you've checked.", "Extension: reason, request, new date; follow up after a week."],
      mistakes: ["Respected Sir / Hi sir", "I am having one doubt", "Please reply urgently"],
      tip: "One email, one clear question.",
    },
    choose: [
      { name: "greeting", question: "Best greeting for a lecturer called Dr Lekha Menon?", right: ["Dear Dr Menon,", "Yes."], wrong: [["Respected Sir,", "Old-fashioned, and she may not be a man."], ["Hi sir,", "Too casual and mixed."], ["Dear Lekha,", "Too familiar at first."]] },
      { name: "question", question: "Which is the clearest line?", right: ["I have a question about the deadline for Assignment 2.", "Yes."], wrong: [["I am having one doubt.", "Not natural, and about what?"], ["Doubt.", "Too short."], ["Please clarify everything.", "Vague."]] },
      { name: "followup", question: "No reply after a week. Best move?", right: ["reply to your own email: *I'm just following up on my email below.*", "Yes."], wrong: [["send *Please reply urgently!!!*", "Rude."], ["send the same email five times", "Too much."], ["give up", "Follow up once."]] },
    ],
    write: {
      ideas: "request",
      task: "Write an email (70–120 words) to **Dr Lekha Menon**, your lecturer. Because of **a family emergency**, you couldn't finish **Assignment 2 (Community Health, due Friday 13 March)**. Ask if you can submit it by **Monday 16 March**. Include a subject line and your roll number (**23BN041**).",
      target: [70, 120],
      work: true,
      frame: [
        { label: "Subject", hint: "*Subject: Extension request: Assignment 2*" },
        { label: "Who you are", hint: "*I'm a second-year student in your…*" },
        { label: "Reason + request", hint: "*Because of…, would it be possible to…?*" },
        { label: "Close", hint: "*Thank you for your time. Name (Roll No.)*" },
      ],
      parts: [
        { label: "Subject line", pattern: /^subject:/im, missing: "Add a specific subject line." },
        { label: "Greeting", pattern: /\bDear Dr Menon\b/, missing: "Use the right greeting: *Dear Dr Menon,*" },
        { label: "New date", pattern: /\b16 March\b/i, missing: "Give the new date: Monday 16 March." },
        { label: "Roll number", pattern: /23BN041/, missing: "Include your roll number." },
      ],
      checklist: ["A specific subject.", "*Dear Dr Menon*, not *Respected Sir*.", "Who I am.", "The reason, the request and a new date.", "Thanks and my roll number."],
      model: ["Subject: Extension request: Assignment 2, Community Health", "Dear Dr Menon,", "I'm a second-year BSc Nursing student in your Community Health class (Group B), and I'm writing to ask for a short extension.", "Unfortunately, because of a family emergency last week, I haven't been able to finish Assignment 2, which is due on Friday 13 March. Would it be possible to submit it by Monday 16 March instead? I've completed about half and can send what I have now if that helps.", "Thank you for your time and understanding.", "Best regards,\nAnu Thomas (Roll No. 23BN041)"],
    },
    teach: {
      prompt: "Teach it: how do you email a professor or a college office?",
      model: "Use a specific subject line and the right greeting, like Dear Dr Menon, not Respected Sir or Hi sir. Say who you are in one line, then ask one clear question, saying what you've already checked; say I have a question about…, not I am having one doubt. For an extension, give the reason, the request and a new date. Close with thanks, your name and roll number. If there's no reply after about a week, follow up politely instead of writing Please reply urgently.",
    },
    exam: {
      sort: { question: "Good email habit or not?", columns: ["good", "not good"], rows: [["Dear Dr Menon,", 0], ["Respected Sir,", 1], ["I have a question about the deadline.", 0], ["I am having one doubt.", 1]], why: "Clear and modern." },
      tap: { question: "Tap the line to change.", text: "Dear Professor Shah, [please reply urgently] about my marks.", why: "Follow up politely after a week." },
      fix: { question: "Type the word for extra time to finish a piece of work.", answers: ["extension"], why: "*extension*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "emailing-professor.p-greeting",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best greeting for Dr Lekha Menon?",
      "options": [
        {
          "text": "Respected Sir,",
          "feedback": "Old-fashioned; she may not be a man."
        },
        {
          "text": "Hi sir,",
          "feedback": "Mixed and casual."
        },
        {
          "text": "Dear Dr Menon,",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Dear Lekha,",
          "feedback": "Too familiar."
        }
      ]
    },
    {
      "id": "emailing-professor.p-subject",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best subject line?",
      "options": [
        {
          "text": "Extension request: Assignment 2, PH501",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Hello",
          "feedback": "Vague."
        },
        {
          "text": "(no subject)",
          "feedback": "Add one."
        },
        {
          "text": "Urgent!!!",
          "feedback": "Says nothing."
        }
      ]
    },
    {
      "id": "emailing-professor.p-doubt",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Natural way to say you have a question?",
      "options": [
        {
          "text": "I have a question about the deadline.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Clear my doubt.",
          "feedback": "Not natural."
        },
        {
          "text": "Doubt.",
          "feedback": "Short."
        },
        {
          "text": "I am having one doubt.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "emailing-professor.p-extension",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "An extension request needs:",
      "options": [
        {
          "text": "a reason, the request and a new date",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing",
          "feedback": "Give details."
        },
        {
          "text": "a long story",
          "feedback": "Keep it short."
        },
        {
          "text": "only *please*",
          "feedback": "Not enough."
        }
      ]
    },
    {
      "id": "emailing-professor.p-followup",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "No reply after a week. Best move?",
      "options": [
        {
          "text": "reply to your email: *I'm just following up on my email below.*",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "give up",
          "feedback": "Follow up once."
        },
        {
          "text": "Please reply urgently!!!",
          "feedback": "Rude."
        },
        {
          "text": "email five times a day",
          "feedback": "Too much."
        }
      ]
    },
    {
      "id": "emailing-professor.p-who",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why say who you are early in the email?",
      "options": [
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "To show off.",
          "feedback": "No."
        },
        {
          "text": "It isn't needed.",
          "feedback": "It is."
        },
        {
          "text": "Professors teach many students.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "emailing-professor.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the old-fashioned greeting.",
      "text": "[Respected Sir,] I have a question about the exam.",
      "explanation": "*Dear Dr Menon,*",
      "form": "tap"
    },
    {
      "id": "emailing-professor.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural phrase.",
      "text": "Dear Dr Menon, [I am having one doubt] about the deadline.",
      "explanation": "*I have a question*.",
      "form": "tap"
    },
    {
      "id": "emailing-professor.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the new date.",
      "text": "Would it be possible to submit it by [Monday 16 March]?",
      "explanation": "New date.",
      "form": "tap"
    },
    {
      "id": "emailing-professor.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the rude line.",
      "text": "Dear Professor Shah, [please reply urgently].",
      "explanation": "Follow up politely.",
      "form": "tap"
    },
    {
      "id": "emailing-professor.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what the student already checked.",
      "text": "[I've read the course handbook, but couldn't find the answer.]",
      "explanation": "Shows effort.",
      "form": "tap"
    },
    {
      "id": "emailing-professor.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the follow-up.",
      "text": "[I'm just following up on my email below.] I'd be grateful for any advice.",
      "explanation": "Follow-up.",
      "form": "tap"
    },
    {
      "id": "emailing-professor.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Dear Dr Menon,",
          "answer": [
            0
          ]
        },
        {
          "label": "Hi sir,",
          "answer": [
            1
          ]
        },
        {
          "label": "I have a question about…",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "emailing-professor.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the email?",
      "columns": [
        "who you are",
        "the request",
        "the close"
      ],
      "rows": [
        {
          "label": "I'm a second-year student in your class.",
          "answer": [
            0
          ]
        },
        {
          "label": "Would it be possible to submit it by Monday?",
          "answer": [
            1
          ]
        },
        {
          "label": "Thank you for your time.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "emailing-professor.p-sort-d",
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
          "label": "a specific subject line",
          "answer": [
            0
          ]
        },
        {
          "label": "Please reply urgently",
          "answer": [
            1
          ]
        },
        {
          "label": "following up after a week",
          "answer": [
            0
          ]
        },
        {
          "label": "no roll number or class",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "emailing-professor.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for extra time to finish work.",
      "fields": [
        {
          "answers": [
            "extension"
          ],
          "format": "text"
        }
      ],
      "explanation": "*extension*.",
      "form": "fix"
    },
    {
      "id": "emailing-professor.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I have a question about the deadline."
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "emailing-professor.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *I am having one doubt.* (start *I have a question*)",
      "fields": [
        {
          "answers": [
            "I have a question about the deadline.",
            "I have a question.",
            "I have a question about the assignment."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "emailing-professor.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make the greeting right and type it: *Respected Sir,* (Dr Menon)",
      "fields": [
        {
          "answers": [
            "Dear Dr Menon,"
          ],
          "format": "text"
        }
      ],
      "explanation": "Modern.",
      "form": "fix"
    },
    {
      "id": "emailing-professor.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Thank you for your time and understanding."
      ],
      "explanation": "Close.",
      "form": "fix"
    },
    {
      "id": "emailing-professor.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Follow up politely and type it: (start *I'm just following up*)",
      "fields": [
        {
          "answers": [
            "I'm just following up on my email below.",
            "I'm just following up on my email from last week.",
            "I'm just following up on my earlier email."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "emailing-professor.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should you greet a professor called Dr Lekha Menon? [2]",
      "modelAnswer": "Write Dear Dr Menon, with her title and surname.\nNot Respected Sir or Hi sir.",
      "form": "short"
    },
    {
      "id": "emailing-professor.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should an extension request include? [2]",
      "modelAnswer": "The reason, briefly, and the request.\nA new date you can meet.",
      "form": "short"
    },
    {
      "id": "emailing-professor.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are the parts of a good email to a professor? [3]",
      "modelAnswer": "A specific subject and the right greeting.\nWho you are, and one clear question or request.\nThanks, your name and roll number; follow up after a week.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
