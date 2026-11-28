import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 28 (Formal: running a life). Calls to phone, internet, gas and power companies.

export const serviceCalls: Topic = {
  id: "service-calls",
  ...usageLesson("service-calls", {
    title: "Calls that get things fixed: phone, internet and power",
    summary: "Getting a service problem fixed on a customer care call: the recorded menu (press 2 for complaints, stay on the line), explaining the problem in three parts (what's wrong, since when, what you've tried), giving your account or consumer number, asking for a complaint number and a time, asking for a supervisor politely when nothing happens (I've called three times about this; could I speak to a supervisor, please?), and confirming in writing, with slips like My net is not coming and I am calling since one week.",
    workshop: "Put a call in order, choose firm but polite phrases, then make the call yourself with the coach.",
    notes: [
      {
        heading: "The recorded menu",
        text: "Most helplines start with a recording: **For billing, press 1. For complaints, press 2. To speak to an agent, press 9, or stay on the line.** Listen for the key word you need (*complaint*, *new connection*, *technical support*). *Please hold* means wait; *Your call is important to us* means wait some more.",
      },
      {
        heading: "Explain the problem in three parts",
        text: "1. **What's wrong**: *My broadband has stopped working completely.*\n2. **Since when**: *since Tuesday evening, 12 March.*\n3. **What you've tried**: *I've restarted the router twice, and the red light is still on.*\nThen give your **account or consumer number**. This saves the agent ten questions.",
      },
      {
        heading: "Get a number, a time, and a name",
        text: "- **Could I have a complaint number, please?**\n- **When will the technician come?** / **How long will it take?**\n- **Could I have your name, please?**\nIf they say *within 24 to 48 hours*, write down the day and time, so you know when to call again.",
      },
      {
        heading: "When nothing happens: escalate politely",
        text: "Calm, firm and factual works better than shouting:\n- **This is my third call about this. My complaint number is 55102.**\n- **I understand it's not your fault, but I need this fixed.**\n- **Could I speak to a supervisor, please?**\n- **Could you send me that in writing, by SMS or email?**\nIf there's still no answer, write to the company's grievance or nodal officer with all your complaint numbers.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *My net is not coming* → **My internet isn't working.**\n- *I am calling since one week* → **I've been calling for a week.**\n- *Current is not there* → **There's no power. / There's a power cut.**\n- Shouting at the agent: they can't fix it faster, and they may end the call\n- Hanging up without a complaint number",
      },
    ],
    sheet: {
      definitions: [
        { term: "consumer number", meaning: "Your account number with a power, water or gas company." },
        { term: "escalate", meaning: "Take a problem to a more senior person when it isn't solved." },
        { term: "technician", meaning: "The person who comes to repair the equipment." },
      ],
      points: ["What's wrong, since when, what you've tried.", "Get a complaint number, a time and a name.", "Escalate politely: *Could I speak to a supervisor, please?*"],
      mistakes: ["*my net is not coming*", "*calling since one week*", "shouting at the agent"],
      tip: "Keep every complaint number in one note.",
    },
    talk: {
      task: "You're calling **Greenline Fibre** customer care. Your **internet has not worked since Monday**. Explain the problem, answer the agent's questions, and get what you need. Listen to the agent first.",
      seconds: [30, 75],
      ask: [
        "Agent: Thank you for calling Greenline Fibre. My name is Joseph. How can I help you today?",
        "Agent: I'm sorry about that. Could you tell me your account number, and what you've tried so far?",
      ],
      cues: [
        { label: "What's wrong", hint: "*My internet isn't working at all.*" },
        { label: "Since when", hint: "*since Monday morning*" },
        { label: "What you've tried", hint: "*I've restarted the router…*" },
        { label: "Account number", hint: "make one up: *It's 4, 0, 7, 7, 1, 9.*" },
        { label: "Number and time", hint: "*Could I have a complaint number? When will…?*" },
      ],
      parts: [
        { label: "Since when", pattern: /\bsince\b/i, missing: "Say since when: *since Monday morning*." },
        { label: "What you tried", pattern: /\b(?:restarted|switched|turned|checked|tried)\b/i, missing: "Say what you've tried: *I've restarted the router twice.*" },
        { label: "A complaint number", pattern: /\b(?:complaint|reference|ticket)\s+number\b/i, missing: "Ask for a complaint number before the call ends." },
      ],
      checklist: ["I said what's wrong, since when and what I tried.", "I gave my account number clearly.", "I asked for a complaint number and a time.", "I was calm and polite.", "I used *isn't working*, not *is not coming*."],
      model: ["Hello, Joseph. My internet isn't working at all, and it hasn't worked since Monday morning.", "My account number is four, zero, seven, seven, one, nine.", "I've restarted the router twice and checked all the cables, but the red light is still on.", "I work from home, so I need it fixed as soon as possible.", "Could I have a complaint number, please? And when will a technician be able to come?"],
    },
    choose: [
      { name: "three", question: "Which explanation gives the agent everything they need?", right: ["My broadband hasn't worked since Tuesday. I've restarted the router twice. My account number is 40771.", "Yes: what, since when, what you tried, the number."], wrong: [["Net problem. Fix it.", "No details."], ["It's been bad for some time.", "Vague."], ["I am very angry with your company.", "Feelings, no facts."]] },
      { name: "third", question: "It's your third call and nothing has been fixed. Best line?", right: ["This is my third call. My complaint number is 55102. Could I speak to a supervisor, please?", "Yes: calm, firm, factual."], wrong: [["You people are useless!", "Shouting won't help."], ["Okay, I'll wait again.", "Escalate politely."], ["I'll hang up and never call again.", "The problem stays."]] },
      { name: "power", question: "Natural way to say there's no electricity?", right: ["There's a power cut.", "Yes."], wrong: [["Current is not there.", "A translation."], ["Power is not coming.", "A translation."], ["Electricity went off from the house.", "Not natural."]] },
    ],
    fixes: [
      { name: "net", question: "Correct it and type it: *My net is not coming.*", answers: ["My internet isn't working.", "My internet is not working.", "My internet isn't working at all."], why: "*isn't working*." },
      { name: "since-week", question: "Correct it and type it: *I am calling since one week.*", answers: ["I've been calling for a week.", "I have been calling for a week.", "I've been calling for one week.", "I have been calling for one week."], why: "*for a week* + present perfect continuous." },
    ],
    teach: {
      prompt: "Teach it: how do you get a service problem fixed on the phone?",
      model: "Listen to the menu for the key word you need, like complaints, and press that number or stay on the line. Explain the problem in three parts: what's wrong, since when, and what you've tried, then give your account or consumer number. Before the call ends, ask for a complaint number, a time and the agent's name, and write them down. If nothing happens, be calm and firm: say how many times you've called, give the number, and ask to speak to a supervisor or to have it in writing.",
    },
    exam: {
      sort: { question: "Natural English or a translation?", columns: ["natural", "translation"], rows: [["My internet isn't working.", 0], ["Current is not there.", 1], ["There's a power cut.", 0], ["My net is not coming.", 1]], why: "Natural phrases." },
      tap: { question: "Tap the part that should come before you end the call.", text: "Thanks, bye. [Oh wait, could I have a complaint number, please?]", why: "Always get the number before you end." },
      fix: { question: "Type the word: take a problem to a more senior person.", answers: ["escalate", "Escalate"], why: "*escalate*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "service-calls.p-menu",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*For complaints, press 2, or stay on the line.* What does *stay on the line* mean?",
      "options": [
        {
          "text": "press every number",
          "feedback": "No."
        },
        {
          "text": "wait without hanging up",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "call again tomorrow",
          "feedback": "No."
        },
        {
          "text": "hang up",
          "feedback": "The opposite."
        }
      ]
    },
    {
      "id": "service-calls.p-three",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What are the three parts of explaining the problem?",
      "options": [
        {
          "text": "what your neighbour thinks",
          "feedback": "No."
        },
        {
          "text": "what's wrong, since when, what you've tried",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your name, age, address",
          "feedback": "Not the problem."
        },
        {
          "text": "how angry you are",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "service-calls.p-number",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What should you get before ending the call?",
      "options": [
        {
          "text": "the agent's personal number",
          "feedback": "No."
        },
        {
          "text": "a complaint number and a time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a free gift",
          "feedback": "No."
        },
        {
          "text": "nothing",
          "feedback": "Get a number."
        }
      ]
    },
    {
      "id": "service-calls.p-third",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "It's your third call and nothing is fixed. Best line?",
      "options": [
        {
          "text": "This is my third call. My complaint number is 55102. Could I speak to a supervisor, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You people are useless!",
          "feedback": "Shouting won't help."
        },
        {
          "text": "Fine, I'll wait again.",
          "feedback": "Escalate politely."
        },
        {
          "text": "silence, then hang up",
          "feedback": "The problem stays."
        }
      ]
    },
    {
      "id": "service-calls.p-escalate",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Escalate* means:",
      "options": [
        {
          "text": "take a problem to a more senior person",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "go upstairs",
          "feedback": "No."
        },
        {
          "text": "make a problem worse",
          "feedback": "Not here."
        },
        {
          "text": "cancel the service",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "service-calls.p-power",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Natural way to say there's no electricity?",
      "options": [
        {
          "text": "Power is not coming.",
          "feedback": "A translation."
        },
        {
          "text": "Current is not there.",
          "feedback": "A translation."
        },
        {
          "text": "There's a power cut.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Electricity went.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "service-calls.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the translated phrase.",
      "text": "Hello, [my net is not coming] since Monday.",
      "explanation": "*My internet isn't working.*",
      "form": "tap"
    },
    {
      "id": "service-calls.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap what you've tried.",
      "text": "It stopped on Monday, and [I've restarted the router twice].",
      "explanation": "Part 3.",
      "form": "tap"
    },
    {
      "id": "service-calls.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "I [am calling since] one week.",
      "explanation": "*I've been calling for a week.*",
      "form": "tap"
    },
    {
      "id": "service-calls.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the step you forgot.",
      "text": "Thanks, bye. [Oh, could I have a complaint number?]",
      "explanation": "Before you end.",
      "form": "tap"
    },
    {
      "id": "service-calls.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the calm, firm part.",
      "text": "You people are hopeless! [I understand it's not your fault, but I need this fixed.]",
      "explanation": "Calm and firm.",
      "form": "tap"
    },
    {
      "id": "service-calls.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the request to have it in writing.",
      "text": "Thanks. [Could you send me that by SMS or email?]",
      "explanation": "Confirm in writing.",
      "form": "tap"
    },
    {
      "id": "service-calls.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Natural English or a translation?",
      "columns": [
        "natural",
        "translation"
      ],
      "rows": [
        {
          "label": "My internet isn't working.",
          "answer": [
            0
          ]
        },
        {
          "label": "Current is not there.",
          "answer": [
            1
          ]
        },
        {
          "label": "There's a power cut.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Natural phrases.",
      "form": "table"
    },
    {
      "id": "service-calls.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the explanation?",
      "columns": [
        "what's wrong",
        "since when",
        "what you've tried"
      ],
      "rows": [
        {
          "label": "The broadband has stopped working.",
          "answer": [
            0
          ]
        },
        {
          "label": "since Tuesday evening",
          "answer": [
            1
          ]
        },
        {
          "label": "I've checked all the cables.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three parts.",
      "form": "table"
    },
    {
      "id": "service-calls.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Helps get it fixed, or doesn't?",
      "columns": [
        "helps",
        "doesn't help"
      ],
      "rows": [
        {
          "label": "giving the complaint number",
          "answer": [
            0
          ]
        },
        {
          "label": "shouting at the agent",
          "answer": [
            1
          ]
        },
        {
          "label": "asking for a supervisor politely",
          "answer": [
            0
          ]
        },
        {
          "label": "hanging up without a number",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Calm, firm, factual.",
      "form": "table"
    },
    {
      "id": "service-calls.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word: take a problem to a more senior person.",
      "fields": [
        {
          "answers": [
            "escalate"
          ],
          "format": "text"
        }
      ],
      "explanation": "*escalate*.",
      "form": "fix"
    },
    {
      "id": "service-calls.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could I have a complaint number, please?"
      ],
      "explanation": "Before you end.",
      "form": "fix"
    },
    {
      "id": "service-calls.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *My net is not coming.*",
      "fields": [
        {
          "answers": [
            "My internet isn't working.",
            "My internet is not working."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*isn't working*.",
      "form": "fix"
    },
    {
      "id": "service-calls.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am calling since one week.*",
      "fields": [
        {
          "answers": [
            "I've been calling for a week.",
            "I have been calling for a week.",
            "I've been calling for one week.",
            "I have been calling for one week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*for a week* + present perfect continuous.",
      "form": "fix"
    },
    {
      "id": "service-calls.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could I speak to a supervisor, please?"
      ],
      "explanation": "Escalating politely.",
      "form": "fix"
    },
    {
      "id": "service-calls.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *The internet is not working from Monday.*",
      "fields": [
        {
          "answers": [
            "The internet hasn't worked since Monday.",
            "The internet has not worked since Monday.",
            "The internet hasn't been working since Monday.",
            "The internet has not been working since Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*since Monday* + present perfect.",
      "form": "fix"
    },
    {
      "id": "service-calls.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What three things should you say when you explain a service problem? [2]",
      "modelAnswer": "What's wrong and since when.\nWhat you've already tried.",
      "form": "short"
    },
    {
      "id": "service-calls.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you get before you end a customer care call? [2]",
      "modelAnswer": "A complaint number and a time.\nThe agent's name, so you can mention it later.",
      "form": "short"
    },
    {
      "id": "service-calls.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How do you escalate politely when nothing has been fixed? [3]",
      "modelAnswer": "Say how many times you've called and give the complaint number.\nSay it's not their fault, but you need it fixed.\nAsk for a supervisor or to have it in writing.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
