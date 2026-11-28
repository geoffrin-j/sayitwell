import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 10 (Sound-alikes and apostrophes), gap check 4. Your opinion in a paragraph.

export const opinionParagraph: Topic = {
  id: "opinion-paragraph",
  ...usageLesson("opinion-paragraph", {
    title: "Your opinion in a paragraph",
    summary: "Writing a short opinion for a class, a post, a comment or a letter: your view in the first sentence (I think…, In my opinion…), two reasons with signposts (The main reason is…, Another reason is…, Also…), an example from real life (For example, …), a short nod to the other side (Some people say…, but…), and a final sentence that repeats your view in new words; two short paragraphs; and slips like According to me, I am agree, and reasons with no example.",
    workshop: "Spot the parts of an opinion, fix the slips, then write your own opinion.",
    notes: [
      {
        heading: "Your view first",
        text: "- **I think** schools should start later.\n- **In my opinion**, every town needs a free library.\n- **I strongly believe** that…\nThe reader should know your view after **one sentence**.",
      },
      {
        heading: "Reasons with signposts",
        text: "- **The main reason is that** students sleep too little.\n- **Another reason is that** traffic is lighter after 9.\n- **Also, …** / **On top of that, …**\nTwo good reasons beat five weak ones.",
      },
      {
        heading: "An example",
        text: "An example from real life makes a reason believable:\n- ***For example**, in my sister's class, half the students fall asleep in the first lesson.*\n- ***For instance**, the bus I take is packed before 8:30 but half empty at 9:15.*",
      },
      {
        heading: "The other side, then the end",
        text: "- **Some people say** that… **, but** … / **Of course, …, but …**: *Some people say parents need early school times for work, but schools could open early for those children.*\n- Last sentence, your view again in new words: ***For these reasons**, I believe a 9:30 start would help everyone.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *According to me* → **In my opinion** / **I think**\n- *I am agree* → **I agree**\n- Reasons with no example\n- Ignoring the other side completely\n- Ending with a new idea instead of your view",
      },
    ],
    sheet: {
      definitions: [{ term: "the other side", meaning: "What people who disagree with you think." }],
      points: ["View in the first sentence.", "Two reasons with signposts, and an example.", "The other side, then your view again."],
      mistakes: ["According to me", "I am agree", "no example"],
      tip: "Two good reasons beat five weak ones.",
    },
    choose: [
      { name: "view", question: "Best first sentence for an opinion?", right: ["In my opinion, every town needs a free library.", "Yes."], wrong: [["According to me, libraries.", "Not natural, and no view."], ["Libraries were invented long ago.", "A fact, not a view."], ["There are many opinions about libraries.", "No view."]] },
      { name: "example", question: "Which sentence is an example?", right: ["For example, my cousin learnt English from library books.", "Yes."], wrong: [["The main reason is that books are expensive.", "A reason."], ["I think libraries are important.", "A view."], ["For these reasons, we need libraries.", "A conclusion."]] },
      { name: "other", question: "Which line shows the other side?", right: ["Some people say libraries are old-fashioned, but many people can't afford the internet.", "Yes."], wrong: [["Libraries are the best.", "Only one side."], ["Also, libraries are quiet.", "A reason."], ["I strongly believe it.", "Your view."]] },
    ],
    write: {
      ideas: "opinion",
      task: "Write your opinion (80–120 words) on this question: **Should mobile phones be banned in schools?** Give your view first, two reasons with an example, the other side, and your view again at the end. Use two paragraphs.",
      target: [80, 120],
      frame: [
        { label: "View", hint: "*In my opinion, …*" },
        { label: "Reasons and example", hint: "*The main reason is that… Another reason… For example, …*" },
        { label: "Other side", hint: "*Some people say…, but…*" },
        { label: "End", hint: "*For these reasons, I believe…*" },
      ],
      checklist: ["My view is in the first sentence.", "Two reasons with signposts.", "A real example.", "The other side.", "My view again at the end, in new words."],
      model: ["In my opinion, mobile phones should not be allowed in classrooms. The main reason is that they distract students, even when they are switched to silent. Another reason is that some students feel left out when others have expensive phones. For example, in my cousin's school in Kottayam, students were checking messages during exams until the head teacher, Mrs Mathew, collected all phones each morning.", "Some people say that children need phones in an emergency, but schools have office phones that parents can call. For these reasons, I believe phones should stay in a locker until the end of the school day."],
    },
    teach: {
      prompt: "Teach it: how do you write your opinion in a paragraph?",
      model: "Put your view in the first sentence, with I think or In my opinion, not According to me. Give two reasons with signposts like The main reason is that and Another reason is that, and support them with a real example starting For example. Show the other side with Some people say…, but…. End by repeating your view in new words: For these reasons, I believe…. Use two short paragraphs.",
    },
    exam: {
      sort: { question: "Which part of an opinion?", columns: ["view", "reason", "example"], rows: [["In my opinion, buses should be free.", 0], ["The main reason is that fuel is expensive.", 1], ["For example, my neighbour spends ₹2,000 a month on fares.", 2], ["Another reason is that roads are crowded.", 1]], why: "Parts of an opinion." },
      tap: { question: "Tap the mistake.", text: "[According to me], the town needs more parks.", why: "*In my opinion*." },
      fix: { question: "Correct it and type it: *I am agree with the new rule.*", answers: ["I agree with the new rule."], why: "*I agree*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "opinion-paragraph.p-view",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Where should your view go?",
      "options": [
        {
          "text": "nowhere",
          "feedback": "Say it."
        },
        {
          "text": "at the very end only",
          "feedback": "Too late."
        },
        {
          "text": "in the middle",
          "feedback": "Too late."
        },
        {
          "text": "in the first sentence",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "opinion-paragraph.p-according",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is natural?",
      "options": [
        {
          "text": "In my opinion, buses should be free.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "According to me, buses should be free.",
          "feedback": "Not natural."
        },
        {
          "text": "As per me, buses free.",
          "feedback": "No."
        },
        {
          "text": "My opinion buses free.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "opinion-paragraph.p-agree",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I agreeing with the rule.",
          "feedback": "No."
        },
        {
          "text": "I am agree with the new rule.",
          "feedback": "No *am*."
        },
        {
          "text": "I agree with the new rule.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am agreed the rule.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "opinion-paragraph.p-example",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which sentence is an example?",
      "options": [
        {
          "text": "The main reason is cost.",
          "feedback": "A reason."
        },
        {
          "text": "For example, my neighbour spends ₹2,000 a month on bus fares.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "For these reasons, I agree.",
          "feedback": "A conclusion."
        },
        {
          "text": "In my opinion, buses should be free.",
          "feedback": "A view."
        }
      ]
    },
    {
      "id": "opinion-paragraph.p-other",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which shows the other side?",
      "options": [
        {
          "text": "Some people say it would cost too much, but…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Buses are the best.",
          "feedback": "One side."
        },
        {
          "text": "I strongly believe it.",
          "feedback": "A view."
        },
        {
          "text": "Also, buses are cleaner.",
          "feedback": "A reason."
        }
      ]
    },
    {
      "id": "opinion-paragraph.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best last sentence?",
      "options": [
        {
          "text": "The end.",
          "feedback": "Flat."
        },
        {
          "text": "Also, trains are nice.",
          "feedback": "A new idea."
        },
        {
          "text": "For these reasons, I believe free buses would help everyone.",
          "correct": true,
          "feedback": "Yes: view again, new words."
        },
        {
          "text": "That's all.",
          "feedback": "Flat."
        }
      ]
    },
    {
      "id": "opinion-paragraph.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "[According to me], the town needs more parks.",
      "explanation": "*In my opinion*.",
      "form": "tap"
    },
    {
      "id": "opinion-paragraph.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "I [am agree] with you.",
      "explanation": "*I agree*.",
      "form": "tap"
    },
    {
      "id": "opinion-paragraph.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the example.",
      "text": "Parks help children. [For example, my nephew plays football in our park every evening.]",
      "explanation": "An example.",
      "form": "tap"
    },
    {
      "id": "opinion-paragraph.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the other side.",
      "text": "[Some people say parks cost too much, but] they save money on health.",
      "explanation": "The other side.",
      "form": "tap"
    },
    {
      "id": "opinion-paragraph.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the signpost for a second reason.",
      "text": "The main reason is health. [Another reason is that] parks bring neighbours together.",
      "explanation": "Signpost.",
      "form": "tap"
    },
    {
      "id": "opinion-paragraph.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the conclusion.",
      "text": "[For these reasons, I believe every ward needs a park.]",
      "explanation": "View again.",
      "form": "tap"
    },
    {
      "id": "opinion-paragraph.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which part?",
      "columns": [
        "view",
        "reason",
        "example"
      ],
      "rows": [
        {
          "label": "I think we need more parks.",
          "answer": [
            0
          ]
        },
        {
          "label": "The main reason is that children need space.",
          "answer": [
            1
          ]
        },
        {
          "label": "For example, my nephew has nowhere to play.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "opinion-paragraph.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "In my opinion, …",
          "answer": [
            0
          ]
        },
        {
          "label": "According to me, …",
          "answer": [
            1
          ]
        },
        {
          "label": "I agree.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Phrases.",
      "form": "table"
    },
    {
      "id": "opinion-paragraph.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which part?",
      "columns": [
        "the other side",
        "conclusion"
      ],
      "rows": [
        {
          "label": "Some people say parks are a waste of land, but…",
          "answer": [
            0
          ]
        },
        {
          "label": "For these reasons, I believe…",
          "answer": [
            1
          ]
        },
        {
          "label": "Of course, parks cost money, but…",
          "answer": [
            0
          ]
        },
        {
          "label": "So overall, parks are worth it.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "opinion-paragraph.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *According to me, schools should start later.* (start *In my opinion*)",
      "fields": [
        {
          "answers": [
            "In my opinion, schools should start later."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*In my opinion*.",
      "form": "fix"
    },
    {
      "id": "opinion-paragraph.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "In my opinion, buses should be free."
      ],
      "explanation": "A view.",
      "form": "fix"
    },
    {
      "id": "opinion-paragraph.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am agree with the new rule.*",
      "fields": [
        {
          "answers": [
            "I agree with the new rule."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I agree*.",
      "form": "fix"
    },
    {
      "id": "opinion-paragraph.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the signpost for a second reason: *___ reason is that parks bring people together.* (one word)",
      "fields": [
        {
          "answers": [
            "Another"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Another reason is that*.",
      "form": "fix"
    },
    {
      "id": "opinion-paragraph.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Some people say it costs too much, but I disagree."
      ],
      "explanation": "The other side.",
      "form": "fix"
    },
    {
      "id": "opinion-paragraph.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite as a conclusion and type it: *Parks are good.* (start *For these reasons, I believe*)",
      "fields": [
        {
          "answers": [
            "For these reasons, I believe parks are good.",
            "For these reasons, I believe that parks are good.",
            "For these reasons, I believe parks are important.",
            "For these reasons, I believe we need more parks."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "View again.",
      "form": "fix"
    },
    {
      "id": "opinion-paragraph.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to start your opinion. [2]",
      "modelAnswer": "In my opinion, buses should be free.\nI think, or I strongly believe that…",
      "form": "short"
    },
    {
      "id": "opinion-paragraph.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why include an example and the other side? [2]",
      "modelAnswer": "An example makes a reason believable.\nThe other side shows you've thought about it fairly.",
      "form": "short"
    },
    {
      "id": "opinion-paragraph.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are the parts of an opinion paragraph? [3]",
      "modelAnswer": "Your view first, then two reasons with signposts.\nAn example, and the other side with Some people say…, but….\nYour view again at the end, in new words.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
