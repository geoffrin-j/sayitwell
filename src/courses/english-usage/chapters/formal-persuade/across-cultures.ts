import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 30 (Formal: work beyond the basics). Working across cultures.

export const acrossCultures: Topic = {
  id: "across-cultures",
  ...usageLesson("across-cultures", {
    title: "Working across cultures: the unwritten rules",
    summary: "The unwritten rules that cause misunderstandings when you work with people from other countries: direct and indirect styles (some colleagues say No clearly; some say It might be difficult), the habit of saying yes when you mean maybe (and how to say a clear I'm not sure we can do that by Friday), names and titles (first names in many workplaces; Sir and Madam can sound distant), time and deadlines (Friday means Friday), asking questions in meetings, praise and humour, and checking instead of assuming, with slips like I will try (meaning no), Yes, yes (meaning I hear you) and calling a foreign colleague Sir every sentence.",
    workshop: "Decode what people really mean, then choose clear answers instead of yes-maybes.",
    notes: [
      {
        heading: "Direct and indirect",
        text: "- In some cultures, people say **No, we can't do that by Friday** directly.\n- In others, they say **That might be difficult** or **Let me check**, which often **means no**.\nNeither is wrong. If you're not sure what someone meant, **ask kindly**: *Just to check, does that mean Friday isn't possible?*",
      },
      {
        heading: "Yes that means maybe",
        text: "Saying *yes* to be polite, or *I'll try* when you mean *no*, causes big problems with international teams: they plan on your *yes*. Be clear instead:\n- **I'm not sure we can finish by Friday. We could do Tuesday.**\n- **I can do the report, but not the slides as well this week.**\n- *Yes, yes* (meaning *I'm listening*) → **I see** / **Right**.",
      },
      {
        heading: "Names, titles and time",
        text: "- Many international workplaces use **first names**, even for managers: *Hi Daniel*. If unsure: **What would you like me to call you?**\n- *Sir* and *Madam* in every sentence can sound distant or odd. Use them only where people expect them.\n- **Deadlines and meeting times are exact.** *By Friday* means by Friday; if you'll miss it, **say so early**: *I'm going to need one more day. Is Monday all right?*",
      },
      {
        heading: "Questions, praise and humour",
        text: "- In many teams, **asking questions** in a meeting is expected, not rude: *Could I ask why we chose this supplier?*\n- **Praise** may be stronger (*That's brilliant!*) or quieter (*Not bad at all*: a compliment in British English).\n- **Humour** differs: avoid jokes about religion, politics or nationality.\n- When in doubt, **check instead of assuming**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I will try* (meaning no) → **I don't think I can, but I could…**\n- *Yes, yes* (meaning I'm listening) → **I see.** / **Right.**\n- Missing a deadline without warning → **say so early**\n- *Sir* in every sentence to a colleague who uses first names\n- Staying silent when you don't understand → **ask**",
      },
    ],
    sheet: {
      definitions: [
        { term: "direct", meaning: "Saying what you mean plainly." },
        { term: "indirect", meaning: "Saying it softly, so the meaning is between the lines." },
      ],
      points: ["Direct and indirect styles: ask if unsure.", "No yes-maybes: say clearly what you can do.", "First names, exact deadlines, questions welcome."],
      mistakes: ["I will try (meaning no)", "Yes, yes", "missing deadlines silently"],
      tip: "A clear no with an option beats a yes you can't keep.",
    },
    choose: [
      { name: "clear", question: "Your client asks if the report can be ready by Friday. It can't. Best answer?", right: ["I'm not sure we can finish by Friday. We could do Tuesday.", "Yes: clear, with an option."], wrong: [["Yes, yes, I will try.", "They'll plan on it."], ["Sure!", "A promise you can't keep."], ["Maybe, we'll see.", "Unclear."]] },
      { name: "indirect", question: "A colleague says *That might be difficult* about your Friday deadline. What should you do?", right: ["ask kindly: *Just to check, does that mean Friday isn't possible?*", "Yes: check."], wrong: [["assume it means yes", "It may mean no."], ["get angry", "No."], ["ignore it", "Check."]] },
      { name: "name", question: "Your new manager from Australia signs emails *Daniel*. How do you start your reply?", right: ["Hi Daniel,", "Yes: follow their lead."], wrong: [["Respected Sir,", "Too distant."], ["Dear Mr Sir,", "No."], ["Hello Sir Daniel,", "Odd."]] },
    ],
    fixes: [
      { name: "try", question: "Make it clear and type it: *I will try to finish it by Friday.* (you can't; start *I don't think*)", answers: ["I don't think I can finish it by Friday.", "I don't think I can finish it by Friday, but I could do Monday.", "I don't think I can finish it by Friday. Is Monday all right?"], why: "Clear, not a yes-maybe." },
      { name: "late", question: "You'll miss Friday's deadline by a day. Warn your manager early and type it (start *I'm going to need*).", answers: ["I'm going to need one more day.", "I'm going to need one more day. Is Monday all right?", "I'm going to need an extra day.", "I'm going to need more time."], why: "Say so early." },
    ],
    teach: {
      prompt: "Teach it: what unwritten rules matter when you work across cultures?",
      model: "Some people are direct and say no plainly; others are indirect and say That might be difficult, which often means no, so check kindly if you're not sure. Don't say yes or I'll try when you mean no: give a clear answer with an option, like We could do Tuesday. Follow people's lead on first names, and don't overuse Sir and Madam. Treat deadlines as exact and warn early if you'll be late. Asking questions is usually welcome, and when in doubt, check instead of assuming.",
    },
    exam: {
      sort: { question: "Clear or unclear answer?", columns: ["clear", "unclear"], rows: [["I can't do Friday, but I could do Tuesday.", 0], ["Yes, yes, I will try.", 1], ["I can do the report, but not the slides this week.", 0], ["Maybe, let's see.", 1]], why: "Clear answers help planning." },
      tap: { question: "Tap the phrase that may really mean no.", text: "Client: *[That might be difficult] for us this month.*", why: "Indirect: check." },
      fix: { question: "Type the word for saying what you mean plainly.", answers: ["direct"], why: "*direct*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "across-cultures.p-indirect",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*That might be difficult* in an indirect culture often means:",
      "options": [
        {
          "text": "they love the idea",
          "feedback": "No."
        },
        {
          "text": "nothing",
          "feedback": "It means something."
        },
        {
          "text": "probably no",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "definitely yes",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "across-cultures.p-clear",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You can't finish by Friday. Best answer?",
      "options": [
        {
          "text": "Sure!",
          "feedback": "A promise you can't keep."
        },
        {
          "text": "Maybe.",
          "feedback": "Unclear."
        },
        {
          "text": "I'm not sure we can finish by Friday. We could do Tuesday.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Yes, yes, I will try.",
          "feedback": "A yes-maybe."
        }
      ]
    },
    {
      "id": "across-cultures.p-names",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your manager from abroad signs emails *Daniel*. Start your reply with:",
      "options": [
        {
          "text": "Dear Sir Daniel,",
          "feedback": "Odd."
        },
        {
          "text": "Hello Mr Sir,",
          "feedback": "No."
        },
        {
          "text": "Hi Daniel,",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Respected Sir,",
          "feedback": "Distant."
        }
      ]
    },
    {
      "id": "across-cultures.p-deadline",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "You'll miss a deadline by a day. When should you say so?",
      "options": [
        {
          "text": "never",
          "feedback": "No."
        },
        {
          "text": "only if asked",
          "feedback": "Warn early."
        },
        {
          "text": "as early as possible",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "after the deadline",
          "feedback": "Too late."
        }
      ]
    },
    {
      "id": "across-cultures.p-questions",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In many international meetings, asking questions is:",
      "options": [
        {
          "text": "only for managers",
          "feedback": "No."
        },
        {
          "text": "forbidden",
          "feedback": "No."
        },
        {
          "text": "always rude",
          "feedback": "No."
        },
        {
          "text": "expected and welcome",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "across-cultures.p-notbad",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "In British English, *Not bad at all* is often:",
      "options": [
        {
          "text": "an insult",
          "feedback": "No."
        },
        {
          "text": "a compliment",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a complaint",
          "feedback": "No."
        },
        {
          "text": "a warning",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "across-cultures.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the yes-maybe.",
      "text": "Can you do it by Friday? [Yes, yes, I will try.]",
      "explanation": "Say clearly what you can do.",
      "form": "tap"
    },
    {
      "id": "across-cultures.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that may mean no.",
      "text": "Client: *[That might be difficult] this month.*",
      "explanation": "Indirect.",
      "form": "tap"
    },
    {
      "id": "across-cultures.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the clear answer.",
      "text": "[I can do the report, but not the slides this week.]",
      "explanation": "Clear.",
      "form": "tap"
    },
    {
      "id": "across-cultures.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the checking question.",
      "text": "[Just to check, does that mean Friday isn't possible?]",
      "explanation": "Check, don't assume.",
      "form": "tap"
    },
    {
      "id": "across-cultures.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the early warning.",
      "text": "[I'm going to need one more day. Is Monday all right?]",
      "explanation": "Warn early.",
      "form": "tap"
    },
    {
      "id": "across-cultures.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the over-formal greeting.",
      "text": "[Respected Sir,] Thanks for your email, Daniel.",
      "explanation": "*Hi Daniel,*",
      "form": "tap"
    },
    {
      "id": "across-cultures.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Direct or indirect?",
      "columns": [
        "direct",
        "indirect"
      ],
      "rows": [
        {
          "label": "No, we can't do Friday.",
          "answer": [
            0
          ]
        },
        {
          "label": "That might be difficult.",
          "answer": [
            1
          ]
        },
        {
          "label": "We can't agree to that price.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Styles.",
      "form": "table"
    },
    {
      "id": "across-cultures.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Clear or unclear?",
      "columns": [
        "clear",
        "unclear"
      ],
      "rows": [
        {
          "label": "I can't do Friday, but I can do Tuesday.",
          "answer": [
            0
          ]
        },
        {
          "label": "Yes, yes, I'll try.",
          "answer": [
            1
          ]
        },
        {
          "label": "Maybe, let's see.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Clear answers.",
      "form": "table"
    },
    {
      "id": "across-cultures.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "warning early about a delay",
          "answer": [
            0
          ]
        },
        {
          "label": "missing a deadline silently",
          "answer": [
            1
          ]
        },
        {
          "label": "asking what someone would like to be called",
          "answer": [
            0
          ]
        },
        {
          "label": "Sir in every sentence to a first-name team",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "across-cultures.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for saying what you mean plainly.",
      "fields": [
        {
          "answers": [
            "direct"
          ],
          "format": "text"
        }
      ],
      "explanation": "*direct*.",
      "form": "fix"
    },
    {
      "id": "across-cultures.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I can't do Friday, but I can do Tuesday."
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "across-cultures.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it clear and type it: *I will try to finish it by Friday.* (you can't; start *I don't think*)",
      "fields": [
        {
          "answers": [
            "I don't think I can finish it by Friday.",
            "I don't think I can finish it by Friday, but I could do Monday.",
            "I don't think I can finish it by Friday. Is Monday all right?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Clear.",
      "form": "fix"
    },
    {
      "id": "across-cultures.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Check what they meant and type it: *That might be difficult.* (start *Just to check*)",
      "fields": [
        {
          "answers": [
            "Just to check, does that mean it isn't possible?",
            "Just to check, does that mean Friday isn't possible?",
            "Just to check, do you mean it isn't possible?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Check.",
      "form": "fix"
    },
    {
      "id": "across-cultures.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "What would you like me to call you?"
      ],
      "explanation": "Names.",
      "form": "fix"
    },
    {
      "id": "across-cultures.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Warn early and type it: you'll be a day late (start *I'm going to need*)",
      "fields": [
        {
          "answers": [
            "I'm going to need one more day.",
            "I'm going to need one more day. Is Monday all right?",
            "I'm going to need an extra day."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Warn early.",
      "form": "fix"
    },
    {
      "id": "across-cultures.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between direct and indirect styles? [2]",
      "modelAnswer": "Direct: saying no or yes plainly.\nIndirect: softer words like That might be difficult, which may mean no.",
      "form": "short"
    },
    {
      "id": "across-cultures.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is a yes-maybe a problem with international teams? [2]",
      "modelAnswer": "People plan on your yes.\nWhen you don't deliver, they lose trust.",
      "form": "short"
    },
    {
      "id": "across-cultures.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three unwritten rules for working across cultures. [3]",
      "modelAnswer": "Check what people mean instead of assuming.\nGive clear answers, with an option, instead of I'll try.\nTreat deadlines as exact, and warn early if you'll be late.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
