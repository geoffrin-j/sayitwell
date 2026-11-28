import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 29 (Casual: messages and social media). Voice notes.

export const voiceNotes: Topic = {
  id: "voice-notes",
  ...usageLesson("voice-notes", {
    title: "Voice notes: short, clear and easy to answer",
    summary: "Sending voice notes people are happy to listen to: say who and why in the first sentence (Hi Meera, it's Anu, quick question about Saturday), keep it under a minute, one topic per note, the key detail clearly (a time, a place, a number, said twice if it matters), end with what you need (Just let me know by tonight), when a text is better than a voice note (addresses, numbers, people at work, someone in a meeting), and slips like three-minute notes with no point, Hello? Hello? Are you there? and sending ten notes in a row.",
    workshop: "Choose good openings and endings, then record a voice note with the coach.",
    notes: [
      {
        heading: "Who and why, first",
        text: "Listeners decide in five seconds whether to listen now. Start with **who** and **why**:\n- **Hi Meera, it's Anu. Quick question about Saturday.**\n- **Hi Amma, just to let you know, I've reached Bengaluru safely.**\nNot: *Hello… hello… so… yeah… you know what happened…*",
      },
      {
        heading: "Short, one topic",
        text: "- Aim for **under a minute**. If it's longer, maybe a call is better.\n- **One topic per note.** A second topic? Send a second, short note, or a text.\n- Plan it in your head before you press the button: **who, why, the detail, what you need**.",
      },
      {
        heading: "Key details, clearly",
        text: "Say times, places and numbers slowly, and **repeat** them if they matter:\n- *The train is at **six forty**, so **six forty**, from platform two.*\nFor an address, a phone number or an account number, **send a text too**: people can't copy from a voice note.",
      },
      {
        heading: "End with what you need",
        text: "- **Just let me know by tonight.**\n- **No need to reply, just wanted you to know.**\n- **Call me when you're free.**\n**When to text instead:** the person is at work or in a meeting, you need them to copy something, or it's a short yes/no question.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- A three-minute note with the point at the end\n- *Hello? Hello? Are you there?* (it's a recording: they can't answer)\n- Ten notes in a row → one note, or a call\n- Phone numbers only in a voice note → **send them as text**\n- Voice notes to your manager or a client → usually **a text or email**",
      },
    ],
    sheet: {
      definitions: [{ term: "voice note", meaning: "A short recorded message sent in a chat app." }],
      points: ["Who and why first.", "Under a minute, one topic, key details twice.", "End with what you need; text for numbers and work."],
      mistakes: ["the point at the end", "Hello? Hello? Are you there?", "ten notes in a row"],
      tip: "Plan it before you press the button.",
    },
    choose: [
      { name: "start", question: "Best start to a voice note?", right: ["Hi Meera, it's Anu. Quick question about Saturday.", "Yes: who and why."], wrong: [["Hello? Hello? Are you there?", "It's a recording."], ["So… yeah… you know…", "No point yet."], ["Listen to this fully.", "Bossy."]] },
      { name: "number", question: "You need to send your friend a new phone number. Best way?", right: ["send it as a text (you can mention it in a voice note too)", "Yes: they can copy it."], wrong: [["say it once quickly in a two-minute voice note", "Hard to note down."], ["send ten voice notes", "No."], ["post it publicly", "No."]] },
      { name: "manager", question: "You'll be late to work. How do you tell your manager?", right: ["a short text message or a call", "Yes."], wrong: [["a three-minute voice note", "Usually too casual and long for work."], ["ten voice notes", "No."], ["a sticker", "No."]] },
    ],
    talk: {
      task: "Record a **voice note** (about 20–40 seconds) to your friend **Ravi**. You're organising a **trip to Athirappilly** on **Sunday**. Tell him the **meeting time and place** (6:30 am, the bus stand), what to bring, and ask him to **reply by Friday**.",
      seconds: [15, 45],
      cues: [
        { label: "Who and why", hint: "*Hi Ravi, it's… Quick message about Sunday's trip.*" },
        { label: "Time and place", hint: "*We're meeting at 6:30, so 6:30, at the bus stand.*" },
        { label: "What to bring", hint: "*Bring water and…*" },
        { label: "What you need", hint: "*Just let me know by Friday.*" },
      ],
      parts: [
        { label: "Who and why", pattern: /\b(?:it's|this is)\b/i, missing: "Say who you are near the start: *Hi Ravi, it's Anu.*" },
        { label: "The time", pattern: /\b(?:6[:.]30|six thirty|half past six)\b/i, missing: "Say the time clearly: 6:30." },
        { label: "What you need", pattern: /\b(?:let me know|reply|tell me)\b/i, missing: "End with what you need: *Let me know by Friday.*" },
      ],
      checklist: ["Who and why in the first sentence.", "The time and place, clearly (said twice).", "What to bring.", "What I need, by when.", "Under a minute."],
      model: ["Hi Ravi, it's Anu. Quick message about Sunday's trip to Athirappilly.", "We're meeting at six thirty in the morning, so six thirty, at the bus stand.", "Bring water, a cap and some snacks, because it gets hot.", "Just let me know by Friday if you're coming. Thanks!"],
    },
    teach: {
      prompt: "Teach it: how do you send a good voice note?",
      model: "Start with who you are and why you're sending it: Hi Meera, it's Anu, quick question about Saturday. Keep it under a minute and to one topic, and plan it before you press the button. Say times, places and numbers slowly and repeat the important ones, and send numbers and addresses as text too. End with what you need, like Let me know by tonight. Use a text or a call instead for work, for someone in a meeting, or for a quick yes or no.",
    },
    exam: {
      sort: { question: "Voice note or text?", columns: ["voice note is fine", "text is better"], rows: [["a warm birthday wish to your grandmother", 0], ["a bank account number", 1], ["telling a friend about your funny day", 0], ["a message to your manager", 1]], why: "Text for details and work." },
      tap: { question: "Tap the part that doesn't work in a recording.", text: "[Hello? Hello? Are you there?] So, about Saturday…", why: "They can't answer a recording." },
      fix: { question: "Type the three words that end a note asking for a reply: *Just ___ ___ ___ by tonight.*", answers: ["let me know"], why: "*Let me know*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "voice-notes.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best start to a voice note?",
      "options": [
        {
          "text": "Hello? Hello? Are you there?",
          "feedback": "It's a recording."
        },
        {
          "text": "Hi Meera, it's Anu. Quick question about Saturday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Listen fully.",
          "feedback": "Bossy."
        },
        {
          "text": "So… yeah…",
          "feedback": "No point."
        }
      ]
    },
    {
      "id": "voice-notes.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How long should most voice notes be?",
      "options": [
        {
          "text": "as long as you like",
          "feedback": "Respect their time."
        },
        {
          "text": "exactly five minutes",
          "feedback": "No."
        },
        {
          "text": "under a minute",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "three minutes or more",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "voice-notes.p-topic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many topics per voice note?",
      "options": [
        {
          "text": "none",
          "feedback": "No."
        },
        {
          "text": "one",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "as many as possible",
          "feedback": "Hard to follow."
        },
        {
          "text": "three",
          "feedback": "Too many."
        }
      ]
    },
    {
      "id": "voice-notes.p-number",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How should you share a phone number?",
      "options": [
        {
          "text": "in ten voice notes",
          "feedback": "No."
        },
        {
          "text": "only in a voice note",
          "feedback": "Hard to copy."
        },
        {
          "text": "as a text, so they can copy it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "in a public post",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "voice-notes.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best end to a voice note?",
      "options": [
        {
          "text": "That's all, I think, maybe.",
          "feedback": "Unclear."
        },
        {
          "text": "Okay bye bye bye.",
          "feedback": "No request."
        },
        {
          "text": "Reply immediately.",
          "feedback": "Bossy."
        },
        {
          "text": "Just let me know by tonight.",
          "correct": true,
          "feedback": "Yes: what you need."
        }
      ]
    },
    {
      "id": "voice-notes.p-work",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Usually, how should you tell your manager you'll be late?",
      "options": [
        {
          "text": "a public post",
          "feedback": "No."
        },
        {
          "text": "a sticker",
          "feedback": "No."
        },
        {
          "text": "a long voice note",
          "feedback": "Too casual and long."
        },
        {
          "text": "a short text or a call",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "voice-notes.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part that doesn't work in a recording.",
      "text": "[Hello? Hello? Are you there?] So, about Saturday…",
      "explanation": "They can't answer.",
      "form": "tap"
    },
    {
      "id": "voice-notes.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap who and why.",
      "text": "[Hi Ravi, it's Anu. Quick message about Sunday.] We're meeting at 6:30.",
      "explanation": "Who and why first.",
      "form": "tap"
    },
    {
      "id": "voice-notes.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the repeated detail.",
      "text": "We're meeting at six thirty, [so six thirty], at the bus stand.",
      "explanation": "Repeat key details.",
      "form": "tap"
    },
    {
      "id": "voice-notes.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what the speaker needs.",
      "text": "Bring water and snacks. [Just let me know by Friday.]",
      "explanation": "End with what you need.",
      "form": "tap"
    },
    {
      "id": "voice-notes.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the detail that should also be sent as text.",
      "text": "My new number is [98470 2…], and call me tonight.",
      "explanation": "Numbers as text.",
      "form": "tap"
    },
    {
      "id": "voice-notes.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the second topic that needs its own note.",
      "text": "The trip is at 6:30. [Also, about my sister's wedding next month…]",
      "explanation": "One topic per note.",
      "form": "tap"
    },
    {
      "id": "voice-notes.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good voice-note habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "who and why first",
          "answer": [
            0
          ]
        },
        {
          "label": "a three-minute note",
          "answer": [
            1
          ]
        },
        {
          "label": "one topic",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "voice-notes.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Voice note or text?",
      "columns": [
        "voice note",
        "text"
      ],
      "rows": [
        {
          "label": "a warm birthday wish",
          "answer": [
            0
          ]
        },
        {
          "label": "a bank account number",
          "answer": [
            1
          ]
        },
        {
          "label": "a funny story for a friend",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Text for details.",
      "form": "table"
    },
    {
      "id": "voice-notes.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Voice note or text?",
      "columns": [
        "voice note is fine",
        "text is better"
      ],
      "rows": [
        {
          "label": "telling your cousin about your day",
          "answer": [
            0
          ]
        },
        {
          "label": "a message to a client",
          "answer": [
            1
          ]
        },
        {
          "label": "chatting with a close friend",
          "answer": [
            0
          ]
        },
        {
          "label": "someone in a meeting",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Match the situation.",
      "form": "table"
    },
    {
      "id": "voice-notes.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the three words: *Just ___ ___ ___ by tonight.*",
      "fields": [
        {
          "answers": [
            "let me know"
          ],
          "format": "text"
        }
      ],
      "explanation": "*let me know*.",
      "form": "fix"
    },
    {
      "id": "voice-notes.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Quick question about Saturday."
      ],
      "explanation": "Why, near the start.",
      "form": "fix"
    },
    {
      "id": "voice-notes.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a better start and type it: *Hello? Hello? Are you there?* (start *Hi Meera, it's*)",
      "fields": [
        {
          "answers": [
            "Hi Meera, it's Anu.",
            "Hi Meera, it's Anu. Quick question about Saturday.",
            "Hi Meera, it's Anu here."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Who and why.",
      "form": "fix"
    },
    {
      "id": "voice-notes.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type how many minutes a voice note should usually be under (a number).",
      "fields": [
        {
          "answers": [
            "1",
            "one"
          ],
          "format": "text"
        }
      ],
      "explanation": "Under a minute.",
      "form": "fix"
    },
    {
      "id": "voice-notes.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Just let me know by Friday if you're coming."
      ],
      "explanation": "What you need.",
      "form": "fix"
    },
    {
      "id": "voice-notes.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite the ending and type it: *Okay bye bye bye.* (start *Just let me know*)",
      "fields": [
        {
          "answers": [
            "Just let me know by tonight.",
            "Just let me know by tonight. Bye!",
            "Just let me know when you can.",
            "Just let me know by tomorrow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "End with what you need.",
      "form": "fix"
    },
    {
      "id": "voice-notes.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should the first sentence of a voice note say? [2]",
      "modelAnswer": "Who you are, for example: Hi Meera, it's Anu.\nWhy you're sending it: quick question about Saturday.",
      "form": "short"
    },
    {
      "id": "voice-notes.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When is a text better than a voice note? [2]",
      "modelAnswer": "For numbers and addresses that people need to copy.\nFor work, or when someone is in a meeting.",
      "form": "short"
    },
    {
      "id": "voice-notes.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three tips for a clear voice note. [3]",
      "modelAnswer": "Plan it before you press the button.\nKeep it under a minute, with one topic.\nSay key details twice and end with what you need.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
