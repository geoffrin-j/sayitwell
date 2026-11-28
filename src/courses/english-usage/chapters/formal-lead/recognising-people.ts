import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 35 (Formal: leading people). Recognising and motivating a team.

export const recognisingPeople: Topic = {
  id: "recognising-people",
  ...usageLesson("recognising-people", {
    title: "Thanking and encouraging your team",
    summary: "The everyday words that keep a team going: specific thanks (Thanks for staying late on Thursday; we met the deadline because of you), recognising someone in front of others (in a meeting or a team email) while correcting in private, crediting the team rather than yourself, encouraging after a mistake (That didn't go to plan. What would you do differently next time?), short weekly updates that keep people informed, and slips like Good job, everyone (every time), taking the credit (I delivered the project), and praising only in private while criticising in public.",
    workshop: "Choose specific thanks, then write a short team email recognising someone.",
    notes: [
      {
        heading: "Specific thanks",
        text: "Say **what** they did and **what difference it made**:\n- **Thanks for staying late on Thursday, Priya. We met the client's deadline because of you.**\n- **Your checklist cut our errors by half this month. Thank you.**\n*Good job, everyone* every week soon means nothing.",
      },
      {
        heading: "Praise in public, correct in private",
        text: "- Recognise good work **where others can hear**: in a meeting, or a team email.\n- Talk about problems **one to one**.\n- Credit the **team**: **The team delivered the project two weeks early** (not *I delivered…*).",
      },
      {
        heading: "Encourage after a mistake",
        text: "- **That didn't go to plan. What would you do differently next time?**\n- **Everyone makes this mistake once. Let's fix it together.**\n- **I'd rather you tell me early than hide it.**\nPeople who aren't afraid to admit mistakes fix them faster.",
      },
      {
        heading: "Keep people informed",
        text: "A short weekly update builds trust: **This week: the client signed the contract. Next week: the new system goes live on Wednesday. One thing to watch: the office is closed on Friday.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Good job, everyone* every time → specific thanks\n- *I delivered the project* → **The team delivered…**\n- Criticising in public\n- Silence after good work\n- Blaming after a mistake instead of asking what to change",
      },
    ],
    sheet: {
      definitions: [
        { term: "recognise (someone's work)", meaning: "Notice and thank someone for it, often in front of others." },
        { term: "credit (the team)", meaning: "Say that the success belongs to them." },
      ],
      points: ["Thanks: what they did and the difference it made.", "Praise in public, correct in private; credit the team.", "Encourage after mistakes; keep people informed."],
      mistakes: ["Good job, everyone (always)", "taking the credit", "criticising in public"],
      tip: "Specific thanks, said where others can hear.",
    },
    choose: [
      { name: "specific", question: "Which thank-you means the most?", right: ["Thanks for staying late on Thursday, Priya. We met the deadline because of you.", "Yes: specific."], wrong: [["Good job, everyone.", "General."], ["Nice.", "Too short."], ["Thanks for everything always.", "Vague."]] },
      { name: "credit", question: "In a report to the directors, how do you describe the success?", right: ["The team delivered the project two weeks early.", "Yes: credit the team."], wrong: [["I delivered the project early.", "Takes the credit."], ["The project was early somehow.", "No credit at all."], ["Nobody helped me.", "Untrue and unkind."]] },
      { name: "mistake", question: "A team member made a costly mistake. Best first words?", right: ["That didn't go to plan. What would you do differently next time?", "Yes: encouraging and forward-looking."], wrong: [["How could you be so careless?", "Blaming."], ["Everyone, look what he did.", "Public blame."], ["say nothing and stay angry", "Talk about it."]] },
    ],
    write: {
      task: "Write a short email (50–90 words) to your **team**, recognising **Priya**: she created a **checklist** that **cut billing errors from 20 to 8** this month. Thank her specifically, say what difference it made, and credit the whole team's effort too.",
      target: [50, 90],
      work: true,
      frame: [
        { label: "Who and what", hint: "*I'd like to thank Priya for…*" },
        { label: "The difference", hint: "*Billing errors fell from 20 to 8…*" },
        { label: "The team", hint: "*and thanks to everyone for using it…*" },
        { label: "Close", hint: "*Well done, all.*" },
      ],
      parts: [
        { label: "Priya's name", pattern: /\bPriya\b/, missing: "Name Priya." },
        { label: "The numbers", pattern: /\b20\b[^.]*\b8\b|\b8\b[^.]*\b20\b/, missing: "Give the difference: from 20 errors to 8." },
        { label: "The team", pattern: /\b(?:everyone|the team|all of you|team)\b/i, missing: "Credit the whole team too." },
      ],
      checklist: ["I named Priya and what she did.", "The difference, with numbers.", "I credited the team too.", "Short and warm."],
      model: ["Hi all,", "I'd like to thank Priya for the new billing checklist she created last month.", "Since we started using it, billing errors have fallen from 20 to 8, and two clients have already mentioned how much smoother things are.", "Thanks also to everyone for using it so carefully every day. This is what good teamwork looks like.", "Well done, all,\nMeera"],
    },
    teach: {
      prompt: "Teach it: how do you thank and encourage a team well?",
      model: "Make thanks specific: say what the person did and what difference it made, like Thanks for staying late on Thursday; we met the deadline because of you. Praise in public and correct in private, and credit the team rather than yourself. After a mistake, encourage instead of blaming: What would you do differently next time? Keep people informed with short weekly updates. Saying Good job, everyone every week soon means nothing.",
    },
    exam: {
      sort: { question: "Public or private?", columns: ["in public", "in private"], rows: [["thanking someone for great work", 0], ["talking about repeated late reports", 1], ["crediting the team for a success", 0], ["discussing a costly mistake", 1]], why: "Praise in public, correct in private." },
      tap: { question: "Tap the line that takes the credit.", text: "Directors, [I delivered the project two weeks early].", why: "*The team delivered…*" },
      fix: { question: "Credit the team and type it: *I finished the project early.* (start *The team*)", answers: ["The team finished the project early.", "The team delivered the project early.", "The team finished the project ahead of time."], why: "Credit the team." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "recognising-people.p-specific",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Most meaningful thanks?",
      "options": [
        {
          "text": "Nice.",
          "feedback": "Short."
        },
        {
          "text": "Thanks for everything.",
          "feedback": "Vague."
        },
        {
          "text": "Good job, everyone.",
          "feedback": "General."
        },
        {
          "text": "Thanks for staying late on Thursday. We met the deadline because of you.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "recognising-people.p-public",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where should you praise good work?",
      "options": [
        {
          "text": "only at the year's end",
          "feedback": "Too late."
        },
        {
          "text": "where others can hear",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only in private",
          "feedback": "Public praise helps."
        },
        {
          "text": "never",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "recognising-people.p-private",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where should you discuss a mistake?",
      "options": [
        {
          "text": "on social media",
          "feedback": "Never."
        },
        {
          "text": "in a group chat",
          "feedback": "No."
        },
        {
          "text": "in the team meeting",
          "feedback": "No."
        },
        {
          "text": "in private",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "recognising-people.p-credit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How should you describe a team success?",
      "options": [
        {
          "text": "Nobody helped.",
          "feedback": "No."
        },
        {
          "text": "I delivered it.",
          "feedback": "Takes the credit."
        },
        {
          "text": "The team delivered it.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It just happened.",
          "feedback": "No credit."
        }
      ]
    },
    {
      "id": "recognising-people.p-mistake",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best response to a team member's mistake?",
      "options": [
        {
          "text": "say nothing and stay angry",
          "feedback": "Talk."
        },
        {
          "text": "You're fired.",
          "feedback": "Too much."
        },
        {
          "text": "How could you be so careless?",
          "feedback": "Blaming."
        },
        {
          "text": "What would you do differently next time?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "recognising-people.p-update",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why send short weekly updates?",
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
          "text": "They keep people informed and build trust.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To fill inboxes.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "recognising-people.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the general praise.",
      "text": "Meeting summary: [Good job, everyone.]",
      "explanation": "Make it specific.",
      "form": "tap"
    },
    {
      "id": "recognising-people.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the difference it made.",
      "text": "Thanks for the checklist, Priya. [Billing errors fell from 20 to 8.]",
      "explanation": "The effect.",
      "form": "tap"
    },
    {
      "id": "recognising-people.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that takes the credit.",
      "text": "Directors, [I delivered the project early].",
      "explanation": "*The team delivered…*",
      "form": "tap"
    },
    {
      "id": "recognising-people.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the encouraging question.",
      "text": "That didn't go to plan. [What would you do differently next time?]",
      "explanation": "Encouraging.",
      "form": "tap"
    },
    {
      "id": "recognising-people.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the public criticism.",
      "text": "In front of the team: [Arun, your report was the worst.]",
      "explanation": "Correct in private.",
      "form": "tap"
    },
    {
      "id": "recognising-people.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the update.",
      "text": "[This week: the client signed. Next week: the system goes live.]",
      "explanation": "Keeping people informed.",
      "form": "tap"
    },
    {
      "id": "recognising-people.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Specific or general?",
      "columns": [
        "specific",
        "general"
      ],
      "rows": [
        {
          "label": "Your checklist cut errors by half.",
          "answer": [
            0
          ]
        },
        {
          "label": "Good job.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thanks for covering Thursday's shift.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Specific.",
      "form": "table"
    },
    {
      "id": "recognising-people.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Public or private?",
      "columns": [
        "public",
        "private"
      ],
      "rows": [
        {
          "label": "thanking someone",
          "answer": [
            0
          ]
        },
        {
          "label": "a performance problem",
          "answer": [
            1
          ]
        },
        {
          "label": "crediting the team",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Where.",
      "form": "table"
    },
    {
      "id": "recognising-people.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good leading or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "crediting the team",
          "answer": [
            0
          ]
        },
        {
          "label": "taking the credit",
          "answer": [
            1
          ]
        },
        {
          "label": "asking what to change after a mistake",
          "answer": [
            0
          ]
        },
        {
          "label": "blaming in public",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "recognising-people.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: say that a success belongs to someone. *___ the team* (one word)",
      "fields": [
        {
          "answers": [
            "credit"
          ],
          "format": "text"
        }
      ],
      "explanation": "*credit*.",
      "form": "fix"
    },
    {
      "id": "recognising-people.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The team delivered the project early."
      ],
      "explanation": "Credit.",
      "form": "fix"
    },
    {
      "id": "recognising-people.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Credit the team and type it: *I finished the project early.* (start *The team*)",
      "fields": [
        {
          "answers": [
            "The team finished the project early.",
            "The team delivered the project early.",
            "The team finished the project ahead of time."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Credit.",
      "form": "fix"
    },
    {
      "id": "recognising-people.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it encouraging and type it: *How could you be so careless?* (start *What would you*)",
      "fields": [
        {
          "answers": [
            "What would you do differently next time?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Encouraging.",
      "form": "fix"
    },
    {
      "id": "recognising-people.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "What would you do differently next time?"
      ],
      "explanation": "Encouraging.",
      "form": "fix"
    },
    {
      "id": "recognising-people.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it specific and type it: *Good job.* (Priya stayed late on Thursday; start *Thanks for staying late*)",
      "fields": [
        {
          "answers": [
            "Thanks for staying late on Thursday, Priya.",
            "Thanks for staying late on Thursday, Priya. We met the deadline because of you.",
            "Thanks for staying late on Thursday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific.",
      "form": "fix"
    },
    {
      "id": "recognising-people.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What makes a thank-you specific? Give an example. [2]",
      "modelAnswer": "It says what the person did and the difference it made.\nThanks for staying late; we met the deadline because of you.",
      "form": "short"
    },
    {
      "id": "recognising-people.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What does praise in public, correct in private mean? [2]",
      "modelAnswer": "Thank people where others can hear.\nTalk about problems one to one.",
      "form": "short"
    },
    {
      "id": "recognising-people.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should a leader respond to a team member's mistake? [3]",
      "modelAnswer": "Stay calm and talk about it privately.\nAsk what they would do differently next time.\nHelp fix it, so people aren't afraid to admit mistakes.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
