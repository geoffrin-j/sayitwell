import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 1 (Everyday words and phrases), gap check 3. Everyday phone calls.

export const phoneCalls: Topic = {
  id: "phone-calls",
  ...usageLesson("phone-calls", {
    title: "On the phone: Is that…? Can I take a message?",
    summary: "Short everyday phone calls: answering (Hello, this is Anu), asking for someone (Is that Ravi? Could I speak to Meera, please?), saying who you are (It's Anu from the tailoring shop), when they're not there (She's not here right now. Can I take a message? Could you ask her to call me back?), bad lines (Sorry, you're breaking up; I'll call you back), wrong numbers, and ending (Thanks, bye), with slips like Who is speaking?, I am Anu speaking, Tell her to call back me and Give the phone to Ravi.",
    notes: [
      {
        heading: "Starting the call",
        text: "- Answering: **Hello?** / **Hello, this is Anu.**\n- Asking: **Hi, is that Ravi?** / **Could I speak to Meera, please?**\n- Saying who you are: **It's Anu.** / **This is Anu from the tailoring shop.**\n- Asking who it is: **Sorry, who's calling?** / **Who am I speaking to?**",
      },
      {
        heading: "When they're not there",
        text: "- **She's not here right now.** / **He's out. He'll be back at five.**\n- **Can I take a message?**\n- **Could you ask her to call me back?** / **Could you tell him Anu called?**\n- **My number is 98470 5…** (say numbers in groups)",
      },
      {
        heading: "Problems on the line",
        text: "- **Sorry, you're breaking up.** (I can't hear you clearly)\n- **The line's bad. I'll call you back.**\n- **Sorry, I think you have the wrong number.**\n- **Sorry, I missed your call.**",
      },
      {
        heading: "Ending",
        text: "- **Okay, thanks. Bye!** / **Talk to you later.**\n- **Thanks for calling.**\nIn English, calls usually end with a short *thanks* and *bye*; you don't need to repeat *okay* many times.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Who is speaking?* (sounds rough) → **Sorry, who's calling?**\n- *I am Anu speaking* → **It's Anu.** / **This is Anu.**\n- *Tell her to call back me* → **Could you ask her to call me back?**\n- *Give the phone to Ravi* → **Could I speak to Ravi, please?**\n- *Okay okay okay, bye bye bye*: one is enough",
      },
    ],
    sheet: {
      definitions: [
        { term: "call someone back", meaning: "Phone someone who phoned you." },
        { term: "you're breaking up", meaning: "Your voice keeps cutting out; I can't hear you clearly." },
      ],
      points: ["Is that…? / Could I speak to…, please?", "It's Anu. / This is Anu from…", "Can I take a message? Could you ask her to call me back?"],
      mistakes: ["I am Anu speaking", "call back me", "Give the phone to…"],
      tip: "On the phone: *This is…*, not *I am…*.",
    },
    choose: [
      { name: "who", question: "You answer an unknown number. Polite way to ask who it is?", right: ["Sorry, who's calling?", "Yes."], wrong: [["Who is speaking?", "Sounds rough."], ["Who are you?", "Too direct."], ["Tell your name.", "Rude."]] },
      { name: "me", question: "How do you say who you are on the phone?", right: ["Hi, it's Anu from the tailoring shop.", "Yes."], wrong: [["Hi, I am Anu speaking.", "Not natural."], ["Myself Anu.", "Not natural."], ["Anu is me.", "No."]] },
      { name: "message", question: "The person isn't there. What do you offer?", right: ["Can I take a message?", "Yes."], wrong: [["Call later.", "Too short."], ["She is not.", "Incomplete."], ["What message you want?", "Word order."]] },
    ],
    fixes: [
      { name: "back", question: "Correct it and type it: *Tell her to call back me.*", answers: ["Could you ask her to call me back?", "Could you tell her to call me back?", "Please ask her to call me back.", "Can you ask her to call me back?"], why: "*call me back*." },
      { name: "speak", question: "Make it polite and type it: *Give the phone to Ravi.*", answers: ["Could I speak to Ravi, please?", "Can I speak to Ravi, please?", "Could I talk to Ravi, please?"], why: "*Could I speak to…?*" },
    ],
    teach: {
      prompt: "Teach it: how do you make an everyday phone call?",
      model: "Answer with Hello, this is Anu. Ask for someone with Is that Ravi? or Could I speak to Meera, please? Say who you are with It's Anu or This is Anu from the shop, not I am Anu speaking. If they're not there, offer Can I take a message? or ask Could you ask her to call me back? If the line is bad, say Sorry, you're breaking up, I'll call you back. End with a short Thanks, bye.",
    },
    exam: {
      sort: { question: "Natural or not?", columns: ["natural", "not natural"], rows: [["This is Anu.", 0], ["I am Anu speaking.", 1], ["Could you ask him to call me back?", 0], ["Tell him call back me.", 1]], why: "Phone phrases." },
      tap: { question: "Tap the rough question.", text: "Hello? [Who is speaking?]", why: "*Sorry, who's calling?*" },
      fix: { question: "Type the missing word: *Sorry, you're ___ up. I'll call you back.*", answers: ["breaking"], why: "*breaking up*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "phone-calls.p-answer",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do you answer the phone at work?",
      "options": [
        {
          "text": "Hello, this is Anu.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Speak.",
          "feedback": "Rude."
        },
        {
          "text": "Who is it?",
          "feedback": "Rough."
        },
        {
          "text": "Hello, I am Anu speaking.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "phone-calls.p-ask-for",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You want to talk to Meera. Say:",
      "options": [
        {
          "text": "Could I speak to Meera, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Meera is there?",
          "feedback": "Less polite."
        },
        {
          "text": "Give the phone to Meera.",
          "feedback": "Too direct."
        },
        {
          "text": "Call Meera.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "phone-calls.p-message",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The person isn't there. Offer:",
      "options": [
        {
          "text": "Can I take a message?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Message what?",
          "feedback": "No."
        },
        {
          "text": "She is not.",
          "feedback": "Incomplete."
        },
        {
          "text": "Call later.",
          "feedback": "Too short."
        }
      ]
    },
    {
      "id": "phone-calls.p-back",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Ask someone to return your call:",
      "options": [
        {
          "text": "Ask her call me.",
          "feedback": "Needs *to*."
        },
        {
          "text": "Tell her to call back me.",
          "feedback": "*call me back*."
        },
        {
          "text": "Back call me.",
          "feedback": "No."
        },
        {
          "text": "Could you ask her to call me back?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "phone-calls.p-breaking",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*You're breaking up* means:",
      "options": [
        {
          "text": "I can't hear you clearly.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Your phone is broken.",
          "feedback": "Not exactly."
        },
        {
          "text": "You're ending our friendship.",
          "feedback": "Not on the phone."
        },
        {
          "text": "You're shouting.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "phone-calls.p-wrong",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A stranger asks for someone you don't know. Say:",
      "options": [
        {
          "text": "Sorry, I think you have the wrong number.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "No one is here.",
          "feedback": "Unclear."
        },
        {
          "text": "Who are you?",
          "feedback": "Not helpful."
        },
        {
          "text": "Wrong, wrong.",
          "feedback": "Rough."
        }
      ]
    },
    {
      "id": "phone-calls.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unnatural phrase.",
      "text": "Hello, [I am Anu speaking].",
      "explanation": "*This is Anu*.",
      "form": "tap"
    },
    {
      "id": "phone-calls.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the rough question.",
      "text": "Hello? [Who is speaking?]",
      "explanation": "*Sorry, who's calling?*",
      "form": "tap"
    },
    {
      "id": "phone-calls.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "Could you tell him to [call back me]?",
      "explanation": "*call me back*.",
      "form": "tap"
    },
    {
      "id": "phone-calls.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the direct request.",
      "text": "[Give the phone to Ravi.]",
      "explanation": "*Could I speak to Ravi, please?*",
      "form": "tap"
    },
    {
      "id": "phone-calls.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the bad-line phrase.",
      "text": "Sorry, [you're breaking up]. I'll call you back.",
      "explanation": "Bad line.",
      "form": "tap"
    },
    {
      "id": "phone-calls.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the offer to help.",
      "text": "He's out at the moment. [Can I take a message?]",
      "explanation": "*take a message*.",
      "form": "tap"
    },
    {
      "id": "phone-calls.p-sort-e",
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
          "label": "This is Anu.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am Anu speaking.",
          "answer": [
            1
          ]
        },
        {
          "label": "Is that Ravi?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Phone phrases.",
      "form": "table"
    },
    {
      "id": "phone-calls.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Start, middle or end of a call?",
      "columns": [
        "start",
        "middle",
        "end"
      ],
      "rows": [
        {
          "label": "Hi, is that Ravi?",
          "answer": [
            0
          ]
        },
        {
          "label": "Can I take a message?",
          "answer": [
            1
          ]
        },
        {
          "label": "Thanks, bye!",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts of a call.",
      "form": "table"
    },
    {
      "id": "phone-calls.p-sort-d",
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
          "label": "Sorry, who's calling?",
          "answer": [
            0
          ]
        },
        {
          "label": "Who is speaking?",
          "answer": [
            1
          ]
        },
        {
          "label": "Could you ask her to call me back?",
          "answer": [
            0
          ]
        },
        {
          "label": "Tell her call back me.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Polite phrases.",
      "form": "table"
    },
    {
      "id": "phone-calls.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *Sorry, you're ___ up.*",
      "fields": [
        {
          "answers": [
            "breaking"
          ],
          "format": "text"
        }
      ],
      "explanation": "*breaking up*.",
      "form": "fix"
    },
    {
      "id": "phone-calls.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could I speak to Meera, please?"
      ],
      "explanation": "Asking for someone.",
      "form": "fix"
    },
    {
      "id": "phone-calls.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Tell her to call back me.*",
      "fields": [
        {
          "answers": [
            "Could you ask her to call me back?",
            "Could you tell her to call me back?",
            "Please ask her to call me back.",
            "Can you ask her to call me back?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*call me back*.",
      "form": "fix"
    },
    {
      "id": "phone-calls.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it polite and type it: *Give the phone to Ravi.*",
      "fields": [
        {
          "answers": [
            "Could I speak to Ravi, please?",
            "Can I speak to Ravi, please?",
            "Could I talk to Ravi, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Could I speak to…?*",
      "form": "fix"
    },
    {
      "id": "phone-calls.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you ask him to call me back?"
      ],
      "explanation": "Leaving a message.",
      "form": "fix"
    },
    {
      "id": "phone-calls.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it natural and type it: *I am Anu speaking from the tailor shop.*",
      "fields": [
        {
          "answers": [
            "This is Anu from the tailor shop.",
            "It's Anu from the tailor shop.",
            "Hi, this is Anu from the tailor shop.",
            "Hi, it's Anu from the tailor shop."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*This is Anu from…*",
      "form": "fix"
    },
    {
      "id": "phone-calls.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How do you say who you are on the phone? [2]",
      "modelAnswer": "This is Anu, or It's Anu.\nNot: I am Anu speaking.",
      "form": "short"
    },
    {
      "id": "phone-calls.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "The person you want isn't there. What can you say? [2]",
      "modelAnswer": "Could you ask her to call me back?\nCould you tell her Anu called?",
      "form": "short"
    },
    {
      "id": "phone-calls.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What do you say on a bad line, a wrong number, and at the end of a call? [3]",
      "modelAnswer": "Sorry, you're breaking up. I'll call you back.\nSorry, I think you have the wrong number.\nOkay, thanks. Bye!",
      "form": "short"
    },
  ],
  // practice-bank:end
};
