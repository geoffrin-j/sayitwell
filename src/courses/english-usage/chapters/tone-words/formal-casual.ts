import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 20 (Vocabulary and tone). Formal, neutral and casual versions of the same message.

export const formalCasual: Topic = {
  id: "formal-casual",
  ...usageLesson("formal-casual", {
    title: "Formal or casual? Saying the same thing three ways",
    summary: "Choosing the right tone for who you're writing to: casual for friends (Hi! Can't make it, sorry), neutral for colleagues (Hi Ravi, I won't be able to join), formal for clients and officials (Dear Ms Rao, I'm afraid I will not be able to attend); avoiding text-speak (u, pls, thx) at work, too-formal phrases (I humbly request), and mixed tone (Hey Sir).",
    notes: [
      {
        heading: "Three tones",
        text: "|Casual (friends, family)|Neutral (colleagues)|Formal (clients, officials)\n|Hi! / Hey!|Hi Ravi,|Dear Ms Rao,\n|Can't make it, sorry!|Sorry, I won't be able to join.|I'm afraid I will not be able to attend.\n|Thanks!|Thanks for your help.|Thank you for your assistance.\n|Let me know.|Let me know what you think.|I would be grateful for your feedback.\n|See you!|Speak soon,|Kind regards,",
      },
      {
        heading: "What makes writing more formal",
        text: "- Full forms: **I will not** (formal) vs **I won't** (neutral, casual)\n- Longer, polite openings: **Could you…? / Would you mind…? / I would be grateful if…**\n- Fewer exclamation marks and no emojis\n- Titles and surnames: **Dear Mr Iyer** rather than **Hi Suresh**\nMost workplace emails are **neutral**: friendly, clear, not stiff.",
      },
      {
        heading: "Too casual for work",
        tone: "mistake",
        text: "Text-speak looks careless in a work message:\n- *u, ur, pls, thx, k, msg, asap!!!*\nWrite: **you, your, please, thanks, OK, message, as soon as possible**.",
      },
      {
        heading: "Too formal, or mixed",
        tone: "tip",
        text: "Old-fashioned phrases sound stiff, even to Indian readers:\n- *I humbly request you to kindly…* → **Could you please…?**\n- *Respected Sir* → **Dear Mr Kumar** / **Dear Sir**\nDon't mix tones in one line: *Hey Sir, kindly revert asap* ✗ → **Hi Mr Kumar, could you reply by Friday?** ✓",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- To a client: *Hey! Pls send the docs asap* → **Dear Ms Shah, could you send the documents by Friday?**\n- To a friend: *I am in receipt of your message* → **Got your message!**\n- *Thanking you in anticipation* → **Thanks in advance** / **Thank you**",
      },
    ],
    sheet: {
      definitions: [
        { term: "Formal", meaning: "For clients, officials, first contact: Dear Ms Rao, I will not be able to attend." },
        { term: "Neutral", meaning: "Most work messages: Hi Ravi, I won't be able to join." },
        { term: "Casual", meaning: "Friends and family: Can't make it, sorry!" },
      ],
      points: ["Match the tone to the reader.", "Most work emails: neutral.", "No text-speak at work; no stiff old phrases either."],
      mistakes: ["pls / thx / u at work", "I humbly request", "Hey Sir"],
      tip: "Ask: would I say this to their face, in that setting?",
    },
    choose: [
      { name: "client", question: "First email to a new client, Ms Anita Rao. Best opening?", right: ["Dear Ms Rao,", "Yes: formal and correct."], wrong: [["Hey Anita!", "Too casual for a first contact."], ["Respected Madam Anita,", "Old-fashioned and mixed."], ["Hi dear,", "Too familiar."]] },
      { name: "colleague", question: "To a colleague: you can't join today's call. Best line?", right: ["Sorry, I won't be able to join today's call.", "Yes: neutral and clear."], wrong: [["cant come 2day sry", "Text-speak."], ["I humbly regret my inability to attend.", "Far too formal."], ["Not coming.", "Too blunt."]] },
      { name: "mixed", question: "Which message has a consistent tone?", right: ["Hi Mr Kumar, could you reply by Friday? Thanks.", "Yes: neutral throughout."], wrong: [["Hey Sir, kindly revert asap.", "Mixes casual (Hey, asap) and stiff (kindly revert)."], ["Yo Mr Kumar, pls reply.", "Too casual."], ["Respected Sir, u can reply by Friday.", "Mixes stiff and text-speak."]] },
    ],
    message: {
      prompt: "An email to a client. Tap every sentence whose **tone is wrong for a client**. There are 4.",
      segments: [
        ok("Dear Mr Fernandes,", "Correct: formal greeting.", true),
        ok("Thank you for meeting us yesterday.", "Correct."),
        err(1, "The proposal is attached, pls check it.", "Too casual: **please have a look**."),
        err(2, "Lemme know if u have any questions!!", "Too casual: **Please let me know if you have any questions.**"),
        err(3, "I humbly request you to kindly revert at the earliest.", "Too stiff: **Could you reply by Friday?**", true),
        ok("We look forward to working with you.", "Correct."),
        err(4, "Cheers, bye!", "Too casual: **Kind regards,**", true),
      ],
      ideas: ["pls → please", "Lemme / u / !! → Please let me know", "humbly… kindly revert → Could you reply by…?", "Cheers, bye → Kind regards"],
    },
    fixes: [
      { name: "fix1", question: "Make it suitable for a colleague and type it: *pls send the file asap*", answers: ["Please send the file as soon as possible.", "Could you send the file as soon as possible?", "Could you please send the file as soon as possible?", "Please send the file as soon as you can."], why: "Full words, a capital and a full stop." },
      { name: "fix2", question: "Make it less stiff and type it: *I humbly request you to kindly approve my leave.*", answers: ["Could you please approve my leave?", "Could you approve my leave, please?", "Please could you approve my leave?", "Please approve my leave."], why: "A simple polite request." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between casual, neutral and formal English?",
      model: "Think about who will read it. Casual English is for friends and family: short, contractions, exclamation marks, like 'Can't make it, sorry!'. Neutral English is for most work messages: friendly and clear, like 'Hi Ravi, I won't be able to join today'. Formal English is for clients, officials and first contact: full forms and polite phrases, like 'Dear Ms Rao, I'm afraid I will not be able to attend'. At work avoid text-speak like pls and u, avoid stiff phrases like 'I humbly request', and don't mix tones, like 'Hey Sir'.",
    },
    exam: {
      sort: { question: "Casual, neutral or formal?", columns: ["casual", "neutral", "formal"], rows: [["Thanks!", 0], ["Thanks for your help.", 1], ["Thank you for your assistance.", 2], ["I would be grateful if you could reply.", 2]], why: "Longer, fuller phrases are more formal." },
      tap: { question: "Tap the word that is too casual for a work email.", text: "Hi Meera, [thx] for the update.", why: "*thanks*." },
      fix: { question: "Make it neutral for a colleague and type it: *Hey, u coming 2 the meeting?*", answers: ["Hi, are you coming to the meeting?", "Are you coming to the meeting?", "Hi, will you be at the meeting?"], why: "Full words; a proper question." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "formal-casual.p-client",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "First email to a new client, Mr Iyer. Best opening:",
      "options": [
        {
          "text": "Hi dear,",
          "feedback": "Too familiar."
        },
        {
          "text": "Hey Iyer!",
          "feedback": "Too casual."
        },
        {
          "text": "Respected Sir Iyer,",
          "feedback": "Old-fashioned and mixed."
        },
        {
          "text": "Dear Mr Iyer,",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "formal-casual.p-thanks",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Most neutral way to thank a colleague:",
      "options": [
        {
          "text": "Thanks for your help.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "thx!!",
          "feedback": "Text-speak."
        },
        {
          "text": "I humbly thank you for your kind assistance.",
          "feedback": "Too stiff."
        },
        {
          "text": "Thanking you in anticipation.",
          "feedback": "Old-fashioned."
        }
      ]
    },
    {
      "id": "formal-casual.p-text",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is fine in a work email?",
      "options": [
        {
          "text": "Please send it by Friday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "pls send it by fri",
          "feedback": "Text-speak."
        },
        {
          "text": "u can send it by Fri",
          "feedback": "Text-speak."
        },
        {
          "text": "send it k",
          "feedback": "Too casual."
        }
      ]
    },
    {
      "id": "formal-casual.p-friend",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "To a close friend, which fits best?",
      "options": [
        {
          "text": "Can't make it tonight, sorry!",
          "correct": true,
          "feedback": "Yes: casual for a friend."
        },
        {
          "text": "Kindly note my absence.",
          "feedback": "Too formal."
        },
        {
          "text": "Please be informed I will not come.",
          "feedback": "Too formal."
        },
        {
          "text": "I regret to inform you that I am unable to attend.",
          "feedback": "Too formal for a friend."
        }
      ]
    },
    {
      "id": "formal-casual.p-mixed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which has a consistent tone?",
      "options": [
        {
          "text": "Hi Mr Rao, could you reply by Friday? Thanks.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Hey Sir, kindly revert asap.",
          "feedback": "Mixed casual and stiff."
        },
        {
          "text": "Yo Mr Rao, pls reply.",
          "feedback": "Too casual."
        },
        {
          "text": "Respected Sir, u can reply by Fri.",
          "feedback": "Mixed."
        }
      ]
    },
    {
      "id": "formal-casual.p-close",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best close for a formal email:",
      "options": [
        {
          "text": "Cheers, bye!",
          "feedback": "Too casual."
        },
        {
          "text": "Kind regards,",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Thx,",
          "feedback": "Text-speak."
        },
        {
          "text": "Yours obediently,",
          "feedback": "Old-fashioned."
        }
      ]
    },
    {
      "id": "formal-casual.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word too casual for work.",
      "text": "Hi Meera, [thx] for the update.",
      "explanation": "*thanks*.",
      "form": "tap"
    },
    {
      "id": "formal-casual.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word too casual for work.",
      "text": "Can [u] check the figures?",
      "explanation": "*you*.",
      "form": "tap"
    },
    {
      "id": "formal-casual.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase that is too stiff.",
      "text": "[I humbly request you to] share the report.",
      "explanation": "*Could you* share the report?",
      "form": "tap"
    },
    {
      "id": "formal-casual.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the greeting that mixes tones.",
      "text": "[Hey Sir], the files are attached.",
      "explanation": "*Dear Mr Kumar* / *Hi Mr Kumar*.",
      "form": "tap"
    },
    {
      "id": "formal-casual.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the old-fashioned phrase.",
      "text": "Please send the forms. [Thanking you in anticipation].",
      "explanation": "*Thanks in advance.* / *Thank you.*",
      "form": "tap"
    },
    {
      "id": "formal-casual.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part too casual for a client.",
      "text": "Dear Ms Shah, the quote is attached. [Lemme know!!]",
      "explanation": "*Please let me know if you have any questions.*",
      "form": "tap"
    },
    {
      "id": "formal-casual.p-sort-e",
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
          "label": "Hey!",
          "answer": [
            0
          ]
        },
        {
          "label": "Dear Ms Rao,",
          "answer": [
            1
          ]
        },
        {
          "label": "See you!",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Greetings and closes show tone.",
      "form": "table"
    },
    {
      "id": "formal-casual.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Casual, neutral or formal?",
      "columns": [
        "casual",
        "neutral",
        "formal"
      ],
      "rows": [
        {
          "label": "Thanks!",
          "answer": [
            0
          ]
        },
        {
          "label": "Thanks for your help.",
          "answer": [
            1
          ]
        },
        {
          "label": "Thank you for your assistance.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Longer, fuller = more formal.",
      "form": "table"
    },
    {
      "id": "formal-casual.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Fine for a work email or not?",
      "columns": [
        "Fine",
        "Not fine"
      ],
      "rows": [
        {
          "label": "Could you check this by Friday?",
          "answer": [
            0
          ]
        },
        {
          "label": "pls chk asap",
          "answer": [
            1
          ]
        },
        {
          "label": "Kind regards,",
          "answer": [
            0
          ]
        },
        {
          "label": "I humbly beg to state",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Neutral, clear, modern.",
      "form": "table"
    },
    {
      "id": "formal-casual.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it suitable for a colleague and type it: *thx for ur help*",
      "fields": [
        {
          "answers": [
            "Thanks for your help.",
            "Thank you for your help."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Full words.",
      "form": "fix"
    },
    {
      "id": "formal-casual.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it suitable for work and type it: *pls call me*",
      "fields": [
        {
          "answers": [
            "Please call me.",
            "Could you call me?",
            "Could you please call me?",
            "Could you call me, please?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Please* / *Could you…?*",
      "form": "fix"
    },
    {
      "id": "formal-casual.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it less stiff and type it: *I humbly request you to kindly share the file.*",
      "fields": [
        {
          "answers": [
            "Could you please share the file?",
            "Could you share the file, please?",
            "Please share the file.",
            "Please could you share the file?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "A simple polite request.",
      "form": "fix"
    },
    {
      "id": "formal-casual.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write a formal greeting for Ms Priya Nair and type it.",
      "fields": [
        {
          "answers": [
            "Dear Ms Nair,"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Dear* + title + surname + comma.",
      "form": "fix"
    },
    {
      "id": "formal-casual.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it formal for a client and type it: *Can't come tmrw, sorry!*",
      "fields": [
        {
          "answers": [
            "I'm afraid I won't be able to attend tomorrow.",
            "I'm afraid I will not be able to attend tomorrow.",
            "Unfortunately, I won't be able to attend tomorrow.",
            "Unfortunately, I will not be able to attend tomorrow."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm afraid / Unfortunately… attend*.",
      "form": "fix"
    },
    {
      "id": "formal-casual.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make the tone consistent and type it: *Hey Sir, kindly revert asap.*",
      "fields": [
        {
          "answers": [
            "Hi Mr Kumar, could you reply as soon as possible?",
            "Dear Mr Kumar, could you reply as soon as possible?",
            "Hi Mr Kumar, could you reply by Friday?",
            "Dear Mr Kumar, could you reply by Friday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Neutral greeting + clear request.",
      "form": "fix"
    },
    {
      "id": "formal-casual.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give a casual and a formal way to say *thank you*. [2]",
      "modelAnswer": "Casual: Thanks!\nFormal: Thank you for your assistance.",
      "form": "short"
    },
    {
      "id": "formal-casual.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you avoid *pls* and *u* in work emails? [2]",
      "modelAnswer": "Text-speak looks careless and unprofessional.\nWrite full words: please, you.",
      "form": "short"
    },
    {
      "id": "formal-casual.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the three tones and who each is for, with an example. [3]",
      "modelAnswer": "Casual is for friends and family, e.g. Can't make it, sorry!\nNeutral is for most work messages, e.g. Hi Ravi, I won't be able to join.\nFormal is for clients and officials, e.g. Dear Ms Rao, I'm afraid I will not be able to attend.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
