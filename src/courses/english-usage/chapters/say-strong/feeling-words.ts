import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Feelings on ladders from mild to strong, matched to the event.

export const feelingWords: Topic = {
  id: "feeling-words",
  ...usageLesson("feeling-words", {
    title: "Feelings: from glad to thrilled",
    summary: "Feelings come in sizes: ladders from mild to strong for happy (glad, pleased, delighted, thrilled), sad (down, upset, miserable, heartbroken), angry (annoyed, furious), worried (nervous, anxious, terrified) and tired (worn out, exhausted); other useful feelings (relieved, proud, grateful, content, homesick); matching the word to the event; and slips like very much happy, I have tension, angry on me and proud for.",
    notes: [
      {
        heading: "Feelings come in sizes",
        text: "*Happy* and *sad* are fine, but **how** happy? Each feeling has a ladder from mild to strong. Pick the step that matches what happened:\n- Your friend got the job: **I'm delighted for you!**\n- You passed the driving test after three tries: **I'm thrilled!**\n- The shop was out of your favourite biscuits: **I'm a bit disappointed.**",
        ladders: [
          { name: "Happy", steps: ["glad", "pleased", "happy", "delighted", "thrilled", "overjoyed"] },
          { name: "Sad", steps: ["down", "upset", "sad", "miserable", "heartbroken", "devastated"] },
        ],
      },
      {
        heading: "Angry, worried and tired",
        text: "Three more ladders you'll use every week:",
        ladders: [
          { name: "Angry", steps: ["annoyed", "irritated", "angry", "furious"] },
          { name: "Worried", steps: ["uneasy", "nervous", "worried", "anxious", "terrified"] },
          { name: "Tired", steps: ["sleepy", "tired", "worn out", "drained", "exhausted"] },
        ],
      },
      {
        heading: "Other useful feelings",
        text: "- **relieved**: when a worry ends (*I'm relieved the results are out*)\n- **proud** of someone or something you did\n- **grateful**: thankful (*I'm grateful for your help*)\n- **content**: calm and satisfied, not excited\n- **disappointed**: something was worse than you hoped\n- **homesick**: missing home\n- **amazed** (good surprise), **shocked** (bad surprise), **stunned** (so surprised you can't speak)",
      },
      {
        heading: "Match the size to the event",
        tone: "tip",
        text: "- **Devastated** and **heartbroken** are for real loss, not a missed bus.\n- **Delighted** suits formal messages: **I'm delighted to accept the offer.**\n- **Tension** in Indian English → **stress** / **worried** in international English: **I'm worried about the interview.** (see Unit 14)\n- Prepositions: **angry with** a person, **angry about** a thing; **proud of**; **worried about**; **excited to** do / **about** a thing.",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *I'm relieved the exam is over.* Natural.\n- *I'm delighted to join the team.* Natural, and good in emails.\n- *I was devastated when I missed the bus.* A bit much: **annoyed**.\n- *I'm overjoyed my parcel came.* A bit much: **glad**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am very much happy* → **I'm really happy.** / **I'm delighted.**\n- *I have tension about the interview* → **I'm worried about the interview.**\n- *She is angry on me* → **She's angry with me.**\n- *I'm proud for my son* → **I'm proud of my son.**\n- *I'm so excited for meet you* → **I'm so excited to meet you.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "delighted / thrilled", meaning: "Very happy / extremely happy and excited." },
        { term: "relieved", meaning: "Happy because a worry has ended." },
        { term: "anxious", meaning: "Very worried." },
        { term: "devastated", meaning: "Extremely sad: real loss only." },
      ],
      points: ["Pick the step that matches the event.", "angry with a person; proud of; worried about.", "Tension → worried / stressed."],
      mistakes: ["very much happy", "I have tension", "angry on me", "proud for"],
      tip: "Ask: how big was what happened? Small event, low step.",
    },
    choose: [
      { name: "job", question: "Your close friend got her dream job. Best reply?", right: ["I'm delighted for you!", "Yes: strong and warm."], wrong: [["I'm content for you.", "*Content* means calm and satisfied: too flat."], ["I'm devastated for you!", "That's extreme sadness."], ["I'm very much happy.", "Not natural: *really happy*."]] },
      { name: "tension", question: "Most international way to say it?", right: ["I'm worried about the interview.", "Yes."], wrong: [["I have tension about the interview.", "Indian English: *worried* / *stressed*."], ["I'm tension for the interview.", "Not correct English."], ["I'm tensioned about the interview.", "Not correct English."]] },
      { name: "size", question: "You missed the bus and will be ten minutes late. Which fits?", right: ["I'm a bit annoyed.", "Yes: a small event, a low step."], wrong: [["I'm devastated.", "Far too strong."], ["I'm furious.", "Too strong for ten minutes."], ["I'm heartbroken.", "For real loss only."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Let your voice match the size of the feeling.",
      lines: ["I'm delighted for you!", "I'm relieved the exam is over.", "I'm a bit nervous about the interview.", "I was absolutely exhausted after the trip.", "I'm really proud of you."],
    },
    message: {
      prompt: "A WhatsApp message to a cousin. Tap every sentence with a **mistake** or a feeling word that's **the wrong size**. There are 4.",
      segments: [
        ok("Big news: I passed the bank exam!", "Correct.", true),
        err(1, "I am very much happy.", "**I'm really happy.** / **I'm thrilled!**"),
        ok("I was so nervous before the results came out.", "Correct."),
        err(2, "Amma had tension for weeks.", "**Amma was worried for weeks.**"),
        ok("Now we're all relieved.", "Correct: a worry ended."),
        err(3, "Appa says he is proud for me.", "**proud of me**."),
        err(4, "I was devastated that the sweets shop was closed when we went to celebrate!", "Too strong for a closed shop: **a bit disappointed**.", true),
      ],
      ideas: ["very much happy → really happy / thrilled", "had tension → was worried", "proud for → proud of", "devastated (closed shop) → a bit disappointed"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *My manager is angry on me.*", answers: ["My manager is angry with me.", "My manager's angry with me."], why: "*angry with* a person." },
      { name: "fix2", question: "Rewrite in international English and type it: *I have tension about my exam.*", answers: ["I'm worried about my exam.", "I am worried about my exam.", "I'm stressed about my exam.", "I am stressed about my exam.", "I'm nervous about my exam.", "I am nervous about my exam.", "I'm anxious about my exam.", "I am anxious about my exam."], why: "*worried* / *stressed about*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose the right word for a feeling?",
      model: "Feelings come in sizes, from mild to strong. Happy goes glad, pleased, happy, delighted, thrilled. Sad goes down, upset, sad, miserable, heartbroken. Angry goes annoyed, angry, furious, and tired goes tired, worn out, exhausted. Pick the step that matches the event: annoyed about a missed bus, devastated only for real loss. Relieved is for when a worry ends. Watch the prepositions: angry with a person, proud of, worried about. Say worried or stressed, not I have tension.",
    },
    exam: {
      sort: { question: "Mild or strong?", columns: ["mild", "strong"], rows: [["glad", 0], ["thrilled", 1], ["annoyed", 0], ["furious", 1]], why: "Glad and annoyed are low steps; thrilled and furious are high." },
      tap: { question: "Tap the wrong word.", text: "I'm so proud [for] my daughter.", why: "*proud of*." },
      fix: { question: "Correct the sentence and type it: *I am very much happy to join.*", answers: ["I am really happy to join.", "I'm really happy to join.", "I am very happy to join.", "I'm very happy to join.", "I am delighted to join.", "I'm delighted to join.", "I am happy to join.", "I'm happy to join."], why: "No *much*: *really happy* / *delighted*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "feeling-words.p-relieved",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The doctor says the test results are normal. You feel:",
      "options": [
        {
          "text": "devastated",
          "feedback": "That's extreme sadness."
        },
        {
          "text": "relieved",
          "correct": true,
          "feedback": "Yes: a worry has ended."
        },
        {
          "text": "furious",
          "feedback": "That's very angry."
        },
        {
          "text": "homesick",
          "feedback": "That's missing home."
        }
      ]
    },
    {
      "id": "feeling-words.p-proud",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We're so proud on you.",
          "feedback": "*proud of*."
        },
        {
          "text": "We're so proud of you.",
          "correct": true,
          "feedback": "Yes: *proud of*."
        },
        {
          "text": "We're so proud to you.",
          "feedback": "*proud of*."
        },
        {
          "text": "We're so proud for you.",
          "feedback": "*proud of*."
        }
      ]
    },
    {
      "id": "feeling-words.p-angry",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He was angry to me for being late.",
          "feedback": "*angry with*."
        },
        {
          "text": "He was angry at for me being late.",
          "feedback": "Not correct English."
        },
        {
          "text": "He was angry with me for being late.",
          "correct": true,
          "feedback": "Yes: *angry with* a person."
        },
        {
          "text": "He was angry on me for being late.",
          "feedback": "*angry with* a person."
        }
      ]
    },
    {
      "id": "feeling-words.p-step",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your friend's phone fell in the sea. Which reply fits best?",
      "options": [
        {
          "text": "Oh no, you must be content!",
          "feedback": "*Content* = calm and satisfied."
        },
        {
          "text": "Oh no, you must be slightly glad!",
          "feedback": "Wrong feeling."
        },
        {
          "text": "Oh no, you must be overjoyed!",
          "feedback": "That's extremely happy."
        },
        {
          "text": "Oh no, you must be so upset!",
          "correct": true,
          "feedback": "Yes: a real loss, a middle step."
        }
      ]
    },
    {
      "id": "feeling-words.p-natural",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Does this sound natural? *I'm devastated: the canteen has run out of samosas.*",
      "options": [
        {
          "text": "A bit much: *I'm a bit disappointed* fits better.",
          "correct": true,
          "feedback": "Yes: devastated is for real loss."
        },
        {
          "text": "Odd: you can't feel anything about samosas.",
          "feedback": "You can: *a bit disappointed*."
        },
        {
          "text": "Natural: devastated is right for food.",
          "feedback": "Far too strong."
        },
        {
          "text": "Natural, but only in writing.",
          "feedback": "Too strong anywhere."
        }
      ]
    },
    {
      "id": "feeling-words.p-ladder",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which list goes from mild to strong?",
      "options": [
        {
          "text": "annoyed, angry, furious",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "furious, angry, annoyed",
          "feedback": "That's strong to mild."
        },
        {
          "text": "angry, annoyed, furious",
          "feedback": "Annoyed is milder than angry."
        },
        {
          "text": "annoyed, furious, angry",
          "feedback": "Furious is the strongest."
        }
      ]
    },
    {
      "id": "feeling-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "I'm very proud [for] my sister.",
      "explanation": "*proud of*.",
      "form": "tap"
    },
    {
      "id": "feeling-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that should change.",
      "text": "I am very [much] happy to see you.",
      "explanation": "*really happy*.",
      "form": "tap"
    },
    {
      "id": "feeling-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to change for international English.",
      "text": "I have a lot of [tension] about the results.",
      "explanation": "*I'm really worried / stressed about…*",
      "form": "tap"
    },
    {
      "id": "feeling-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Don't be angry [on] me, please.",
      "explanation": "*angry with*.",
      "form": "tap"
    },
    {
      "id": "feeling-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that is too strong for the event.",
      "text": "I was [heartbroken] that the lift was out of order.",
      "explanation": "*annoyed* / *a bit irritated*.",
      "form": "tap"
    },
    {
      "id": "feeling-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that doesn't fit: the worry is over.",
      "text": "The flight landed safely and we were all [anxious].",
      "explanation": "*relieved*.",
      "form": "tap"
    },
    {
      "id": "feeling-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Mild or strong?",
      "columns": [
        "mild",
        "strong"
      ],
      "rows": [
        {
          "label": "pleased",
          "answer": [
            0
          ]
        },
        {
          "label": "overjoyed",
          "answer": [
            1
          ]
        },
        {
          "label": "nervous",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Overjoyed is the top of the happy ladder.",
      "form": "table"
    },
    {
      "id": "feeling-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Happy, sad or worried?",
      "columns": [
        "happy",
        "sad",
        "worried"
      ],
      "rows": [
        {
          "label": "delighted",
          "answer": [
            0
          ]
        },
        {
          "label": "miserable",
          "answer": [
            1
          ]
        },
        {
          "label": "anxious",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three ladders.",
      "form": "table"
    },
    {
      "id": "feeling-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "I'm proud of you.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm proud for you.",
          "answer": [
            1
          ]
        },
        {
          "label": "She's angry with me.",
          "answer": [
            0
          ]
        },
        {
          "label": "She's angry on me.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "proud of; angry with.",
      "form": "table"
    },
    {
      "id": "feeling-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I am proud for my team.*",
      "fields": [
        {
          "answers": [
            "I am proud of my team.",
            "I'm proud of my team."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*proud of*.",
      "form": "fix"
    },
    {
      "id": "feeling-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She is angry on her brother.*",
      "fields": [
        {
          "answers": [
            "She is angry with her brother.",
            "She's angry with her brother."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*angry with*.",
      "form": "fix"
    },
    {
      "id": "feeling-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite in international English and type it: *My father has tension about his health.*",
      "fields": [
        {
          "answers": [
            "My father is worried about his health.",
            "My father's worried about his health.",
            "My father is stressed about his health.",
            "My father is anxious about his health."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*worried about*.",
      "form": "fix"
    },
    {
      "id": "feeling-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I'm so excited for meet you.*",
      "fields": [
        {
          "answers": [
            "I'm so excited to meet you.",
            "I am so excited to meet you.",
            "I'm really excited to meet you."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*excited to* + verb.",
      "form": "fix"
    },
    {
      "id": "feeling-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Choose a better-sized word and type the sentence: *I'm devastated that it's raining today.*",
      "fields": [
        {
          "answers": [
            "I'm a bit disappointed that it's raining today.",
            "I'm disappointed that it's raining today.",
            "I'm a bit annoyed that it's raining today.",
            "I'm annoyed that it's raining today.",
            "I'm a bit sad that it's raining today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Rain is a small event.",
      "form": "fix"
    },
    {
      "id": "feeling-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Use one word for *very happy* and type the sentence: *We are very happy with the results.*",
      "fields": [
        {
          "answers": [
            "We are delighted with the results.",
            "We're delighted with the results.",
            "We are thrilled with the results.",
            "We're thrilled with the results."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*delighted* / *thrilled*.",
      "form": "fix"
    },
    {
      "id": "feeling-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Put *glad*, *thrilled* and *happy* in order from mild to strong, and use one in a sentence. [2]",
      "modelAnswer": "Glad, happy, thrilled.\nFor example: I'm thrilled I got the job.",
      "form": "short"
    },
    {
      "id": "feeling-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What does *relieved* mean? Give a situation. [2]",
      "modelAnswer": "Relieved means happy because a worry has ended.\nFor example, when your medical results come back normal.",
      "form": "short"
    },
    {
      "id": "feeling-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why is it important to match the feeling word to the size of the event? Give an example. [3]",
      "modelAnswer": "A word that's too strong sounds odd or even funny.\nDevastated is for real loss, not a missed bus.\nFor a small problem say a bit annoyed or a bit disappointed.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
