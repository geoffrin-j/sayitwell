import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 29 (Casual: messages and social media). Tone online: full stops, ok, K, emoji, capitals.

export const onlineTone: Topic = {
  id: "online-tone",
  ...usageLesson("online-tone", {
    title: "Tone online: why “K.” sounds cold",
    summary: "How small things change the tone of a message, because the reader can't see your face or hear your voice: very short replies (K., Fine., Ok.) can sound cold or annoyed; a friendly word or an exclamation mark warms them up (Okay, sounds good!); ALL CAPITALS feels like shouting; emoji can soften or confuse (a smiley helps, but some have other meanings); many ??? or !!! seem angry or panicked; sarcasm rarely works in text; and when to call instead of typing during a disagreement.",
    workshop: "Sort warm replies from cold ones, then rewrite a message so it can't be misread.",
    notes: [
      {
        heading: "Short can sound cold",
        text: "In person, *okay* with a smile is friendly. In text, **K.** or **Fine.** can look annoyed. Add a little warmth:\n- *K.* → **Okay, sounds good!**\n- *Fine.* → **Fine by me, thanks!**\n- *Noted.* (to a friend) → **Got it, thanks!**",
      },
      {
        heading: "Capitals, ??? and !!!",
        text: "- **ALL CAPITALS** = shouting: *WHERE ARE YOU* reads as angry.\n- *Where are you???* can seem panicked or angry → **Where are you? I'm at the gate.**\n- One ! is friendly; **!!!** is a lot.",
      },
      {
        heading: "Emoji",
        text: "- A smiley or a thumbs-up can soften a message: *Running a bit late, sorry* plus a smiley.\n- But some emoji mean different things to different people, and a thumbs-up alone can feel dismissive to some.\n- With managers, clients or people you don't know well, use **few or none**.\n- An emoji doesn't fix a rude message.",
      },
      {
        heading: "Sarcasm and disagreements",
        text: "- **Sarcasm** (*Oh great, thanks a lot*) often reads as real anger in text. Say what you mean.\n- If a chat is turning into a disagreement, **stop typing and call**: *Can I call you? It's easier to explain.*\n- Read a sensitive message **once more before sending**: could it be read the wrong way?",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *K.* to a friend's long message → **Okay, sounds great!**\n- *WHY DIDN'T YOU TELL ME* → **I wish you'd told me earlier.**\n- *Ok???* → **Is that okay?**\n- Sarcasm in text → say it plainly\n- Typing ten angry messages → **call instead**",
      },
    ],
    sheet: {
      definitions: [{ term: "tone", meaning: "How a message sounds: warm, cold, angry, friendly." }],
      points: ["Very short replies can sound cold: add a warm word.", "No ALL CAPS, ??? or !!!", "Say what you mean; call when it gets tense."],
      mistakes: ["K.", "ALL CAPS", "sarcasm in text"],
      tip: "Read it once as the other person before you send.",
    },
    choose: [
      { name: "k", question: "Your friend sends a long message about plans for Saturday. Warmest reply?", right: ["Sounds great, I'll be there!", "Yes."], wrong: [["K.", "Can sound cold."], ["Fine.", "Can sound annoyed."], ["Noted.", "Too formal for a friend."]] },
      { name: "caps", question: "How does *WHERE ARE YOU* usually read?", right: ["as shouting or angry", "Yes."], wrong: [["as calm", "Capitals read as shouting."], ["as polite", "No."], ["as a joke", "Rarely."]] },
      { name: "call", question: "A chat with your brother is turning into an argument. Best move?", right: ["Can I call you? It's easier to explain.", "Yes."], wrong: [["send ten long messages", "Makes it worse."], ["reply only in capitals", "Shouting."], ["sarcasm: *Oh great, thanks a lot.*", "Reads as anger."]] },
    ],
    write: {
      task: "Your friend **Neha** cancelled your plan **for the third time**, and you're upset. Your first draft was: *FINE. THANKS A LOT. K.* Rewrite it (30–60 words) so it's honest about how you feel but calm and clear, and suggest another day or a call.",
      target: [30, 60],
      frame: [
        { label: "Calm opening", hint: "*No problem, but…*" },
        { label: "How you feel, honestly", hint: "*I was really looking forward to it.*" },
        { label: "A way forward", hint: "*Can we fix a day that works for you? / Can I call you later?*" },
      ],
      parts: [
        { label: "No capitals", pattern: /^(?![\s\S]*\b[A-Z]{4,}\b)/, missing: "No words in ALL CAPITALS: they read as shouting." },
        { label: "Your feeling", pattern: /\b(?:disappointed|looking forward|a bit sad|upset|miss)\b/i, missing: "Say honestly how you feel: *I was really looking forward to it.*" },
        { label: "A way forward", pattern: /\b(?:can we|could we|shall we|can I call|let's)\b/i, missing: "Suggest a way forward: *Can we fix another day?*" },
      ],
      checklist: ["No capitals, no !!!, no sarcasm.", "I said honestly how I feel.", "I suggested another day or a call.", "Warm, not cold."],
      model: ["Okay, no problem. I'll admit I'm a bit disappointed, because I was really looking forward to seeing you. Is everything all right? Can we fix a day that definitely works for you, or shall I call you this evening?"],
    },
    teach: {
      prompt: "Teach it: how can small things change the tone of a message?",
      model: "The reader can't see your face, so very short replies like K. or Fine. can sound cold or annoyed: add a warm word, like Okay, sounds good! ALL CAPITALS reads as shouting, and lots of question marks or exclamation marks seem angry or panicked. Emoji can soften a message but can also confuse, and they don't fix a rude one. Sarcasm usually reads as real anger in text, so say what you mean, and call instead of typing when a chat turns into a disagreement.",
    },
    exam: {
      sort: { question: "Warm or cold?", columns: ["warm", "cold"], rows: [["Okay, sounds good!", 0], ["K.", 1], ["Got it, thanks!", 0], ["Fine.", 1]], why: "Short can sound cold." },
      tap: { question: "Tap the part that reads as shouting.", text: "Hi Ravi, [WHY DIDN'T YOU CALL ME] yesterday?", why: "*I wish you'd called me yesterday.*" },
      fix: { question: "Make it calm and type it: *Ok???* (start *Is that*)", answers: ["Is that okay?", "Is that ok?", "Is that all right?"], why: "One question mark, full words." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "online-tone.p-k",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why can *K.* sound cold?",
      "options": [
        {
          "text": "It's too long.",
          "feedback": "No."
        },
        {
          "text": "It's too formal.",
          "feedback": "No."
        },
        {
          "text": "It's spelt wrong.",
          "feedback": "No."
        },
        {
          "text": "It's very short, and the reader can't see your smile.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "online-tone.p-caps",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*WHERE ARE YOU* usually reads as:",
      "options": [
        {
          "text": "polite",
          "feedback": "No."
        },
        {
          "text": "a joke",
          "feedback": "Rarely."
        },
        {
          "text": "calm",
          "feedback": "No."
        },
        {
          "text": "shouting or angry",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "online-tone.p-warm",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Warmest reply to a friend's plan?",
      "options": [
        {
          "text": "K.",
          "feedback": "Cold."
        },
        {
          "text": "Sounds great, I'll be there!",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Fine.",
          "feedback": "Can sound annoyed."
        },
        {
          "text": "Noted.",
          "feedback": "Too formal."
        }
      ]
    },
    {
      "id": "online-tone.p-sarcasm",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why avoid sarcasm in text?",
      "options": [
        {
          "text": "It's always funny.",
          "feedback": "Not in text."
        },
        {
          "text": "It's too formal.",
          "feedback": "No."
        },
        {
          "text": "It's illegal.",
          "feedback": "No."
        },
        {
          "text": "It often reads as real anger.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "online-tone.p-emoji",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Emoji with a manager or client:",
      "options": [
        {
          "text": "few or none",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only angry ones",
          "feedback": "No."
        },
        {
          "text": "as many as possible",
          "feedback": "Too casual."
        },
        {
          "text": "instead of words",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "online-tone.p-call",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A chat is turning into an argument. Best move?",
      "options": [
        {
          "text": "use capitals",
          "feedback": "Shouting."
        },
        {
          "text": "reply with sarcasm",
          "feedback": "Worse."
        },
        {
          "text": "Can I call you? It's easier to explain.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "send ten long messages",
          "feedback": "Worse."
        }
      ]
    },
    {
      "id": "online-tone.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the cold reply.",
      "text": "Ravi: *Shall we meet at 6?* You: [K.]",
      "explanation": "*Okay, see you at 6!*",
      "form": "tap"
    },
    {
      "id": "online-tone.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the shouting.",
      "text": "[WHY DIDN'T YOU TELL ME] about the change?",
      "explanation": "*I wish you'd told me.*",
      "form": "tap"
    },
    {
      "id": "online-tone.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the sarcasm.",
      "text": "You forgot again? [Oh great, thanks a lot.]",
      "explanation": "Say what you mean.",
      "form": "tap"
    },
    {
      "id": "online-tone.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the part that seems panicked.",
      "text": "Where are you[???]",
      "explanation": "One question mark.",
      "form": "tap"
    },
    {
      "id": "online-tone.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the calm way forward.",
      "text": "I'm a bit upset. [Can I call you this evening?]",
      "explanation": "Call instead.",
      "form": "tap"
    },
    {
      "id": "online-tone.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the honest feeling.",
      "text": "No problem, but [I was really looking forward to it].",
      "explanation": "Honest and calm.",
      "form": "tap"
    },
    {
      "id": "online-tone.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Warm or cold?",
      "columns": [
        "warm",
        "cold"
      ],
      "rows": [
        {
          "label": "Okay, sounds good!",
          "answer": [
            0
          ]
        },
        {
          "label": "K.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thanks so much!",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Tone.",
      "form": "table"
    },
    {
      "id": "online-tone.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Calm or angry-sounding?",
      "columns": [
        "calm",
        "angry-sounding"
      ],
      "rows": [
        {
          "label": "Is that okay?",
          "answer": [
            0
          ]
        },
        {
          "label": "Ok???",
          "answer": [
            1
          ]
        },
        {
          "label": "I wish you'd told me.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Tone.",
      "form": "table"
    },
    {
      "id": "online-tone.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good tone habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "reading it once more before sending",
          "answer": [
            0
          ]
        },
        {
          "label": "sarcasm in text",
          "answer": [
            1
          ]
        },
        {
          "label": "calling when it gets tense",
          "answer": [
            0
          ]
        },
        {
          "label": "ALL CAPITALS",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "online-tone.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it warm and type it: *K.* (start *Okay*)",
      "fields": [
        {
          "answers": [
            "Okay, sounds good!",
            "Okay, thanks!",
            "Okay, see you then!",
            "Okay, great!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Warmer.",
      "form": "fix"
    },
    {
      "id": "online-tone.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Okay, sounds good!"
      ],
      "explanation": "Warm.",
      "form": "fix"
    },
    {
      "id": "online-tone.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it calm and type it: *Ok???* (start *Is that*)",
      "fields": [
        {
          "answers": [
            "Is that okay?",
            "Is that ok?",
            "Is that all right?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One question mark.",
      "form": "fix"
    },
    {
      "id": "online-tone.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it calm and type it: *WHY DIDN'T YOU TELL ME* (start *I wish*)",
      "fields": [
        {
          "answers": [
            "I wish you'd told me.",
            "I wish you had told me.",
            "I wish you'd told me earlier.",
            "I wish you had told me earlier."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Calm.",
      "form": "fix"
    },
    {
      "id": "online-tone.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Can I call you? It's easier to explain."
      ],
      "explanation": "Call instead.",
      "form": "fix"
    },
    {
      "id": "online-tone.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Say it plainly and type it: *Oh great, thanks a lot.* (you're upset she forgot; start *I'm a bit*)",
      "fields": [
        {
          "answers": [
            "I'm a bit upset that you forgot.",
            "I'm a bit disappointed that you forgot.",
            "I'm a bit upset you forgot.",
            "I'm a bit hurt that you forgot."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain and honest.",
      "form": "fix"
    },
    {
      "id": "online-tone.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why can very short replies sound cold in text? [2]",
      "modelAnswer": "The reader can't see your face or hear your voice.\nSo K. or Fine. can look annoyed: add a warm word.",
      "form": "short"
    },
    {
      "id": "online-tone.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do ALL CAPITALS and ??? suggest in a message? [2]",
      "modelAnswer": "Capitals read as shouting.\nMany question marks seem angry or panicked.",
      "form": "short"
    },
    {
      "id": "online-tone.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What should you do when a chat turns into a disagreement? [3]",
      "modelAnswer": "Stop typing long messages.\nDon't use sarcasm or capitals.\nCall instead: Can I call you? It's easier to explain.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
