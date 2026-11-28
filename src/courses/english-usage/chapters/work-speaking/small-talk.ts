import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well at work (docs/english.md): small talk and introductions.

export const smallTalk: Topic = {
  id: "small-talk",
  ...usageLesson("small-talk", {
    title: "Small talk and introductions",
    summary: "Starting and keeping a friendly conversation going at work and events: introducing yourself and others, safe topics (weekend, travel, food, work), open questions that keep things moving, showing interest, and ending politely, while avoiding questions that feel too personal internationally (salary, age, marriage).",
    notes: [
      {
        heading: "Introductions",
        text: "- Yourself: *Hi, I'm Asha. I work in the design team.*\n- Others: *Ravi, this is Meera, our new project manager. Meera, Ravi leads the sales team.*\n- Replies: *Nice to meet you.* · *Good to meet you too.*\n- Names: use first names if they do; it's fine to ask *Sorry, how do you say your name?*",
      },
      {
        heading: "Keep it going",
        text: "- **Safe topics**: the weekend, travel, food, the event, work projects, the weather.\n- **Open questions** (not yes/no): *How was your weekend?* · *What do you think of the event so far?* · *What are you working on at the moment?*\n- **Show interest**: *Really?* · *That sounds great.* · *How did that go?*\n- **Share a little back**: answer and add one detail, then ask a question.",
      },
      {
        heading: "Topics to avoid internationally",
        text: "Questions that are friendly in India can feel too personal elsewhere, especially with people you've just met:\n- *How much do you earn?* · *How old are you?* · *Are you married? Why not?* · *Why don't you have children?*\nWait until the other person brings these up.",
      },
      {
        heading: "Ending politely",
        tone: "example",
        text: "*It was great talking to you. I should go and say hello to my team. See you later!*\n*Lovely to meet you. Here's my card; let's keep in touch.*",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- Yes/no questions that end the chat → **open questions**\n- Very personal questions → **safe topics**\n- One-word answers → **answer + a detail + a question**\n- Walking away without a closing line" },
    ],
    sheet: {
      definitions: [{ term: "Open question", meaning: "Needs more than yes/no: How was your weekend?" }],
      points: ["Introduce: Ravi, this is Meera, our…", "Safe topics: weekend, travel, food, work.", "End: It was great talking to you…"],
      mistakes: ["yes/no questions only", "salary / age / marriage questions", "one-word answers"],
      tip: "Answer, add a detail, ask back.",
    },
    choose: [
      { name: "open", question: "Which question keeps a conversation going best?", right: ["What did you do at the weekend?", "Yes. An open question."], wrong: [["Did you have a good weekend?", "Yes/no: easy to end there."], ["How much is your salary?", "Too personal."], ["Are you married?", "Too personal with someone new."]] },
      { name: "intro", question: "Which introduction is best?", right: ["Arjun, this is Lena, our new designer. Lena, Arjun runs our IT team.", "Yes. Names plus a detail for each."], wrong: [["This is Lena.", "No detail to start a conversation."], ["Lena, Arjun. Arjun, Lena.", "Too short."], ["Meet Lena, she is new, she is designer.", "Missing *a*, and choppy."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it in a friendly, relaxed voice.",
      lines: ["Hi, I'm Asha. I work in the design team.", "Nice to meet you.", "How was your weekend?", "That sounds great. How did it go?", "It was great talking to you. See you later!"],
    },
    message: {
      prompt: "A chat at a conference. Tap every line that could make the conversation awkward. There are 4.",
      segments: [
        ok("Hi, I'm Vikram. I'm with Delta Logistics.", "Good introduction.", true),
        err(1, "How much do they pay you there?", "Too personal: ask **What do you work on there?**"),
        ok("Oh, interesting! How long have you been in Singapore?", "Good open question."),
        err(2, "Are you married? Why not?", "Too personal for a first meeting."),
        err(3, "Yes.", "One-word answer: **Yes, three years. I love the food here. What about you?**", true),
        err(4, "OK. (walks away)", "End politely: **It was great talking to you. Let's keep in touch.**"),
      ],
      ideas: ["How much do they pay you → What do you work on?", "Are you married? → avoid", "Yes. → answer + detail + question", "OK (walks away) → a closing line"],
    },
    talk: {
      task: "You're at a work event. A visitor starts chatting. Listen, then answer with a detail, and ask a question back.",
      seconds: [15, 45],
      ask: [
        "Visitor: Hi, I don't think we've met. I'm Daniel, from the Chennai office.",
        "Visitor: So, how long have you been working here?",
      ],
      cues: [
        { label: "Introduce yourself", hint: "*Nice to meet you, Daniel. I'm…*" },
        { label: "Answer + detail", hint: "*About two years. I work in…*" },
        { label: "Ask back", hint: "*How was your journey? / Is this your first time in Kochi?*" },
      ],
      parts: [
        { label: "Nice to meet you", pattern: /\bnice to meet you\b/i, missing: "Start with *Nice to meet you*." },
        { label: "A question back", pattern: /\b(?:how|what|is|are|do|did|have)\b[^.?]*\?/i, missing: "Ask him a question back." },
      ],
      checklist: ["I greeted him and said my name.", "I answered with a detail, not one word.", "I asked a question back.", "Nothing too personal."],
      model: ["Nice to meet you, Daniel. I'm Priya, from the design team.", "I've been here for about two years. I started as an intern, actually.", "Is this your first time in Kochi? How was your journey?"],
    },
    teach: {
      prompt: "Teach it: how do you make good small talk at work?",
      model: "Introduce yourself with your name and role, and introduce others with a detail about each. Use safe topics like the weekend, travel, food, the event or work, and ask open questions that need more than yes or no. Show interest, answer with a detail and ask something back. Avoid personal questions about salary, age or marriage with people you've just met, and end with a friendly closing line.",
    },
    exam: {
      sort: { question: "Good small talk or too personal?", columns: ["Good", "Too personal"], rows: [["How was the flight?", 0], ["How old are you?", 1], ["What are you working on at the moment?", 0], ["How much rent do you pay?", 1]], why: "Safe topics first." },
      tap: { question: "Tap the question to avoid with someone you've just met.", text: "Nice to meet you! [Why don't you have children?] How are you finding the conference?", why: "Too personal." },
      fix: { question: "Make it an open question and type it: *Did you like the talk?*", answers: ["What did you think of the talk?", "What did you think about the talk?", "How did you find the talk?", "What did you like about the talk?"], why: "Open questions keep it going." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "small-talk.p-intro",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to introduce yourself at an event:",
      "options": [
        {
          "text": "What is your salary?",
          "feedback": "Too personal."
        },
        {
          "text": "Myself Sara.",
          "feedback": "Not standard."
        },
        {
          "text": "I am Sara only.",
          "feedback": "Not standard."
        },
        {
          "text": "Hi, I'm Sara. I work in marketing.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "small-talk.p-others",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Introducing two people:",
      "options": [
        {
          "text": "Meet Meena, she is unmarried.",
          "feedback": "Too personal."
        },
        {
          "text": "This is Meena, she is good.",
          "feedback": "Vague."
        },
        {
          "text": "Ravi, this is Meena; she leads our design team.",
          "correct": true,
          "feedback": "Yes. With a detail."
        },
        {
          "text": "Ravi, Meena. Meena, Ravi.",
          "feedback": "No detail."
        }
      ]
    },
    {
      "id": "small-talk.p-open",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which question keeps a conversation going?",
      "options": [
        {
          "text": "How much do you earn?",
          "feedback": "Too personal."
        },
        {
          "text": "Weekend good?",
          "feedback": "Yes/no."
        },
        {
          "text": "Did you have a weekend?",
          "feedback": "Yes/no."
        },
        {
          "text": "What did you get up to at the weekend?",
          "correct": true,
          "feedback": "Yes. Open question."
        }
      ]
    },
    {
      "id": "small-talk.p-avoid",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which topic is safe with a new international colleague?",
      "options": [
        {
          "text": "why they aren't married",
          "feedback": "Too personal."
        },
        {
          "text": "their age",
          "feedback": "Too personal."
        },
        {
          "text": "their salary",
          "feedback": "Too personal."
        },
        {
          "text": "travel and food",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "small-talk.p-interest",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "They say they went hiking. Show interest:",
      "options": [
        {
          "text": "I don't like hiking.",
          "feedback": "Shuts it down."
        },
        {
          "text": "Okay.",
          "feedback": "Ends the chat."
        },
        {
          "text": "Hmm.",
          "feedback": "Ends the chat."
        },
        {
          "text": "Oh nice! Where did you go?",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "small-talk.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Polite way to end the chat:",
      "options": [
        {
          "text": "It's been great talking to you. I'll let you get back to it.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Go now.",
          "feedback": "Rude."
        },
        {
          "text": "Okay, bye.",
          "feedback": "Abrupt."
        },
        {
          "text": "I'm bored now.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "small-talk.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the question that is too personal.",
      "text": "Nice to meet you! [How old are you]?",
      "explanation": "Avoid age.",
      "form": "tap"
    },
    {
      "id": "small-talk.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that's not standard.",
      "text": "Hi, [myself Rahul].",
      "explanation": "*I'm Rahul*.",
      "form": "tap"
    },
    {
      "id": "small-talk.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the closed question to replace with an open one.",
      "text": "[Did you like the conference]?",
      "explanation": "*What did you think of the conference?*",
      "form": "tap"
    },
    {
      "id": "small-talk.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the question that is too personal.",
      "text": "Where are you from, and [why aren't you married]?",
      "explanation": "Avoid marriage.",
      "form": "tap"
    },
    {
      "id": "small-talk.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reply that ends the conversation.",
      "text": "\"I just got back from Japan.\" \"[Okay.]\"",
      "explanation": "*Oh, how was it?*",
      "form": "tap"
    },
    {
      "id": "small-talk.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the abrupt ending.",
      "text": "Great chat! [Bye, go now].",
      "explanation": "*I'll let you get back to it.*",
      "form": "tap"
    },
    {
      "id": "small-talk.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Safe topic or too personal?",
      "columns": [
        "Safe",
        "Too personal"
      ],
      "rows": [
        {
          "label": "weekend plans",
          "answer": [
            0
          ]
        },
        {
          "label": "salary",
          "answer": [
            1
          ]
        },
        {
          "label": "food",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Keep it light.",
      "form": "table"
    },
    {
      "id": "small-talk.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Open or closed question?",
      "columns": [
        "Open",
        "Closed"
      ],
      "rows": [
        {
          "label": "What do you do?",
          "answer": [
            0
          ]
        },
        {
          "label": "Do you work here?",
          "answer": [
            1
          ]
        },
        {
          "label": "How did you get into design?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Open questions keep it going.",
      "form": "table"
    },
    {
      "id": "small-talk.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good small talk or not?",
      "columns": [
        "Good",
        "Not good"
      ],
      "rows": [
        {
          "label": "How do you know the host?",
          "answer": [
            0
          ]
        },
        {
          "label": "Why are you so thin?",
          "answer": [
            1
          ]
        },
        {
          "label": "Have you tried the food here?",
          "answer": [
            0
          ]
        },
        {
          "label": "How much did your house cost?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Avoid looks and money.",
      "form": "table"
    },
    {
      "id": "small-talk.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite and type it: *Myself Anil.*",
      "fields": [
        {
          "answers": [
            "I'm Anil.",
            "I am Anil.",
            "My name is Anil.",
            "Hi, I'm Anil."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm*.",
      "form": "fix"
    },
    {
      "id": "small-talk.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it an open question and type it: *Did you have a good weekend?*",
      "fields": [
        {
          "answers": [
            "What did you do at the weekend?",
            "What did you get up to at the weekend?",
            "How was your weekend?",
            "What did you do over the weekend?",
            "What did you do last weekend?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Open question.",
      "form": "fix"
    },
    {
      "id": "small-talk.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Replace with a safe question about their work and type it: *What is your salary?*",
      "fields": [
        {
          "answers": [
            "What do you do?",
            "What do you do for work?",
            "What kind of work do you do?",
            "What do you do for a living?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Safe.",
      "form": "fix"
    },
    {
      "id": "small-talk.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it an open question and type it: *Do you like Bangalore?*",
      "fields": [
        {
          "answers": [
            "What do you like about Bangalore?",
            "What do you like most about Bangalore?",
            "What do you think of Bangalore?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Open question.",
      "form": "fix"
    },
    {
      "id": "small-talk.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite as a polite ending and type it: *Okay, bye.*",
      "fields": [
        {
          "answers": [
            "It was great talking to you.",
            "It's been great talking to you.",
            "It was nice talking to you.",
            "It was lovely talking to you.",
            "It was great to meet you.",
            "It was nice to meet you.",
            "It was great talking to you!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "small-talk.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add the detail (he works in finance) and type it: *This is Arjun.*",
      "fields": [
        {
          "answers": [
            "This is Arjun; he works in finance.",
            "This is Arjun. He works in finance.",
            "This is Arjun, who works in finance."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Add a detail.",
      "form": "fix"
    },
    {
      "id": "small-talk.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two safe small-talk topics. [2]",
      "modelAnswer": "The weekend or travel.\nFood or work in general.",
      "form": "short"
    },
    {
      "id": "small-talk.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why are open questions better for small talk? Give an example. [2]",
      "modelAnswer": "They can't be answered with just yes or no, so the chat keeps going.\nFor example: What did you get up to at the weekend?",
      "form": "short"
    },
    {
      "id": "small-talk.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Name three topics to avoid with new international colleagues and explain why. [3]",
      "modelAnswer": "Salary, age and marriage.\nIn many countries these feel too personal.\nThey can make people uncomfortable, so keep to light topics.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
