import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 30 (Formal: work beyond the basics). Chairing a meeting.

export const chairingMeetings: Topic = {
  id: "chairing-meetings",
  ...usageLesson("chairing-meetings", {
    title: "Chairing a meeting: keeping it on track",
    summary: "Running a meeting, not just attending one: opening with the purpose and the time (The aim today is to agree the launch date; we have 30 minutes), moving through the agenda (Let's move on to item two), bringing quiet people in (Priya, what's your view?), stopping someone who talks too long, kindly (Thanks, Ravi, that's helpful. Let's hear from others too), parking off-topic points (Let's take that offline), checking agreement, and closing with actions, owners and dates (So, Meera will send the figures by Friday), with slips like Any doubts?, Let us start the meeting now itself and ending without actions.",
    workshop: "Choose the chair's best lines, then open and close a short meeting with the coach.",
    notes: [
      {
        heading: "Open: purpose and time",
        text: "- **Good morning, everyone. Thanks for coming.**\n- **The aim today is to agree the launch date.**\n- **We have 30 minutes, and three items on the agenda.**\n- **Let's start with item one: the budget.**",
      },
      {
        heading: "Move through, and bring people in",
        text: "- **Let's move on to item two.** / **Before we move on, any questions on this?**\n- Bring in quiet people: **Priya, you know the customers best. What's your view?**\n- Stop a long speaker, kindly: **Thanks, Ravi, that's really helpful. Let's hear from a few others too.**\n- Off topic? **Good point, but let's take that offline.** / **Let's park that and come back to it.**",
      },
      {
        heading: "Check agreement",
        text: "- **So, are we agreed that we launch on 1 March?**\n- **Does anyone have a concern about that?**\n- **I'm hearing two views. Shall we go with option A, and review in two weeks?**",
      },
      {
        heading: "Close: actions, owners, dates",
        text: "A meeting without actions is just a chat. Close with **who does what by when**:\n- **So, to sum up: Meera will send the figures by Friday, and Arun will book the venue by Monday.**\n- **I'll send the notes this afternoon. Thanks, everyone.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Any doubts?* → **Any questions?**\n- *Let us start the meeting now itself* → **Let's get started.**\n- Ending without actions, owners and dates\n- Letting one person talk for ten minutes\n- *We will discuss and revert* → **Meera will send a proposal by Friday.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "agenda", meaning: "The list of things to discuss in a meeting." },
        { term: "take it offline", meaning: "Discuss it later, outside this meeting." },
        { term: "action item", meaning: "A task agreed in a meeting, with an owner and a date." },
      ],
      points: ["Open with purpose, time and agenda.", "Bring quiet people in; stop long speakers kindly.", "Close with who does what by when."],
      mistakes: ["Any doubts?", "now itself", "no actions at the end"],
      tip: "Every action needs a name and a date.",
    },
    choose: [
      { name: "open", question: "Best way to open a meeting you're chairing?", right: ["Thanks for coming. The aim today is to agree the launch date, and we have 30 minutes.", "Yes: purpose and time."], wrong: [["Let us start the meeting now itself.", "Not natural, and no purpose."], ["So… what shall we talk about?", "No plan."], ["Any doubts before we begin?", "*questions*, and too early."]] },
      { name: "long", question: "Ravi has been talking for eight minutes. Kind way to move on?", right: ["Thanks, Ravi, that's really helpful. Let's hear from a few others too.", "Yes."], wrong: [["Ravi, stop talking.", "Too blunt."], ["say nothing", "Others lose time."], ["You always talk too much.", "Personal and rude."]] },
      { name: "close", question: "Best way to close?", right: ["To sum up: Meera will send the figures by Friday, and Arun will book the venue by Monday.", "Yes: who, what, when."], wrong: [["Okay, we will discuss and revert.", "No owner or date."], ["That's all, bye.", "No actions."], ["Any doubts?", "Not a close."]] },
    ],
    talk: {
      task: "You're chairing a short team meeting about the **office move**. **Open** the meeting (purpose, time, agenda), then, after the discussion, **close** it with two actions, each with a person and a date.",
      seconds: [30, 75],
      cues: [
        { label: "Welcome", hint: "*Good morning, everyone. Thanks for coming.*" },
        { label: "Purpose and time", hint: "*The aim today is… We have 20 minutes.*" },
        { label: "First item", hint: "*Let's start with…*" },
        { label: "Close: actions", hint: "*To sum up: … will … by …*" },
        { label: "Thanks", hint: "*I'll send the notes… Thanks, everyone.*" },
      ],
      parts: [
        { label: "The aim", pattern: /\b(?:aim|purpose|goal)\b/i, missing: "Say the aim of the meeting: *The aim today is…*" },
        { label: "A summary", pattern: /\b(?:to sum up|so, to summarise|to summarise|so, to recap)\b/i, missing: "Close with a summary: *To sum up…*" },
        { label: "Actions with dates", pattern: /\bwill\b[^.]*\bby\b/i, missing: "Give each action a person and a date: *Meera will… by Friday.*" },
      ],
      checklist: ["I opened with the purpose and the time.", "I named the first item.", "I closed with a summary.", "Every action had a person and a date.", "I thanked everyone."],
      model: ["Good morning, everyone, and thanks for coming.", "The aim today is to plan our move to the new office. We have twenty minutes and two items: packing and the internet connection.", "Let's start with packing.", "Right, we're nearly out of time. To sum up: Meera will order the boxes by Wednesday, and Arun will call the internet company by Friday.", "I'll send the notes this afternoon. Thanks, everyone."],
    },
    teach: {
      prompt: "Teach it: how do you chair a meeting well?",
      model: "Open with thanks, the purpose and the time: The aim today is to agree the launch date, and we have 30 minutes. Move through the agenda with Let's move on to item two. Bring quiet people in by name, and stop a long speaker kindly: Thanks, that's helpful, let's hear from others too. Park off-topic points with Let's take that offline. Check agreement, then close with actions: who will do what by when. Say Any questions?, not Any doubts?",
    },
    exam: {
      sort: { question: "Opening, middle or closing?", columns: ["opening", "middle", "closing"], rows: [["The aim today is to agree the budget.", 0], ["Let's move on to item two.", 1], ["To sum up, Meera will send the figures by Friday.", 2], ["Priya, what's your view?", 1]], why: "Parts of a meeting." },
      tap: { question: "Tap the vague close.", text: "Thanks, everyone. [We will discuss and revert.]", why: "*Meera will send a proposal by Friday.*" },
      fix: { question: "Type the word for the list of things to discuss in a meeting.", answers: ["agenda"], why: "*agenda*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "chairing-meetings.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should the chair say first?",
      "options": [
        {
          "text": "Any doubts?",
          "feedback": "Not first."
        },
        {
          "text": "the purpose and the time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing: just wait",
          "feedback": "Lead."
        },
        {
          "text": "a long story",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "chairing-meetings.p-agenda",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An *agenda* is:",
      "options": [
        {
          "text": "the coffee break",
          "feedback": "No."
        },
        {
          "text": "the meeting room",
          "feedback": "No."
        },
        {
          "text": "the list of things to discuss",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the notes after the meeting",
          "feedback": "Those are minutes."
        }
      ]
    },
    {
      "id": "chairing-meetings.p-quiet",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Priya hasn't spoken, but she knows the customers best. Say:",
      "options": [
        {
          "text": "Anyone else? No? Okay.",
          "feedback": "Doesn't invite her."
        },
        {
          "text": "Priya, why are you silent?",
          "feedback": "Puts her on the spot rudely."
        },
        {
          "text": "Priya, you know the customers best. What's your view?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ignore her",
          "feedback": "Bring her in."
        }
      ]
    },
    {
      "id": "chairing-meetings.p-offline",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Let's take that offline* means:",
      "options": [
        {
          "text": "Forget it forever.",
          "feedback": "Not exactly."
        },
        {
          "text": "Let's discuss it later, outside this meeting.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Turn off the internet.",
          "feedback": "No."
        },
        {
          "text": "End the meeting now.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "chairing-meetings.p-close",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A good close includes:",
      "options": [
        {
          "text": "That's all.",
          "feedback": "No actions."
        },
        {
          "text": "We will discuss and revert.",
          "feedback": "No owner or date."
        },
        {
          "text": "who will do what by when",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Any doubts?",
          "feedback": "Not a close."
        }
      ]
    },
    {
      "id": "chairing-meetings.p-questions",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Natural way to invite questions?",
      "options": [
        {
          "text": "Ask doubts.",
          "feedback": "No."
        },
        {
          "text": "Any questions?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Doubts are there?",
          "feedback": "No."
        },
        {
          "text": "Any doubts?",
          "feedback": "*doubt* means not believing."
        }
      ]
    },
    {
      "id": "chairing-meetings.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural phrase.",
      "text": "[Let us start the meeting now itself.]",
      "explanation": "*Let's get started.*",
      "form": "tap"
    },
    {
      "id": "chairing-meetings.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the purpose.",
      "text": "Thanks for coming. [The aim today is to agree the budget.]",
      "explanation": "The purpose.",
      "form": "tap"
    },
    {
      "id": "chairing-meetings.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line that moves on.",
      "text": "Good. [Let's move on to item two.]",
      "explanation": "Moving through.",
      "form": "tap"
    },
    {
      "id": "chairing-meetings.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the kind way to stop a long speaker.",
      "text": "[Thanks, Ravi, that's really helpful. Let's hear from others too.]",
      "explanation": "Kind and clear.",
      "form": "tap"
    },
    {
      "id": "chairing-meetings.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague close.",
      "text": "Thanks, everyone. [We will discuss and revert.]",
      "explanation": "Who, what, when?",
      "form": "tap"
    },
    {
      "id": "chairing-meetings.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the action with an owner and a date.",
      "text": "To sum up: [Meera will send the figures by Friday].",
      "explanation": "Owner and date.",
      "form": "tap"
    },
    {
      "id": "chairing-meetings.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Opening or closing?",
      "columns": [
        "opening",
        "closing"
      ],
      "rows": [
        {
          "label": "The aim today is…",
          "answer": [
            0
          ]
        },
        {
          "label": "To sum up…",
          "answer": [
            1
          ]
        },
        {
          "label": "We have 30 minutes.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Parts of a meeting.",
      "form": "table"
    },
    {
      "id": "chairing-meetings.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good chairing or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "bringing quiet people in",
          "answer": [
            0
          ]
        },
        {
          "label": "letting one person talk for ten minutes",
          "answer": [
            1
          ]
        },
        {
          "label": "parking off-topic points",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Chairing.",
      "form": "table"
    },
    {
      "id": "chairing-meetings.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good action or vague?",
      "columns": [
        "good action",
        "vague"
      ],
      "rows": [
        {
          "label": "Arun will book the venue by Monday.",
          "answer": [
            0
          ]
        },
        {
          "label": "The venue will be looked into.",
          "answer": [
            1
          ]
        },
        {
          "label": "Meera will send the figures by Friday.",
          "answer": [
            0
          ]
        },
        {
          "label": "We'll discuss and revert.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Owner and date.",
      "form": "table"
    },
    {
      "id": "chairing-meetings.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for the list of things to discuss in a meeting.",
      "fields": [
        {
          "answers": [
            "agenda"
          ],
          "format": "text"
        }
      ],
      "explanation": "*agenda*.",
      "form": "fix"
    },
    {
      "id": "chairing-meetings.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The aim today is to agree the budget."
      ],
      "explanation": "Opening.",
      "form": "fix"
    },
    {
      "id": "chairing-meetings.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *Any doubts?*",
      "fields": [
        {
          "answers": [
            "Any questions?",
            "Does anyone have any questions?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*questions*.",
      "form": "fix"
    },
    {
      "id": "chairing-meetings.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *Let us start the meeting now itself.* (start *Let's get*)",
      "fields": [
        {
          "answers": [
            "Let's get started.",
            "Let's get started now."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "chairing-meetings.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let's take that offline."
      ],
      "explanation": "Parking a point.",
      "form": "fix"
    },
    {
      "id": "chairing-meetings.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a clear action and type it: *We will discuss and revert.* (Meera will send a proposal by Friday)",
      "fields": [
        {
          "answers": [
            "Meera will send a proposal by Friday.",
            "Meera will send the proposal by Friday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Owner and date.",
      "form": "fix"
    },
    {
      "id": "chairing-meetings.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should you say when you open a meeting? [2]",
      "modelAnswer": "Thank people for coming and say the aim of the meeting.\nSay how long you have and what's on the agenda.",
      "form": "short"
    },
    {
      "id": "chairing-meetings.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you stop someone who talks too long, kindly? [2]",
      "modelAnswer": "Thank them for their point first.\nThen say: Let's hear from a few others too.",
      "form": "short"
    },
    {
      "id": "chairing-meetings.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you close a meeting? [3]",
      "modelAnswer": "Summarise what was decided.\nGive each action an owner and a date.\nSay when you'll send the notes, and thank everyone.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
