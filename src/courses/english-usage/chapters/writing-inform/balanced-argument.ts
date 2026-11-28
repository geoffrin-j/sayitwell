import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life). A balanced argument: for, against, your view.

export const balancedArgument: Topic = {
  id: "balanced-argument",
  ...usageLesson("balanced-argument", {
    title: "A balanced argument: for, against, your view",
    summary: "Writing a short argument that is fair to both sides and then takes a position: an opening that states the question; the arguments for, each with a reason or example; the arguments against, introduced with However or On the other hand; your own view at the end, with the reason that decides it for you; hedging phrases (many people believe, it could be argued, in many cases); avoiding everyone knows, always, never and personal attacks; and writing your own balanced argument.",
    workshop: "Read a balanced argument, then write your own.",
    notes: [
      {
        heading: "Four paragraphs",
        text: "1. **The question:** *Should schools ban mobile phones?* Say why it matters.\n2. **For:** two reasons, each with an example or a fact.\n3. **Against:** two reasons, starting *However, …* or *On the other hand, …*\n4. **Your view:** *In my view, …* plus the reason that decides it for you.",
      },
      {
        heading: "Fair to both sides",
        text: "A balanced argument shows you understand the other side. Give the other side its **best** reasons, not weak ones. Readers trust a writer who is fair, so your view at the end is more convincing.",
      },
      {
        heading: "Careful words (hedging)",
        text: "Strong claims are easy to knock down. Soften them:\n- *Everyone knows phones are bad.* → **Many teachers believe phones distract students.**\n- *Phones always cause cheating.* → **Phones can make cheating easier.**\n- *This will never work.* → **This may be difficult in practice.**\nUseful: *many people believe*, *it could be argued that*, *in many cases*, *this may*, *there is some evidence that*.",
      },
      {
        heading: "Common slips",
        tone: "mistake",
        text: "- Giving your view in every paragraph: keep it for the end.\n- *According to me* → **In my view** / **I believe** (Unit 13).\n- Attacking people (*only lazy people think…*) instead of ideas.\n- A new argument in the last paragraph: the ending weighs up what you've said.",
      },
    ],
    sheet: {
      definitions: [
        { term: "balanced", meaning: "Fair to both sides before giving your view." },
        { term: "hedging", meaning: "Careful words: many, can, may, in many cases." },
        { term: "In my view, …", meaning: "Your position, at the end." },
      ],
      points: ["Question, for, against, your view.", "Best reasons for each side.", "Hedge strong claims."],
      mistakes: ["According to me", "everyone knows / always / never", "your view in every paragraph", "attacking people"],
      tip: "Write the other side's best reason before your own.",
    },
    read: {
      label: "Model",
      title: "Should offices allow working from home?",
      intro: "Read the argument. Notice where the writer gives their own view.",
      text: "Since 2020, many companies have let staff work from home, and some now want everyone back in the office. Should offices allow working from home?\n\nThere are strong arguments for it. Staff save time and money on travel; in a big city, that can be two hours a day. Many people also say they concentrate better at home, away from office noise and interruptions.\n\nOn the other hand, it could be argued that teams work better together in person. New staff in particular can learn a lot by watching experienced colleagues, which is harder on a video call. Some people also find it difficult to stop working when their office is their home.\n\nIn my view, a mix of the two works best. Two or three office days a week keep teams connected and help new staff learn, while home days save travel time. The deciding reason for me is that it gives people a choice, and most work is done better by people who have some control over how they work.",
    },
    choose: [
      { name: "where", question: "Where does the writer give their own view?", right: ["in the last paragraph", "Yes: after both sides."], wrong: [["in the first sentence", "The opening states the question."], ["in every paragraph", "Only at the end."], ["nowhere", "In my view, …"]] },
      { name: "against", question: "Which phrase introduces the arguments against?", right: ["On the other hand, it could be argued that…", "Yes."], wrong: [["There are strong arguments for it.", "That's the for side."], ["In my view,", "That's the writer's view."], ["Since 2020,", "The opening."]] },
      { name: "hedge", question: "Which sentence is hedged (careful)?", right: ["Many people say they concentrate better at home.", "Yes: *many people say*."], wrong: [["Everyone works better at home.", "Too strong."], ["Offices are always noisy.", "Too strong."], ["Home working never fails.", "Too strong."]] },
    ],
    write: {
      ideas: "opinion",
      task: "Write a balanced argument (150–230 words): **Should students be allowed to use mobile phones in college classrooms?** Use four paragraphs: the question, the arguments for, the arguments against, and your view with the deciding reason. Leave an empty line between paragraphs.",
      target: [150, 230],
      frame: [
        { label: "The question", hint: "say what it is and why it matters" },
        { label: "For", hint: "two reasons, each with an example" },
        { label: "Against", hint: "*On the other hand, …* two reasons" },
        { label: "Your view", hint: "*In my view, …* + the deciding reason" },
      ],
      parts: [
        { label: "The other side", pattern: /\b(?:however|on the other hand|but some|others (?:argue|believe|say))\b/i, missing: "No other side found: introduce it with *However, …* or *On the other hand, …*" },
        { label: "Your view", pattern: /\b(?:in my view|i believe|i think|in my opinion|on balance|overall)\b/i, missing: "Your view is missing: end with *In my view, …* and your deciding reason." },
        { label: "Four paragraphs", pattern: /\S[\s\S]*\n\s*\n[\s\S]*\S[\s\S]*\n\s*\n[\s\S]*\S[\s\S]*\n\s*\n[\s\S]*\S/, missing: "It looks like fewer than four paragraphs: leave an empty line between them." },
      ],
      checklist: ["The opening states the question.", "Two reasons for, with examples.", "Two reasons against, introduced with *However* or *On the other hand*.", "My view comes only at the end, with the deciding reason.", "Strong claims are hedged (no *everyone knows*, *always*, *never*)."],
      model: [
        "Most college students now carry a smartphone, and many teachers are unsure whether to allow them in class. Should phones be allowed in college classrooms?",
        "There are good arguments for allowing them. Students can look up a word or a fact in seconds, and many colleges now share notes and assignments through apps. Phones can also help in emergencies, for example when a family member needs to reach a student.",
        "On the other hand, phones can be a serious distraction. Many teachers say students check messages and social media during lectures: in one survey at our college, 40 of 60 students admitted doing so. There is also some evidence that this lowers marks. Phones may also make cheating easier during class tests.",
        "In my view, phones should be allowed but kept silent and face down unless the teacher asks students to use them. The deciding reason for me is that college students are adults, and learning to manage a phone is a skill they will need at work.",
      ],
    },
    teach: {
      prompt: "Teach it: how do you write a balanced argument?",
      model: "Use four paragraphs: the question and why it matters, the arguments for, the arguments against introduced with However or On the other hand, and finally your view with the reason that decides it for you. Give each side its best reasons with examples, because being fair makes your view more convincing. Hedge strong claims with words like many, can, may and in many cases, and avoid everyone knows, always and never. Say In my view, not According to me, and keep your view for the end.",
    },
    exam: {
      sort: { question: "Hedged or too strong?", columns: ["hedged", "too strong"], rows: [["Many parents believe…", 0], ["Everyone knows…", 1], ["This may help some students.", 0], ["This will never work.", 1]], why: "Careful claims are harder to knock down." },
      tap: { question: "Tap the phrase that should change.", text: "[According to me], uniforms are a good idea.", why: "*In my view, …*" },
      fix: { question: "Make it hedged and type it: *Everyone knows exams cause stress.* (start with *Many*)", answers: ["Many people believe exams cause stress.", "Many students find exams stressful.", "Many people say exams cause stress.", "Many people think exams cause stress.", "Many people know exams cause stress.", "Many students feel exams cause stress.", "Many students say exams cause stress."], why: "*Many people believe…*", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "balanced-argument.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which order fits a balanced argument?",
      "options": [
        {
          "text": "the question, for, against, your view",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your view, your view, your view",
          "feedback": "Not balanced."
        },
        {
          "text": "against only",
          "feedback": "Both sides."
        },
        {
          "text": "your view first, then nothing",
          "feedback": "Give both sides."
        }
      ]
    },
    {
      "id": "balanced-argument.p-view",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where should your own view go?",
      "options": [
        {
          "text": "nowhere",
          "feedback": "Give it at the end."
        },
        {
          "text": "in every paragraph",
          "feedback": "Only at the end."
        },
        {
          "text": "at the end",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "in the title",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "balanced-argument.p-against",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which phrase introduces the other side?",
      "options": [
        {
          "text": "On the other hand, …",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "In my view, …",
          "feedback": "Your view."
        },
        {
          "text": "Firstly, …",
          "feedback": "Starts a list."
        },
        {
          "text": "To begin, …",
          "feedback": "Starts the piece."
        }
      ]
    },
    {
      "id": "balanced-argument.p-hedge",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is hedged?",
      "options": [
        {
          "text": "Phones can distract some students.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Phones destroy all learning.",
          "feedback": "Too strong."
        },
        {
          "text": "Phones always distract everyone.",
          "feedback": "Too strong."
        },
        {
          "text": "Everyone knows phones are evil.",
          "feedback": "Too strong."
        }
      ]
    },
    {
      "id": "balanced-argument.p-fair",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why give the other side its best reasons?",
      "options": [
        {
          "text": "It shows you're fair, so your view is more convincing.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "To fill space.",
          "feedback": "No."
        },
        {
          "text": "To agree with them.",
          "feedback": "You can still disagree."
        },
        {
          "text": "Because teachers like it.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "balanced-argument.p-attack",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sentence attacks people instead of ideas?",
      "options": [
        {
          "text": "Some people find it hard to switch off.",
          "feedback": "An argument."
        },
        {
          "text": "Only lazy people support working from home.",
          "correct": true,
          "feedback": "Yes: avoid it."
        },
        {
          "text": "Working from home saves travel time.",
          "feedback": "An argument."
        },
        {
          "text": "Teams may meet less often.",
          "feedback": "An argument."
        }
      ]
    },
    {
      "id": "balanced-argument.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the phrase that introduces the other side.",
      "text": "Uniforms save money. [On the other hand], they limit choice.",
      "explanation": "The other side.",
      "form": "tap"
    },
    {
      "id": "balanced-argument.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the writer's view.",
      "text": "Both sides have a point. [In my view, a smaller test each term is fairer.]",
      "explanation": "The view, at the end.",
      "form": "tap"
    },
    {
      "id": "balanced-argument.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the claim that is too strong.",
      "text": "[Everyone knows] online classes are useless.",
      "explanation": "*Many people believe…*",
      "form": "tap"
    },
    {
      "id": "balanced-argument.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the hedging word.",
      "text": "Longer school days [may] tire younger children.",
      "explanation": "*may* softens it.",
      "form": "tap"
    },
    {
      "id": "balanced-argument.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that should change.",
      "text": "[According to me], the bus stand should move.",
      "explanation": "*In my view*.",
      "form": "tap"
    },
    {
      "id": "balanced-argument.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the personal attack.",
      "text": "A metro would cut traffic. [Only foolish people disagree.]",
      "explanation": "Attack the idea, not the people.",
      "form": "tap"
    },
    {
      "id": "balanced-argument.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "For or against school uniforms?",
      "columns": [
        "for",
        "against"
      ],
      "rows": [
        {
          "label": "Uniforms save families money.",
          "answer": [
            0
          ]
        },
        {
          "label": "Uniforms limit self-expression.",
          "answer": [
            1
          ]
        },
        {
          "label": "Uniforms make everyone equal.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Two sides.",
      "form": "table"
    },
    {
      "id": "balanced-argument.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Hedged or too strong?",
      "columns": [
        "hedged",
        "too strong"
      ],
      "rows": [
        {
          "label": "It could be argued that…",
          "answer": [
            0
          ]
        },
        {
          "label": "It is a fact that everyone…",
          "answer": [
            1
          ]
        },
        {
          "label": "In many cases…",
          "answer": [
            0
          ]
        },
        {
          "label": "This will always fail.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Careful claims.",
      "form": "table"
    },
    {
      "id": "balanced-argument.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which paragraph?",
      "columns": [
        "the question",
        "against",
        "your view"
      ],
      "rows": [
        {
          "label": "Should the city ban plastic bags?",
          "answer": [
            0
          ]
        },
        {
          "label": "However, cloth bags cost more for small shops.",
          "answer": [
            1
          ]
        },
        {
          "label": "In my view, a ban with a six-month warning is fairest.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "The shape of the argument.",
      "form": "table"
    },
    {
      "id": "balanced-argument.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the hedging word: Phones ___ distract students. (one word, meaning *sometimes can*)",
      "fields": [
        {
          "answers": [
            "can",
            "may",
            "might"
          ],
          "format": "text"
        }
      ],
      "explanation": "*can* / *may*.",
      "form": "fix"
    },
    {
      "id": "balanced-argument.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "On the other hand, uniforms limit choice."
      ],
      "explanation": "The other side.",
      "form": "fix"
    },
    {
      "id": "balanced-argument.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *According to me, homework should be shorter.*",
      "fields": [
        {
          "answers": [
            "In my view, homework should be shorter.",
            "In my opinion, homework should be shorter.",
            "I believe homework should be shorter.",
            "I think homework should be shorter."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*In my view*.",
      "form": "fix"
    },
    {
      "id": "balanced-argument.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it hedged and type it: *Online shopping always kills small shops.*",
      "fields": [
        {
          "answers": [
            "Online shopping can hurt small shops.",
            "Online shopping may hurt small shops.",
            "Online shopping can harm small shops.",
            "Online shopping may harm small shops.",
            "In many cases, online shopping hurts small shops.",
            "Online shopping can take customers from small shops.",
            "Online shopping often hurts small shops."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*can* / *may* / *in many cases*.",
      "form": "fix"
    },
    {
      "id": "balanced-argument.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "In my view, a mix of both works best."
      ],
      "explanation": "Your view.",
      "form": "fix"
    },
    {
      "id": "balanced-argument.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Turn the attack into an argument and type it: *Only careless drivers oppose speed cameras.* (start with *Some drivers*)",
      "fields": [
        {
          "answers": [
            "Some drivers believe speed cameras are unfair.",
            "Some drivers feel speed cameras are unfair.",
            "Some drivers think speed cameras are unfair.",
            "Some drivers say speed cameras are unfair.",
            "Some drivers believe speed cameras are used to collect fines.",
            "Some drivers oppose speed cameras."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Describe the view fairly.",
      "form": "fix"
    },
    {
      "id": "balanced-argument.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the four parts of a balanced argument? [2]",
      "modelAnswer": "The question, then the arguments for.\nThe arguments against, then your view at the end.",
      "form": "short"
    },
    {
      "id": "balanced-argument.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is hedging? Give an example. [2]",
      "modelAnswer": "Softening a claim so it is careful and fair.\nFor example, phones can distract students, not always.",
      "form": "short"
    },
    {
      "id": "balanced-argument.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why keep your view for the last paragraph? [3]",
      "modelAnswer": "The reader sees you have weighed both sides first.\nIt makes the argument fair and easier to trust.\nYour deciding reason then sums up the whole piece.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
