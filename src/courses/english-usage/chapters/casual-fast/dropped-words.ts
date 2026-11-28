import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 37 (Casual: fast natural speech). Dropped words in casual speech.

export const droppedWords: Topic = {
  id: "dropped-words",
  ...usageLesson("dropped-words", {
    title: "Coming? Want a lift? Words people leave out",
    summary: "Casual speakers often drop the first words of a sentence when the meaning is clear: (Are you) coming?, (Do you) want a lift?, (Have you) got a minute?, (I'll) see you later, (It) sounds good, (I'm) not sure, (Is) anyone sitting here?, (There's) no problem; how to understand them by filling in the missing words in your head, why it's fine in chats and casual talk but not in formal writing, and slips like replying as if it were a statement (Coming? — No, I'm going) and copying the style in emails.",
    workshop: "Listen to a quick chat, fill in the missing words, then decide where the style fits.",
    notes: [
      {
        heading: "The start of the sentence goes missing",
        text: "When the situation makes it obvious, people drop the first words:\n- **(Are you) coming?**\n- **(Do you) want a lift?**\n- **(Have you) got a minute?**\n- **(Is) anyone sitting here?**\n- **(I'll) see you later!**",
      },
      {
        heading: "Short replies, too",
        text: "- *Sounds good.* = **(That) sounds good.**\n- *Not sure.* = **(I'm) not sure.**\n- *No problem.* = **(There's) no problem.**\n- *Doing anything later?* = **(Are you) doing anything later?**\n- *Been there?* = **(Have you) been there?**",
      },
      {
        heading: "How to understand them",
        text: "Fill in the missing words in your head, using the **rising voice** (a question) or the situation:\n- At a bus stop, a colleague slows her car: *Want a lift?* → **Do you want a lift?**\n- In a chat: *Free tomorrow?* → **Are you free tomorrow?**",
      },
      {
        heading: "Where it fits",
        text: "- **Fine**: chats, messages to friends, casual talk.\n- **Not fine**: formal emails, letters, reports, job applications: *Got your email. Will send tomorrow.* → **Thank you for your email. I'll send it tomorrow.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Hearing *Coming?* as a statement and not answering\n- Dropping words in a formal email: *Got it. Will do.* (fine to a friend, too casual to a client)\n- Thinking dropped-word speech is \"wrong\": it's normal casual English",
      },
    ],
    sheet: {
      definitions: [{ term: "dropped words", meaning: "Words left out at the start of casual sentences: *(Do you) want a lift?*" }],
      points: ["(Are you) coming? (Do you) want…? (Have you) got…?", "Fill in the missing words in your head.", "Fine in casual talk; not in formal writing."],
      mistakes: ["missing that it's a question", "dropped words in formal emails"],
      tip: "A rising voice means a question, even with no *are you*.",
    },
    listen: {
      title: "Leaving the office",
      intro: "Play the chat. Notice which words are missing.",
      rate: 1.0,
      lines: [
        "Priya: Heading home?",
        "Arun: Yeah, in a bit. Got a minute first?",
        "Priya: Sure. What's up?",
        "Arun: Free on Saturday? Few of us are going to the beach.",
        "Priya: Sounds good. Need a lift?",
        "Arun: Would be great. See you then!",
      ],
    },
    choose: [
      { name: "heading", question: "*Heading home?* in full is:", right: ["Are you heading home?", "Yes."], wrong: [["I'm heading home.", "It's a question."], ["Head home!", "No."], ["Was it home?", "No."]] },
      { name: "few", question: "*Few of us are going* in full is:", right: ["A few of us are going.", "Yes."], wrong: [["Only some are not going.", "No."], ["Few people like it.", "No."], ["We are going for a few days.", "No."]] },
      { name: "where", question: "Where is *Got your email. Will send tomorrow.* fine?", right: ["in a quick message to a close colleague or friend", "Yes."], wrong: [["in a formal reply to a client", "Too casual."], ["in a job application", "Never."], ["in a letter to a bank", "No."]] },
    ],
    fixes: [
      { name: "lift", question: "Write it in full and type it: *Want a lift?*", answers: ["Do you want a lift?", "Would you like a lift?"], why: "*Do you…?*" },
      { name: "formal", question: "Make it formal and type it: *Got your email. Will send tomorrow.* (start *Thank you for*)", answers: ["Thank you for your email. I'll send it tomorrow.", "Thank you for your email. I will send it tomorrow."], why: "Full sentences." },
    ],
    teach: {
      prompt: "Teach it: why do people leave words out in casual English, and how do you follow it?",
      model: "When the situation makes it clear, casual speakers drop the first words of a sentence: (Are you) coming? (Do you) want a lift? (Have you) got a minute? (That) sounds good. To understand, fill in the missing words in your head, and listen for a rising voice, which means it's a question. This style is normal in chats and casual talk, but in formal emails, letters and reports, write full sentences.",
    },
    exam: {
      sort: { question: "Casual (fine to drop words) or formal (write in full)?", columns: ["casual", "formal"], rows: [["a chat with a friend", 0], ["an email to a client", 1], ["a quick call with your brother", 0], ["a job application", 1]], why: "Match the situation." },
      tap: { question: "Tap the question with dropped words.", text: "Hi! [Free tomorrow?] We could get lunch.", why: "*Are you free tomorrow?*" },
      fix: { question: "Type the missing words: *(___ ___) got a minute?*", answers: ["Have you"], why: "*Have you got a minute?*", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "dropped-words.p-coming",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Coming?* in full is:",
      "options": [
        {
          "text": "I'm coming.",
          "feedback": "It's a question."
        },
        {
          "text": "Come!",
          "feedback": "No."
        },
        {
          "text": "Are you coming?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Was it coming?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "dropped-words.p-lift",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Want a lift?* in full is:",
      "options": [
        {
          "text": "I want a lift.",
          "feedback": "It's an offer."
        },
        {
          "text": "Do you want a lift?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Lift it!",
          "feedback": "No."
        },
        {
          "text": "Can I lift you?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "dropped-words.p-minute",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Got a minute?* in full is:",
      "options": [
        {
          "text": "I got a minute.",
          "feedback": "No."
        },
        {
          "text": "Get a minute!",
          "feedback": "No."
        },
        {
          "text": "Have you got a minute?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Is it a minute?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "dropped-words.p-sounds",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Sounds good* in full is:",
      "options": [
        {
          "text": "The sound is loud.",
          "feedback": "No."
        },
        {
          "text": "You sound good.",
          "feedback": "Not quite."
        },
        {
          "text": "Sound is good.",
          "feedback": "No."
        },
        {
          "text": "That sounds good.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "dropped-words.p-rising",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How do you know *Free tomorrow?* is a question?",
      "options": [
        {
          "text": "the rising voice and the situation",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "you can't",
          "feedback": "You can."
        },
        {
          "text": "the full stop",
          "feedback": "It has a question mark."
        },
        {
          "text": "it's long",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "dropped-words.p-formal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where should you write full sentences instead?",
      "options": [
        {
          "text": "nowhere",
          "feedback": "Formal writing."
        },
        {
          "text": "quick messages to family",
          "feedback": "Fine there."
        },
        {
          "text": "formal emails and reports",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "chats with friends",
          "feedback": "Dropped words are fine there."
        }
      ]
    },
    {
      "id": "dropped-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the question with dropped words.",
      "text": "Hi! [Coming to lunch?] We're leaving now.",
      "explanation": "*Are you coming…?*",
      "form": "tap"
    },
    {
      "id": "dropped-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the dropped-word reply.",
      "text": "Shall we meet at six? — [Sounds good.]",
      "explanation": "*That sounds good.*",
      "form": "tap"
    },
    {
      "id": "dropped-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the offer.",
      "text": "It's raining. [Want a lift?]",
      "explanation": "*Do you want a lift?*",
      "form": "tap"
    },
    {
      "id": "dropped-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the line too casual for a client.",
      "text": "Dear Ms Rao, [Got your email. Will send tomorrow.]",
      "explanation": "Full sentences.",
      "form": "tap"
    },
    {
      "id": "dropped-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the dropped *Have you*.",
      "text": "[Been to the new café yet?] It's great.",
      "explanation": "*Have you been…?*",
      "form": "tap"
    },
    {
      "id": "dropped-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the dropped *I'm*.",
      "text": "Where's the meeting? — [Not sure.] Ask Ravi.",
      "explanation": "*I'm not sure.*",
      "form": "tap"
    },
    {
      "id": "dropped-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Casual or formal?",
      "columns": [
        "casual",
        "formal"
      ],
      "rows": [
        {
          "label": "a chat with a friend",
          "answer": [
            0
          ]
        },
        {
          "label": "an email to a client",
          "answer": [
            1
          ]
        },
        {
          "label": "a quick call with your brother",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Situation.",
      "form": "table"
    },
    {
      "id": "dropped-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What's missing?",
      "columns": [
        "Are you",
        "Do you",
        "Have you"
      ],
      "rows": [
        {
          "label": "___ coming?",
          "answer": [
            0
          ]
        },
        {
          "label": "___ want tea?",
          "answer": [
            1
          ]
        },
        {
          "label": "___ got a pen?",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Missing words.",
      "form": "table"
    },
    {
      "id": "dropped-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Fine as written, or needs full sentences?",
      "columns": [
        "fine",
        "needs full sentences"
      ],
      "rows": [
        {
          "label": "Coming? (to a friend)",
          "answer": [
            0
          ]
        },
        {
          "label": "Got it. Will do. (to a client)",
          "answer": [
            1
          ]
        },
        {
          "label": "Sounds good! (to a cousin)",
          "answer": [
            0
          ]
        },
        {
          "label": "Will send tomorrow. (to a manager you don't know)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Match the reader.",
      "form": "table"
    },
    {
      "id": "dropped-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing words: *(___ ___) got a minute?*",
      "fields": [
        {
          "answers": [
            "Have you"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Have you*.",
      "form": "fix"
    },
    {
      "id": "dropped-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Are you coming to lunch?"
      ],
      "explanation": "Full form.",
      "form": "fix"
    },
    {
      "id": "dropped-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write it in full and type it: *Want a lift?*",
      "fields": [
        {
          "answers": [
            "Do you want a lift?",
            "Would you like a lift?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full.",
      "form": "fix"
    },
    {
      "id": "dropped-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it formal and type it: *Got your email. Will send tomorrow.* (start *Thank you for*)",
      "fields": [
        {
          "answers": [
            "Thank you for your email. I'll send it tomorrow.",
            "Thank you for your email. I will send it tomorrow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Formal.",
      "form": "fix"
    },
    {
      "id": "dropped-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Thank you for your email."
      ],
      "explanation": "Formal.",
      "form": "fix"
    },
    {
      "id": "dropped-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write it in full and type it: *Free tomorrow?*",
      "fields": [
        {
          "answers": [
            "Are you free tomorrow?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full.",
      "form": "fix"
    },
    {
      "id": "dropped-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Write these in full: Coming? Want a lift? [2]",
      "modelAnswer": "Are you coming? (Are you was dropped.)\nDo you want a lift? (Do you was dropped.)",
      "form": "short"
    },
    {
      "id": "dropped-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you understand questions with dropped words? [2]",
      "modelAnswer": "Fill in the missing words in your head.\nListen for the rising voice and use the situation.",
      "form": "short"
    },
    {
      "id": "dropped-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Where are dropped words fine, and where are they not? [3]",
      "modelAnswer": "Fine in chats and casual talk with friends.\nNot fine in formal emails, reports or job applications.\nThere, write full sentences.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
