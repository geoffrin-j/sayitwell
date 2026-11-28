import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 36 (Formal: public voice). Writing a useful review.

export const writingReviews: Topic = {
  id: "writing-reviews",
  ...usageLesson("writing-reviews", {
    title: "Writing a useful review",
    summary: "Writing a review of a restaurant, a product, a book, a film or a service that actually helps other people decide: your overall verdict first (Good food, slow service: worth it if you're not in a hurry), specific details (the fish curry, the 40-minute wait), what was good and what wasn't, who it suits (great for families; not for a quick lunch), fair wording (no insults, no personal attacks on staff), honest disclosure (I was given the book free), and slips like Super, Worst ever, 1 star!!!, reviews about the delivery instead of the product, and fake or paid reviews.",
    workshop: "Sort helpful from unhelpful review lines, then write a balanced review.",
    notes: [
      {
        heading: "Verdict first",
        text: "Readers want the answer fast:\n- **Good food, slow service: worth it if you're not in a hurry.**\n- **A solid, cheap phone for calls and messages, but the camera is poor.**\nThen explain.",
      },
      {
        heading: "Specific details",
        text: "*Nice food* helps nobody. Say what and how:\n- **The fish curry was rich and properly spicy; the appams were soft and fresh.**\n- **We waited 40 minutes for our main course on a quiet Tuesday.**\n- **The battery lasted two full days with normal use.**",
      },
      {
        heading: "Balanced, and who it suits",
        text: "- Most things have good and bad points: **The rooms are clean and quiet, but the Wi-Fi only works in the lobby.**\n- Say **who it suits**: **great for families with young children; not ideal for a quick work lunch.**\n- Criticise the **thing**, not the person: not *the waiter was stupid*, but **our order was wrong twice**.",
      },
      {
        heading: "Honest reviews",
        text: "- Review **what you actually used or experienced**.\n- If you got it free or know the owner, **say so**: *I was given this book by the publisher.*\n- Never write fake reviews or accept money for a good one. It misleads people, and in many places it's against the law.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Super!* / *Worst ever!!!* → a verdict with reasons\n- 1 star because the **delivery** was late (review the product, mention delivery separately)\n- Personal attacks on staff\n- No details\n- Fake or paid reviews",
      },
    ],
    sheet: {
      definitions: [
        { term: "verdict", meaning: "Your overall judgement, in a sentence." },
        { term: "balanced", meaning: "Giving both good and bad points fairly." },
      ],
      points: ["Verdict first.", "Specific details: what and how.", "Good and bad; who it suits; honest and fair."],
      mistakes: ["Super!", "Worst ever!!!", "attacking staff", "fake reviews"],
      tip: "Would this help a stranger decide?",
    },
    choose: [
      { name: "verdict", question: "Best first line of a restaurant review?", right: ["Good food, slow service: worth it if you're not in a hurry.", "Yes: a verdict."], wrong: [["Super!", "No information."], ["Worst ever!!!", "No information."], ["We went on Tuesday.", "Not a verdict."]] },
      { name: "specific", question: "Which detail is most useful?", right: ["We waited 40 minutes for our main course on a quiet Tuesday.", "Yes: specific."], wrong: [["The service was bad.", "Vague."], ["Not good.", "Vague."], ["The waiter was stupid.", "A personal attack."]] },
      { name: "honest", question: "The owner is your friend and gave you a free meal. What do you do?", right: ["say so in the review, or don't review it", "Yes: honest disclosure."], wrong: [["write 5 stars and say nothing", "Misleading."], ["write a fake bad review of a competitor", "Never."], ["post under a fake name", "Misleading."]] },
    ],
    write: {
      task: "Write a balanced review (70–120 words) of a **restaurant, café, product, book or film** you know. Start with a verdict, give specific good and bad points, say who it suits, and keep it fair.",
      target: [70, 120],
      frame: [
        { label: "Verdict", hint: "*Good…, but…: worth it if…*" },
        { label: "Good points", hint: "specific details" },
        { label: "Bad points", hint: "specific, fair" },
        { label: "Who it suits", hint: "*Great for…; not ideal for…*" },
      ],
      parts: [
        { label: "Good and bad", pattern: /\b(?:but|however|although|on the other hand)\b/i, missing: "Balance it: give a bad point too, with *but* or *however*." },
        { label: "Who it suits", pattern: /\b(?:great for|good for|ideal for|suits|perfect for|not for|best for)\b/i, missing: "Say who it suits: *great for families…*" },
      ],
      checklist: ["A verdict first.", "Specific good points.", "Specific bad points, fairly.", "Who it suits.", "No insults, no !!!"],
      model: ["Great Kerala food, slow service: worth it if you're not in a hurry.", "The fish curry was rich and properly spicy, and the appams were soft and fresh. Prices are fair, at about ₹350 for a full meal.", "However, we waited 40 minutes for our main course on a quiet Tuesday, and the air conditioning wasn't working.", "It's great for a relaxed family dinner, but not ideal for a quick work lunch."],
    },
    teach: {
      prompt: "Teach it: how do you write a useful review?",
      model: "Start with your verdict in one sentence, like Good food, slow service: worth it if you're not in a hurry. Then give specific details: what you had, how long you waited, how long the battery lasted. Be balanced, with good and bad points, and say who it suits. Criticise the thing, not the person. Review only what you really experienced, say if you got it free, and never write fake or paid reviews. Super! or Worst ever!!! helps nobody.",
    },
    exam: {
      sort: { question: "Helpful or unhelpful?", columns: ["helpful", "unhelpful"], rows: [["The battery lasted two full days.", 0], ["Super!!!", 1], ["Great for families; not for a quick lunch.", 0], ["The waiter was stupid.", 1]], why: "Specific and fair." },
      tap: { question: "Tap the part that isn't about the product.", text: "Good phone, clear screen. [1 star because the courier was late.]", why: "Review the product; mention delivery separately." },
      fix: { question: "Type the word for your overall judgement in a review.", answers: ["verdict"], why: "*verdict*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "writing-reviews.p-verdict",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should come first in a review?",
      "options": [
        {
          "text": "your verdict",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the date only",
          "feedback": "No."
        },
        {
          "text": "the history of the place",
          "feedback": "No."
        },
        {
          "text": "Super!",
          "feedback": "No information."
        }
      ]
    },
    {
      "id": "writing-reviews.p-specific",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is most useful?",
      "options": [
        {
          "text": "Service bad.",
          "feedback": "Vague."
        },
        {
          "text": "Worst ever!!!",
          "feedback": "No information."
        },
        {
          "text": "Not good.",
          "feedback": "Vague."
        },
        {
          "text": "We waited 40 minutes for our main course.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "writing-reviews.p-balance",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "A balanced review gives:",
      "options": [
        {
          "text": "only praise",
          "feedback": "Not balanced."
        },
        {
          "text": "no details",
          "feedback": "No."
        },
        {
          "text": "only complaints",
          "feedback": "Not balanced."
        },
        {
          "text": "good and bad points",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "writing-reviews.p-suits",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why say who it suits?",
      "options": [
        {
          "text": "To fill space.",
          "feedback": "No."
        },
        {
          "text": "It isn't useful.",
          "feedback": "It is."
        },
        {
          "text": "It helps readers decide if it's right for them.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a rule.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "writing-reviews.p-staff",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "The waiter got your order wrong twice. Fair line?",
      "options": [
        {
          "text": "Fire him.",
          "feedback": "No."
        },
        {
          "text": "Worst staff ever!!!",
          "feedback": "Unfair."
        },
        {
          "text": "Our order was wrong twice.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The waiter was stupid.",
          "feedback": "Personal attack."
        }
      ]
    },
    {
      "id": "writing-reviews.p-free",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You got the product free. What should you do?",
      "options": [
        {
          "text": "hide it",
          "feedback": "Misleading."
        },
        {
          "text": "say so in the review",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "post under a fake name",
          "feedback": "No."
        },
        {
          "text": "give 5 stars anyway",
          "feedback": "Misleading."
        }
      ]
    },
    {
      "id": "writing-reviews.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the verdict.",
      "text": "[Good food, slow service: worth it if you're not in a hurry.] We went on Tuesday.",
      "explanation": "Verdict first.",
      "form": "tap"
    },
    {
      "id": "writing-reviews.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague line.",
      "text": "The phone is [super]!",
      "explanation": "Give details.",
      "form": "tap"
    },
    {
      "id": "writing-reviews.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the personal attack.",
      "text": "The rooms were clean, but [the receptionist was an idiot].",
      "explanation": "Criticise the thing.",
      "form": "tap"
    },
    {
      "id": "writing-reviews.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the 'who it suits' line.",
      "text": "[Great for families; not ideal for a quick lunch.]",
      "explanation": "Who it suits.",
      "form": "tap"
    },
    {
      "id": "writing-reviews.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part not about the product.",
      "text": "Clear screen, good battery. [1 star: the courier was late.]",
      "explanation": "Review the product.",
      "form": "tap"
    },
    {
      "id": "writing-reviews.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the honest disclosure.",
      "text": "[I was given this book by the publisher.] Here's my view.",
      "explanation": "Honest.",
      "form": "tap"
    },
    {
      "id": "writing-reviews.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Helpful or unhelpful?",
      "columns": [
        "helpful",
        "unhelpful"
      ],
      "rows": [
        {
          "label": "The battery lasted two days.",
          "answer": [
            0
          ]
        },
        {
          "label": "Super!!!",
          "answer": [
            1
          ]
        },
        {
          "label": "The fish curry was rich and spicy.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Specific.",
      "form": "table"
    },
    {
      "id": "writing-reviews.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good point, bad point, or who it suits?",
      "columns": [
        "good point",
        "bad point",
        "who it suits"
      ],
      "rows": [
        {
          "label": "The rooms are quiet.",
          "answer": [
            0
          ]
        },
        {
          "label": "The Wi-Fi only works in the lobby.",
          "answer": [
            1
          ]
        },
        {
          "label": "Great for families.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "writing-reviews.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Honest or not?",
      "columns": [
        "honest",
        "not honest"
      ],
      "rows": [
        {
          "label": "saying you got it free",
          "answer": [
            0
          ]
        },
        {
          "label": "a paid five-star review",
          "answer": [
            1
          ]
        },
        {
          "label": "reviewing what you really used",
          "answer": [
            0
          ]
        },
        {
          "label": "a fake bad review of a competitor",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Honesty.",
      "form": "table"
    },
    {
      "id": "writing-reviews.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for your overall judgement in a review.",
      "fields": [
        {
          "answers": [
            "verdict"
          ],
          "format": "text"
        }
      ],
      "explanation": "*verdict*.",
      "form": "fix"
    },
    {
      "id": "writing-reviews.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Great for families with young children."
      ],
      "explanation": "Who it suits.",
      "form": "fix"
    },
    {
      "id": "writing-reviews.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it specific and type it: *Service bad.* (40-minute wait; start *We waited*)",
      "fields": [
        {
          "answers": [
            "We waited 40 minutes for our main course.",
            "We waited 40 minutes for our food.",
            "We waited forty minutes for our main course."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific.",
      "form": "fix"
    },
    {
      "id": "writing-reviews.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it fair and type it: *The waiter was stupid.* (start *Our order was*)",
      "fields": [
        {
          "answers": [
            "Our order was wrong twice.",
            "Our order was wrong two times."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Fair.",
      "form": "fix"
    },
    {
      "id": "writing-reviews.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Good food, but the service was slow."
      ],
      "explanation": "Balanced.",
      "form": "fix"
    },
    {
      "id": "writing-reviews.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Say who it suits and type it: (families yes; quick lunch no; start *Great for*)",
      "fields": [
        {
          "answers": [
            "Great for families; not ideal for a quick lunch.",
            "Great for families, but not ideal for a quick lunch."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Who it suits.",
      "form": "fix"
    },
    {
      "id": "writing-reviews.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should the first line of a review give? Give an example. [2]",
      "modelAnswer": "Your verdict, in one sentence.\nGood food, slow service: worth it if you're not in a hurry.",
      "form": "short"
    },
    {
      "id": "writing-reviews.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you criticise fairly in a review? [2]",
      "modelAnswer": "Criticise the thing, not the person.\nGive specific facts, like waiting 40 minutes.",
      "form": "short"
    },
    {
      "id": "writing-reviews.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What makes a review honest? [3]",
      "modelAnswer": "Reviewing only what you really used or experienced.\nSaying if you got it free or know the owner.\nNever writing fake or paid reviews.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
