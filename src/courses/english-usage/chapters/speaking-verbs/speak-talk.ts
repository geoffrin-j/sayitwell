import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Speak / talk.

export const speakTalk: Topic = {
  id: "speak-talk",
  ...usageLesson("speak-talk", {
    title: "Speak or talk?",
    summary: "Choosing between speak (more formal, one-way, and for languages) and talk (everyday, two-way conversation), with the fixed phrases each one goes with: speak French, speak up, talk nonsense, small talk.",
    notes: [
      {
        heading: "Speak",
        text: "- More **formal**, or **one-way** (one person to an audience): The head will **speak** at assembly. ✓\n- **Languages**: She **speaks** Arabic and French. ✓ (✗ *talks French*)\n- Polite requests on the phone: Could I **speak to** Mr Lee, please? ✓\n- Fixed phrases: **speak up** (louder), **speak your mind**, **so to speak**.",
      },
      {
        heading: "Talk",
        text: "- **Everyday conversation**, usually **two-way**: We **talked** for hours. ✓\n- **talk to / with** someone **about** something: I **talked to** my mum **about** it. ✓\n- Fixed phrases: **talk sense / nonsense**, **small talk**, **talk someone into** something.\n- As a noun: **give a talk** (a short speech).",
      },
      {
        heading: "Both are fine",
        tone: "example",
        text: "Often either works: *Can I **speak** to you? / Can I **talk** to you?* ✓ *Speak* sounds more serious or formal; *talk* sounds friendlier.\nBut only one works with **languages** (*speak*) and with **sense / nonsense / small talk** (*talk*).",
      },
      { heading: "Memory trick", tone: "tip", text: "- **Talk** is a two-way **chat**; **speak** can be one-way, like a **speech**.\n- Languages are always **spoken**." },
      { heading: "Common mistakes", tone: "mistake", text: "- *Can you talk Spanish?* → **speak**\n- *He spoke nonsense* → **talked nonsense**\n- *Can you talk up?* → **speak up**\n- *small speak* → **small talk**" },
    ],
    sheet: {
      definitions: [
        { term: "speak", meaning: "More formal or one-way; languages; speak up, speak to (on the phone)." },
        { term: "talk", meaning: "Everyday two-way conversation; talk to/with/about; talk nonsense, small talk." },
      ],
      points: ["Languages: speak.", "sense / nonsense / small talk: talk.", "Often both work: speak sounds more formal."],
      mistakes: ["talk Spanish", "speak nonsense", "talk up", "small speak"],
      tip: "A language? Always *speak*.",
    },
    choose: [
      { name: "lang", question: "How many languages do you ___?", right: ["speak", "Yes. Languages are spoken."], wrong: [["talk", "We don't *talk* a language."], ["say", "We don't *say* a language."], ["tell", "Doesn't fit."]] },
      { name: "nonsense", question: "Don't listen to him: he's ___ nonsense.", right: ["talking", "Yes. *talk nonsense*."], wrong: [["speaking", "The phrase is *talk nonsense*."], ["saying", "Doesn't fit the phrase."], ["telling", "Doesn't fit."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **speak / talk** mistake. There are 4.",
      segments: [
        err(1, "My new classmate can talk three languages.", "Mistake: languages are **spoken**: *can speak three languages*.", true),
        ok("We talked about our favourite films at lunch.", "Correct: *talk about*, a conversation."),
        err(2, "In the classroom she spoke very quietly, so the teacher said, \"Can you talk up?\"", "Mistake: louder is **speak up**."),
        ok("She'll speak at the school concert next week.", "Correct: one-way, to an audience.", true),
        err(3, "Her brother just spoke nonsense the whole time.", "Mistake: the phrase is **talked nonsense**."),
        err(4, "I'm not good at small speak with new people.", "Mistake: the phrase is **small talk**."),
      ],
      ideas: ["talk three languages → speak", "talk up → speak up", "spoke nonsense → talked nonsense", "small speak → small talk"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Does your father talk Hindi?*", answers: ["Does your father speak Hindi?"], why: "Languages: *speak*." },
      { name: "fix2", question: "Correct the sentence and type it: *We spoke small talk while we waited.*", answers: ["We made small talk while we waited.", "We had some small talk while we waited.", "We made some small talk while we waited."], why: "The phrase is *make small talk*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between speak and talk?",
      model: "Use speak for more formal or one-way speaking, like a speech, for languages, and in phrases like speak up. Use talk for everyday two-way conversation, as in 'talk to my friend about it', and in phrases like talk nonsense and small talk. Often either works, but speak sounds more formal; a language is always spoken.",
    },
    exam: {
      sort: { question: "speak or talk?", columns: ["speak", "talk"], rows: [["___ Portuguese", 0], ["___ sense", 1], ["___ up, please!", 0], ["have a ___ with a friend", 1]], why: "Languages and *speak up*; *talk sense*, *a talk*." },
      tap: { question: "Tap the wrong word.", text: "Can you [talk] Japanese?", why: "*speak Japanese*." },
      fix: { question: "Correct the sentence and type it: *Stop speaking nonsense!*", answers: ["Stop talking nonsense!"], why: "*talk nonsense*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "speak-talk.p-lang",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "My grandmother ___ four languages.",
      "options": [
        {
          "text": "speaks",
          "correct": true,
          "feedback": "Yes. Languages are spoken."
        },
        {
          "text": "says",
          "feedback": "No."
        },
        {
          "text": "tells",
          "feedback": "No."
        },
        {
          "text": "talks",
          "feedback": "We don't *talk* a language."
        }
      ]
    },
    {
      "id": "speak-talk.p-chat",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "We ___ on the phone for an hour last night.",
      "options": [
        {
          "text": "told",
          "feedback": "Needs a person and a message."
        },
        {
          "text": "spoke up",
          "feedback": "Means *louder*."
        },
        {
          "text": "said",
          "feedback": "Doesn't fit."
        },
        {
          "text": "talked",
          "correct": true,
          "feedback": "Yes. A two-way chat."
        }
      ]
    },
    {
      "id": "speak-talk.p-up",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I can't hear you. Could you ___?",
      "options": [
        {
          "text": "talk up",
          "feedback": "The phrase is *speak up*."
        },
        {
          "text": "speak up",
          "correct": true,
          "feedback": "Yes. Louder."
        },
        {
          "text": "tell up",
          "feedback": "Not a phrase."
        },
        {
          "text": "say up",
          "feedback": "Not a phrase."
        }
      ]
    },
    {
      "id": "speak-talk.p-sense",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "At last, someone is ___ sense!",
      "options": [
        {
          "text": "talking",
          "correct": true,
          "feedback": "Yes. *talk sense*."
        },
        {
          "text": "saying",
          "feedback": "Doesn't fit."
        },
        {
          "text": "telling",
          "feedback": "Doesn't fit."
        },
        {
          "text": "speaking",
          "feedback": "The phrase is *talk sense*."
        }
      ]
    },
    {
      "id": "speak-talk.p-formal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sounds most formal?",
      "options": [
        {
          "text": "Can I talk to the principal?",
          "feedback": "Fine, but more casual."
        },
        {
          "text": "May I speak to the principal?",
          "correct": true,
          "feedback": "Yes. *speak to* is more formal."
        },
        {
          "text": "Can I tell the principal?",
          "feedback": "Changes the meaning."
        },
        {
          "text": "Can I talk the principal?",
          "feedback": "Missing *to*."
        }
      ]
    },
    {
      "id": "speak-talk.p-small",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We talked small about the weather.",
          "feedback": "Not a phrase."
        },
        {
          "text": "We spoke small talk about the weather.",
          "feedback": "*make small talk*."
        },
        {
          "text": "We made small talk about the weather.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "We made small speak about the weather.",
          "feedback": "*small talk*."
        }
      ]
    },
    {
      "id": "speak-talk.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Can you [talk] Chinese?",
      "explanation": "*speak Chinese*.",
      "form": "tap"
    },
    {
      "id": "speak-talk.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Please [talk] up; the room is noisy.",
      "explanation": "*speak up*.",
      "form": "tap"
    },
    {
      "id": "speak-talk.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "He was [speaking] nonsense all evening.",
      "explanation": "*talking nonsense*.",
      "form": "tap"
    },
    {
      "id": "speak-talk.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Don't worry about small [speak] at parties.",
      "explanation": "*small talk*.",
      "form": "tap"
    },
    {
      "id": "speak-talk.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "She [talks] German and [speaks] sense.",
      "explanation": "*speaks German*; *talks sense*.",
      "form": "tap"
    },
    {
      "id": "speak-talk.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Could I [talk] French with you to practise?",
      "explanation": "Languages: *speak French*.",
      "form": "tap"
    },
    {
      "id": "speak-talk.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "speak or talk?",
      "columns": [
        "speak",
        "talk"
      ],
      "rows": [
        {
          "label": "___ English",
          "answer": [
            0
          ]
        },
        {
          "label": "___ nonsense",
          "answer": [
            1
          ]
        },
        {
          "label": "___ up",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Languages and *speak up*; *talk nonsense*.",
      "form": "table"
    },
    {
      "id": "speak-talk.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "speak or talk?",
      "columns": [
        "speak",
        "talk"
      ],
      "rows": [
        {
          "label": "small ___",
          "answer": [
            1
          ]
        },
        {
          "label": "___ your mind",
          "answer": [
            0
          ]
        },
        {
          "label": "give a ___",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Fixed phrases.",
      "form": "table"
    },
    {
      "id": "speak-talk.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "He spoke at the conference.",
          "answer": [
            0
          ]
        },
        {
          "label": "They talk Swahili at home.",
          "answer": [
            1
          ]
        },
        {
          "label": "We talked about it for hours.",
          "answer": [
            0
          ]
        },
        {
          "label": "Speak sense, please!",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Languages: speak; sense: talk.",
      "form": "table"
    },
    {
      "id": "speak-talk.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Do you talk Italian?*",
      "fields": [
        {
          "answers": [
            "Do you speak Italian?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*speak*.",
      "form": "fix"
    },
    {
      "id": "speak-talk.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Talk up, I can't hear you.*",
      "fields": [
        {
          "answers": [
            "Speak up, I can't hear you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*speak up*.",
      "form": "fix"
    },
    {
      "id": "speak-talk.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *You're speaking nonsense.*",
      "fields": [
        {
          "answers": [
            "You're talking nonsense."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*talk nonsense*.",
      "form": "fix"
    },
    {
      "id": "speak-talk.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She talks French fluently.*",
      "fields": [
        {
          "answers": [
            "She speaks French fluently."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*speaks French*.",
      "form": "fix"
    },
    {
      "id": "speak-talk.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I find small speak difficult.*",
      "fields": [
        {
          "answers": [
            "I find small talk difficult."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*small talk*.",
      "form": "fix"
    },
    {
      "id": "speak-talk.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *He talks Arabic and speaks sense.*",
      "fields": [
        {
          "answers": [
            "He speaks Arabic and talks sense."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Swap them.",
      "form": "fix"
    },
    {
      "id": "speak-talk.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When must you use *speak* rather than *talk*? Give two examples. [2]",
      "modelAnswer": "With languages, e.g. She speaks French.\nIn phrases like speak up, e.g. Please speak up.",
      "form": "short"
    },
    {
      "id": "speak-talk.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference in feeling between *Can I speak to you?* and *Can I talk to you?* [2]",
      "modelAnswer": "Can I speak to you? sounds more formal or serious.\nCan I talk to you? sounds friendlier and more casual.",
      "form": "short"
    },
    {
      "id": "speak-talk.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three fixed phrases with *talk* and use one in a sentence. [3]",
      "modelAnswer": "Talk sense, talk nonsense, small talk (or talk someone into something).\nThese phrases always use talk, not speak.\nA sentence such as: Stop talking nonsense.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
