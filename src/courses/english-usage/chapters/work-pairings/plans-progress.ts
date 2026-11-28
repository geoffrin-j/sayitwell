import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Precise work pairings: deadlines, plans, progress and meetings.

export const plansProgress: Topic = {
  id: "plans-progress",
  ...usageLesson("plans-progress", {
    title: "Work pairings: deadlines, plans and progress",
    summary: "The exact word pairs professionals use about time, plans and meetings: meet, miss and extend a deadline; set a target and hit it; be on track, ahead of schedule, behind schedule; make progress; draw up and carry out a plan; take on a task; chair a meeting, circulate the agenda, take the minutes, follow up on an action; give and get feedback; seek approval; common mismatches (complete the deadline, reach the target date, do progress, make the minutes); and writing a short status update with these pairings.",
    workshop: "Learn the pairs, then write a short status update.",
    notes: [
      {
        heading: "Why precise pairs matter at work",
        text: "*We will complete the deadline* is understood, but it marks the writer as unsure of English. **We will meet the deadline** sounds professional. At work, a few exact pairs do a lot: learn them as one unit (24.3).",
      },
      {
        heading: "Deadlines and schedules",
        text: "- **meet** a deadline (finish on time) / **miss** a deadline / **extend** a deadline / a **tight** deadline\n- **on track** (going as planned) / **ahead of** schedule / **behind** schedule / **fall behind**\n- **set** a target / **hit** or **reach** a target / **exceed** a target\n- **make** progress / **make good** progress",
      },
      {
        heading: "Plans and tasks",
        text: "- **draw up** a plan (write it) / **carry out** or **implement** a plan (do it)\n- **take on** a task (accept it) / **hand over** a task / **assign** a task to someone\n- **set** priorities / **meet** requirements\n- **launch** a product or a campaign / **roll out** a system (to many people, in stages)",
      },
      {
        heading: "Meetings and feedback",
        text: "- **chair** a meeting (run it) / **circulate** the agenda (send it round) / **take** the minutes (write the record)\n- **follow up on** an action / **touch base** with someone (casual)\n- **give** feedback / **get** or **receive** feedback / **act on** feedback\n- **seek** or **get** approval / **sign off on** something (approve it, casual)",
      },
      {
        heading: "Common mismatches",
        tone: "mistake",
        text: "- *complete the deadline* → **meet the deadline**\n- *achieve the deadline* → **meet the deadline**\n- *do progress* → **make progress**\n- *make the minutes* → **take the minutes**\n- *take approval from the manager* → **get approval from the manager**\n- *prepone the meeting* → **bring the meeting forward** (*prepone* is understood in India, not abroad)",
      },
    ],
    sheet: {
      definitions: [
        { term: "meet / miss / extend a deadline", meaning: "Finish on time / not / give more time." },
        { term: "on track / behind schedule", meaning: "As planned / late." },
        { term: "chair a meeting, take the minutes", meaning: "Run it; write the record." },
      ],
      points: ["Learn pairs as one unit.", "draw up a plan → carry it out.", "give, get and act on feedback."],
      mistakes: ["complete the deadline", "do progress", "make the minutes", "take approval", "prepone"],
      tip: "Keep a list of the pairs your own manager uses in emails.",
    },
    choose: [
      { name: "deadline", question: "Which is natural?", right: ["We'll meet the deadline.", "Yes."], wrong: [["We'll complete the deadline.", "*meet the deadline*."], ["We'll achieve the deadline.", "*meet the deadline*."], ["We'll do the deadline.", "*meet the deadline*."]] },
      { name: "minutes", question: "Who writes the record of a meeting?", right: ["the person who takes the minutes", "Yes."], wrong: [["the person who makes the minutes", "*take the minutes*."], ["the person who does the minutes", "*take the minutes*."], ["the person who chairs the minutes", "You chair a meeting."]] },
      { name: "forward", question: "The meeting moves from Friday to Wednesday. Which works for everyone, in India and abroad?", right: ["We've brought the meeting forward to Wednesday.", "Yes."], wrong: [["We've preponed the meeting to Wednesday.", "Understood in India, not abroad."], ["We've backed the meeting to Wednesday.", "Not natural."], ["We've pushed the meeting forward back to Wednesday.", "Confusing."]] },
    ],
    speak: {
      prompt: "Listen and say each line. Notice the pairs.",
      lines: ["We're on track to meet the deadline.", "We've made good progress this week.", "Anu will take the minutes, and I'll chair the meeting.", "Could you follow up on the supplier's reply?", "We need to get approval before we launch."],
    },
    write: {
      task: "Write a short **status update email** (60–110 words) to your manager about a project (for example, a new billing system). Use at least **four** pairings from this lesson: say whether you're on track, what progress you've made, a deadline, and a meeting or feedback.",
      target: [60, 110],
      work: true,
      frame: [
        { label: "Greeting", hint: "*Hi Priya,*" },
        { label: "Overall", hint: "*We're on track to meet the… deadline.*" },
        { label: "Progress", hint: "*We've made good progress on…*" },
        { label: "Next / need", hint: "*I'll follow up on… / We need approval for…*" },
        { label: "Close", hint: "*Thanks, …*" },
      ],
      parts: [
        { label: "Deadline", pattern: /\b(?:meet|miss|extend|extended)\w*\s+(?:the|a|our|this)?\s*(?:[\w-]+\s+){0,3}deadline\b/i, missing: "No deadline pairing found: try *meet the deadline*." },
        { label: "Progress", pattern: /\b(?:on track|ahead of schedule|behind schedule|made (?:good )?progress|making (?:good )?progress)\b/i, missing: "Say how it's going: *on track*, *behind schedule*, *made good progress*." },
        { label: "Meeting or feedback", pattern: /\b(?:follow up|feedback|approval|minutes|agenda|chair)\b/i, missing: "Add a meeting or feedback pairing: *follow up on…*, *get approval*, *give feedback*." },
      ],
      checklist: ["I used at least four pairings from the lesson.", "No *complete the deadline* or *do progress*.", "The update says clearly whether we're on track.", "The next step has a name or a date."],
      model: ["Hi Priya,", "Quick update on the new billing system. We're on track to meet the 30 June deadline.", "We've made good progress this week: the test version is ready, and the counter staff have given us useful feedback on the screens.", "The one risk is training. I'll follow up with the trainer on Monday, and we'll need your approval for two extra sessions.", "Thanks,\nArun"],
    },
    teach: {
      prompt: "Teach it: which word pairs should you use for deadlines, plans and meetings at work?",
      model: "Use exact pairs, learnt as one unit. You meet, miss or extend a deadline, and you're on track, ahead of schedule or behind schedule. You make progress, set and hit targets, draw up a plan and then carry it out. In meetings you chair the meeting, circulate the agenda and take the minutes, then follow up on actions. You give, get and act on feedback, and get approval. Avoid complete the deadline, do progress, make the minutes and take approval, and say bring forward instead of prepone with people abroad.",
    },
    exam: {
      sort: { question: "Natural pair or mismatch?", columns: ["natural", "mismatch"], rows: [["meet the deadline", 0], ["complete the deadline", 1], ["take the minutes", 0], ["do progress", 1]], why: "Work pairings." },
      tap: { question: "Tap the mismatch.", text: "We have [done] good progress on the report.", why: "*made* good progress." },
      fix: { question: "Correct it and type it: *We will complete the deadline.*", answers: ["We will meet the deadline.", "We'll meet the deadline."], why: "*meet the deadline*.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "plans-progress.p-miss",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The report was due on Friday but came on Monday. We…",
      "options": [
        {
          "text": "passed the deadline",
          "feedback": "Not natural here."
        },
        {
          "text": "missed the deadline",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "lost the deadline",
          "feedback": "*missed*."
        },
        {
          "text": "failed the deadline",
          "feedback": "*missed*."
        }
      ]
    },
    {
      "id": "plans-progress.p-extend",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The manager gives the team one more week. She…",
      "options": [
        {
          "text": "enlarged the deadline",
          "feedback": "*extended*."
        },
        {
          "text": "extended the deadline",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "widened the deadline",
          "feedback": "*extended*."
        },
        {
          "text": "increased the deadline",
          "feedback": "*extended*."
        }
      ]
    },
    {
      "id": "plans-progress.p-track",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The project is going as planned. It's…",
      "options": [
        {
          "text": "in line",
          "feedback": "Different meaning."
        },
        {
          "text": "on road",
          "feedback": "*on track*."
        },
        {
          "text": "on track",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "on time table",
          "feedback": "*on track*."
        }
      ]
    },
    {
      "id": "plans-progress.p-progress",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is natural?",
      "options": [
        {
          "text": "We've done good progress.",
          "feedback": "*made progress*."
        },
        {
          "text": "We've taken good progress.",
          "feedback": "*made progress*."
        },
        {
          "text": "We've made good progress.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We've given good progress.",
          "feedback": "*made progress*."
        }
      ]
    },
    {
      "id": "plans-progress.p-chair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Who runs a meeting?",
      "options": [
        {
          "text": "the person who agendas it",
          "feedback": "Not a verb."
        },
        {
          "text": "the person who chairs it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the person who tables it",
          "feedback": "Different meaning."
        },
        {
          "text": "the person who minutes it",
          "feedback": "That's the record."
        }
      ]
    },
    {
      "id": "plans-progress.p-approval",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is natural?",
      "options": [
        {
          "text": "We need to take approval from finance.",
          "feedback": "*get approval*."
        },
        {
          "text": "We need to get approval from finance.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We need to do approval from finance.",
          "feedback": "*get approval*."
        },
        {
          "text": "We need to make approval from finance.",
          "feedback": "*get approval*."
        }
      ]
    },
    {
      "id": "plans-progress.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mismatch.",
      "text": "We will [complete] the deadline.",
      "explanation": "*meet* the deadline.",
      "form": "tap"
    },
    {
      "id": "plans-progress.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the pairing that means *finish on time*.",
      "text": "Don't worry, we'll [meet the deadline].",
      "explanation": "*meet the deadline*.",
      "form": "tap"
    },
    {
      "id": "plans-progress.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mismatch.",
      "text": "Ravi will [make] the minutes today.",
      "explanation": "*take* the minutes.",
      "form": "tap"
    },
    {
      "id": "plans-progress.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that means *late*.",
      "text": "The building work is [behind schedule] because of the rain.",
      "explanation": "*behind schedule*.",
      "form": "tap"
    },
    {
      "id": "plans-progress.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word people abroad may not understand.",
      "text": "We've [preponed] the review to Tuesday.",
      "explanation": "*brought forward*.",
      "form": "tap"
    },
    {
      "id": "plans-progress.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that means *write up*.",
      "text": "First we'll [draw up] a plan, then carry it out.",
      "explanation": "*draw up* a plan.",
      "form": "tap"
    },
    {
      "id": "plans-progress.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Natural or mismatch?",
      "columns": [
        "natural",
        "mismatch"
      ],
      "rows": [
        {
          "label": "meet a deadline",
          "answer": [
            0
          ]
        },
        {
          "label": "do progress",
          "answer": [
            1
          ]
        },
        {
          "label": "make progress",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Pairings.",
      "form": "table"
    },
    {
      "id": "plans-progress.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which verb goes with it?",
      "columns": [
        "take",
        "chair",
        "circulate"
      ],
      "rows": [
        {
          "label": "the minutes",
          "answer": [
            0
          ]
        },
        {
          "label": "a meeting",
          "answer": [
            1
          ]
        },
        {
          "label": "the agenda",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Meeting pairs.",
      "form": "table"
    },
    {
      "id": "plans-progress.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Ahead, on time or late?",
      "columns": [
        "ahead",
        "as planned",
        "late"
      ],
      "rows": [
        {
          "label": "ahead of schedule",
          "answer": [
            0
          ]
        },
        {
          "label": "on track",
          "answer": [
            1
          ]
        },
        {
          "label": "behind schedule",
          "answer": [
            2
          ]
        },
        {
          "label": "fall behind",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Schedules.",
      "form": "table"
    },
    {
      "id": "plans-progress.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the verb: *We ___ the deadline.* (finished on time)",
      "fields": [
        {
          "answers": [
            "met"
          ],
          "format": "text"
        }
      ],
      "explanation": "*met the deadline*.",
      "form": "fix"
    },
    {
      "id": "plans-progress.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "We're on track to meet the deadline."
      ],
      "explanation": "Two pairings.",
      "form": "fix"
    },
    {
      "id": "plans-progress.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We have done good progress this week.*",
      "fields": [
        {
          "answers": [
            "We have made good progress this week.",
            "We've made good progress this week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*made progress*.",
      "form": "fix"
    },
    {
      "id": "plans-progress.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it work for people abroad and type it: *We have preponed the meeting to Monday.*",
      "fields": [
        {
          "answers": [
            "We have brought the meeting forward to Monday.",
            "We've brought the meeting forward to Monday.",
            "We have moved the meeting to Monday.",
            "We've moved the meeting to Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*bring forward*.",
      "form": "fix"
    },
    {
      "id": "plans-progress.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you follow up on the supplier's reply?"
      ],
      "explanation": "*follow up on*.",
      "form": "fix"
    },
    {
      "id": "plans-progress.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct both pairings and type it: *Please make the minutes and take approval from Priya.*",
      "fields": [
        {
          "answers": [
            "Please take the minutes and get approval from Priya."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*take the minutes*, *get approval*.",
      "form": "fix"
    },
    {
      "id": "plans-progress.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give three pairings with deadline and say what each means. [2]",
      "modelAnswer": "Meet a deadline means finish on time; miss means don't.\nExtend a deadline means give more time.",
      "form": "short"
    },
    {
      "id": "plans-progress.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do chair, take the minutes and circulate the agenda mean? [2]",
      "modelAnswer": "Chair means run the meeting; take the minutes means write the record.\nCirculate the agenda means send it round before.",
      "form": "short"
    },
    {
      "id": "plans-progress.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct three common mismatches and explain why it matters. [3]",
      "modelAnswer": "Complete the deadline becomes meet the deadline.\nDo progress becomes make progress; take approval becomes get approval.\nExact pairs sound professional and confident.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
