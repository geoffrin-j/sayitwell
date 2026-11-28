import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 32 (Formal: school and community). Residents' association and public meetings.

export const residentsMeetings: Topic = {
  id: "residents-meetings",
  ...usageLesson("residents-meetings", {
    title: "Speaking up at a residents' meeting",
    summary: "Taking part in a residents' association, ward or community meeting: getting a turn (Could I raise something, please?), saying who you are, stating the problem with facts (Since June, the street light near the park has been off on 20 evenings), proposing a solution (I'd like to propose that we write to the councillor), responding to objections calmly, voting language (I propose… / I second that / All those in favour?), volunteering for an action, and slips like I want to tell one thing, Everybody knows the problem, and long speeches about everything at once.",
    workshop: "Choose good meeting lines, then speak up for a minute with the coach.",
    notes: [
      {
        heading: "Getting a turn",
        text: "- **Could I raise something, please?**\n- **May I add something to that?**\n- **I'm Anu from block C, flat 12.** (people may not know you)\nNot: *I want to tell one thing.*",
      },
      {
        heading: "The problem, with facts",
        text: "Facts persuade neighbours more than anger:\n- **Since June, the street light near the park has been off on about 20 evenings.**\n- **Three children have fallen on the broken steps this month.**\nNot: *Everybody knows the problem.* (they may not, or may disagree)",
      },
      {
        heading: "Propose, and answer objections",
        text: "- **I'd like to propose that we write to the councillor this week.**\n- **I'm happy to draft the letter.** (volunteering makes it happen)\n- Objection: *It will cost money.* → **That's a fair point. The council should pay, but if not, it's about ₹200 per flat.**",
      },
      {
        heading: "Voting language",
        text: "- **I propose that…** (a formal suggestion)\n- **I second that.** (I support the proposal)\n- The chair: **All those in favour? … Against? … The proposal is carried.**\n- **Could we put it to a vote?**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I want to tell one thing* → **Could I raise something, please?**\n- *Everybody knows the problem* → give the facts\n- Ten complaints in one speech → **one problem, one proposal**\n- Arguing with one neighbour personally\n- Complaining without offering to help",
      },
    ],
    sheet: {
      definitions: [
        { term: "propose", meaning: "Formally suggest something for a group to decide." },
        { term: "second (a proposal)", meaning: "Say you support someone's proposal." },
        { term: "carried", meaning: "Accepted by a vote." },
      ],
      points: ["Ask for a turn; say who you are.", "One problem, with facts; one proposal.", "Offer to help; use voting language."],
      mistakes: ["I want to tell one thing", "Everybody knows", "complaints without help"],
      tip: "One problem, one proposal, one offer to help.",
    },
    choose: [
      { name: "turn", question: "Best way to get a turn at a residents' meeting?", right: ["Could I raise something, please?", "Yes."], wrong: [["I want to tell one thing.", "Not natural."], ["Listen to me!", "Rude."], ["start talking over others", "Ask for a turn."]] },
      { name: "facts", question: "Which states a problem best?", right: ["Since June, the street light near the park has been off on about 20 evenings.", "Yes: facts."], wrong: [["Everybody knows the light problem.", "Vague."], ["The lights are useless!", "Anger, no facts."], ["Something is wrong somewhere.", "Vague."]] },
      { name: "second", question: "Someone proposes writing to the councillor. You agree. Formally, you say:", right: ["I second that.", "Yes."], wrong: [["Me also.", "Not formal."], ["Same to same.", "No."], ["Ok, ok.", "Not formal."]] },
    ],
    talk: {
      task: "Speak up at your **residents' association meeting** (about a minute). The **street light near the children's park** has been broken for weeks. Ask for a turn, say who you are, give the facts, propose an action, and offer to help.",
      seconds: [40, 80],
      cues: [
        { label: "A turn", hint: "*Could I raise something, please?*" },
        { label: "Who you are", hint: "*I'm… from block…*" },
        { label: "The facts", hint: "*Since…, the light… on about… evenings*" },
        { label: "Proposal", hint: "*I'd like to propose that…*" },
        { label: "Offer to help", hint: "*I'm happy to…*" },
      ],
      parts: [
        { label: "Asking for a turn", pattern: /\b(?:could I raise|may I raise|could I add|may I add)\b/i, missing: "Ask for a turn: *Could I raise something, please?*" },
        { label: "A proposal", pattern: /\b(?:propose|suggest)\b/i, missing: "Make a proposal: *I'd like to propose that…*" },
        { label: "An offer to help", pattern: /\b(?:I'm happy to|I can|I'll|I will)\b/i, missing: "Offer to help: *I'm happy to draft the letter.*" },
      ],
      checklist: ["I asked for a turn.", "I said who I am.", "Facts, not anger.", "One clear proposal.", "I offered to help."],
      model: ["Could I raise something, please? I'm Anu, from block C, flat 12.", "Since early June, the street light near the children's park has been off on about twenty evenings. Last week, a boy fell off his cycle there in the dark.", "I'd like to propose that we write to the ward councillor this week and ask for it to be repaired within fifteen days.", "I'm happy to draft the letter and bring it to the next meeting for everyone to sign."],
    },
    teach: {
      prompt: "Teach it: how do you speak up well at a community meeting?",
      model: "Ask for a turn with Could I raise something, please?, and say who you are. State one problem with facts, like how long and how often, not Everybody knows the problem. Make one clear proposal: I'd like to propose that we write to the councillor. Offer to help, because volunteering makes things happen, and answer objections calmly. Know the voting words: propose, second, all those in favour, carried.",
    },
    exam: {
      sort: { question: "Match the voting word.", columns: ["formally suggest", "support a proposal", "accepted by a vote"], rows: [["propose", 0], ["second", 1], ["carried", 2]], why: "Meeting language." },
      tap: { question: "Tap the unnatural phrase.", text: "Excuse me, [I want to tell one thing] about the water tank.", why: "*Could I raise something, please?*" },
      fix: { question: "Type the word: say you support someone's proposal. *I ___ that.*", answers: ["second"], why: "*I second that*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "residents-meetings.p-turn",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to get a turn?",
      "options": [
        {
          "text": "I want to tell one thing.",
          "feedback": "Not natural."
        },
        {
          "text": "Could I raise something, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "talk over others",
          "feedback": "Ask."
        },
        {
          "text": "Listen to me!",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "residents-meetings.p-facts",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which states a problem best?",
      "options": [
        {
          "text": "Everybody knows the problem.",
          "feedback": "Vague."
        },
        {
          "text": "Something is wrong.",
          "feedback": "Vague."
        },
        {
          "text": "Since June, the light has been off on about 20 evenings.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The lights are useless!",
          "feedback": "No facts."
        }
      ]
    },
    {
      "id": "residents-meetings.p-propose",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*I propose that…* means:",
      "options": [
        {
          "text": "I formally suggest that…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I'm complaining that…",
          "feedback": "No."
        },
        {
          "text": "I'm leaving…",
          "feedback": "No."
        },
        {
          "text": "I'm asking to marry…",
          "feedback": "Not here!"
        }
      ]
    },
    {
      "id": "residents-meetings.p-second",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*I second that* means:",
      "options": [
        {
          "text": "Wait a second.",
          "feedback": "No."
        },
        {
          "text": "I'm second in line.",
          "feedback": "No."
        },
        {
          "text": "I support the proposal.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I disagree.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "residents-meetings.p-carried",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*The proposal is carried* means:",
      "options": [
        {
          "text": "It was rejected.",
          "feedback": "Opposite."
        },
        {
          "text": "It was postponed.",
          "feedback": "No."
        },
        {
          "text": "It was accepted by a vote.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Someone carried it out of the room.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "residents-meetings.p-help",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What makes a proposal more likely to happen?",
      "options": [
        {
          "text": "offering to help yourself",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ten complaints at once",
          "feedback": "One proposal."
        },
        {
          "text": "complaining louder",
          "feedback": "No."
        },
        {
          "text": "blaming a neighbour",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "residents-meetings.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural phrase.",
      "text": "Excuse me, [I want to tell one thing] about parking.",
      "explanation": "*Could I raise something, please?*",
      "form": "tap"
    },
    {
      "id": "residents-meetings.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the fact.",
      "text": "[Three children have fallen on the broken steps this month.]",
      "explanation": "Facts persuade.",
      "form": "tap"
    },
    {
      "id": "residents-meetings.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the proposal.",
      "text": "[I'd like to propose that we write to the councillor this week.]",
      "explanation": "A proposal.",
      "form": "tap"
    },
    {
      "id": "residents-meetings.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the offer to help.",
      "text": "[I'm happy to draft the letter.]",
      "explanation": "Offering help.",
      "form": "tap"
    },
    {
      "id": "residents-meetings.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague claim.",
      "text": "[Everybody knows the problem], so let's fix it.",
      "explanation": "Give facts.",
      "form": "tap"
    },
    {
      "id": "residents-meetings.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the calm answer to an objection.",
      "text": "*It will cost money.* [That's a fair point. It's about ₹200 per flat.]",
      "explanation": "Calm.",
      "form": "tap"
    },
    {
      "id": "residents-meetings.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good meeting habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "giving facts",
          "answer": [
            0
          ]
        },
        {
          "label": "ten complaints at once",
          "answer": [
            1
          ]
        },
        {
          "label": "offering to help",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "residents-meetings.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Match the voting word.",
      "columns": [
        "propose",
        "second",
        "carried"
      ],
      "rows": [
        {
          "label": "formally suggest",
          "answer": [
            0
          ]
        },
        {
          "label": "support a proposal",
          "answer": [
            1
          ]
        },
        {
          "label": "accepted by a vote",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Voting.",
      "form": "table"
    },
    {
      "id": "residents-meetings.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "Could I raise something, please?",
          "answer": [
            0
          ]
        },
        {
          "label": "I want to tell one thing.",
          "answer": [
            1
          ]
        },
        {
          "label": "I second that.",
          "answer": [
            0
          ]
        },
        {
          "label": "Me also.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Meeting language.",
      "form": "table"
    },
    {
      "id": "residents-meetings.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: say you support a proposal. *I ___ that.*",
      "fields": [
        {
          "answers": [
            "second"
          ],
          "format": "text"
        }
      ],
      "explanation": "*second*.",
      "form": "fix"
    },
    {
      "id": "residents-meetings.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could I raise something, please?"
      ],
      "explanation": "A turn.",
      "form": "fix"
    },
    {
      "id": "residents-meetings.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it natural and type it: *I want to tell one thing.* (start *Could I*)",
      "fields": [
        {
          "answers": [
            "Could I raise something, please?",
            "Could I raise something?",
            "Could I say something, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural.",
      "form": "fix"
    },
    {
      "id": "residents-meetings.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a proposal and type it: *Write to the councillor.* (start *I'd like to propose that we*)",
      "fields": [
        {
          "answers": [
            "I'd like to propose that we write to the councillor.",
            "I'd like to propose that we write to the councillor this week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A proposal.",
      "form": "fix"
    },
    {
      "id": "residents-meetings.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'd like to propose that we write to the councillor."
      ],
      "explanation": "A proposal.",
      "form": "fix"
    },
    {
      "id": "residents-meetings.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Answer the objection calmly and type it: *It will cost money.* (start *That's a fair point*)",
      "fields": [
        {
          "answers": [
            "That's a fair point. It's about ₹200 per flat.",
            "That's a fair point, but it's only about ₹200 per flat.",
            "That's a fair point."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Calm.",
      "form": "fix"
    },
    {
      "id": "residents-meetings.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you get a turn and introduce yourself at a meeting? [2]",
      "modelAnswer": "Could I raise something, please?\nI'm Anu, from block C, flat 12.",
      "form": "short"
    },
    {
      "id": "residents-meetings.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why use facts instead of Everybody knows the problem? [2]",
      "modelAnswer": "Facts persuade neighbours who may not know or agree.\nThey show how big the problem really is.",
      "form": "short"
    },
    {
      "id": "residents-meetings.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What makes a good contribution at a community meeting? [3]",
      "modelAnswer": "One problem, with facts.\nOne clear proposal.\nAn offer to help make it happen.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
