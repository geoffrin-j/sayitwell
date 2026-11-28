import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure). If: real possibilities and imagined situations.

export const ifReal: Topic = {
  id: "if-real",
  ...usageLesson("if-real", {
    title: "If it rains, we'll stay home: real and imagined",
    summary: "Two kinds of if: real possibilities (If it rains, we'll stay home: present after if, will in the other part) and imagined situations (If I had more time, I would learn French: past after if, would in the other part); unless for if not; If I were you for advice; and slips like If it will rain, If I would have money, Unless you don't hurry and mixing the two patterns.",
    notes: [
      {
        heading: "Real: something that may happen",
        text: "**If** + present, **will** + verb:\n- **If** it **rains**, we**'ll stay** home.\n- **If** you **call** before six, I**'ll be** free.\nNo *will* after *if*, just like after *when* (see Unit 8):\n- *If it will rain…* ✗ → **If it rains…** ✓",
      },
      {
        heading: "Imagined: not true now, or unlikely",
        text: "**If** + past, **would** + verb:\n- **If** I **had** more time, I **would learn** French. (I don't have time.)\n- **If** we **lived** in Kochi, we**'d go** to the beach every week. (We don't.)\nThe past here doesn't mean past time; it means *not real*.\nNo *would* after *if*:\n- *If I would have money…* ✗ → **If I had money…** ✓",
      },
      {
        heading: "Advice and unless",
        tone: "tip",
        text: "- **If I were you, I'd** take the train. (*If I was you* is common in speech; *were* is safer in writing.)\n- **unless** = **if not**: **Unless** you hurry, you'll miss the bus. (= If you don't hurry…)\n  Don't add another *not*: *Unless you don't hurry…* ✗",
      },
      {
        heading: "Which one?",
        tone: "example",
        text: "- *If I get the job, I'll move to Bengaluru.* Real: you might get it.\n- *If I got the job, I'd move to Bengaluru.* Imagined: you think it's unlikely.\nBoth are correct; they show how likely you think it is.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *If it will rain, the match will be cancelled.* → **If it rains, the match will be cancelled.**\n- *If I would have a car, I would drive to work.* → **If I had a car, I would drive to work.**\n- *Unless you don't book now, there will be no seats.* → **Unless you book now, …** / **If you don't book now, …**\n- *If I had time, I will help you.* → **If I had time, I would help you.** (don't mix the two)",
      },
    ],
    sheet: {
      definitions: [
        { term: "Real", meaning: "If + present, will: If it rains, we'll stay home." },
        { term: "Imagined", meaning: "If + past, would: If I had time, I'd help." },
        { term: "unless", meaning: "If not (no extra not)." },
        { term: "If I were you, I'd…", meaning: "Giving advice." },
      ],
      points: ["No will or would right after if.", "Don't mix the two patterns.", "Real or imagined shows how likely you think it is."],
      mistakes: ["If it will rain", "If I would have", "Unless you don't", "If I had time, I will"],
      tip: "Say one real plan with if and one dream with if… would.",
    },
    choose: [
      { name: "rain", question: "Which is correct?", right: ["If it rains tomorrow, we'll cancel the picnic.", "Yes: present after *if*."], wrong: [["If it will rain tomorrow, we'll cancel the picnic.", "No *will* after *if*."], ["If it rained tomorrow, we'll cancel the picnic.", "Mixed patterns."], ["If it is raining tomorrow, we cancel the picnic will.", "Not correct."]] },
      { name: "had", question: "You don't have a car. Which is correct?", right: ["If I had a car, I would drive to work.", "Yes: imagined."], wrong: [["If I would have a car, I would drive to work.", "No *would* after *if*."], ["If I have a car, I would drive to work.", "Mixed patterns."], ["If I had a car, I will drive to work.", "Mixed patterns."]] },
      { name: "unless", question: "*Unless you leave now, you'll be late.* means:", right: ["If you don't leave now, you'll be late.", "Yes: unless = if not."], wrong: [["If you leave now, you'll be late.", "Opposite."], ["Because you leave now, you'll be late.", "No."], ["Although you leave now, you'll be late.", "No."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then say one real plan and one dream of your own.",
      lines: ["If it rains, we'll stay home.", "If you call before six, I'll be free.", "If I had more time, I'd learn French.", "If I were you, I'd take the train.", "Unless you hurry, you'll miss the bus."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["If it rains, we'll stay home."], why: "Real: present after *if*, *will* after." },
      { name: "ord2", question: "Put the words in order.", answers: ["If I were you, I'd apply."], why: "Advice: *If I were you, I'd…*" },
    ],
    message: {
      prompt: "A message about weekend plans. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Hi Sana, about Saturday:", "Correct.", true),
        err(1, "If the weather will be good, let's go to Athirappilly.", "**If the weather is good, …**"),
        err(2, "If I would have a car, I would drive us, but I don't.", "**If I had a car, …**"),
        ok("So we'll take the 7 am bus.", "Correct."),
        err(3, "Unless you don't come by 6:45, we'll miss it.", "**Unless you come by 6:45, …** / **If you don't come…**"),
        err(4, "If I had more money, I will book a resort for the night!", "Imagined: **…I would book a resort…**"),
      ],
      ideas: ["If the weather will be → If the weather is", "If I would have → If I had", "Unless you don't come → Unless you come", "If I had… I will → I would"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *If it will rain, I'll take an umbrella.*", answers: ["If it rains, I'll take an umbrella.", "If it rains, I will take an umbrella.", "I'll take an umbrella if it rains."], why: "No *will* after *if*." },
      { name: "fix2", question: "Correct the sentence and type it: *If I would know her number, I would call her.*", answers: ["If I knew her number, I would call her.", "If I knew her number, I'd call her.", "I would call her if I knew her number."], why: "Imagined: *If I knew…*" },
    ],
    teach: {
      prompt: "Teach it: what are the two kinds of if-sentence?",
      model: "Real if-sentences are about things that may happen: if plus the present, then will. If it rains, we'll stay home. Imagined if-sentences are about things that aren't true or are unlikely: if plus the past, then would. If I had more time, I would learn French. Never put will or would straight after if, and don't mix the two patterns. Unless means if not, so don't add another not. For advice, say If I were you, I'd…",
    },
    exam: {
      sort: { question: "Real or imagined?", columns: ["real", "imagined"], rows: [["If it rains, we'll stay home.", 0], ["If I won the lottery, I'd travel.", 1], ["If you call, I'll answer.", 0], ["If I were taller, I'd play basketball.", 1]], why: "Present + will is real; past + would is imagined." },
      tap: { question: "Tap the extra word.", text: "If you [will] need help, call me.", why: "*If you need help…*" },
      fix: { question: "Correct the sentence and type it: *Unless you don't study, you won't pass.*", answers: ["Unless you study, you won't pass.", "If you don't study, you won't pass."], why: "*unless* = if not." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "if-real.p-rains",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*If it ___ tomorrow, we'll stay home.*",
      "options": [
        {
          "text": "will rain",
          "feedback": "No *will* after *if*."
        },
        {
          "text": "rained",
          "feedback": "That's the imagined pattern."
        },
        {
          "text": "rains",
          "correct": true,
          "feedback": "Yes: present after *if*."
        },
        {
          "text": "would rain",
          "feedback": "No *would* after *if*."
        }
      ]
    },
    {
      "id": "if-real.p-had",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*If I ___ more money, I would buy a scooter.* (I don't)",
      "options": [
        {
          "text": "will have",
          "feedback": "No *will* after *if*."
        },
        {
          "text": "had",
          "correct": true,
          "feedback": "Yes: imagined."
        },
        {
          "text": "have",
          "feedback": "Real pattern; mixed."
        },
        {
          "text": "would have",
          "feedback": "No *would* after *if*."
        }
      ]
    },
    {
      "id": "if-real.p-unless",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Unless you hurry* means:",
      "options": [
        {
          "text": "If you don't hurry",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "If you hurry",
          "feedback": "Opposite."
        },
        {
          "text": "Because you hurry",
          "feedback": "No."
        },
        {
          "text": "Although you hurry",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "if-real.p-were",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to give advice?",
      "options": [
        {
          "text": "If I am you, I'll see a doctor.",
          "feedback": "Not for advice."
        },
        {
          "text": "If I would be you, I'd see a doctor.",
          "feedback": "No *would* after *if*."
        },
        {
          "text": "If I were you, I will see a doctor.",
          "feedback": "Mixed patterns."
        },
        {
          "text": "If I were you, I'd see a doctor.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "if-real.p-mix",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "If I have time, I would help you.",
          "feedback": "Mixed patterns."
        },
        {
          "text": "If I had time, I would help you.",
          "correct": true,
          "feedback": "Yes: past + would."
        },
        {
          "text": "If I had time, I will help you.",
          "feedback": "Mixed patterns."
        },
        {
          "text": "If I would have time, I would help you.",
          "feedback": "No *would* after *if*."
        }
      ]
    },
    {
      "id": "if-real.p-likely",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You think you'll probably get the job. Which fits best?",
      "options": [
        {
          "text": "If I get the job, I'll move to Pune.",
          "correct": true,
          "feedback": "Yes: real, likely."
        },
        {
          "text": "If I got the job, I'd move to Pune.",
          "feedback": "Sounds unlikely."
        },
        {
          "text": "If I will get the job, I'll move to Pune.",
          "feedback": "Not correct."
        },
        {
          "text": "If I would get the job, I'll move to Pune.",
          "feedback": "Not correct."
        }
      ]
    },
    {
      "id": "if-real.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "If it [will] rain, take an umbrella.",
      "explanation": "*If it rains…*",
      "form": "tap"
    },
    {
      "id": "if-real.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "If I [would] have a car, I'd drive.",
      "explanation": "*If I had a car…*",
      "form": "tap"
    },
    {
      "id": "if-real.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "Unless you [don't] book today, the seats will go.",
      "explanation": "*Unless you book…*",
      "form": "tap"
    },
    {
      "id": "if-real.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that mixes the patterns.",
      "text": "If I had more space, I [will] get a dog.",
      "explanation": "*would*.",
      "form": "tap"
    },
    {
      "id": "if-real.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that mixes the patterns.",
      "text": "If you leave now, you [would] catch the bus.",
      "explanation": "*will* (real).",
      "form": "tap"
    },
    {
      "id": "if-real.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "If I [am] you, I'd accept the offer.",
      "explanation": "*were*.",
      "form": "tap"
    },
    {
      "id": "if-real.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Real or imagined?",
      "columns": [
        "real",
        "imagined"
      ],
      "rows": [
        {
          "label": "If it rains, we'll stay in.",
          "answer": [
            0
          ]
        },
        {
          "label": "If I were rich, I'd travel.",
          "answer": [
            1
          ]
        },
        {
          "label": "If you ask, she'll help.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Present + will = real; past + would = imagined.",
      "form": "table"
    },
    {
      "id": "if-real.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "If it rains, we'll stay in.",
          "answer": [
            0
          ]
        },
        {
          "label": "If it will rain, we'll stay in.",
          "answer": [
            1
          ]
        },
        {
          "label": "If I had time, I'd come.",
          "answer": [
            0
          ]
        },
        {
          "label": "If I would have time, I'd come.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "No will or would after if.",
      "form": "table"
    },
    {
      "id": "if-real.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which ending fits?",
      "columns": [
        "…I'll call you.",
        "…I'd call you."
      ],
      "rows": [
        {
          "label": "If I have time, ___",
          "answer": [
            0
          ]
        },
        {
          "label": "If I had your number, ___",
          "answer": [
            1
          ]
        },
        {
          "label": "If the meeting ends early, ___",
          "answer": [
            0
          ]
        },
        {
          "label": "If I were in Kochi, ___",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Match the pattern.",
      "form": "table"
    },
    {
      "id": "if-real.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *If it will rain, we will stay home.*",
      "fields": [
        {
          "answers": [
            "If it rains, we will stay home.",
            "If it rains, we'll stay home.",
            "We'll stay home if it rains."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*If it rains…*",
      "form": "fix"
    },
    {
      "id": "if-real.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "If you call me, I'll come."
      ],
      "explanation": "Real: present after *if*, *will* after.",
      "form": "fix"
    },
    {
      "id": "if-real.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *If I would have time, I would learn guitar.*",
      "fields": [
        {
          "answers": [
            "If I had time, I would learn guitar.",
            "If I had time, I'd learn guitar.",
            "If I had time, I would learn the guitar.",
            "If I had time, I'd learn the guitar."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*If I had…*",
      "form": "fix"
    },
    {
      "id": "if-real.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Unless you don't hurry, you'll be late.*",
      "fields": [
        {
          "answers": [
            "Unless you hurry, you'll be late.",
            "Unless you hurry, you will be late.",
            "If you don't hurry, you'll be late.",
            "If you don't hurry, you will be late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*unless* = if not.",
      "form": "fix"
    },
    {
      "id": "if-real.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "If I had a car, I would drive."
      ],
      "explanation": "Imagined: past after *if*, *would* after.",
      "form": "fix"
    },
    {
      "id": "if-real.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Give advice with *If I were you* and type it: (take the morning train)",
      "fields": [
        {
          "answers": [
            "If I were you, I'd take the morning train.",
            "If I were you, I would take the morning train."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*If I were you, I'd…*",
      "form": "fix"
    },
    {
      "id": "if-real.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give an example of a real if-sentence and an imagined one. [2]",
      "modelAnswer": "Real: If it rains, we'll stay home.\nImagined: If I had more time, I would learn French.",
      "form": "short"
    },
    {
      "id": "if-real.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *If it will rain* wrong? Correct it. [2]",
      "modelAnswer": "After if, use the present for the future, not will.\nSay: If it rains, we'll stay home.",
      "form": "short"
    },
    {
      "id": "if-real.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between *If I get the job, I'll…* and *If I got the job, I'd…*. [3]",
      "modelAnswer": "Both are about the future.\nIf I get the job, I'll… means you think it's quite possible.\nIf I got the job, I'd… means you think it's unlikely.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
