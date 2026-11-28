import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 30 (Formal: work beyond the basics). Minutes and follow-up emails.

export const meetingFollowup: Topic = {
  id: "meeting-followup",
  ...usageLesson("meeting-followup", {
    title: "After the meeting: minutes and follow-up emails",
    summary: "Writing up a meeting so everyone does what was agreed: a follow-up email with a clear subject (Notes and actions: office move, 12 March), one line on what the meeting was, the decisions, the actions as a list with an owner and a date each, anything still open, and the next meeting; short, neutral wording for decisions (It was agreed that…, We decided to…); not who said what; sending it the same day; and slips like PFA the minutes of meeting, As discussed, kindly do the needful, and long paragraphs no one reads.",
    workshop: "Sort decisions from actions, fix the slips, then write a follow-up email from meeting notes.",
    notes: [
      {
        heading: "Send it the same day",
        text: "Memories fade fast. A short follow-up the same day stops arguments later about *who agreed to what*. Subject line: **Notes and actions: office move, 12 March**.",
      },
      {
        heading: "The shape",
        text: "1. **One line**: *Thanks for coming to today's meeting about the office move.*\n2. **Decisions**: *We agreed to move on 28 March.*\n3. **Actions**, as a list, each with **an owner and a date**:\n   - *Meera: order 40 boxes by Wednesday 14 March*\n   - *Arun: call the internet company by Friday 16 March*\n4. **Still open**: *The parking question is still open; I'll check with the landlord.*\n5. **Next meeting**: *Next check-in: Monday 19 March, 10 am.*",
      },
      {
        heading: "Neutral, short wording",
        text: "- **It was agreed that** the move will happen on 28 March.\n- **We decided to** keep the old office until 31 March.\nRecord **decisions and actions**, not a play-by-play of who said what. Minutes are not a place to criticise.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *PFA the minutes of meeting* → **I've attached the notes from today's meeting.**\n- *As discussed, kindly do the needful* → list each action, owner and date\n- Long paragraphs → **a short list of actions**\n- Actions with no owner (*boxes to be ordered*) → **Meera: order boxes by Wednesday**\n- Waiting a week to send it",
      },
    ],
    sheet: {
      definitions: [
        { term: "minutes", meaning: "The written record of a meeting's decisions and actions." },
        { term: "owner", meaning: "The person responsible for an action." },
      ],
      points: ["Send it the same day, with a clear subject.", "Decisions, then actions: owner and date each.", "What's still open; the next meeting."],
      mistakes: ["PFA the minutes of meeting", "actions with no owner", "long paragraphs"],
      tip: "If an action has no name, it won't happen.",
    },
    choose: [
      { name: "action", question: "Which is a well-written action?", right: ["Meera: order 40 boxes by Wednesday 14 March", "Yes: owner, task, date."], wrong: [["Boxes to be ordered.", "No owner or date."], ["Someone should look at boxes.", "Vague."], ["Kindly do the needful regarding boxes.", "Vague."]] },
      { name: "when", question: "When should you send the follow-up?", right: ["the same day", "Yes."], wrong: [["next week", "Too late."], ["only if someone asks", "Send it anyway."], ["never: everyone remembers", "They don't."]] },
      { name: "neutral", question: "Which sentence records a decision neutrally?", right: ["It was agreed that the move will happen on 28 March.", "Yes."], wrong: [["Ravi argued for ages, but finally we chose 28 March.", "Not neutral."], ["After a long fight, March won.", "Not neutral."], ["As discussed, do the needful.", "Vague."]] },
    ],
    write: {
      task: "Write a follow-up email (70–130 words) after today's meeting about the **office move**. Notes: move on **28 March** (agreed); **Meera** orders 40 boxes by **Wednesday 14 March**; **Arun** calls the internet company by **Friday 16 March**; **parking** still open (you'll check with the landlord); next check-in **Monday 19 March, 10 am**. Include a subject line.",
      target: [70, 130],
      work: true,
      frame: [
        { label: "Subject", hint: "*Subject: Notes and actions: office move*" },
        { label: "One line", hint: "*Thanks for coming to today's meeting…*" },
        { label: "Decision", hint: "*We agreed to…*" },
        { label: "Actions", hint: "*Meera: … by … / Arun: … by …*" },
        { label: "Open + next", hint: "*Still open… Next check-in…*" },
      ],
      parts: [
        { label: "Subject line", pattern: /^subject:/im, missing: "Start with a subject line: *Subject: Notes and actions: office move*" },
        { label: "Actions with owners", pattern: /Meera[^\n]*\b(?:by|before)\b/i, missing: "Give each action an owner and a date: *Meera: order 40 boxes by Wednesday.*" },
        { label: "Next meeting", pattern: /\b(?:next (?:check-in|meeting)|19 March)\b/i, missing: "Say when the next check-in is." },
      ],
      checklist: ["A clear subject line.", "The decision, neutrally.", "Each action has an owner and a date.", "What's still open.", "The next meeting."],
      model: ["Subject: Notes and actions: office move", "Hi all,", "Thanks for coming to today's meeting about the office move. We agreed to move on 28 March, because the new lease starts that week.", "Actions:\nMeera: order 40 boxes by Wednesday 14 March.\nArun: call the internet company by Friday 16 March.", "The parking question is still open, so I'll check with the landlord and update you.", "Our next check-in is on Monday 19 March at 10 am.", "Thanks,\nPriya"],
    },
    teach: {
      prompt: "Teach it: how do you write a good follow-up after a meeting?",
      model: "Send it the same day, with a clear subject like Notes and actions: office move. Start with one line about the meeting, then the decisions in neutral words, like It was agreed that… Then list the actions, each with an owner and a date: Meera, order boxes by Wednesday. Add anything still open and the next meeting. Keep it short; record decisions and actions, not who said what. Avoid PFA the minutes of meeting and Kindly do the needful.",
    },
    exam: {
      sort: { question: "Decision or action?", columns: ["decision", "action"], rows: [["We agreed to move on 28 March.", 0], ["Meera: order boxes by Wednesday.", 1], ["It was agreed to keep the old office until 31 March.", 0], ["Arun: call the internet company by Friday.", 1]], why: "Decisions vs actions." },
      tap: { question: "Tap the action with no owner.", text: "Actions: Meera will book the van. [The boxes need to be ordered.]", why: "Who? By when?" },
      fix: { question: "Rewrite and type it: *PFA the minutes of meeting.* (start *I've attached*)", answers: ["I've attached the notes from today's meeting.", "I've attached the minutes of the meeting.", "I've attached the notes from the meeting.", "I've attached the minutes from today's meeting."], why: "Plain English." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "meeting-followup.p-when",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When should you send the follow-up?",
      "options": [
        {
          "text": "next week",
          "feedback": "Too late."
        },
        {
          "text": "only if asked",
          "feedback": "Send it anyway."
        },
        {
          "text": "never",
          "feedback": "Send it."
        },
        {
          "text": "the same day",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "meeting-followup.p-action",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a good action?",
      "options": [
        {
          "text": "Meera: order 40 boxes by Wednesday",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Kindly do the needful.",
          "feedback": "Vague."
        },
        {
          "text": "Boxes to be ordered.",
          "feedback": "No owner."
        },
        {
          "text": "Someone look at boxes.",
          "feedback": "Vague."
        }
      ]
    },
    {
      "id": "meeting-followup.p-neutral",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which records a decision neutrally?",
      "options": [
        {
          "text": "It was agreed that the move will happen on 28 March.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ravi argued for ages, then lost.",
          "feedback": "Not neutral."
        },
        {
          "text": "As discussed, do the needful.",
          "feedback": "Vague."
        },
        {
          "text": "Finally we chose March, sadly.",
          "feedback": "Not neutral."
        }
      ]
    },
    {
      "id": "meeting-followup.p-subject",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best subject line?",
      "options": [
        {
          "text": "Notes and actions: office move, 12 March",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Minutes",
          "feedback": "Too vague."
        },
        {
          "text": "Meeting",
          "feedback": "Vague."
        },
        {
          "text": "Important!!!",
          "feedback": "Says nothing."
        }
      ]
    },
    {
      "id": "meeting-followup.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What goes under *still open*?",
      "options": [
        {
          "text": "questions not yet decided",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "decisions",
          "feedback": "Those are decided."
        },
        {
          "text": "the coffee order",
          "feedback": "No."
        },
        {
          "text": "everyone's mistakes",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "meeting-followup.p-pfa",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Plain English for *PFA*:",
      "options": [
        {
          "text": "Pay for attachment",
          "feedback": "No."
        },
        {
          "text": "Please find attached",
          "feedback": "Old-fashioned."
        },
        {
          "text": "I've attached…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Please forward all",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "meeting-followup.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the old-fashioned phrase.",
      "text": "Hi all, [PFA the minutes of meeting].",
      "explanation": "*I've attached the notes.*",
      "form": "tap"
    },
    {
      "id": "meeting-followup.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the action with no owner.",
      "text": "Actions: Arun will book the van. [The boxes need to be ordered.]",
      "explanation": "Who? By when?",
      "form": "tap"
    },
    {
      "id": "meeting-followup.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the decision.",
      "text": "[We agreed to move on 28 March.] Meera will order boxes.",
      "explanation": "A decision.",
      "form": "tap"
    },
    {
      "id": "meeting-followup.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague line.",
      "text": "[As discussed, kindly do the needful.] Thanks.",
      "explanation": "List the actions.",
      "form": "tap"
    },
    {
      "id": "meeting-followup.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the open question.",
      "text": "Parking: [still open; I'll check with the landlord].",
      "explanation": "Still open.",
      "form": "tap"
    },
    {
      "id": "meeting-followup.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line that isn't neutral.",
      "text": "We chose Friday. [Ravi, as usual, objected to everything.]",
      "explanation": "Not neutral.",
      "form": "tap"
    },
    {
      "id": "meeting-followup.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Decision or action?",
      "columns": [
        "decision",
        "action"
      ],
      "rows": [
        {
          "label": "We agreed to move on 28 March.",
          "answer": [
            0
          ]
        },
        {
          "label": "Meera: order boxes by Wednesday.",
          "answer": [
            1
          ]
        },
        {
          "label": "We decided to keep the old office.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Decisions vs actions.",
      "form": "table"
    },
    {
      "id": "meeting-followup.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good follow-up habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "sending it the same day",
          "answer": [
            0
          ]
        },
        {
          "label": "waiting a week",
          "answer": [
            1
          ]
        },
        {
          "label": "a short list of actions",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "meeting-followup.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good action or vague?",
      "columns": [
        "good",
        "vague"
      ],
      "rows": [
        {
          "label": "Arun: call the internet company by Friday",
          "answer": [
            0
          ]
        },
        {
          "label": "Internet to be checked",
          "answer": [
            1
          ]
        },
        {
          "label": "Meera: send the figures by Monday",
          "answer": [
            0
          ]
        },
        {
          "label": "Figures will be looked into",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Owner and date.",
      "form": "table"
    },
    {
      "id": "meeting-followup.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for the written record of a meeting.",
      "fields": [
        {
          "answers": [
            "minutes"
          ],
          "format": "text"
        }
      ],
      "explanation": "*minutes*.",
      "form": "fix"
    },
    {
      "id": "meeting-followup.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Thanks for coming to today's meeting."
      ],
      "explanation": "Opening line.",
      "form": "fix"
    },
    {
      "id": "meeting-followup.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite and type it: *PFA the minutes of meeting.* (start *I've attached*)",
      "fields": [
        {
          "answers": [
            "I've attached the notes from today's meeting.",
            "I've attached the minutes of the meeting.",
            "I've attached the notes from the meeting.",
            "I've attached the minutes from today's meeting."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain English.",
      "form": "fix"
    },
    {
      "id": "meeting-followup.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Give the action an owner and type it: *Boxes to be ordered by Wednesday.* (Meera)",
      "fields": [
        {
          "answers": [
            "Meera: order boxes by Wednesday.",
            "Meera will order boxes by Wednesday.",
            "Meera will order the boxes by Wednesday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Owner and date.",
      "form": "fix"
    },
    {
      "id": "meeting-followup.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Our next check-in is on Monday at 10."
      ],
      "explanation": "Next meeting.",
      "form": "fix"
    },
    {
      "id": "meeting-followup.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write the decision neutrally and type it: *After a long fight, Friday won.* (start *It was agreed*)",
      "fields": [
        {
          "answers": [
            "It was agreed that the launch will be on Friday.",
            "It was agreed to launch on Friday.",
            "It was agreed that we will launch on Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Neutral.",
      "form": "fix"
    },
    {
      "id": "meeting-followup.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why send a follow-up the same day? [2]",
      "modelAnswer": "People forget details quickly.\nIt prevents arguments later about who agreed to what.",
      "form": "short"
    },
    {
      "id": "meeting-followup.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What does every action in a follow-up need? [2]",
      "modelAnswer": "An owner: the person responsible.\nA date: when it will be done.",
      "form": "short"
    },
    {
      "id": "meeting-followup.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are the parts of a good follow-up email? [3]",
      "modelAnswer": "A clear subject and one line about the meeting.\nThe decisions, then the actions with owners and dates.\nWhat's still open, and the next meeting.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
