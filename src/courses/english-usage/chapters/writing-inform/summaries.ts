import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). Summarising a long message or a meeting; minutes and action points.

const MEETING = "Notes from Monday's team meeting (typed by Biju, a bit rough, sorry!)\n\nEveryone was there except Salma, who was on leave. We started late because the projector wasn't working. First we talked about the Onam sale. Last year we ran out of stock of pressure cookers in the first week, and a lot of customers were unhappy. So this year Rajesh will order 30% more cookers and mixers, and the order has to go by 10 August. Then Anita said the billing counter gets very crowded on weekends. After some discussion, we agreed to open a second counter on Saturdays and Sundays from 15 August, and Anita will make the new duty roster by Friday. Someone asked about the staff picnic, but we didn't decide anything; we'll talk about it next time. Also, Thomas reminded everyone that the fire safety training is on 20 August at 3 pm and it's compulsory for all staff. The next meeting is on Monday, 12 August at 9.30.";

export const summaries: Topic = {
  id: "summaries",
  ...usageLesson("summaries", {
    title: "Summarising a long message or a meeting",
    summary: "Turning a long message, a thread or a meeting into a short summary people can act on: reading it all first; picking out decisions, actions (who does what by when) and dates; leaving out the chat, the history and the jokes; writing in your own words; using a simple shape (decisions, actions, next meeting); short action points (Name: task by date); and writing your own summary of messy meeting notes, with the checker pointing out phrases copied from them.",
    workshop: "Read messy meeting notes, then write a short summary with action points.",
    notes: [
      {
        heading: "What a summary keeps",
        text: "A busy reader wants to know **what changed** and **what they must do**. Keep:\n- **Decisions:** what was agreed.\n- **Actions:** who will do what, by when.\n- **Dates:** deadlines, events, the next meeting.\nLeave out: who said what in what order, the history, the jokes, the things that went wrong on the way (*the projector wasn't working*).",
      },
      {
        heading: "Action points",
        text: "Write each action as **Name: task, by date**. Short, one line each:\n- *Rajesh: order 30% more cookers and mixers by 10 August.*\n- *Anita: new weekend duty roster by Friday.*\nA reader should be able to find their own name in five seconds.",
      },
      {
        heading: "In your own words",
        tone: "tip",
        text: "Don't copy long phrases from the original: read it, look away, then write what it means. Copying makes summaries long, and it doesn't prove you understood. The checker will point out phrases copied from the notes. Names, dates and numbers are fine to keep exactly.",
      },
      {
        heading: "A simple shape",
        text: "**Subject:** *Summary: team meeting, 5 August*\n1. One line: what the meeting was about.\n2. **Decided:** …\n3. **Actions:** Name: task, by date.\n4. **Not decided / next time:** …\n5. **Next meeting:** day, date, time.",
      },
    ],
    sheet: {
      definitions: [
        { term: "decision", meaning: "What was agreed." },
        { term: "action point", meaning: "Name: task, by date." },
        { term: "minutes", meaning: "The written record of a meeting." },
      ],
      points: ["Keep decisions, actions, dates.", "Leave out chat and history.", "Your own words; names and numbers exact."],
      mistakes: ["retelling everything in order", "copying long phrases", "actions with no name or date"],
      tip: "Ask: what changed, and who must do what by when?",
    },
    read: {
      label: "Meeting notes",
      title: "Team meeting, Monday 5 August",
      intro: "Read the notes. Look for decisions, actions and dates. You'll summarise them.",
      text: MEETING,
    },
    choose: [
      { name: "keep", question: "Which should go in the summary?", right: ["Anita will make the new duty roster by Friday.", "Yes: an action with a name and a date."], wrong: [["We started late because the projector wasn't working.", "Chat; leave it out."], ["Everyone was there except Salma.", "Not needed for actions."], ["Someone asked about the picnic.", "Nothing was decided."]] },
      { name: "action", question: "Which is the best action point?", right: ["Rajesh: order 30% more cookers and mixers by 10 August.", "Yes: name, task, date."], wrong: [["Cookers need ordering.", "Who? By when?"], ["Rajesh said something about cookers.", "What, and when?"], ["Order stuff soon.", "Vague."]] },
      { name: "undecided", question: "How should the summary handle the picnic?", right: ["List it under *Not decided / next time*.", "Yes."], wrong: [["Say the picnic is cancelled.", "Nothing was decided."], ["Leave it out completely.", "It's useful to note it's still open."], ["Write the whole discussion.", "Too long."]] },
    ],
    write: {
      task: "Write a summary of the meeting notes (50–100 words) in your own words. Include the decisions, **action points** (Name: task, by date), what wasn't decided, and the next meeting.",
      target: [50, 100],
      source: MEETING,
      frame: [
        { label: "One line", hint: "*Summary of the team meeting on Monday, 5 August.*" },
        { label: "Decided", hint: "more stock for Onam; a second counter at weekends" },
        { label: "Actions", hint: "Rajesh: … by …; Anita: … by …; all staff: …" },
        { label: "Not decided", hint: "the picnic" },
        { label: "Next meeting", hint: "day, date, time" },
      ],
      parts: [
        { label: "Deadlines", pattern: /10 August|by Friday|20 August/i, missing: "No deadlines found: each action needs a date (10 August, Friday, 20 August)." },
        { label: "Next meeting", pattern: /12 August/i, missing: "Add the next meeting: Monday, 12 August at 9.30." },
      ],
      checklist: ["Decisions are listed.", "Every action has a name and a date.", "Chat and history are left out.", "It's in my own words (names and numbers exact).", "The next meeting is there."],
      model: ["Summary: team meeting, Monday 5 August", "Decided: more stock for the Onam sale, and a second billing counter on weekends from 15 August.", "Actions:\n• Rajesh: increase the cooker and mixer order by 30%; deadline 10 August.\n• Anita: weekend staff rota ready by Friday.\n• All staff: fire safety training, 20 August, 3 pm (compulsory).", "Not decided: the staff picnic.", "Next meeting: Monday, 12 August, 9.30 am."],
    },
    teach: {
      prompt: "Teach it: how do you summarise a long message or a meeting?",
      model: "Read it all first. Keep only what changed and what people must do: the decisions, the actions with a name and a date, and important dates like the next meeting. Leave out the chat, the history and who said what. Write each action as Name, task, by date, so people find their own name quickly. Use your own words, but keep names, dates and numbers exact, and note anything that wasn't decided.",
    },
    exam: {
      sort: { question: "Keep or leave out of a meeting summary?", columns: ["keep", "leave out"], rows: [["The order must go by 10 August.", 0], ["The projector wasn't working.", 1], ["Next meeting: 12 August.", 0], ["We started a bit late.", 1]], why: "Decisions, actions, dates." },
      tap: { question: "Tap the action point.", text: "We talked a lot about the sale. [Anita: duty roster by Friday.] Tea was late.", why: "Name, task, date." },
      fix: { question: "Turn it into an action point and type it: *Rajesh will order more cookers, and it has to be done by 10 August.* (Name: task by date)", answers: ["Rajesh: order more cookers by 10 August.", "Rajesh: order more cookers, by 10 August."], why: "Name: task by date.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "summaries.p-keep",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should a meeting summary mainly keep?",
      "options": [
        {
          "text": "every comment in order",
          "feedback": "Too long."
        },
        {
          "text": "decisions, actions and dates",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the jokes",
          "feedback": "Leave out."
        },
        {
          "text": "who arrived late",
          "feedback": "Chat."
        }
      ]
    },
    {
      "id": "summaries.p-format",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is the best format for an action point?",
      "options": [
        {
          "text": "A long paragraph",
          "feedback": "Hard to scan."
        },
        {
          "text": "Task only",
          "feedback": "Who? When?"
        },
        {
          "text": "Name: task, by date",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Date only",
          "feedback": "What? Who?"
        }
      ]
    },
    {
      "id": "summaries.p-own",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why write a summary in your own words?",
      "options": [
        {
          "text": "Copying is illegal.",
          "feedback": "That's not the main reason."
        },
        {
          "text": "It sounds fancier.",
          "feedback": "No."
        },
        {
          "text": "It keeps it short and shows you understood.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's longer that way.",
          "feedback": "It's shorter."
        }
      ]
    },
    {
      "id": "summaries.p-exact",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What can you keep exactly as in the original?",
      "options": [
        {
          "text": "whole paragraphs",
          "feedback": "Use your own words."
        },
        {
          "text": "the jokes",
          "feedback": "Leave them out."
        },
        {
          "text": "every sentence",
          "feedback": "No."
        },
        {
          "text": "names, dates and numbers",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "summaries.p-undecided",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Something was discussed but not decided. What do you write?",
      "options": [
        {
          "text": "Write the full discussion.",
          "feedback": "Too long."
        },
        {
          "text": "Say it was decided.",
          "feedback": "That's wrong."
        },
        {
          "text": "Not decided: … (next meeting)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Leave it out always.",
          "feedback": "Noting it helps."
        }
      ]
    },
    {
      "id": "summaries.p-thread",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A 40-message WhatsApp thread about a family trip. What does a good summary say?",
      "options": [
        {
          "text": "who sent the most messages",
          "feedback": "Not useful."
        },
        {
          "text": "the order of messages",
          "feedback": "No."
        },
        {
          "text": "all the stickers",
          "feedback": "No."
        },
        {
          "text": "the date, place, who books what, and the cost per person",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "summaries.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the decision.",
      "text": "We talked for an hour. [We agreed to start at 8 am from Monday.] Tea was cold.",
      "explanation": "The decision.",
      "form": "tap"
    },
    {
      "id": "summaries.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the deadline.",
      "text": "Neha: send the invoices [by Thursday].",
      "explanation": "By when.",
      "form": "tap"
    },
    {
      "id": "summaries.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what to leave out of the summary.",
      "text": "Budget approved. [The AC wasn't working, so we moved rooms.] Next meeting: 3 May.",
      "explanation": "Chat.",
      "form": "tap"
    },
    {
      "id": "summaries.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the action point with no name.",
      "text": "Sajan: book the hall by 2 May. [Print the posters.] Mini: call the caterer.",
      "explanation": "Who prints the posters?",
      "form": "tap"
    },
    {
      "id": "summaries.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase copied word for word that could be shorter.",
      "text": "Summary: [it was discussed at great length and finally it was agreed by all] to hold the sale on 15 May.",
      "explanation": "*We agreed to…*",
      "form": "tap"
    },
    {
      "id": "summaries.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague action.",
      "text": "Arun: [look into things] soon.",
      "explanation": "Say what, and by when.",
      "form": "tap"
    },
    {
      "id": "summaries.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Keep or leave out?",
      "columns": [
        "keep",
        "leave out"
      ],
      "rows": [
        {
          "label": "Deadline: 10 May",
          "answer": [
            0
          ]
        },
        {
          "label": "Someone made a joke",
          "answer": [
            1
          ]
        },
        {
          "label": "Next meeting: 14 May",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Keep decisions, actions, dates.",
      "form": "table"
    },
    {
      "id": "summaries.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Decision, action or date?",
      "columns": [
        "decision",
        "action",
        "date"
      ],
      "rows": [
        {
          "label": "We'll close at 6 on Saturdays.",
          "answer": [
            0
          ]
        },
        {
          "label": "Ravi: update the website.",
          "answer": [
            1
          ]
        },
        {
          "label": "Next meeting: Tuesday, 6 May.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The three things to keep.",
      "form": "table"
    },
    {
      "id": "summaries.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good action point or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "Mini: book the van by Friday.",
          "answer": [
            0
          ]
        },
        {
          "label": "Someone should book a van.",
          "answer": [
            1
          ]
        },
        {
          "label": "Ali: send the report by 2 June.",
          "answer": [
            0
          ]
        },
        {
          "label": "Reports to be sent at some point.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Name, task, date.",
      "form": "table"
    },
    {
      "id": "summaries.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the one word for what was agreed in a meeting: a ___.",
      "fields": [
        {
          "answers": [
            "decision"
          ],
          "format": "text"
        }
      ],
      "explanation": "A decision.",
      "form": "fix"
    },
    {
      "id": "summaries.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Anita will make the roster by Friday."
      ],
      "explanation": "An action with a date.",
      "form": "fix"
    },
    {
      "id": "summaries.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Turn it into an action point and type it: *Asha said she'd send the photos, probably by Monday.* (Name: task by date)",
      "fields": [
        {
          "answers": [
            "Asha: send the photos by Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Name: task by date.",
      "form": "fix"
    },
    {
      "id": "summaries.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it shorter and type it: *After a long discussion, it was agreed by everyone that the office will close at 6.*",
      "fields": [
        {
          "answers": [
            "We agreed to close the office at 6.",
            "The office will close at 6.",
            "We agreed the office will close at 6.",
            "Agreed: the office will close at 6.",
            "Decided: the office will close at 6."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Keep the decision only.",
      "form": "fix"
    },
    {
      "id": "summaries.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We agreed to open a second counter."
      ],
      "explanation": "A decision.",
      "form": "fix"
    },
    {
      "id": "summaries.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write the next-meeting line and type it (Tuesday, 9 May, 10 am).",
      "fields": [
        {
          "answers": [
            "Next meeting: Tuesday, 9 May, 10 am.",
            "Next meeting: Tuesday, 9 May at 10 am.",
            "Next meeting: Tuesday 9 May, 10 am.",
            "The next meeting is on Tuesday, 9 May at 10 am."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Day, date, time.",
      "form": "fix"
    },
    {
      "id": "summaries.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What three things should a meeting summary keep? [2]",
      "modelAnswer": "The decisions, and the actions with a name and a date.\nImportant dates such as the next meeting.",
      "form": "short"
    },
    {
      "id": "summaries.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why write action points as Name, task, by date? [2]",
      "modelAnswer": "Each person can find their own name quickly.\nEveryone knows what to do and the deadline.",
      "form": "short"
    },
    {
      "id": "summaries.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three things to leave out of a meeting summary. [3]",
      "modelAnswer": "Who said what, in the order it was said.\nProblems on the way, like a late start or a broken projector.\nJokes and side chat that didn't lead to a decision.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
