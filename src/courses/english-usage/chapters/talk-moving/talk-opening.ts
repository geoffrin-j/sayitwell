import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Opening a talk: greeting, name, topic, why it matters, plan.

export const talkOpening: Topic = {
  id: "talk-opening",
  ...usageLesson("talk-opening", {
    title: "Opening a talk: the first 30 seconds",
    summary: "Starting a talk with confidence: a greeting that fits (Good morning, everyone; Respected teachers and dear friends for a formal Indian function); your name and topic; why it matters to this audience; the plan (I'll cover three things); when you'll take questions; a hook (a question, a surprising fact, a very short story); avoiding Myself Anu, I am going to explain about and long apologies for your English; and giving your own 30-second opening to the speaking coach.",
    workshop: "Learn the opening lines, then give your own opening.",
    notes: [
      {
        heading: "Five jobs in 30 seconds",
        text: "1. **Greet:** *Good morning, everyone.*\n2. **Name:** *I'm Anu, from the second-year B.Com class.*\n3. **Topic:** *Today I'd like to talk about…*\n4. **Why it matters:** *This matters because…* / *This affects all of us because…*\n5. **Plan:** *I'll cover three things: …, … and … I'll take questions at the end.*",
      },
      {
        heading: "Greetings for different rooms",
        text: "- Class, office, most seminars: **Good morning, everyone.** / **Hello, everyone.**\n- A formal function in India (chief guest, principal on stage): **Respected Principal, teachers and dear friends, good morning.** Keep it to one line; a long list of *respected* and *esteemed* wastes your best moment.\n- An online meeting: **Hi, everyone. Can you all see my screen?**",
      },
      {
        heading: "A hook",
        text: "Before the plan, catch attention with one of these:\n- **A question:** *How many of you checked your phone before getting out of bed today?*\n- **A surprising fact:** *Last week, I counted the plastic in our kitchen bin: 43 pieces in one day.*\n- **A very short story:** *Last month, my grandmother fell on the broken footpath outside our house.*",
      },
      {
        heading: "Openings to avoid",
        tone: "mistake",
        text: "- *Myself Anu.* → **I'm Anu.**\n- *I am going to explain about…* → **I'm going to explain…** / **talk about…**\n- *Sorry, my English is not good…* → don't apologise; just start. Most listeners won't notice what you fear.\n- *My topic is plastic.* (flat) → **Today I'd like to talk about how families can cut plastic waste.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Good morning, everyone. I'm…", meaning: "Greet and name." },
        { term: "Today I'd like to talk about…", meaning: "The topic." },
        { term: "I'll cover three things…", meaning: "The plan." },
      ],
      points: ["Greet, name, topic, why it matters, plan.", "Add a hook: a question, a fact or a short story.", "Say when you'll take questions."],
      mistakes: ["Myself Anu", "explain about", "apologising for your English", "a long list of respected guests"],
      tip: "Learn your first three sentences by heart; then the nerves settle.",
    },
    choose: [
      { name: "name", question: "Best way to give your name?", right: ["I'm Ravi, from the marketing team.", "Yes."], wrong: [["Myself Ravi from marketing.", "A translation habit."], ["Ravi is my good name.", "Not natural."], ["I am Ravi only.", "Not natural."]] },
      { name: "plan", question: "Which line gives the plan?", right: ["I'll cover three things: the cost, the time, and the risks.", "Yes."], wrong: [["Good morning, everyone.", "The greeting."], ["Thank you for listening.", "The end."], ["Any questions?", "The end."]] },
      { name: "sorry", question: "You're nervous about your English. How should you open?", right: ["Just start: greet, name, topic.", "Yes: don't apologise."], wrong: [["Sorry, my English is very poor, please adjust.", "Draws attention to it."], ["Please forgive my mistakes in advance.", "Draws attention to it."], ["I am not a good speaker, but…", "Weakens your talk."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. These are the most useful opening lines.",
      lines: ["Good morning, everyone.", "I'm Anu, from the second-year B.Com class.", "Today I'd like to talk about how families can cut plastic waste.", "This matters because our town's dump is almost full.", "I'll cover three things, and I'll take questions at the end."],
    },
    talk: {
      task: "Give a **30-second opening** for a talk on a topic you choose (for example, *Why everyone should learn to swim*). Greet, give your name, the topic, why it matters and the plan. Try a hook.",
      seconds: [20, 50],
      cues: [
        { label: "Hook", hint: "a question, a fact or a very short story" },
        { label: "Greet and name", hint: "*Good morning, everyone. I'm…*" },
        { label: "Topic", hint: "*Today I'd like to talk about…*" },
        { label: "Why", hint: "*This matters because…*" },
        { label: "Plan", hint: "*I'll cover three things…*" },
      ],
      parts: [
        { label: "Greeting", pattern: /\b(?:good (?:morning|afternoon|evening)|hello|hi)\b/i, missing: "No greeting heard: start with *Good morning, everyone.*" },
        { label: "Name", pattern: /\b(?:I'm|I am|my name is)\s+[A-Za-z]/i, missing: "The coach didn't hear your name: say *I'm…*" },
        { label: "Topic", pattern: /\b(?:talk about|tell you about|talk to you about|going to talk|going to explain|going to share)\b/i, missing: "No topic heard: try *Today I'd like to talk about…*" },
        { label: "Plan", pattern: /\b(?:three things|two things|three points|three parts|cover|first)\b/i, missing: "No plan heard: try *I'll cover three things.*" },
      ],
      checklist: ["I greeted the audience.", "I gave my name and topic without *Myself*.", "I said why it matters.", "I gave the plan.", "I didn't apologise for my English."],
      model: ["How many of you can swim? Not many hands, I think.", "Good morning, everyone. I'm Joel, from the first-year BSc class.", "Today I'd like to talk about why everyone in Kerala should learn to swim.", "This matters because we live among rivers, backwaters and the sea, and drowning is still common.", "I'll cover three things: the risks, how easy it is to learn, and where you can learn for free. I'll take questions at the end."],
    },
    teach: {
      prompt: "Teach it: how do you open a talk?",
      model: "In about thirty seconds, greet the audience, give your name with I'm, not Myself, and say the topic with Today I'd like to talk about. Say why it matters to these listeners, then give the plan, such as I'll cover three things, and say when you'll take questions. A hook helps: a question, a surprising fact or a very short story. Don't apologise for your English, and keep any formal greeting to one line.",
    },
    exam: {
      sort: { question: "Which job does the line do?", columns: ["greet", "topic", "plan"], rows: [["Good morning, everyone.", 0], ["Today I'd like to talk about road safety.", 1], ["I'll cover three things.", 2], ["Hello, everyone.", 0]], why: "The opening jobs." },
      tap: { question: "Tap the line that weakens the opening.", text: "Good morning, everyone. [Sorry, my English is not good.] Today I'd like to talk about sleep.", why: "Don't apologise; just start." },
      fix: { question: "Correct the sentence and type it: *I am going to explain about the new timetable.*", answers: ["I am going to explain the new timetable.", "I'm going to explain the new timetable.", "I'm going to talk about the new timetable.", "I am going to talk about the new timetable."], why: "*explain* (no *about*).", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "talk-opening.p-jobs",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should the first 30 seconds of a talk do?",
      "options": [
        {
          "text": "apologise and explain your nerves",
          "feedback": "Don't apologise."
        },
        {
          "text": "thank everyone by name",
          "feedback": "Too long."
        },
        {
          "text": "greet, give your name and topic, say why it matters, give the plan",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "give every detail",
          "feedback": "Save details for the points."
        }
      ]
    },
    {
      "id": "talk-opening.p-greet",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best greeting for a class seminar?",
      "options": [
        {
          "text": "Good morning, everyone.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Respected and esteemed most honourable audience…",
          "feedback": "Too long."
        },
        {
          "text": "Hey guys, what's up?",
          "feedback": "Too casual."
        },
        {
          "text": "Listen, all.",
          "feedback": "Abrupt."
        }
      ]
    },
    {
      "id": "talk-opening.p-formal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A college function with a chief guest on stage. Best greeting?",
      "options": [
        {
          "text": "Good night, everyone.",
          "feedback": "Wrong time phrase."
        },
        {
          "text": "Hi everyone!",
          "feedback": "Too casual for this."
        },
        {
          "text": "A long list of every guest with esteemed and respected",
          "feedback": "Wastes your opening."
        },
        {
          "text": "Respected Principal, teachers and dear friends, good morning.",
          "correct": true,
          "feedback": "Yes: one formal line."
        }
      ]
    },
    {
      "id": "talk-opening.p-hook",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a hook?",
      "options": [
        {
          "text": "I am going to explain about breakfast.",
          "feedback": "Flat, and *explain about* is wrong."
        },
        {
          "text": "My topic is breakfast.",
          "feedback": "Flat."
        },
        {
          "text": "Breakfast. Thank you.",
          "feedback": "No."
        },
        {
          "text": "How many of you skipped breakfast today?",
          "correct": true,
          "feedback": "Yes: a question."
        }
      ]
    },
    {
      "id": "talk-opening.p-questions",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How do you tell people when you'll take questions?",
      "options": [
        {
          "text": "I'll take questions at the end.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Questions are not allowed.",
          "feedback": "Rude."
        },
        {
          "text": "Don't ask me anything.",
          "feedback": "Rude."
        },
        {
          "text": "Ask in between always.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "talk-opening.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which line says why the topic matters?",
      "options": [
        {
          "text": "I'll cover three things.",
          "feedback": "The plan."
        },
        {
          "text": "Good morning, everyone.",
          "feedback": "The greeting."
        },
        {
          "text": "I'm Anu.",
          "feedback": "The name."
        },
        {
          "text": "This matters because most of us travel on this road every day.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "talk-opening.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the topic line.",
      "text": "Good morning, everyone. I'm Anu. [Today I'd like to talk about sleep.]",
      "explanation": "The topic.",
      "form": "tap"
    },
    {
      "id": "talk-opening.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the plan.",
      "text": "Today's topic is saving money. [I'll cover three things: budgets, savings and loans.]",
      "explanation": "The plan.",
      "form": "tap"
    },
    {
      "id": "talk-opening.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the translation habit.",
      "text": "Good morning, everyone. [Myself Divya], from 2nd year.",
      "explanation": "*I'm Divya*.",
      "form": "tap"
    },
    {
      "id": "talk-opening.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the hook.",
      "text": "[Last month, my phone bill was ₹2,000.] Good morning. I'm Ravi.",
      "explanation": "A short story as a hook.",
      "form": "tap"
    },
    {
      "id": "talk-opening.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I am going to explain [about] the new rules.",
      "explanation": "*explain the new rules*.",
      "form": "tap"
    },
    {
      "id": "talk-opening.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line that weakens the opening.",
      "text": "Hello, everyone. [I'm not a good speaker, so please bear with me.] Today's topic is water.",
      "explanation": "Don't apologise.",
      "form": "tap"
    },
    {
      "id": "talk-opening.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which job?",
      "columns": [
        "greet",
        "name",
        "topic"
      ],
      "rows": [
        {
          "label": "Good afternoon, everyone.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm Sneha.",
          "answer": [
            1
          ]
        },
        {
          "label": "Today I'd like to talk about fees.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Opening jobs.",
      "form": "table"
    },
    {
      "id": "talk-opening.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which kind of hook?",
      "columns": [
        "question",
        "fact",
        "story"
      ],
      "rows": [
        {
          "label": "How many of you cycle?",
          "answer": [
            0
          ]
        },
        {
          "label": "I counted 43 plastic items in our bin in one day.",
          "answer": [
            1
          ]
        },
        {
          "label": "Last week, my bus broke down on the bridge.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three hooks.",
      "form": "table"
    },
    {
      "id": "talk-opening.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good opening line or one to avoid?",
      "columns": [
        "good",
        "avoid"
      ],
      "rows": [
        {
          "label": "I'm Arun, from the sales team.",
          "answer": [
            0
          ]
        },
        {
          "label": "Myself Arun.",
          "answer": [
            1
          ]
        },
        {
          "label": "Sorry, my English is bad.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll take questions at the end.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Confident openings.",
      "form": "table"
    },
    {
      "id": "talk-opening.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *Myself Kiran.*",
      "fields": [
        {
          "answers": [
            "I'm Kiran.",
            "I am Kiran.",
            "My name is Kiran."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm Kiran.*",
      "form": "fix"
    },
    {
      "id": "talk-opening.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Today I'd like to talk about road safety."
      ],
      "explanation": "The topic.",
      "form": "fix"
    },
    {
      "id": "talk-opening.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make the topic line livelier and type it: *My topic is plastic.* (start with *Today I'd like to talk about*)",
      "fields": [
        {
          "answers": [
            "Today I'd like to talk about plastic waste.",
            "Today I'd like to talk about how we can use less plastic.",
            "Today I'd like to talk about how families can cut plastic waste.",
            "Today I'd like to talk about plastic.",
            "Today I'd like to talk about plastic waste at home."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A fuller topic line.",
      "form": "fix"
    },
    {
      "id": "talk-opening.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Complete and type it: *I'll take questions at the ___.*",
      "fields": [
        {
          "answers": [
            "I'll take questions at the end."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*at the end*.",
      "form": "fix"
    },
    {
      "id": "talk-opening.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'll cover three things in the next five minutes."
      ],
      "explanation": "The plan.",
      "form": "fix"
    },
    {
      "id": "talk-opening.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I am going to explain about our new app.*",
      "fields": [
        {
          "answers": [
            "I am going to explain our new app.",
            "I'm going to explain our new app.",
            "I'm going to talk about our new app.",
            "I am going to talk about our new app."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*explain* (no *about*).",
      "form": "fix"
    },
    {
      "id": "talk-opening.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What five things should the opening of a talk do? [2]",
      "modelAnswer": "Greet the audience and give your name.\nGive the topic, why it matters and the plan.",
      "form": "short"
    },
    {
      "id": "talk-opening.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Name two kinds of hook and give an example of one. [2]",
      "modelAnswer": "A question, a surprising fact or a short story.\nFor example: How many of you skipped breakfast today?",
      "form": "short"
    },
    {
      "id": "talk-opening.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why shouldn't you apologise for your English at the start? [3]",
      "modelAnswer": "It draws attention to what you fear.\nIt makes the audience doubt you before you begin.\nMost listeners won't notice small mistakes, so just start.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
