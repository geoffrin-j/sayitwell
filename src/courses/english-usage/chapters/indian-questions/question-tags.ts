import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Question tags: "isn't it?" and "no?" for every sentence
// is a common Indian English habit; international English matches the tag to the sentence.

export const questionTags: Topic = {
  id: "question-tags",
  ...usageLesson("question-tags", {
    title: "Question tags: isn't it?",
    summary: "Making question tags the international way: matching the tag to the verb and subject of the sentence (You're coming, aren't you? She likes tea, doesn't she?) instead of using isn't it? or no? for everything, with positive and negative tags and the special case I'm late, aren't I?",
    notes: [
      {
        heading: "A habit worth changing",
        text: "In Indian English, many people add **isn't it?** or **no?** to any sentence: *You're coming tomorrow, isn't it?* It's understood in India, but in international English it sounds wrong, because the tag must **match the sentence**.",
      },
      {
        heading: "How tags work",
        text: "1. Take the **helping verb** (*is, are, was, can, will, have, do…*) from the sentence. If there isn't one, use **do / does / did**.\n2. Use the **same subject** as a pronoun (*he, she, it, they, you*).\n3. **Positive** sentence → **negative** tag; **negative** sentence → **positive** tag.\n- You **are** coming, **aren't you**? ✓\n- She **likes** tea, **doesn't she**? ✓ (no helping verb → *does*)\n- They **didn't** call, **did they**? ✓\n- It's cold, **isn't it**? ✓ (here *isn't it* is correct, because the subject is *it*)",
      },
      {
        heading: "Special cases",
        text: "- **I'm** late, **aren't I**? ✓ (not *amn't I*)\n- **Let's** go, **shall we**? ✓\n- Open the door, **will you**? ✓ (a request)\n- **Nobody** called, **did they**? ✓",
      },
      {
        heading: "Build the tag",
        tone: "example",
        text: "*Ravi will help us, ___?* → helping verb *will*, subject *he*, positive → negative → **won't he?**\n*You live in Pune, ___?* → no helping verb → *do*; subject *you* → **don't you?**\n*She can't swim, ___?* → *can*, *she*, negative → positive → **can she?**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *You're coming, isn't it?* → **aren't you?**\n- *She lives here, isn't it?* → **doesn't she?**\n- *You'll help me, no?* → **won't you?**\n- *They didn't come, isn't it?* → **did they?**" },
    ],
    sheet: {
      definitions: [{ term: "Question tag", meaning: "A short question at the end: helping verb + same subject, opposite to the sentence." }],
      points: ["No helping verb? Use do / does / did.", "Positive sentence → negative tag, and the other way round.", "I'm late, aren't I? · Let's go, shall we?"],
      mistakes: ["isn't it? for everything", "no? as a tag"],
      tip: "Copy the helping verb and the subject, then flip positive/negative.",
    },
    choose: [
      { name: "are", question: "You're from Chennai, ___?", right: ["aren't you", "Yes. *are* + *you*, flipped."], wrong: [["isn't it", "The subject is *you*, not *it*."], ["no", "Not a standard tag."], ["are you", "Positive sentence needs a negative tag."]] },
      { name: "does", question: "Your brother works in a bank, ___?", right: ["doesn't he", "Yes. No helping verb → *does*; subject *he*."], wrong: [["isn't it", "Subject is *he*; verb is *works*."], ["isn't he", "*works* needs *does*, not *is*."], ["don't he", "*he* → *doesn't*."]] },
    ],
    message: {
      prompt: "A chat with a colleague. Tap every sentence with a **question tag** mistake. There are 4.",
      segments: [
        err(1, "You're joining the meeting at three, isn't it?", "Mistake: **aren't you?**", true),
        ok("The report is ready, isn't it?", "Correct: the subject is *the report* = *it*."),
        err(2, "Priya sent the slides yesterday, isn't it?", "Mistake: past, no helping verb → **didn't she?**"),
        err(3, "The client won't mind a short delay, no?", "Mistake: **will he?** / **will they?** (negative sentence → positive tag)."),
        ok("Let's book a room, shall we?", "Correct: *Let's…, shall we?*", true),
        err(4, "I'm presenting first, isn't it?", "Mistake: **aren't I?**"),
      ],
      ideas: ["joining…, isn't it → aren't you", "sent…, isn't it → didn't she", "won't mind…, no → will they", "I'm…, isn't it → aren't I"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *You know Mr Das, isn't it?*", answers: ["You know Mr Das, don't you?"], why: "No helping verb → *do*; subject *you*." },
      { name: "fix2", question: "Correct the sentence and type it: *They can't come tomorrow, isn't it?*", answers: ["They can't come tomorrow, can they?"], why: "*can*, *they*, negative → positive tag." },
    ],
    teach: {
      prompt: "Teach it: how do you make a question tag in international English?",
      model: "Take the helping verb from the sentence, such as is, are, can or will, or use do, does or did if there isn't one. Use the same subject as a pronoun, and flip the sentence: a positive sentence gets a negative tag, and a negative sentence a positive tag, as in 'you're coming, aren't you?' and 'she didn't call, did she?'. Isn't it is only right when the subject is it, and with I'm we say aren't I.",
    },
    exam: {
      sort: { question: "Which tag fits?", columns: ["isn't it?", "aren't you?", "doesn't she?", "did they?"], rows: [["It's raining, ___", 0], ["You're tired, ___", 1], ["She speaks Hindi, ___", 2], ["They didn't win, ___", 3]], why: "Match the verb and subject; flip positive/negative." },
      tap: { question: "Tap the wrong words.", text: "We met last year, [isn't it]?", why: "*didn't we?*" },
      fix: { question: "Correct the sentence and type it: *He will call you, no?*", answers: ["He will call you, won't he?", "He'll call you, won't he?"], why: "*will* + *he*, flipped: *won't he?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "question-tags.p-are",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You're coming to the party, ___?",
      "options": [
        {
          "text": "are you",
          "feedback": "Positive → negative tag."
        },
        {
          "text": "isn't it",
          "feedback": "Subject is *you*."
        },
        {
          "text": "no",
          "feedback": "Not a standard tag."
        },
        {
          "text": "aren't you",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "question-tags.p-is",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "It's hot today, ___?",
      "options": [
        {
          "text": "doesn't it",
          "feedback": "Verb is *is*."
        },
        {
          "text": "isn't it",
          "correct": true,
          "feedback": "Yes. Subject *it*."
        },
        {
          "text": "no",
          "feedback": "Not standard."
        },
        {
          "text": "aren't you",
          "feedback": "Subject is *it*."
        }
      ]
    },
    {
      "id": "question-tags.p-does",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "He plays cricket, ___?",
      "options": [
        {
          "text": "isn't he",
          "feedback": "*plays* needs *does*."
        },
        {
          "text": "isn't it",
          "feedback": "Subject *he*, verb *plays*."
        },
        {
          "text": "doesn't he",
          "correct": true,
          "feedback": "Yes. No helping verb → *does*."
        },
        {
          "text": "don't he",
          "feedback": "*he* → *doesn't*."
        }
      ]
    },
    {
      "id": "question-tags.p-did",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "They didn't call, ___?",
      "options": [
        {
          "text": "do they",
          "feedback": "Past: *did*."
        },
        {
          "text": "did they",
          "correct": true,
          "feedback": "Yes. Negative → positive."
        },
        {
          "text": "didn't they",
          "feedback": "Negative sentence → positive tag."
        },
        {
          "text": "isn't it",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "question-tags.p-am",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "I'm next, ___?",
      "options": [
        {
          "text": "aren't I",
          "correct": true,
          "feedback": "Yes. Special case."
        },
        {
          "text": "amn't I",
          "feedback": "Not used."
        },
        {
          "text": "am I not",
          "feedback": "Very formal."
        },
        {
          "text": "isn't it",
          "feedback": "Subject *I*."
        }
      ]
    },
    {
      "id": "question-tags.p-lets",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Let's take a break, ___?",
      "options": [
        {
          "text": "no",
          "feedback": "Not standard."
        },
        {
          "text": "shall we",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "don't we",
          "feedback": "Wrong."
        },
        {
          "text": "isn't it",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "question-tags.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong tag.",
      "text": "You're from Kerala, [isn't it]?",
      "explanation": "*aren't you?*",
      "form": "tap"
    },
    {
      "id": "question-tags.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong tag.",
      "text": "She can drive, [no]?",
      "explanation": "*can't she?*",
      "form": "tap"
    },
    {
      "id": "question-tags.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong tag.",
      "text": "You know Ravi, [isn't it]?",
      "explanation": "*don't you?*",
      "form": "tap"
    },
    {
      "id": "question-tags.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong tag.",
      "text": "We met last year, [isn't it]?",
      "explanation": "*didn't we?*",
      "form": "tap"
    },
    {
      "id": "question-tags.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong tag.",
      "text": "They won't mind, [won't they]?",
      "explanation": "Negative → positive: *will they?*",
      "form": "tap"
    },
    {
      "id": "question-tags.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong tag.",
      "text": "I'm right, [amn't I]?",
      "explanation": "*aren't I?*",
      "form": "tap"
    },
    {
      "id": "question-tags.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which tag?",
      "columns": [
        "isn't it?",
        "aren't you?",
        "don't you?"
      ],
      "rows": [
        {
          "label": "You're tired, ___",
          "answer": [
            1
          ]
        },
        {
          "label": "It's late, ___",
          "answer": [
            0
          ]
        },
        {
          "label": "You like mangoes, ___",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Match the verb and subject.",
      "form": "table"
    },
    {
      "id": "question-tags.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which tag?",
      "columns": [
        "can she?",
        "doesn't she?",
        "didn't she?"
      ],
      "rows": [
        {
          "label": "She can't swim, ___",
          "answer": [
            0
          ]
        },
        {
          "label": "She works here, ___",
          "answer": [
            1
          ]
        },
        {
          "label": "She called, ___",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Flip positive/negative.",
      "form": "table"
    },
    {
      "id": "question-tags.p-sort-d",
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
          "label": "I'm late, aren't I?",
          "answer": [
            0
          ]
        },
        {
          "label": "He'll come, isn't it?",
          "answer": [
            1
          ]
        },
        {
          "label": "Nobody called, did they?",
          "answer": [
            0
          ]
        },
        {
          "label": "You didn't eat, didn't you?",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Match and flip.",
      "form": "table"
    },
    {
      "id": "question-tags.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *You are new here, isn't it?*",
      "fields": [
        {
          "answers": [
            "You are new here, aren't you?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*aren't you?*",
      "form": "fix"
    },
    {
      "id": "question-tags.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *It is cold, aren't you?*",
      "fields": [
        {
          "answers": [
            "It is cold, isn't it?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*isn't it?*",
      "form": "fix"
    },
    {
      "id": "question-tags.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She lives in Goa, isn't it?*",
      "fields": [
        {
          "answers": [
            "She lives in Goa, doesn't she?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*doesn't she?*",
      "form": "fix"
    },
    {
      "id": "question-tags.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *You will help me, no?*",
      "fields": [
        {
          "answers": [
            "You will help me, won't you?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*won't you?*",
      "form": "fix"
    },
    {
      "id": "question-tags.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *They haven't arrived, isn't it?*",
      "fields": [
        {
          "answers": [
            "They haven't arrived, have they?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*have they?*",
      "form": "fix"
    },
    {
      "id": "question-tags.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Let's start, isn't it?*",
      "fields": [
        {
          "answers": [
            "Let's start, shall we?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*shall we?*",
      "form": "fix"
    },
    {
      "id": "question-tags.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is *You're coming, isn't it?* wrong in international English? [2]",
      "modelAnswer": "The tag must match the sentence's verb and subject.\nThe subject is you and the verb is are, so the tag is aren't you?",
      "form": "short"
    },
    {
      "id": "question-tags.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you make a tag when the sentence has no helping verb? Give an example. [2]",
      "modelAnswer": "Use do, does or did with the same subject.\nFor example: She likes tea, doesn't she?",
      "form": "short"
    },
    {
      "id": "question-tags.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the three steps to build a question tag, using *Ravi can't drive*. [3]",
      "modelAnswer": "Take the helping verb from the sentence: can.\nUse the same subject as a pronoun: he.\nFlip it: a negative sentence gets a positive tag, so can he?",
      "form": "short"
    },
  ],
  // practice-bank:end
};
