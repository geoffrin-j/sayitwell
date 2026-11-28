import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 26 (Learning on your own). Free speaking practice, safely.

export const practicePartners: Topic = {
  id: "practice-partners",
  ...usageLesson("practice-partners", {
    title: "Free speaking practice, safely",
    summary: "Speaking practice that costs nothing: talking to yourself (describing what you're doing, telling your day in a minute, recording yourself each week); a study partner (fifteen minutes in English twice a week, with topics, role-plays and interview questions, correcting each other kindly); groups and clubs; and staying safe when practising with people you don't know: no personal details or money, public places only, a family member told, a parent's permission under 18.",
    workshop: "Plan your practice, choose safe options, then tell your morning in one minute with the coach.",
    notes: [
      {
        heading: "Talk to yourself (really)",
        text: "You don't need a partner to practise speaking.\n- **Describe what you're doing**, quietly: *I'm making tea. The water's nearly boiling.*\n- **Tell your day in one minute** before you sleep, using past tenses and time words.\n- **Record yourself once a week** on the same kind of topic and listen back. You'll hear progress you can't feel.",
      },
      {
        heading: "A study partner",
        text: "Find **one friend** who is also learning English. Meet or call for **fifteen minutes, twice a week**, English only.\n- Use the **Today plan's topic**, a **role-play** or a list of **interview questions**, and take turns.\n- **Correct each other kindly**, at the end, not in the middle: *You said \"discuss about\". I think it's just \"discuss\".*\n- Keep it short and regular: a short call every week beats one long call a month.",
      },
      {
        heading: "Groups and clubs",
        text: "Look for a free **English club** at your college, library or community centre, or start one with three friends: one topic, everyone speaks, ten minutes each. Volunteering where English is used, such as helping at an event, is practice too.",
      },
      {
        heading: "Stay safe",
        tone: "mistake",
        text: "When you practise with people you don't know, online or in person:\n- **Never share** your address, your phone number in a public post, money, bank details or private photos.\n- **Meet only in public places**, and tell a family member where you are.\n- **Under 18?** Only with a parent's or guardian's permission.\n- **Leave** any chat or call that makes you uncomfortable. You don't owe anyone an explanation.",
      },
    ],
    sheet: {
      definitions: [
        { term: "study partner", meaning: "A friend you practise with regularly, in English only." },
        { term: "narrate", meaning: "Tell what is happening or what happened, in order." },
        { term: "personal details", meaning: "Address, phone number, bank details, photos: keep them private." },
      ],
      points: ["Practise alone: describe, narrate your day, record weekly.", "A partner: 15 minutes, twice a week, English only, kind corrections.", "Safety: no personal details or money, public places, under 18 ask a parent."],
      mistakes: ["waiting for a perfect partner before speaking at all", "correcting every word in the middle", "sharing personal details with strangers"],
      tip: "Short and regular beats long and rare.",
    },
    choose: [
      { name: "alone", question: "You have no one to practise with. Best plan?", right: ["tell your day aloud for a minute each night and record yourself once a week", "Yes."], wrong: [["wait until you find a partner", "Start alone today."], ["only read silently", "Speaking needs speaking."], ["learn lists of words instead", "Words need practice aloud."]] },
      { name: "correct", question: "Your partner says *I discussed about the plan.* Kindest way to help?", right: ["at the end: *You said \"discussed about\". I think it's just \"discussed\".*", "Yes: kind and clear."], wrong: [["stop them at once: *Wrong!*", "Unkind, and breaks the flow."], ["say nothing, ever", "You can help each other."], ["laugh", "Never."]] },
      { name: "safe", question: "Someone in a language exchange app asks for your home address. What do you do?", right: ["don't share it, and leave the chat if they keep asking", "Yes."], wrong: [["share it: they seem friendly", "Never share it."], ["share only your street", "Still personal."], ["send a photo of your house instead", "Never."]] },
    ],
    fixes: [
      { name: "partner", question: "Correct it and type it: *Me and my friend practises English two times in a week.*", answers: ["My friend and I practise English twice a week.", "My friend and I practise English two times a week."], why: "*My friend and I practise… twice a week*." },
    ],
    talk: {
      task: "Tell the story of **your morning** today (or yesterday) in about **one minute**, as you might to a study partner. Use past tenses and time words.",
      seconds: [40, 80],
      ideas: "story",
      cues: [
        { label: "When", hint: "*This morning… / Yesterday morning…*" },
        { label: "First", hint: "what you did first" },
        { label: "Then", hint: "two or three things, in order" },
        { label: "Something that happened", hint: "*But… / Suddenly…*" },
        { label: "End", hint: "*In the end… / Finally…* and how you felt" },
      ],
      checklist: ["I used past tenses.", "I used time words: first, then, after that.", "Something happened (a surprise or a problem).", "I said how I felt.", "I kept going for about a minute."],
      model: ["This morning, I woke up at six, a little late because my alarm didn't ring.", "First, I made tea and quickly checked my messages. Then I helped my mother pack my brother's lunch.", "After that, I ran to the bus stop, but the 8:15 bus was already leaving. I felt annoyed with myself.", "Luckily, Asha, a friend from my class, stopped on her scooter and gave me a lift.", "In the end, I reached college five minutes early, and I was relieved."],
    },
    teach: {
      prompt: "Teach it: how can you get free speaking practice, safely?",
      model: "Start alone: describe what you're doing, tell your day aloud in a minute each night, and record yourself once a week. Find one study partner and practise in English for fifteen minutes twice a week, with a topic, a role-play or interview questions, and correct each other kindly at the end. Join or start a free English club. Stay safe with people you don't know: never share your address, money or private photos, meet only in public and tell your family, and if you're under 18, ask a parent first.",
    },
    exam: {
      sort: { question: "Safe or unsafe?", columns: ["safe", "unsafe"], rows: [["practising with a classmate at the library", 0], ["sending money to an online tutor you've never met", 1], ["an English club at college", 0], ["sharing your home address in a chat", 1]], why: "Keep personal details and money private." },
      tap: { question: "Tap the unsafe step.", text: "I joined an English club, I practise with my cousin, and [I gave my address to someone from a chat app].", why: "Never share your address." },
      fix: { question: "Type how many minutes a short practice call should take in this lesson.", answers: ["15", "fifteen"], why: "Fifteen minutes, twice a week.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "practice-partners.p-narrate",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is good practice when you're alone?",
      "options": [
        {
          "text": "telling your day aloud for a minute before you sleep",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only writing lists",
          "feedback": "Speak."
        },
        {
          "text": "waiting for a partner",
          "feedback": "Start alone."
        },
        {
          "text": "reading silently",
          "feedback": "Speak aloud."
        }
      ]
    },
    {
      "id": "practice-partners.p-record",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How often does the lesson suggest recording yourself?",
      "options": [
        {
          "text": "once a year",
          "feedback": "Too rare."
        },
        {
          "text": "once a week",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "every hour",
          "feedback": "Too much."
        },
        {
          "text": "never",
          "feedback": "You'll hear progress."
        }
      ]
    },
    {
      "id": "practice-partners.p-partner",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A good study partner plan is:",
      "options": [
        {
          "text": "fifteen minutes, twice a week, English only",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "whenever you feel like it",
          "feedback": "Make it regular."
        },
        {
          "text": "three hours once a month",
          "feedback": "Short and regular is better."
        },
        {
          "text": "half English, half your language",
          "feedback": "English only."
        }
      ]
    },
    {
      "id": "practice-partners.p-when-correct",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "When should study partners correct each other?",
      "options": [
        {
          "text": "kindly, at the end",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "in the middle of every sentence",
          "feedback": "It breaks the flow."
        },
        {
          "text": "only by laughing",
          "feedback": "Never."
        },
        {
          "text": "never",
          "feedback": "You can help."
        }
      ]
    },
    {
      "id": "practice-partners.p-club",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "No English club at your college. What can you do?",
      "options": [
        {
          "text": "start one with three friends",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "pay for an expensive course",
          "feedback": "Free options exist."
        },
        {
          "text": "give up speaking",
          "feedback": "No."
        },
        {
          "text": "wait a year",
          "feedback": "Start now."
        }
      ]
    },
    {
      "id": "practice-partners.p-under18",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You're 16 and want to join an online language exchange. What first?",
      "options": [
        {
          "text": "use a fake age",
          "feedback": "Never."
        },
        {
          "text": "ask a parent or guardian",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "just sign up",
          "feedback": "Ask first."
        },
        {
          "text": "share your number to save time",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "practice-partners.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unsafe step.",
      "text": "I practise with my cousin and [I posted my phone number in a public group].",
      "explanation": "Keep it private.",
      "form": "tap"
    },
    {
      "id": "practice-partners.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the habit that doesn't help speaking.",
      "text": "I narrate my day, [I only read silently], and I record myself.",
      "explanation": "Speak aloud.",
      "form": "tap"
    },
    {
      "id": "practice-partners.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unkind correction.",
      "text": "Partner: *I discussed about it.* You: [Wrong! Stop!]",
      "explanation": "Kindly, at the end.",
      "form": "tap"
    },
    {
      "id": "practice-partners.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the mistake.",
      "text": "We [discussed about] the plan for the club.",
      "explanation": "*discussed the plan*.",
      "form": "tap"
    },
    {
      "id": "practice-partners.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unsafe meeting place.",
      "text": "We met at the library, at a café, and [at his flat that I didn't know].",
      "explanation": "Public places only.",
      "form": "tap"
    },
    {
      "id": "practice-partners.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Me and my friend [practises] English on Fridays.",
      "explanation": "*practise*.",
      "form": "tap"
    },
    {
      "id": "practice-partners.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Safe or unsafe?",
      "columns": [
        "safe",
        "unsafe"
      ],
      "rows": [
        {
          "label": "a college English club",
          "answer": [
            0
          ]
        },
        {
          "label": "sending money to a stranger",
          "answer": [
            1
          ]
        },
        {
          "label": "a call with a classmate",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Money and details stay private.",
      "form": "table"
    },
    {
      "id": "practice-partners.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Practice alone or with others?",
      "columns": [
        "alone",
        "with others"
      ],
      "rows": [
        {
          "label": "narrating your day",
          "answer": [
            0
          ]
        },
        {
          "label": "a study partner call",
          "answer": [
            1
          ]
        },
        {
          "label": "an English club",
          "answer": [
            1
          ]
        },
        {
          "label": "recording yourself",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Both work.",
      "form": "table"
    },
    {
      "id": "practice-partners.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Kind correction or unkind?",
      "columns": [
        "kind",
        "unkind"
      ],
      "rows": [
        {
          "label": "*I think it's just \"discussed\".*",
          "answer": [
            0
          ]
        },
        {
          "label": "*That's totally wrong.*",
          "answer": [
            1
          ]
        },
        {
          "label": "*You said X; maybe Y?*",
          "answer": [
            0
          ]
        },
        {
          "label": "laughing",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Correct kindly.",
      "form": "table"
    },
    {
      "id": "practice-partners.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type how many days a week the study partner plan uses.",
      "fields": [
        {
          "answers": [
            "2",
            "two"
          ],
          "format": "text"
        }
      ],
      "explanation": "Twice a week.",
      "form": "fix"
    },
    {
      "id": "practice-partners.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Tell your day aloud before you sleep."
      ],
      "explanation": "Practise alone.",
      "form": "fix"
    },
    {
      "id": "practice-partners.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Me and my friend practises English two times in a week.*",
      "fields": [
        {
          "answers": [
            "My friend and I practise English twice a week.",
            "My friend and I practise English two times a week."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*My friend and I practise… twice a week*.",
      "form": "fix"
    },
    {
      "id": "practice-partners.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *We discussed about the club rules.*",
      "fields": [
        {
          "answers": [
            "We discussed the club rules."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *about*.",
      "form": "fix"
    },
    {
      "id": "practice-partners.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Never share your address with strangers."
      ],
      "explanation": "Safety.",
      "form": "fix"
    },
    {
      "id": "practice-partners.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Yesterday I narrate my day to my sister.*",
      "fields": [
        {
          "answers": [
            "Yesterday I narrated my day to my sister.",
            "Yesterday, I narrated my day to my sister."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Past tense.",
      "form": "fix"
    },
    {
      "id": "practice-partners.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to practise speaking alone. [2]",
      "modelAnswer": "Describe what you're doing, or tell your day aloud for a minute.\nRecord yourself once a week and listen back.",
      "form": "short"
    },
    {
      "id": "practice-partners.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should study partners correct each other? [2]",
      "modelAnswer": "Kindly, and at the end, not in the middle.\nFor example: You said discussed about; I think it's just discussed.",
      "form": "short"
    },
    {
      "id": "practice-partners.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three safety rules for practising with people you don't know. [3]",
      "modelAnswer": "Never share your address, money, bank details or private photos.\nMeet only in public places and tell a family member.\nIf you're under 18, ask a parent or guardian first.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
