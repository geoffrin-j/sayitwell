import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Bring / take.

export const bringTake: Topic = {
  id: "bring-take",
  ...usageLesson("bring-take", {
    title: "Bring or take?",
    summary: "Choosing between bring (movement towards the speaker or where the speaker will be) and take (movement away from the speaker, to somewhere else), including bring back and take back.",
    notes: [
      {
        heading: "It depends on direction",
        text: "- **bring**: movement **towards** the speaker, or to where the speaker is or will be. **Bring** your friends to my party. ✓ (I'll be at the party)\n- **take**: movement **away** from the speaker, to somewhere else. **Take** an umbrella when you go out. ✓\nThink of an arrow: **here ← bring**, **take → there**.",
      },
      {
        heading: "Back",
        text: "- **bring back**: return something **to** here. Please **bring back** my book tomorrow. ✓\n- **take back**: return something **to** there, where it came from. I need to **take** these shoes **back** to the shop. ✓",
      },
      {
        heading: "Who is speaking?",
        tone: "example",
        text: "Mum, at home, says: *\"**Bring** me your plate.\"* (to her) and *\"**Take** the rubbish out.\"* (away from her)\nA teacher says: *\"**Bring** your project to school on Monday.\"* (school is where she'll be)\nYou, leaving home, say: *\"I'll **take** my project to school.\"* (away from home)",
      },
      { heading: "Memory trick", tone: "tip", text: "- **Bring** → **here**. **Take** → **there**.\n- Ask: is it coming to me, or going away from me?" },
      { heading: "Common mistakes", tone: "mistake", text: "- *Take me a glass of water* (to me) → **Bring** me\n- *I'll bring the books back to the library* (away) → **take** them back\n- *Don't forget to bring your passport when you leave* → **take**" },
    ],
    sheet: {
      definitions: [
        { term: "bring", meaning: "Towards the speaker or where the speaker will be: bring it here." },
        { term: "take", meaning: "Away from the speaker to somewhere else: take it there." },
      ],
      points: ["bring back = return here; take back = return there.", "Decide from where the speaker is."],
      mistakes: ["take me some water (to me)", "bring the books back to the library (away)"],
      tip: "Bring → here. Take → there.",
    },
    choose: [
      { name: "here", question: "Can you ___ me a chair? I'm over here.", right: ["bring", "Yes. Towards the speaker."], wrong: [["take", "That's away from the speaker."], ["borrow", "Doesn't fit."], ["carry me", "Wrong pattern."]] },
      { name: "there", question: "Don't forget to ___ your keys when you go out.", right: ["take", "Yes. Away from here."], wrong: [["bring", "Bring would mean towards the speaker."], ["lend", "Doesn't fit."], ["get", "Changes the meaning."]] },
    ],
    message: {
      prompt: "A mum's message to her son. Tap every sentence with a **bring / take** mistake. There are 4.",
      segments: [
        ok("I'm at Grandma's until six.", "Correct.", true),
        err(1, "When you come here later, please take your football boots.", "Mistake: to where the speaker is, so **bring** your boots."),
        err(2, "Before you leave home, bring the rubbish out to the bins.", "Mistake: away from home, so **take** the rubbish out."),
        ok("Grandma says you can take some of her mangoes home.", "Correct: away from Grandma's to home."),
        err(3, "Also, could you take me my glasses? I left them by the TV.", "Mistake: towards the speaker, so **bring** me my glasses.", true),
        err(4, "Then tomorrow you need to bring your library books back to the library.", "Mistake: away to the library, so **take** them back."),
      ],
      ideas: ["take your boots (to here) → bring", "bring the rubbish out → take", "take me my glasses → bring", "bring books back to the library → take"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Waiter, could you take us the menu, please?*", answers: ["Waiter, could you bring us the menu, please?"], why: "Towards the speaker: *bring*." },
      { name: "fix2", question: "Correct the sentence and type it: *I'll bring this jacket back to the shop tomorrow.*", answers: ["I'll take this jacket back to the shop tomorrow.", "I will take this jacket back to the shop tomorrow."], why: "Away to the shop: *take back*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between bring and take?",
      model: "It depends on direction from the speaker. Use bring for movement towards the speaker or to where the speaker is or will be, as in 'bring it here'. Use take for movement away from the speaker to somewhere else, as in 'take an umbrella when you go out'. Bring back means return here; take back means return to where it came from.",
    },
    exam: {
      sort: { question: "The speaker is at home. bring or take?", columns: ["bring", "take"], rows: [["___ the dog for a walk", 1], ["___ me the remote", 0], ["___ your friends round tonight", 0], ["___ this letter to the post office", 1]], why: "To home: bring. Away from home: take." },
      tap: { question: "Tap the wrong word.", text: "Can you [take] me a towel? I'm in the bathroom.", why: "Towards the speaker: *bring*." },
      fix: { question: "Correct the sentence and type it: *Bring your coat when you go to school.*", answers: ["Take your coat when you go to school."], why: "Away from here: *take*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "bring-take.p-here",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"___ me your plate,\" said Mum from the kitchen.",
      "options": [
        {
          "text": "Take",
          "feedback": "Away from the speaker."
        },
        {
          "text": "Borrow",
          "feedback": "Doesn't fit."
        },
        {
          "text": "Lend",
          "feedback": "Doesn't fit."
        },
        {
          "text": "Bring",
          "correct": true,
          "feedback": "Yes. Towards the speaker."
        }
      ]
    },
    {
      "id": "bring-take.p-there",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Don't forget to ___ your lunch to school.",
      "options": [
        {
          "text": "borrow",
          "feedback": "Doesn't fit."
        },
        {
          "text": "lend",
          "feedback": "Doesn't fit."
        },
        {
          "text": "bring",
          "feedback": "The speaker isn't at school."
        },
        {
          "text": "take",
          "correct": true,
          "feedback": "Yes. Away from home, where the speaker is."
        }
      ]
    },
    {
      "id": "bring-take.p-party",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I'm having a party. Can you ___ some music?",
      "options": [
        {
          "text": "lend",
          "feedback": "Needs a person."
        },
        {
          "text": "bring",
          "correct": true,
          "feedback": "Yes. To where the speaker will be."
        },
        {
          "text": "borrow",
          "feedback": "Doesn't fit."
        },
        {
          "text": "take",
          "feedback": "The party is where the speaker will be."
        }
      ]
    },
    {
      "id": "bring-take.p-back",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "I need to ___ these shoes back to the shop.",
      "options": [
        {
          "text": "lend",
          "feedback": "Doesn't fit."
        },
        {
          "text": "take",
          "correct": true,
          "feedback": "Yes. Away to the shop."
        },
        {
          "text": "borrow",
          "feedback": "Doesn't fit."
        },
        {
          "text": "bring",
          "feedback": "The speaker isn't at the shop."
        }
      ]
    },
    {
      "id": "bring-take.p-teacher",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A teacher says: \"___ your project to school on Monday.\"",
      "options": [
        {
          "text": "Borrow",
          "feedback": "Doesn't fit."
        },
        {
          "text": "Take",
          "feedback": "Not from the teacher's point of view."
        },
        {
          "text": "Lend",
          "feedback": "Doesn't fit."
        },
        {
          "text": "Bring",
          "correct": true,
          "feedback": "Yes. School is where the teacher will be."
        }
      ]
    },
    {
      "id": "bring-take.p-waiter",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Could you bring us the bill, please?",
          "correct": true,
          "feedback": "Yes. Towards us."
        },
        {
          "text": "Could you take us the bill, please?",
          "feedback": "Towards the speakers: *bring*."
        },
        {
          "text": "Could you bring the bill to there?",
          "feedback": "Not natural."
        },
        {
          "text": "Could you borrow us the bill?",
          "feedback": "Wrong verb."
        }
      ]
    },
    {
      "id": "bring-take.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[Take] me a glass of water, please. I'm thirsty.",
      "explanation": "*Bring me*.",
      "form": "tap"
    },
    {
      "id": "bring-take.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "[Bring] an umbrella when you go out.",
      "explanation": "*Take*.",
      "form": "tap"
    },
    {
      "id": "bring-take.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I'll [bring] the books back to the library tomorrow.",
      "explanation": "*take* them back.",
      "form": "tap"
    },
    {
      "id": "bring-take.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Can you [take] your guitar when you visit me?",
      "explanation": "*bring*: to the speaker.",
      "form": "tap"
    },
    {
      "id": "bring-take.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "[Bring] the dog out, then [take] me the newspaper.",
      "explanation": "*Take* the dog out; *bring* me the paper.",
      "form": "tap"
    },
    {
      "id": "bring-take.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "Next time you come here, [take] your sister with you.",
      "explanation": "*bring*.",
      "form": "tap"
    },
    {
      "id": "bring-take.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "The speaker is at home. bring or take?",
      "columns": [
        "bring",
        "take"
      ],
      "rows": [
        {
          "label": "___ me my keys",
          "answer": [
            0
          ]
        },
        {
          "label": "___ the bins out",
          "answer": [
            1
          ]
        },
        {
          "label": "___ your friends over",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Towards: bring; away: take.",
      "form": "table"
    },
    {
      "id": "bring-take.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "The speaker is at school. bring or take?",
      "columns": [
        "bring",
        "take"
      ],
      "rows": [
        {
          "label": "___ your books tomorrow",
          "answer": [
            0
          ]
        },
        {
          "label": "___ this note home to your parents",
          "answer": [
            1
          ]
        },
        {
          "label": "___ your homework back on Friday",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "To school: bring; away from school: take.",
      "form": "table"
    },
    {
      "id": "bring-take.p-sort-d",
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
          "label": "I'll take you to the station.",
          "answer": [
            0
          ]
        },
        {
          "label": "Take me the salt, please.",
          "answer": [
            1
          ]
        },
        {
          "label": "Bring your coat when you leave.",
          "answer": [
            1
          ]
        },
        {
          "label": "She brought me flowers.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Direction from the speaker.",
      "form": "table"
    },
    {
      "id": "bring-take.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Take me my bag, please.*",
      "fields": [
        {
          "answers": [
            "Bring me my bag, please."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Bring*.",
      "form": "fix"
    },
    {
      "id": "bring-take.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Bring a coat when you go to the park.*",
      "fields": [
        {
          "answers": [
            "Take a coat when you go to the park."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Take*.",
      "form": "fix"
    },
    {
      "id": "bring-take.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I'll bring this back to the shop.*",
      "fields": [
        {
          "answers": [
            "I'll take this back to the shop."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*take back*.",
      "form": "fix"
    },
    {
      "id": "bring-take.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Can you take some snacks when you come to my house?*",
      "fields": [
        {
          "answers": [
            "Can you bring some snacks when you come to my house?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*bring*.",
      "form": "fix"
    },
    {
      "id": "bring-take.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Bring the rubbish out and take me the post.*",
      "fields": [
        {
          "answers": [
            "Take the rubbish out and bring me the post."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Swap them.",
      "form": "fix"
    },
    {
      "id": "bring-take.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *When you visit us, take your camera.*",
      "fields": [
        {
          "answers": [
            "When you visit us, bring your camera."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*bring*.",
      "form": "fix"
    },
    {
      "id": "bring-take.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between *bring* and *take*. [2]",
      "modelAnswer": "Bring is movement towards the speaker or where the speaker will be.\nTake is movement away from the speaker to somewhere else.",
      "form": "short"
    },
    {
      "id": "bring-take.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Explain *bring back* and *take back*, with an example of each. [2]",
      "modelAnswer": "Bring back means return something here, e.g. Bring my pen back tomorrow.\nTake back means return it to where it came from, e.g. Take the shoes back to the shop.",
      "form": "short"
    },
    {
      "id": "bring-take.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "A teacher says *Bring your books*, but the student says *I'll take my books*. Explain why both are correct. [3]",
      "modelAnswer": "Bring and take depend on the speaker's position.\nThe teacher will be at school, so the books come towards her: bring.\nThe student is leaving home, so the books go away from him: take.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
