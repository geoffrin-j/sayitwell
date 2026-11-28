import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, notes then a workshop (docs/english.md). Words that mean something different in Indian English.

export const differentMeanings: Topic = {
  id: "different-meanings",
  ...usageLesson("different-meanings", {
    title: "Cousin brother, tension, hotel: words with a different meaning",
    summary: "Words used one way in Indian English and another way internationally: cousin brother, co-brother, tension, timepass, hotel (for a restaurant), a doubt (for a question), expired (for died), updation, and how to say each so anyone understands.",
    notes: [
      {
        heading: "Same words, different meanings",
        text: "Indian English has its own vocabulary, and much of it is perfectly good within India. But some words mean something else, or don't exist, elsewhere. In international emails, interviews and travel, use the forms everyone understands.",
      },
      {
        heading: "Family words",
        text: "- *cousin brother / cousin sister* → **cousin** (add *my cousin, he…* if needed)\n- *co-brother* (wife's sister's husband) → **my wife's sister's husband**, or **brother-in-law** informally\n- *uncle / aunty* for any older person → use their name, **Sir / Madam**, or **Mr / Ms Sharma** at work",
      },
      {
        heading: "Everyday words",
        text: "- *Don't take tension.* → **Don't worry.** (*tension* exists, but not as *take tension*)\n- *It's just timepass.* → **It's just to pass the time.** / **It's just for fun.**\n- *Let's eat at a hotel.* → **at a restaurant** (a *hotel* is where you stay)\n- *I have a doubt.* → **I have a question.** (*a doubt* means you think something may be untrue)\n- *His father expired.* → **passed away** / **died** (*expire* is for passports and milk)\n- *updation* → **update**; *discussion is going on* → **we're discussing it**",
      },
      {
        heading: "Which one does the listener hear?",
        tone: "example",
        text: "*\"Sir, I have one doubt in this formula.\"* To an international listener, this sounds like you think the formula is wrong.\n→ **\"Sir, I have a question about this formula.\"**",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *my cousin brother* → **my cousin**\n- *don't take tension* → **don't worry**\n- *eat at a hotel* → **eat at a restaurant**\n- *I have a doubt* → **I have a question**\n- *he expired* → **he passed away**" },
    ],
    sheet: {
      definitions: [
        { term: "cousin", meaning: "No *brother / sister* needed." },
        { term: "doubt", meaning: "Internationally: thinking something may be untrue. For asking: a question." },
        { term: "hotel", meaning: "Where you stay; where you eat is a restaurant." },
      ],
      points: ["don't take tension → don't worry.", "expired → passed away / died.", "updation → update."],
      mistakes: ["cousin brother", "take tension", "eat at a hotel", "I have a doubt", "he expired"],
      tip: "Ask: would someone outside India understand this exactly?",
    },
    choose: [
      { name: "question", question: "In a class with an international teacher, which is clearest?", right: ["I have a question about step 3.", "Yes."], wrong: [["I have a doubt in step 3.", "Sounds like you think step 3 is wrong."], ["I am having one doubt.", "Two problems: *am having* and *doubt*."], ["Doubt is there in step 3.", "Not standard."]] },
      { name: "restaurant", question: "Which is clearest internationally?", right: ["Let's have dinner at a restaurant.", "Yes."], wrong: [["Let's have dinner at a hotel.", "A *hotel* is where you stay."], ["Let's have dinner in hotel.", "Also missing *a*."], ["Let's take dinner at hotel.", "*have dinner*, *a restaurant*."]] },
    ],
    message: {
      prompt: "An email to a colleague abroad. Tap every sentence with a word that means something different outside India. There are 4.",
      segments: [
        err(1, "Sorry for the delay; my cousin brother's wedding was last week.", "Mistake: **my cousin's wedding**.", true),
        ok("Everything went well and the food was great.", "Correct."),
        err(2, "I have a doubt about the new budget figures.", "Mistake: **I have a question about** the new budget figures."),
        err(3, "Please don't take tension about the deadline.", "Mistake: **Please don't worry** about the deadline."),
        err(4, "The updation of the website will finish tomorrow.", "Mistake: **The update to the website**.", true),
        ok("Let's discuss it on our call on Friday.", "Correct."),
      ],
      ideas: ["cousin brother → cousin", "a doubt → a question", "don't take tension → don't worry", "updation → update"],
    },
    fixes: [
      { name: "fix1", question: "Rewrite for an international reader and type it: *Her grandfather expired last year.*", answers: ["Her grandfather passed away last year.", "Her grandfather died last year."], why: "*passed away* / *died*." },
      { name: "fix2", question: "Rewrite for an international reader and type it: *We went to a hotel for lunch.*", answers: ["We went to a restaurant for lunch."], why: "*restaurant*." },
    ],
    teach: {
      prompt: "Teach it: why should you avoid words like 'cousin brother' and 'a doubt' in international English?",
      model: "Some words are used differently in Indian English and can confuse listeners elsewhere. Cousin brother is simply cousin; don't take tension is don't worry; a hotel is where you stay, so you eat at a restaurant; I have a doubt sounds like you think something is untrue, so say I have a question; expired is for passports, so a person passed away; and updation is update. Ask whether someone outside India would understand exactly.",
    },
    exam: {
      sort: { question: "Clear internationally or not?", columns: ["Clear", "Not clear"], rows: [["my cousin", 0], ["my cousin sister", 1], ["I have a question.", 0], ["I have a doubt.", 1]], why: "Use forms everyone understands." },
      tap: { question: "Tap the word to replace for an international reader.", text: "We booked a table at a nice [hotel] for dinner.", why: "*restaurant*." },
      fix: { question: "Rewrite and type it: *Don't take tension, everything will be fine.*", answers: ["Don't worry, everything will be fine."], why: "*Don't worry*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "different-meanings.p-cousin",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is clearest internationally?",
      "options": [
        {
          "text": "my brother cousin",
          "feedback": "Wrong."
        },
        {
          "text": "my cousin",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "my cousin brother",
          "feedback": "Just *cousin*."
        },
        {
          "text": "my cousin-sister",
          "feedback": "Just *cousin*."
        }
      ]
    },
    {
      "id": "different-meanings.p-worry",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is clearest internationally?",
      "options": [
        {
          "text": "Don't worry.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Don't take worry.",
          "feedback": "Wrong."
        },
        {
          "text": "Don't take tension.",
          "feedback": "Not used internationally."
        },
        {
          "text": "No tension take.",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "different-meanings.p-restaurant",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "We had lunch at a nice ___.",
      "options": [
        {
          "text": "restaurant",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "hotel",
          "feedback": "A hotel is where you stay."
        },
        {
          "text": "mess hotel",
          "feedback": "Not standard."
        },
        {
          "text": "hotel restaurant only",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "different-meanings.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In class, to ask about something you don't understand:",
      "options": [
        {
          "text": "I am having a doubt.",
          "feedback": "Wrong twice."
        },
        {
          "text": "I have a question.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Doubt is there.",
          "feedback": "Not standard."
        },
        {
          "text": "I have a doubt.",
          "feedback": "Sounds like you think it's wrong."
        }
      ]
    },
    {
      "id": "different-meanings.p-died",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is appropriate?",
      "options": [
        {
          "text": "Her grandfather was expired.",
          "feedback": "Wrong."
        },
        {
          "text": "Her grandfather finished last month.",
          "feedback": "Wrong."
        },
        {
          "text": "Her grandfather passed away last month.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Her grandfather expired last month.",
          "feedback": "*expire* is for passports and milk."
        }
      ]
    },
    {
      "id": "different-meanings.p-update",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The website update is complete.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The website updating is completed.",
          "feedback": "Awkward."
        },
        {
          "text": "The website updation is complete.",
          "feedback": "*updation* isn't standard."
        },
        {
          "text": "The website is updationed.",
          "feedback": "Wrong."
        }
      ]
    },
    {
      "id": "different-meanings.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to replace for an international reader.",
      "text": "My [cousin-brother] lives in Canada.",
      "explanation": "*cousin*.",
      "form": "tap"
    },
    {
      "id": "different-meanings.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word to replace.",
      "text": "Let's eat at that [hotel] near the station.",
      "explanation": "*restaurant*.",
      "form": "tap"
    },
    {
      "id": "different-meanings.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the phrase to replace.",
      "text": "Please [don't take tension] about the exam.",
      "explanation": "*don't worry*.",
      "form": "tap"
    },
    {
      "id": "different-meanings.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to replace.",
      "text": "Sir, I have a [doubt] about question 4.",
      "explanation": "*question*.",
      "form": "tap"
    },
    {
      "id": "different-meanings.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to replace.",
      "text": "His father [expired] last year.",
      "explanation": "*passed away*.",
      "form": "tap"
    },
    {
      "id": "different-meanings.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word to replace.",
      "text": "The [updation] of records takes a week.",
      "explanation": "*update*.",
      "form": "tap"
    },
    {
      "id": "different-meanings.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Clear internationally or not?",
      "columns": [
        "Clear",
        "Not clear"
      ],
      "rows": [
        {
          "label": "my cousin",
          "answer": [
            0
          ]
        },
        {
          "label": "my cousin sister",
          "answer": [
            1
          ]
        },
        {
          "label": "Don't worry",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Use common forms.",
      "form": "table"
    },
    {
      "id": "different-meanings.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Clear internationally or not?",
      "columns": [
        "Clear",
        "Not clear"
      ],
      "rows": [
        {
          "label": "I have a question.",
          "answer": [
            0
          ]
        },
        {
          "label": "I have a doubt.",
          "answer": [
            1
          ]
        },
        {
          "label": "eat at a restaurant",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "*doubt* means suspecting something is untrue.",
      "form": "table"
    },
    {
      "id": "different-meanings.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Clear internationally or not?",
      "columns": [
        "Clear",
        "Not clear"
      ],
      "rows": [
        {
          "label": "It's just to pass the time.",
          "answer": [
            0
          ]
        },
        {
          "label": "It's just timepass.",
          "answer": [
            1
          ]
        },
        {
          "label": "She passed away.",
          "answer": [
            0
          ]
        },
        {
          "label": "She expired.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Choose forms everyone understands.",
      "form": "table"
    },
    {
      "id": "different-meanings.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite and type it: *My cousin brother is a doctor.*",
      "fields": [
        {
          "answers": [
            "My cousin is a doctor."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*cousin*.",
      "form": "fix"
    },
    {
      "id": "different-meanings.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Rewrite and type it: *Don't take tension.*",
      "fields": [
        {
          "answers": [
            "Don't worry."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Don't worry*.",
      "form": "fix"
    },
    {
      "id": "different-meanings.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite and type it: *I have one doubt.*",
      "fields": [
        {
          "answers": [
            "I have a question.",
            "I have one question."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a question*.",
      "form": "fix"
    },
    {
      "id": "different-meanings.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite and type it: *We stayed at a hotel and ate at a hotel.*",
      "fields": [
        {
          "answers": [
            "We stayed at a hotel and ate at a restaurant."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Eat at a *restaurant*.",
      "form": "fix"
    },
    {
      "id": "different-meanings.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite and type it: *His grandmother expired yesterday.*",
      "fields": [
        {
          "answers": [
            "His grandmother passed away yesterday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*passed away*.",
      "form": "fix"
    },
    {
      "id": "different-meanings.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite and type it: *Watching cricket is just timepass for me.*",
      "fields": [
        {
          "answers": [
            "Watching cricket is just a way to pass the time for me.",
            "For me, watching cricket is just a way to pass the time.",
            "Watching cricket is just a way of passing the time for me.",
            "Watching cricket is just a hobby for me."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Explain the meaning.",
      "form": "fix"
    },
    {
      "id": "different-meanings.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why might *I have a doubt* confuse an international listener? [2]",
      "modelAnswer": "Internationally, a doubt means you think something may be untrue.\nTo ask for help, say I have a question.",
      "form": "short"
    },
    {
      "id": "different-meanings.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two Indian English words and their international equivalents. [2]",
      "modelAnswer": "Cousin brother becomes cousin.\nHotel, for eating, becomes restaurant (or tension becomes worry).",
      "form": "short"
    },
    {
      "id": "different-meanings.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why choosing international forms matters at work, with an example. [3]",
      "modelAnswer": "Colleagues and clients outside India may misunderstand some Indian English words.\nFor example, his father expired may sound strange; passed away is clear.\nClear, common words avoid confusion and sound professional.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
