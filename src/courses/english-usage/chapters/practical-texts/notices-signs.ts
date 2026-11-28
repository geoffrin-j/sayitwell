import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). Reading notices: who, what, when, and what you must do.

export const noticesSigns: Topic = {
  id: "notices-signs",
  ...usageLesson("notices-signs", {
    title: "Notices and signs: what do they want you to do?",
    summary: "Reading a notice quickly and getting what matters: who it's from, what's happening, when, and what you must do; the words notices love (until further notice, with effect from / w.e.f., kindly, strictly prohibited, authorised personnel only, NB) and what they mean in plain English; with a real-style notice from a residents' association to read and answer questions on.",
    workshop: "Read the notice, then answer the questions. The notice stays one tap away at the top.",
    notes: [
      {
        heading: "Four questions for any notice",
        text: "Notices are short, but they're easy to misread. Look for four things, in this order:\n1. **Who** is it from? (the office, the society, the station)\n2. **What** is happening? (a change, a closure, a rule)\n3. **When**? (dates, times, *from… to…*)\n4. **What must I do?** (bring something, avoid somewhere, contact someone)\nThe action is often at the end, after the reason.",
      },
      {
        heading: "Words notices love",
        text: "- **until further notice** = for now, with no end date yet\n- **with effect from** (**w.e.f.**) = starting from (a date)\n- **kindly** = please (formal and a bit old-fashioned)\n- **strictly prohibited** = not allowed at all\n- **authorised personnel only** = only staff with permission may enter\n- **NB** = note this carefully\n- **in case of** = if there is (an emergency, a problem)",
      },
      {
        heading: "Signs you'll see",
        tone: "example",
        text: "- **No entry** · **Staff only** · **Mind the step** · **Wet floor**\n- **Out of order** = not working (*The lift is out of order.*)\n- **Keep left** · **Exit only** · **No parking: vehicles will be towed**",
      },
      {
        heading: "Read for the action",
        tone: "tip",
        text: "If you only have ten seconds, find the **verb that tells you to do something**: *store water*, *bring your ID*, *use the side gate*. That's usually what the notice is really for.",
      },
    ],
    sheet: {
      definitions: [
        { term: "until further notice", meaning: "For now, with no end date yet." },
        { term: "w.e.f. (with effect from)", meaning: "Starting from a date." },
        { term: "strictly prohibited", meaning: "Not allowed at all." },
        { term: "out of order", meaning: "Not working." },
      ],
      points: ["Who, what, when, what must I do.", "The action is often at the end.", "In a hurry? Find the doing verb."],
      mistakes: ["missing the dates", "reading until further notice as a short time", "missing the action at the end"],
      tip: "Read the notice once for what and when, then once more for what you must do.",
    },
    read: {
      label: "Sample notice",
      title: "Green Park Residents' Association",
      intro: "Read this notice from a housing society. Look for who, what, when, and what residents must do.",
      text: "NOTICE: WATER SUPPLY\n\nDue to repair work on the main pipeline, there will be no water supply in Blocks A, B and C on Saturday, 23 November, from 9 am to 6 pm.\n\nResidents are kindly requested to store enough water on Friday night. The water tanker will be available near the main gate from 11 am to 1 pm for emergencies only.\n\nThe swimming pool will remain closed until further notice.\n\nNB: Car washing is strictly prohibited this weekend.\n\nFor help, contact the security office on extension 101.\n\nSecretary, Green Park Residents' Association",
    },
    choose: [
      { name: "when", question: "When will there be no water?", right: ["Saturday, 23 November, 9 am to 6 pm", "Yes."], wrong: [["Friday night", "That's when to store water."], ["11 am to 1 pm", "That's the tanker time."], ["all weekend", "Only Saturday, 9 am to 6 pm."]] },
      { name: "do", question: "What must residents do?", right: ["store enough water on Friday night", "Yes: the main action."], wrong: [["call the secretary", "Only if they need help: the security office."], ["close the swimming pool", "The association is doing that."], ["wash their cars on Saturday", "That's strictly prohibited."]] },
      { name: "pool", question: "*The swimming pool will remain closed until further notice.* means:", right: ["It's closed now, and they'll say when it reopens.", "Yes."], wrong: [["It reopens on Sunday.", "No date is given."], ["It's closed for one hour.", "No time is given."], ["It's open for emergencies.", "That's the tanker."]] },
    ],
    teach: {
      prompt: "Teach it: how do you read a notice quickly and correctly?",
      model: "Look for four things: who it's from, what is happening, when, and what you must do. The action is often at the end, after the reason, so if you're in a hurry, find the verb that tells you to do something. Know the words notices use: until further notice means for now with no end date, with effect from means starting from, kindly means please, strictly prohibited means not allowed at all, and out of order means not working.",
    },
    exam: {
      sort: { question: "What does each notice phrase mean?", columns: ["not allowed", "not working", "starting from"], rows: [["strictly prohibited", 0], ["out of order", 1], ["w.e.f.", 2], ["no entry", 0]], why: "Notice words in plain English." },
      tap: { question: "Tap the words that tell you what to do.", text: "The lift is out of order. Please [use the stairs] on the left.", why: "The action: *use the stairs*." },
      fix: { question: "From the Green Park notice: which extension do you call for help? Type the number.", answers: ["101"], why: "*extension 101* (the security office).", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "notices-signs.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*The lift is out of order.* means:",
      "options": [
        {
          "text": "The lift goes up only.",
          "feedback": "No."
        },
        {
          "text": "The lift isn't working.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The lift is being cleaned.",
          "feedback": "No."
        },
        {
          "text": "Use the lift in order.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "notices-signs.p-wef",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*New timings w.e.f. 1 December.* means:",
      "options": [
        {
          "text": "The new timings start on 1 December.",
          "correct": true,
          "feedback": "Yes: with effect from."
        },
        {
          "text": "Write to us before 1 December.",
          "feedback": "No."
        },
        {
          "text": "The new timings end on 1 December.",
          "feedback": "Opposite."
        },
        {
          "text": "The new timings were on 1 December only.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "notices-signs.p-further",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*The canteen will be closed until further notice.* When will it reopen?",
      "options": [
        {
          "text": "In a week.",
          "feedback": "No date is given."
        },
        {
          "text": "Tomorrow.",
          "feedback": "No date is given."
        },
        {
          "text": "Never.",
          "feedback": "Not said."
        },
        {
          "text": "We don't know yet; they'll tell us.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "notices-signs.p-action",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Due to painting work, the main staircase is closed. Please use the staircase near Gate 2.* What should you do?",
      "options": [
        {
          "text": "use the staircase near Gate 2",
          "correct": true,
          "feedback": "Yes: the action."
        },
        {
          "text": "paint the staircase",
          "feedback": "No."
        },
        {
          "text": "wait at Gate 2",
          "feedback": "No."
        },
        {
          "text": "use the main staircase",
          "feedback": "It's closed."
        }
      ]
    },
    {
      "id": "notices-signs.p-prohibited",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Smoking is strictly prohibited on the premises.* means:",
      "options": [
        {
          "text": "Smoking is allowed in some places.",
          "feedback": "No."
        },
        {
          "text": "Only staff may smoke.",
          "feedback": "No."
        },
        {
          "text": "Smoking is discouraged but allowed.",
          "feedback": "No: strictly prohibited."
        },
        {
          "text": "Smoking isn't allowed anywhere here.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "notices-signs.p-who",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*From: Principal, Green Valley College. All students must carry ID cards from Monday.* Who is the notice from?",
      "options": [
        {
          "text": "the principal",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Monday",
          "feedback": "That's when."
        },
        {
          "text": "the security guard",
          "feedback": "Not mentioned."
        },
        {
          "text": "the students",
          "feedback": "They're who it's for."
        }
      ]
    },
    {
      "id": "notices-signs.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the words that tell you what to do.",
      "text": "The ATM is out of cash. [Please use the ATM] at the main road.",
      "explanation": "The action.",
      "form": "tap"
    },
    {
      "id": "notices-signs.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the date the change starts.",
      "text": "Office hours will change w.e.f. [1 March].",
      "explanation": "*w.e.f.* = starting from.",
      "form": "tap"
    },
    {
      "id": "notices-signs.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the time the office opens.",
      "text": "The office is open from [10 am] to 5 pm, Monday to Saturday.",
      "explanation": "*from 10 am*.",
      "form": "tap"
    },
    {
      "id": "notices-signs.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that means not working.",
      "text": "The water cooler on the first floor is [out of order].",
      "explanation": "Not working.",
      "form": "tap"
    },
    {
      "id": "notices-signs.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap what residents must bring.",
      "text": "For the new parking stickers, please bring your [vehicle papers] to the office by Friday.",
      "explanation": "The action: bring vehicle papers.",
      "form": "tap"
    },
    {
      "id": "notices-signs.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the place to go instead.",
      "text": "Gate 1 is closed for repairs. Visitors should use [Gate 3] until further notice.",
      "explanation": "The alternative.",
      "form": "tap"
    },
    {
      "id": "notices-signs.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does it mean?",
      "columns": [
        "not allowed",
        "not working"
      ],
      "rows": [
        {
          "label": "strictly prohibited",
          "answer": [
            0
          ]
        },
        {
          "label": "out of order",
          "answer": [
            1
          ]
        },
        {
          "label": "no entry",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Notice words.",
      "form": "table"
    },
    {
      "id": "notices-signs.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which of the four questions does it answer?",
      "columns": [
        "who",
        "when",
        "what to do"
      ],
      "rows": [
        {
          "label": "From: The Manager",
          "answer": [
            0
          ]
        },
        {
          "label": "w.e.f. 1 June",
          "answer": [
            1
          ]
        },
        {
          "label": "Please use the side gate.",
          "answer": [
            2
          ]
        },
        {
          "label": "Saturday, 9 am to 6 pm",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Who, what, when, what to do.",
      "form": "table"
    },
    {
      "id": "notices-signs.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "What does it mean?",
      "columns": [
        "for now, no end date",
        "starting from",
        "please"
      ],
      "rows": [
        {
          "label": "until further notice",
          "answer": [
            0
          ]
        },
        {
          "label": "with effect from",
          "answer": [
            1
          ]
        },
        {
          "label": "kindly",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Notice words.",
      "form": "table"
    },
    {
      "id": "notices-signs.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "*The bank will be closed on 15 August.* Type the date.",
      "fields": [
        {
          "answers": [
            "15 August",
            "15th August",
            "August 15"
          ],
          "format": "text"
        }
      ],
      "explanation": "The date.",
      "form": "fix"
    },
    {
      "id": "notices-signs.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "*Library hours: 9 am to 8 pm.* What time does it close? Type the time.",
      "fields": [
        {
          "answers": [
            "8 pm",
            "8pm",
            "8 p.m.",
            "8"
          ],
          "format": "text"
        }
      ],
      "explanation": "*to 8 pm*.",
      "form": "fix"
    },
    {
      "id": "notices-signs.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*Contact the warden on extension 214.* Type the extension number.",
      "fields": [
        {
          "answers": [
            "214"
          ],
          "format": "text"
        }
      ],
      "explanation": "*214*.",
      "form": "fix"
    },
    {
      "id": "notices-signs.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the plain English for *out of order*.",
      "fields": [
        {
          "answers": [
            "not working",
            "broken"
          ],
          "format": "text"
        }
      ],
      "explanation": "Not working.",
      "form": "fix"
    },
    {
      "id": "notices-signs.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "*Fees must be paid by 10 July. A late fee of ₹200 applies after that.* What is the late fee? Type the amount.",
      "fields": [
        {
          "answers": [
            "₹200",
            "200",
            "Rs 200",
            "200 rupees"
          ],
          "format": "text"
        }
      ],
      "explanation": "*₹200*.",
      "form": "fix"
    },
    {
      "id": "notices-signs.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the plain English for *with effect from*.",
      "fields": [
        {
          "answers": [
            "starting from",
            "from",
            "starting on",
            "beginning from"
          ],
          "format": "text"
        }
      ],
      "explanation": "Starting from.",
      "form": "fix"
    },
    {
      "id": "notices-signs.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What four things should you look for in a notice? [2]",
      "modelAnswer": "Who it's from, and what is happening.\nWhen it happens, and what you must do.",
      "form": "short"
    },
    {
      "id": "notices-signs.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do *until further notice* and *strictly prohibited* mean? [2]",
      "modelAnswer": "Until further notice means for now, with no end date yet.\nStrictly prohibited means not allowed at all.",
      "form": "short"
    },
    {
      "id": "notices-signs.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Write a short notice: the gym is closed on Sunday for cleaning, so members should use the pool instead. [3]",
      "modelAnswer": "Who: From the Club Manager.\nWhat and when: The gym will be closed on Sunday for cleaning.\nAction: Members are requested to use the pool instead.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
