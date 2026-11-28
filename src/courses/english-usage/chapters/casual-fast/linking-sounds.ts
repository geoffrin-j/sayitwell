import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 37 (Casual: fast natural speech). Linked and squashed sounds.

export const linkingSounds: Topic = {
  id: "linking-sounds",
  ...usageLesson("linking-sounds", {
    title: "Didja, gonna, dunno: hearing linked sounds",
    summary: "Why fast English sounds like one long word, and how to hear it: words joined together (turn it off sounds like tur-ni-toff; an apple sounds like a-napple), common squashed forms in casual speech (did you → didja, would you → wudja, what do you → whaddaya, going to → gonna, want to → wanna, got to → gotta, let me → lemme, don't know → dunno, give me → gimme, kind of → kinda), the t that disappears or softens (wha' time, li'l, wader in American English), how to listen (for stressed words and the shape of the sentence, not every sound), and why you don't need to speak like this yourself.",
    workshop: "Listen to fast and slow versions, then match squashed forms to full ones.",
    notes: [
      {
        heading: "Words join together",
        text: "In natural speech, the end of one word runs into the next:\n- **turn it off** → *tur-ni-toff*\n- **an apple** → *a-napple*\n- **pick it up** → *pi-ki-tup*\n- **not at all** → *no-ta-tall*\nYou hear one long word. Your brain needs to cut it back into pieces.",
      },
      {
        heading: "Common squashed forms",
        text: "- **did you** → *didja*; **would you** → *wudja*; **what do you** → *whaddaya*\n- **going to** → *gonna*; **want to** → *wanna*; **got to** → *gotta*\n- **let me** → *lemme*; **give me** → *gimme*; **don't know** → *dunno*\n- **kind of** → *kinda*; **out of** → *outta*\n*Whaddaya wanna do?* = **What do you want to do?**",
      },
      {
        heading: "Disappearing t",
        text: "- In many accents, a **t** between words almost disappears: *wha' time is it?*, *ge' up*.\n- In American English, **t** between vowels often sounds like a soft **d**: *water* → *wader*, *better* → *bedder*, *a lot of* → *a lodda*.",
      },
      {
        heading: "How to listen",
        text: "- Don't try to catch every sound. Listen for the **stressed words**: *WHAT … WANT … DO?*\n- Use **context**: at a café, *Wudja like a coffee?* is an offer.\n- If you miss it: **Sorry, could you say that again?** (people slow down)\n- You **don't need to speak like this**. Clear, full forms are fine; understanding is the goal.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Trying to hear every single word separately\n- Panicking at one unfamiliar sound and losing the rest\n- Writing *gonna* or *wanna* in formal writing\n- Copying squashed forms before you can say the full forms clearly",
      },
    ],
    sheet: {
      definitions: [
        { term: "linking", meaning: "Words joining together in fast speech: *turn it off* → *tur-ni-toff*." },
        { term: "squashed form", meaning: "A shortened spoken form: *gonna* for *going to*." },
      ],
      points: ["Words join: tur-ni-toff, a-napple.", "didja, gonna, wanna, gotta, lemme, dunno, kinda.", "Listen for stressed words and context; ask again if needed."],
      mistakes: ["hearing every sound separately", "panicking at one sound", "gonna in formal writing"],
      tip: "Catch the stressed words; the rest follows.",
    },
    listen: {
      title: "Fast and clear",
      intro: "Play it, then press Slower. Each fast line is followed by the same thing said in full.",
      rate: 1.05,
      lines: [
        "Meera: Whaddaya wanna do tonight?",
        "Meera: What do you want to do tonight?",
        "Ravi: Dunno. I've gotta finish this report first.",
        "Ravi: I don't know. I've got to finish this report first.",
        "Meera: Didja eat yet? Lemme get you something.",
        "Meera: Did you eat yet? Let me get you something.",
      ],
    },
    choose: [
      { name: "whaddaya", question: "*Whaddaya wanna do?* means:", right: ["What do you want to do?", "Yes."], wrong: [["Where do you want to go?", "No."], ["What did you do?", "No."], ["Why do you want it?", "No."]] },
      { name: "gotta", question: "*I've gotta go* means:", right: ["I have to go.", "Yes."], wrong: [["I've got a goat.", "No!"], ["I want to go.", "That's wanna."], ["I'm going.", "Close, but it means must."]] },
      { name: "speak", question: "Do you need to say *gonna* and *wanna* yourself?", right: ["No: clear full forms are fine; the goal is to understand them.", "Yes."], wrong: [["Yes, always.", "Not needed."], ["Yes, in formal writing.", "Never in formal writing."], ["Only at job interviews.", "No."]] },
    ],
    fixes: [
      { name: "full", question: "Write it in full and type it: *Dunno. Gotta go.*", answers: ["I don't know. I've got to go.", "I don't know. I have to go.", "I don't know. I've got to go now."], why: "Full forms." },
    ],
    orders: [
      { name: "again", question: "Put the words in order.", answers: ["Sorry, could you say that again?"], why: "When you miss it." },
    ],
    teach: {
      prompt: "Teach it: why does fast English sound like one long word, and how do you follow it?",
      model: "In natural speech, words join together, like tur-ni-toff for turn it off, and common phrases get squashed: did you becomes didja, going to becomes gonna, want to becomes wanna, got to becomes gotta, don't know becomes dunno. The t often disappears or softens. To follow it, don't try to hear every sound: listen for the stressed words and use the context, and ask Sorry, could you say that again? if you miss it. You don't need to speak like this yourself.",
    },
    exam: {
      sort: { question: "Match the squashed form.", columns: ["going to", "want to", "got to"], rows: [["gonna", 0], ["wanna", 1], ["gotta", 2]], why: "Squashed forms." },
      tap: { question: "Tap the squashed form of *don't know*.", text: "Where's the meeting? — [Dunno]. Ask Priya.", why: "*I don't know.*" },
      fix: { question: "Type the full form of *lemme*.", answers: ["let me"], why: "*let me*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "linking-sounds.p-didja",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Didja eat?* means:",
      "options": [
        {
          "text": "Did you eat?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Did Ja eat?",
          "feedback": "No."
        },
        {
          "text": "Do you eat?",
          "feedback": "Past."
        },
        {
          "text": "Did they eat?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "linking-sounds.p-gonna",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*gonna* is:",
      "options": [
        {
          "text": "got to",
          "feedback": "*gotta*."
        },
        {
          "text": "want to",
          "feedback": "*wanna*."
        },
        {
          "text": "gone",
          "feedback": "No."
        },
        {
          "text": "going to",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "linking-sounds.p-dunno",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Dunno* means:",
      "options": [
        {
          "text": "Don't go.",
          "feedback": "No."
        },
        {
          "text": "Done now.",
          "feedback": "No."
        },
        {
          "text": "Do it now.",
          "feedback": "No."
        },
        {
          "text": "I don't know.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "linking-sounds.p-join",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Turn it off* in fast speech sounds like:",
      "options": [
        {
          "text": "turn-it-off, three clear words",
          "feedback": "Not in fast speech."
        },
        {
          "text": "turn off it",
          "feedback": "No."
        },
        {
          "text": "tur-ni-toff",
          "correct": true,
          "feedback": "Yes: linked."
        },
        {
          "text": "tunnel off",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "linking-sounds.p-listen",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How should you listen to fast speech?",
      "options": [
        {
          "text": "not at all",
          "feedback": "No."
        },
        {
          "text": "for the stressed words and the context",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only the first word",
          "feedback": "No."
        },
        {
          "text": "for every single sound",
          "feedback": "You'll fall behind."
        }
      ]
    },
    {
      "id": "linking-sounds.p-speak",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Should you write *gonna* in a formal email?",
      "options": [
        {
          "text": "Yes, always.",
          "feedback": "No."
        },
        {
          "text": "No: write *going to*.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only in reports.",
          "feedback": "No."
        },
        {
          "text": "Only to managers.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "linking-sounds.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the squashed form of *want to*.",
      "text": "I [wanna] go home.",
      "explanation": "*want to*.",
      "form": "tap"
    },
    {
      "id": "linking-sounds.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the squashed form of *let me*.",
      "text": "[Lemme] help you with that.",
      "explanation": "*let me*.",
      "form": "tap"
    },
    {
      "id": "linking-sounds.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the squashed form of *got to*.",
      "text": "Sorry, I've [gotta] go.",
      "explanation": "*got to*.",
      "form": "tap"
    },
    {
      "id": "linking-sounds.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the squashed form of *what do you*.",
      "text": "[Whaddaya] want for lunch?",
      "explanation": "*What do you*.",
      "form": "tap"
    },
    {
      "id": "linking-sounds.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the squashed form of *kind of*.",
      "text": "It's [kinda] cold today.",
      "explanation": "*kind of*.",
      "form": "tap"
    },
    {
      "id": "linking-sounds.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the form that doesn't belong in formal writing.",
      "text": "Dear Sir, I am [gonna] send the report tomorrow.",
      "explanation": "*going to*.",
      "form": "tap"
    },
    {
      "id": "linking-sounds.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Match the full form.",
      "columns": [
        "going to",
        "want to",
        "don't know"
      ],
      "rows": [
        {
          "label": "gonna",
          "answer": [
            0
          ]
        },
        {
          "label": "wanna",
          "answer": [
            1
          ]
        },
        {
          "label": "dunno",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Squashed forms.",
      "form": "table"
    },
    {
      "id": "linking-sounds.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Match the full form.",
      "columns": [
        "did you",
        "let me",
        "got to"
      ],
      "rows": [
        {
          "label": "didja",
          "answer": [
            0
          ]
        },
        {
          "label": "lemme",
          "answer": [
            1
          ]
        },
        {
          "label": "gotta",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Squashed forms.",
      "form": "table"
    },
    {
      "id": "linking-sounds.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Fine to hear and understand, or fine in formal writing?",
      "columns": [
        "understand only",
        "fine in formal writing"
      ],
      "rows": [
        {
          "label": "gonna",
          "answer": [
            0
          ]
        },
        {
          "label": "going to",
          "answer": [
            1
          ]
        },
        {
          "label": "dunno",
          "answer": [
            0
          ]
        },
        {
          "label": "I don't know",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Understand, don't copy.",
      "form": "table"
    },
    {
      "id": "linking-sounds.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the full form of *lemme*.",
      "fields": [
        {
          "answers": [
            "let me"
          ],
          "format": "text"
        }
      ],
      "explanation": "*let me*.",
      "form": "fix"
    },
    {
      "id": "linking-sounds.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What do you want to do tonight?"
      ],
      "explanation": "Full form.",
      "form": "fix"
    },
    {
      "id": "linking-sounds.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write it in full and type it: *Dunno. Gotta go.*",
      "fields": [
        {
          "answers": [
            "I don't know. I've got to go.",
            "I don't know. I have to go.",
            "I don't know. I've got to go now."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full forms.",
      "form": "fix"
    },
    {
      "id": "linking-sounds.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write it in full and type it: *Whaddaya wanna do?*",
      "fields": [
        {
          "answers": [
            "What do you want to do?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full form.",
      "form": "fix"
    },
    {
      "id": "linking-sounds.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Sorry, could you say that again?"
      ],
      "explanation": "When you miss it.",
      "form": "fix"
    },
    {
      "id": "linking-sounds.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write it in full and type it: *Didja see it?*",
      "fields": [
        {
          "answers": [
            "Did you see it?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full form.",
      "form": "fix"
    },
    {
      "id": "linking-sounds.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the full forms of gonna and wanna. [2]",
      "modelAnswer": "gonna means going to.\nwanna means want to.",
      "form": "short"
    },
    {
      "id": "linking-sounds.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why does fast English sound like one long word? [2]",
      "modelAnswer": "Words join together, like tur-ni-toff for turn it off.\nCommon phrases get squashed, like didja and dunno.",
      "form": "short"
    },
    {
      "id": "linking-sounds.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How can you follow fast speech? [3]",
      "modelAnswer": "Listen for the stressed words, not every sound.\nUse the context to guess the meaning.\nAsk Sorry, could you say that again? if you miss it.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
