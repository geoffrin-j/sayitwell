import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 17 (Say it better: everyday upgrades). Precise words for interesting/boring and easy/hard, with -ed/-ing.

export const difficultyWords: Topic = {
  id: "difficulty-words",
  ...usageLesson("difficulty-words", {
    title: "Interesting, boring, easy and hard: say it better",
    summary: "Precise words for how things feel: fascinating, engaging, eye-opening, gripping; dull, tedious, repetitive, dry; simple, straightforward, manageable, user-friendly; challenging, demanding, tricky, complicated, confusing, overwhelming; which word fits which thing (a demanding job, a tricky question, a confusing form); and -ed or -ing (I'm bored, the class is boring; I'm confused, the form is confusing).",
    notes: [
      {
        heading: "More than interesting and boring",
        text: "**Interesting** (Everyday) → stronger and more exact:\n- **fascinating**: very interesting\n- **engaging**: holds your attention (an engaging speaker)\n- **eye-opening**: teaches you something surprising\n- **gripping**: exciting, you can't stop (a gripping match, a gripping novel)\n- **thought-provoking** (Advanced): makes you think hard\n**Boring** (Everyday) → more exact:\n- **dull**: not interesting at all\n- **tedious**: long and boring (tasks: data entry)\n- **repetitive**: the same thing again and again\n- **dry**: without life (lectures, textbooks)",
      },
      {
        heading: "More than easy and hard",
        text: "**Easy** → **simple**, **straightforward** (no surprises), **manageable** (you can cope), **user-friendly** (apps, machines)\n**Hard** → choose what kind of hard:\n- **challenging**: difficult but worth it (sounds positive)\n- **demanding**: needs a lot of time or effort (jobs, courses, people)\n- **tricky**: difficult in a small, clever way (a tricky question)\n- **complicated**: has many parts\n- **confusing**: hard to understand\n- **overwhelming**: too much at once\n- **exhausting**: very tiring",
      },
      {
        heading: "-ed for you, -ing for the thing",
        tone: "tip",
        text: "The **-ed** word is how you **feel**; the **-ing** word is what **causes** it:\n- I'm **bored**. The class is **boring**.\n- I'm **confused**. The form is **confusing**.\n- I'm **interested** in design. The talk was **interesting**.\n- I'm **tired**. The trip was **tiring**.\n*I am boring* means you make other people bored!",
      },
      {
        heading: "Make the word fit",
        tone: "tip",
        text: "- A job or a boss is **demanding**; a question is **tricky**; a form is **confusing**; a process with many steps is **complicated**.\n- **Challenging** sounds positive: good for a course or project you're proud of.\n- An app is **user-friendly**; a person is **approachable** (not user-friendly).",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *The workshop was eye-opening.* Natural.\n- *Filling in this form is tedious.* Natural.\n- *The bus timetable is gripping.* Odd: gripping is for matches and stories.\n- *My new job is demanding but rewarding.* Natural.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am very boring in this class* → **I am very bored in this class.**\n- *I'm confusing about the form* → **I'm confused about the form.**\n- *This form is very much confusing* → **This form is really confusing.**\n- *The exam was very tricky and difficult and hard* → choose one: **The exam was tricky.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "tedious", meaning: "Long and boring (tasks)." },
        { term: "challenging / demanding", meaning: "Hard but worth it / needs lots of effort." },
        { term: "tricky / confusing", meaning: "Hard in a small, clever way / hard to understand." },
        { term: "-ed / -ing", meaning: "I'm bored (feeling); the class is boring (cause)." },
      ],
      points: ["Say what kind of hard: demanding, tricky, confusing.", "Challenging sounds positive.", "-ed for the person, -ing for the thing."],
      mistakes: ["I am boring (meaning bored)", "I'm confusing (meaning confused)", "very much confusing"],
      tip: "Ask: what makes it hard or boring? Long, unclear, too much? That's your word.",
    },
    choose: [
      { name: "bored", question: "The lecture went on for two hours. Which is correct?", right: ["I was so bored.", "Yes: *-ed* is how you feel."], wrong: [["I was so boring.", "That means you made others bored."], ["I was so bore.", "Not a correct form."], ["I was so boredom.", "*Boredom* is a noun."]] },
      { name: "job", question: "Your job needs long hours and lots of effort, but you like it. Best word?", right: ["demanding", "Yes: needs a lot of effort."], wrong: [["user-friendly", "That's for apps and machines."], ["tedious", "That means long and boring."], ["gripping", "That's for matches and stories."]] },
      { name: "form", question: "Which is most natural about a government form with unclear instructions?", right: ["The form is really confusing.", "Yes."], wrong: [["The form is really confused.", "*Confused* is how a person feels."], ["The form is really gripping.", "*Gripping* is for exciting stories."], ["The form is really challenging and rewarding.", "Too positive for a bad form."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Notice the difference between the -ed and -ing words.",
      lines: ["I'm bored. The class is boring.", "I'm confused. The form is confusing.", "The workshop was eye-opening.", "My new job is demanding but rewarding.", "That's a tricky question."],
    },
    message: {
      prompt: "A student's message about a training course. Tap every sentence with a **mistake** or a word that **doesn't fit**. There are 4.",
      segments: [
        ok("Week one of the data course is done.", "Correct.", true),
        err(1, "The first lecture was very dry and I was boring.", "**…and I was bored.**"),
        ok("But the workshop on Thursday was eye-opening.", "Correct."),
        err(2, "The software is very much confusing at first.", "**The software is really confusing at first.**"),
        err(3, "The trainer is very user-friendly, so I ask her lots of questions.", "*User-friendly* is for apps: **approachable**."),
        err(4, "Typing in the sample data was gripping.", "Typing data is **tedious**, not gripping."),
        ok("Overall it's challenging, but I'm enjoying it.", "Correct: *challenging* sounds positive.", true),
      ],
      ideas: ["I was boring → I was bored", "very much confusing → really confusing", "user-friendly trainer → approachable", "gripping data entry → tedious"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *I am very boring in maths class.*", answers: ["I am very bored in maths class.", "I'm very bored in maths class.", "I am very bored in the maths class.", "I'm very bored in the maths class."], why: "*Bored* = how you feel." },
      { name: "fix2", question: "Correct the sentence and type it: *I'm confusing about the new rules.*", answers: ["I'm confused about the new rules.", "I am confused about the new rules."], why: "*Confused* = how you feel." },
    ],
    teach: {
      prompt: "Teach it: how do you say what kind of hard or boring something is, and when do you use -ed or -ing?",
      model: "Instead of hard, say what kind: challenging (hard but worth it), demanding (lots of effort, like a job), tricky (a small, clever difficulty, like a question), complicated (many parts) or confusing (hard to understand). Instead of boring, say dull, tedious for long tasks, repetitive, or dry for lectures. For interesting, try fascinating, engaging, eye-opening or gripping. The -ed word is how a person feels and the -ing word is what causes it: I'm bored because the class is boring. I am boring means you make others bored.",
    },
    exam: {
      sort: { question: "-ed or -ing?", columns: ["-ed (how I feel)", "-ing (what causes it)"], rows: [["I'm ___ (bore)", 0], ["The film was ___ (bore)", 1], ["The rules are ___ (confuse)", 1], ["We were ___ (tire)", 0]], why: "bored, boring, confusing, tired." },
      tap: { question: "Tap the wrong word.", text: "Sorry, I'm [confusing]: which form do I fill in?", why: "*confused*." },
      fix: { question: "Correct the sentence and type it: *The trip was very tired.*", answers: ["The trip was very tiring.", "The trip was really tiring.", "The trip was tiring.", "The trip was exhausting."], why: "The thing causes it: *tiring*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "difficulty-words.p-bored",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I'm bored.",
          "correct": true,
          "feedback": "Yes: how you feel."
        },
        {
          "text": "I'm boring.",
          "feedback": "That means you make others bored."
        },
        {
          "text": "I'm bore.",
          "feedback": "Not a correct form."
        },
        {
          "text": "I'm boredom.",
          "feedback": "*Boredom* is a noun."
        }
      ]
    },
    {
      "id": "difficulty-words.p-app",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The app is easy for anyone to use. It's:",
      "options": [
        {
          "text": "approachable",
          "feedback": "That's for people."
        },
        {
          "text": "tedious",
          "feedback": "That means long and boring."
        },
        {
          "text": "demanding",
          "feedback": "That means needs effort."
        },
        {
          "text": "user-friendly",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "difficulty-words.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A short interview question that's difficult in a clever way is:",
      "options": [
        {
          "text": "tricky",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "tedious",
          "feedback": "That's long and boring."
        },
        {
          "text": "overwhelming",
          "feedback": "That's too much at once."
        },
        {
          "text": "gripping",
          "feedback": "That's exciting."
        }
      ]
    },
    {
      "id": "difficulty-words.p-confused",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "The rules are confused, so I'm confusing.",
          "feedback": "Swapped."
        },
        {
          "text": "The rules are confused, so I'm confused.",
          "feedback": "The rules are *confusing*."
        },
        {
          "text": "The rules are confusing, so I'm confusing.",
          "feedback": "You feel *confused*."
        },
        {
          "text": "The rules are confusing, so I'm confused.",
          "correct": true,
          "feedback": "Yes: -ing for the cause, -ed for the feeling."
        }
      ]
    },
    {
      "id": "difficulty-words.p-data",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Typing 500 rows of the same kind of data is:",
      "options": [
        {
          "text": "eye-opening",
          "feedback": "That teaches something surprising."
        },
        {
          "text": "gripping",
          "feedback": "That's exciting."
        },
        {
          "text": "tedious",
          "correct": true,
          "feedback": "Yes: long and boring."
        },
        {
          "text": "user-friendly",
          "feedback": "That's for apps."
        }
      ]
    },
    {
      "id": "difficulty-words.p-positive",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word sounds the most positive about a hard course you're proud of?",
      "options": [
        {
          "text": "challenging",
          "correct": true,
          "feedback": "Yes: difficult but worth it."
        },
        {
          "text": "confusing",
          "feedback": "Negative: hard to understand."
        },
        {
          "text": "tedious",
          "feedback": "Negative: long and boring."
        },
        {
          "text": "overwhelming",
          "feedback": "Negative: too much at once."
        }
      ]
    },
    {
      "id": "difficulty-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "The movie was so long that I was [boring].",
      "explanation": "*bored*.",
      "form": "tap"
    },
    {
      "id": "difficulty-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I'm [confusing] about the new timetable.",
      "explanation": "*confused*.",
      "form": "tap"
    },
    {
      "id": "difficulty-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "The tax form is very [much] confusing.",
      "explanation": "*really confusing*.",
      "form": "tap"
    },
    {
      "id": "difficulty-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that doesn't fit a person.",
      "text": "My new manager is very [user-friendly].",
      "explanation": "*approachable*.",
      "form": "tap"
    },
    {
      "id": "difficulty-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit.",
      "text": "Copying the attendance into the register was [gripping].",
      "explanation": "*tedious*.",
      "form": "tap"
    },
    {
      "id": "difficulty-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "After the twelve-hour shift we were all [exhausting].",
      "explanation": "*exhausted* (how we felt).",
      "form": "tap"
    },
    {
      "id": "difficulty-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "-ed or -ing?",
      "columns": [
        "-ed (feeling)",
        "-ing (cause)"
      ],
      "rows": [
        {
          "label": "I'm ___ (bore)",
          "answer": [
            0
          ]
        },
        {
          "label": "a ___ film (bore)",
          "answer": [
            1
          ]
        },
        {
          "label": "a ___ form (confuse)",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "bored, boring, confusing.",
      "form": "table"
    },
    {
      "id": "difficulty-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Interesting or boring?",
      "columns": [
        "interesting",
        "boring"
      ],
      "rows": [
        {
          "label": "fascinating",
          "answer": [
            0
          ]
        },
        {
          "label": "tedious",
          "answer": [
            1
          ]
        },
        {
          "label": "eye-opening",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Fascinating and eye-opening are praise.",
      "form": "table"
    },
    {
      "id": "difficulty-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which word fits?",
      "columns": [
        "demanding",
        "tricky",
        "user-friendly"
      ],
      "rows": [
        {
          "label": "a job with long hours",
          "answer": [
            0
          ]
        },
        {
          "label": "a puzzle with a clever catch",
          "answer": [
            1
          ]
        },
        {
          "label": "an easy banking app",
          "answer": [
            2
          ]
        },
        {
          "label": "a strict, busy boss",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Jobs and people are demanding; questions are tricky; apps are user-friendly.",
      "form": "table"
    },
    {
      "id": "difficulty-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I am boring in this meeting.*",
      "fields": [
        {
          "answers": [
            "I am bored in this meeting.",
            "I'm bored in this meeting."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Bored* = feeling.",
      "form": "fix"
    },
    {
      "id": "difficulty-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *The film was very bored.*",
      "fields": [
        {
          "answers": [
            "The film was very boring.",
            "The film was really boring.",
            "The film was boring.",
            "The film was so boring."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "The film causes it: *boring*.",
      "form": "fix"
    },
    {
      "id": "difficulty-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I'm confusing about the instructions.*",
      "fields": [
        {
          "answers": [
            "I'm confused about the instructions.",
            "I am confused about the instructions."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Confused*.",
      "form": "fix"
    },
    {
      "id": "difficulty-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Our new manager is very user-friendly.*",
      "fields": [
        {
          "answers": [
            "Our new manager is very approachable.",
            "Our new manager is really approachable.",
            "Our new manager is approachable.",
            "Our new manager is very friendly.",
            "Our new manager is really friendly."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "People are *approachable*.",
      "form": "fix"
    },
    {
      "id": "difficulty-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Use one word for *long and boring* and type the sentence: *Entering the receipts is long and boring.*",
      "fields": [
        {
          "answers": [
            "Entering the receipts is tedious.",
            "Entering the receipts is very tedious.",
            "Entering the receipts is really tedious."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Tedious*.",
      "form": "fix"
    },
    {
      "id": "difficulty-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *We were exhausting after the trek.*",
      "fields": [
        {
          "answers": [
            "We were exhausted after the trek.",
            "We were really exhausted after the trek.",
            "We were completely exhausted after the trek."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Exhausted* = how we felt.",
      "form": "fix"
    },
    {
      "id": "difficulty-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the difference between *bored* and *boring*, with an example. [2]",
      "modelAnswer": "Bored is how a person feels; boring is what causes it.\nFor example: The lecture was boring, so I was bored.",
      "form": "short"
    },
    {
      "id": "difficulty-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two words for *hard*, with something each fits. [2]",
      "modelAnswer": "Demanding fits a job or a boss.\nTricky fits a question (or confusing fits a form).",
      "form": "short"
    },
    {
      "id": "difficulty-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why might you call a course *challenging* rather than *difficult* or *confusing*? [3]",
      "modelAnswer": "Challenging sounds positive: hard but worth it.\nDifficult is neutral, and confusing is negative: hard to understand.\nSo challenging suits a course you're proud of or enjoying.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
