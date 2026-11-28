import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 31 (Casual: family and friends). Helping children with English.

export const helpingChildren: Topic = {
  id: "helping-children",
  ...usageLesson("helping-children", {
    title: "Helping children with English at home",
    summary: "Supporting a child's English even if your own English is still growing: reading together (pointing at pictures, asking What do you think happens next?), praising effort, not just marks (You worked really hard on that), homework help that asks rather than tells (What does the question want? Can you show me where it says that?), using a little English at home every day (simple routines, songs, labels), not laughing at mistakes, learning together, and slips like Why you got only 7 marks?, Read without mistakes and correcting every word.",
    workshop: "Choose encouraging lines, fix the slips, then practise reading-time questions aloud.",
    notes: [
      {
        heading: "Read together",
        text: "Ten minutes a day matters more than one long session a week.\n- Point and name: **What's this? Yes, it's a boat!**\n- Ask, don't test: **What do you think happens next? Why is she sad?**\n- Let them read to you, and enjoy it: **I love that part. Read it again?**\nIt's fine if your English isn't perfect. You're showing that reading is fun.",
      },
      {
        heading: "Praise effort",
        text: "Praise the work, not just the marks:\n- **You worked really hard on that.**\n- **I can see you checked your spelling this time.**\n- **That's a much better sentence than last week.**\nNot: *Why only 7 marks?* (they hear: *you're not good enough*)",
      },
      {
        heading: "Homework help: ask, don't tell",
        text: "- **What does the question want you to do?**\n- **Can you show me where it says that in the story?**\n- **Read it aloud to me. Does it sound right?**\n- **Let's look it up together.**\nIf you don't know, say so: **I'm not sure. Let's find out together.** That's a great lesson in itself.",
      },
      {
        heading: "A little English every day",
        text: "- Short routines: **Time to brush your teeth! / Shoes on, please. / What did you do at school today?**\n- Songs, rhymes, children's videos in English, and the same in your own language too\n- Labels on things around the house for young children\nNever laugh at mistakes. Repeat the right version naturally: *I goed to the park.* → **Oh, you went to the park? Lovely!**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Why you got only 7 marks?* → **You got 7. Which question was hardest?**\n- *Read without mistakes!* → **Have a go; we'll fix it together.**\n- Correcting every single word → correct one thing, praise the rest\n- Doing the homework for them\n- Laughing at a mistake → repeat the correct version kindly",
      },
    ],
    sheet: {
      definitions: [{ term: "praise effort", meaning: "Notice the work and the trying, not just the result." }],
      points: ["Read together a little every day; ask, don't test.", "Praise effort, not just marks.", "Homework: ask questions; find out together."],
      mistakes: ["Why only 7 marks?", "correcting every word", "laughing at mistakes"],
      tip: "Repeat the right version kindly, without saying *wrong*.",
    },
    choose: [
      { name: "marks", question: "Your son got 7 out of 10 in a spelling test. Best response?", right: ["Well done for practising. Which words were hardest?", "Yes: effort, then a helpful question."], wrong: [["Why you got only 7 marks?", "Discouraging, and not natural English."], ["Your cousin got 10.", "Comparing hurts."], ["7 is bad.", "Discouraging."]] },
      { name: "homework", question: "Your daughter asks you the answer to a reading question. Best help?", right: ["Can you show me where it talks about that in the story?", "Yes: ask, don't tell."], wrong: [["write the answer for her", "She doesn't learn."], ["Find it yourself.", "Unhelpful."], ["I don't know English, ask your teacher.", "You can still help by asking."]] },
      { name: "mistake", question: "Your child says *I goed to the park.* Kind response?", right: ["Oh, you went to the park? Lovely!", "Yes: repeat the right version naturally."], wrong: [["Wrong! It's went!", "Harsh."], ["laugh", "Never."], ["say nothing ever", "A natural repeat helps."]] },
    ],
    speak: {
      prompt: "Practise these reading-time lines aloud, as if reading with a child.",
      lines: ["What do you think happens next?", "Why do you think she's sad?", "I love that part. Shall we read it again?", "You worked really hard on that.", "I'm not sure. Let's find out together."],
    },
    fixes: [
      { name: "marks-fix", question: "Make it encouraging and type it: *Why you got only 7 marks?* (start *You got 7*)", answers: ["You got 7. Which question was hardest?", "You got 7! Which question was hardest?", "You got 7. Well done for trying."], why: "Effort, then a question." },
    ],
    teach: {
      prompt: "Teach it: how can parents help children with English at home?",
      model: "Read together for a few minutes every day, pointing at pictures and asking questions like What do you think happens next?, not testing. Praise effort, not just marks: You worked really hard on that. For homework, ask questions instead of giving answers: What does the question want? If you don't know, say Let's find out together. Use a little English in daily routines, and when a child makes a mistake, repeat the right version kindly instead of saying wrong or laughing.",
    },
    exam: {
      sort: { question: "Encouraging or discouraging?", columns: ["encouraging", "discouraging"], rows: [["You worked really hard on that.", 0], ["Why only 7 marks?", 1], ["Let's find out together.", 0], ["Your cousin did better.", 1]], why: "Encourage effort." },
      tap: { question: "Tap the harsh correction.", text: "Child: *I goed to school.* Parent: [Wrong! Say went!]", why: "*Oh, you went to school? Great!*" },
      fix: { question: "Type the missing word: *Let's find it ___ together.*", answers: ["out"], why: "*find out*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "helping-children.p-read",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How often is reading together most useful?",
      "options": [
        {
          "text": "never",
          "feedback": "No."
        },
        {
          "text": "only before exams",
          "feedback": "No."
        },
        {
          "text": "a few minutes every day",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "one long session a month",
          "feedback": "Little and often."
        }
      ]
    },
    {
      "id": "helping-children.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best question while reading a story with a child?",
      "options": [
        {
          "text": "What do you think happens next?",
          "correct": true,
          "feedback": "Yes: ask, don't test."
        },
        {
          "text": "Spell *elephant* now.",
          "feedback": "Testing."
        },
        {
          "text": "Read without mistakes.",
          "feedback": "Pressure."
        },
        {
          "text": "Why you can't read fast?",
          "feedback": "Discouraging."
        }
      ]
    },
    {
      "id": "helping-children.p-praise",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is praise for effort?",
      "options": [
        {
          "text": "You worked really hard on that.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Only 7 marks?",
          "feedback": "Discouraging."
        },
        {
          "text": "Finally!",
          "feedback": "Can sound sarcastic."
        },
        {
          "text": "You're the cleverest in the class.",
          "feedback": "About ability, and comparing."
        }
      ]
    },
    {
      "id": "helping-children.p-homework",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your child asks for an answer. Best help?",
      "options": [
        {
          "text": "write the answer",
          "feedback": "No learning."
        },
        {
          "text": "Figure it out.",
          "feedback": "Unhelpful."
        },
        {
          "text": "Can you show me where it says that in the story?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Ask your teacher.",
          "feedback": "You can still help."
        }
      ]
    },
    {
      "id": "helping-children.p-unknown",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You don't know the answer either. Say:",
      "options": [
        {
          "text": "I'm not sure. Let's find out together.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I know everything.",
          "feedback": "Not true."
        },
        {
          "text": "It doesn't matter.",
          "feedback": "It does."
        },
        {
          "text": "Don't ask me.",
          "feedback": "Unhelpful."
        }
      ]
    },
    {
      "id": "helping-children.p-mistake",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your child says *I goed to the park.* Kind response?",
      "options": [
        {
          "text": "say *You are wrong* in front of guests",
          "feedback": "Never."
        },
        {
          "text": "Oh, you went to the park? Lovely!",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Wrong! Went!",
          "feedback": "Harsh."
        },
        {
          "text": "laugh",
          "feedback": "Never."
        }
      ]
    },
    {
      "id": "helping-children.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the discouraging question.",
      "text": "Let me see your test. [Why you got only 7 marks?]",
      "explanation": "*Which question was hardest?*",
      "form": "tap"
    },
    {
      "id": "helping-children.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the praise for effort.",
      "text": "[You worked really hard on that.] Shall we read it again?",
      "explanation": "Effort.",
      "form": "tap"
    },
    {
      "id": "helping-children.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the question that helps a child think.",
      "text": "Read it again. [Does it sound right to you?]",
      "explanation": "Ask, don't tell.",
      "form": "tap"
    },
    {
      "id": "helping-children.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the harsh correction.",
      "text": "Child: *I goed to school.* Parent: [Wrong! Say went!]",
      "explanation": "Repeat the right version kindly.",
      "form": "tap"
    },
    {
      "id": "helping-children.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the honest answer.",
      "text": "What does *enormous* mean? [I'm not sure. Let's look it up together.]",
      "explanation": "Learning together.",
      "form": "tap"
    },
    {
      "id": "helping-children.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the comparison that hurts.",
      "text": "Good try. [Your cousin always gets 10.]",
      "explanation": "Don't compare.",
      "form": "tap"
    },
    {
      "id": "helping-children.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Encouraging or discouraging?",
      "columns": [
        "encouraging",
        "discouraging"
      ],
      "rows": [
        {
          "label": "You worked really hard on that.",
          "answer": [
            0
          ]
        },
        {
          "label": "Why only 7 marks?",
          "answer": [
            1
          ]
        },
        {
          "label": "Let's find out together.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Encourage.",
      "form": "table"
    },
    {
      "id": "helping-children.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Ask or tell?",
      "columns": [
        "asking (helps learning)",
        "telling (does it for them)"
      ],
      "rows": [
        {
          "label": "What does the question want?",
          "answer": [
            0
          ]
        },
        {
          "label": "writing the answer for them",
          "answer": [
            1
          ]
        },
        {
          "label": "Can you show me where it says that?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Ask, don't tell.",
      "form": "table"
    },
    {
      "id": "helping-children.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good home habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "ten minutes of reading every day",
          "answer": [
            0
          ]
        },
        {
          "label": "correcting every single word",
          "answer": [
            1
          ]
        },
        {
          "label": "simple English routines at home",
          "answer": [
            0
          ]
        },
        {
          "label": "laughing at mistakes",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "helping-children.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the missing word: *Let's find it ___ together.*",
      "fields": [
        {
          "answers": [
            "out"
          ],
          "format": "text"
        }
      ],
      "explanation": "*find out*.",
      "form": "fix"
    },
    {
      "id": "helping-children.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "What do you think happens next?"
      ],
      "explanation": "Reading together.",
      "form": "fix"
    },
    {
      "id": "helping-children.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it encouraging and type it: *Why you got only 7 marks?* (start *You got 7*)",
      "fields": [
        {
          "answers": [
            "You got 7. Which question was hardest?",
            "You got 7! Which question was hardest?",
            "You got 7. Well done for trying."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Encouraging.",
      "form": "fix"
    },
    {
      "id": "helping-children.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a helpful question and type it: *Write this answer.* (start *Can you show me*)",
      "fields": [
        {
          "answers": [
            "Can you show me where it says that?",
            "Can you show me where it says that in the story?",
            "Can you show me where it says that in the book?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Ask.",
      "form": "fix"
    },
    {
      "id": "helping-children.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'm not sure. Let's find out together."
      ],
      "explanation": "Learning together.",
      "form": "fix"
    },
    {
      "id": "helping-children.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Repeat the right version kindly and type it: child says *I eated my lunch.* (start *Oh, you ate*)",
      "fields": [
        {
          "answers": [
            "Oh, you ate your lunch? Well done!",
            "Oh, you ate your lunch? Good!",
            "Oh, you ate your lunch? Lovely!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Natural correction.",
      "form": "fix"
    },
    {
      "id": "helping-children.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two good questions to ask while reading with a child. [2]",
      "modelAnswer": "What do you think happens next?\nWhy do you think she's sad?",
      "form": "short"
    },
    {
      "id": "helping-children.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why praise effort rather than marks? [2]",
      "modelAnswer": "Children learn that trying hard makes a difference.\nThey keep going even when marks are low.",
      "form": "short"
    },
    {
      "id": "helping-children.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How can parents help with English homework if their own English is still growing? [3]",
      "modelAnswer": "Ask questions instead of giving answers.\nSay Let's find out together when unsure.\nRead together a little every day and praise effort.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
