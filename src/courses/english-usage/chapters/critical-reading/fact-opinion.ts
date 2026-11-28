import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life). Telling fact from opinion.

export const factOpinion: Topic = {
  id: "fact-opinion",
  ...usageLesson("fact-opinion", {
    title: "Fact or opinion?",
    summary: "Telling facts (can be checked: dates, numbers, events) from opinions (what someone thinks or feels: best, terrible, should, I believe), including opinions dressed up as facts (Everyone knows…, Clearly…, the best phone ever); why it matters in news, reviews and adverts; and what to do with each (check the fact, weigh the opinion), with a phone review to sort.",
    workshop: "Read the review, then sort facts from opinions.",
    notes: [
      {
        heading: "Fact: can be checked",
        text: "A **fact** can be checked and shown to be true or false:\n- *The phone costs ₹14,999.* · *It went on sale on 3 March.* · *The battery is 5,000 mAh.*\nA fact can be **wrong**, but it's still the kind of thing you can check.",
      },
      {
        heading: "Opinion: what someone thinks",
        text: "An **opinion** is a view or a feeling. Other people may disagree:\n- *The camera is excellent.* · *It's the best phone under ₹15,000.* · *You should buy it.*\nOpinion signals: **I think / I believe / in my view**, describing words (**excellent, terrible, beautiful**), **best / worst**, **should / must**.",
      },
      {
        heading: "Opinions dressed as facts",
        tone: "tip",
        text: "Watch for opinions written to sound like facts:\n- **Everyone knows** that… · **Clearly**, … · **Obviously**, … · **the best ever**\nAsk: *Could this be checked? Who says so?* If not, it's an opinion, however confident it sounds.",
      },
      {
        heading: "What to do with each",
        text: "- **Facts**: check the important ones (another source, the company's page, the date).\n- **Opinions**: weigh them. Who is giving it? Do they know? Are they being paid? A review full of *amazing* with no facts tells you little.",
      },
    ],
    sheet: {
      definitions: [
        { term: "fact", meaning: "Can be checked: dates, numbers, events." },
        { term: "opinion", meaning: "What someone thinks; others may disagree." },
        { term: "opinion signals", meaning: "I think, best, excellent, should." },
      ],
      points: ["Ask: could this be checked?", "Watch for Everyone knows, Clearly, Obviously.", "Check facts; weigh opinions."],
      mistakes: ["taking a confident opinion as fact", "thinking a fact must be true", "trusting reviews with no facts"],
      tip: "Underline facts in one colour and opinions in another.",
    },
    read: {
      label: "Online review",
      title: "Review: the Nova 12 phone",
      intro: "Read this review. Some sentences are facts, some are opinions.",
      text: "The Nova 12 went on sale in India on 3 March and costs ₹14,999. It has a 6.5-inch screen and a 5,000 mAh battery.\n\nIn my view, it's the best phone you can buy under ₹15,000. The camera is excellent, especially at night, and the design looks far more expensive than it is.\n\nThe battery lasted about a day and a half in my tests. Everyone knows the charger is too slow, though: a full charge took two hours.\n\nIf you want a good-value phone, you should definitely buy it.",
    },
    choose: [
      { name: "fact", question: "Which sentence is a fact?", right: ["It costs ₹14,999.", "Yes: it can be checked."], wrong: [["The camera is excellent.", "An opinion."], ["It's the best phone under ₹15,000.", "An opinion."], ["You should buy it.", "An opinion (advice)."]] },
      { name: "dressed", question: "*Everyone knows the charger is too slow.* Fact or opinion?", right: ["an opinion made to sound like a fact", "Yes: *everyone knows* can't be checked; *too slow* is a judgement."], wrong: [["a fact, because everyone knows it", "*Everyone knows* is a signal, not proof."], ["a fact about the charger", "The fact is *two hours*; *too slow* is a view."], ["neither", "It's an opinion."]] },
      { name: "check", question: "Which fact would you most want to check before buying?", right: ["The battery is 5,000 mAh.", "Yes: a checkable fact that matters."], wrong: [["The design looks expensive.", "An opinion."], ["You should buy it.", "Advice."], ["The camera is excellent.", "An opinion."]] },
    ],
    teach: {
      prompt: "Teach it: how do you tell a fact from an opinion?",
      model: "A fact can be checked, like a date, a price or a number, even if it turns out to be wrong. An opinion is what someone thinks or feels, and others may disagree. Opinion signals include I think, in my view, describing words like excellent or terrible, best and worst, and should. Watch for opinions dressed as facts: everyone knows, clearly, obviously. Check the important facts, and weigh opinions by asking who is giving them and whether they know.",
    },
    exam: {
      sort: { question: "Fact or opinion?", columns: ["fact", "opinion"], rows: [["The film is 2 hours long.", 0], ["The film is too long.", 1], ["It was released on 5 May.", 0], ["Everyone loved it.", 1]], why: "Can it be checked?" },
      tap: { question: "Tap the opinion word.", text: "The new library opened in June and has a [beautiful] reading room.", why: "*beautiful* is a judgement." },
      fix: { question: "Type the word that turns *This is the right choice* into a clear opinion: I ___ this is the right choice.", answers: ["think", "believe", "feel"], why: "*I think* signals an opinion.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "fact-opinion.p-fact",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a fact?",
      "options": [
        {
          "text": "The bridge is beautiful.",
          "feedback": "Opinion."
        },
        {
          "text": "The bridge opened on 2 May.",
          "correct": true,
          "feedback": "Yes: it can be checked."
        },
        {
          "text": "It's the best bridge in Kerala.",
          "feedback": "Opinion."
        },
        {
          "text": "Everyone should use it.",
          "feedback": "Opinion."
        }
      ]
    },
    {
      "id": "fact-opinion.p-opinion",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is an opinion?",
      "options": [
        {
          "text": "The café opened in 2019.",
          "feedback": "Fact."
        },
        {
          "text": "The new menu is delicious.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A coffee costs ₹60.",
          "feedback": "Fact."
        },
        {
          "text": "The menu has 30 dishes.",
          "feedback": "Fact."
        }
      ]
    },
    {
      "id": "fact-opinion.p-signal",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which word signals an opinion?",
      "options": [
        {
          "text": "₹500",
          "feedback": "A price."
        },
        {
          "text": "best",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "12",
          "feedback": "A number."
        },
        {
          "text": "2024",
          "feedback": "A date."
        }
      ]
    },
    {
      "id": "fact-opinion.p-wrong",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*The Taj Mahal is in Mumbai.* This is:",
      "options": [
        {
          "text": "true",
          "feedback": "It's in Agra."
        },
        {
          "text": "a fact claim that is false",
          "correct": true,
          "feedback": "Yes: it can be checked, and it's wrong."
        },
        {
          "text": "an opinion",
          "feedback": "It can be checked."
        },
        {
          "text": "neither",
          "feedback": "It's a fact claim."
        }
      ]
    },
    {
      "id": "fact-opinion.p-dressed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Clearly, this is the smartest phone ever made.* This is:",
      "options": [
        {
          "text": "a fact",
          "feedback": "No."
        },
        {
          "text": "a number",
          "feedback": "No."
        },
        {
          "text": "an opinion dressed as fact",
          "correct": true,
          "feedback": "Yes: *clearly* and *smartest ever* can't be checked."
        },
        {
          "text": "a date",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "fact-opinion.p-weigh",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A review says *Amazing! Best hotel ever!* with no details. How useful is it?",
      "options": [
        {
          "text": "it proves the hotel is good",
          "feedback": "No."
        },
        {
          "text": "it's a fact",
          "feedback": "No."
        },
        {
          "text": "very useful",
          "feedback": "No facts to check."
        },
        {
          "text": "not very: it's all opinion, no facts",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "fact-opinion.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the opinion word.",
      "text": "The hotel has 40 rooms and a [lovely] garden.",
      "explanation": "*lovely* = a judgement.",
      "form": "tap"
    },
    {
      "id": "fact-opinion.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the fact.",
      "text": "In my view the show was great. [It ran for 120 minutes.]",
      "explanation": "Can be checked.",
      "form": "tap"
    },
    {
      "id": "fact-opinion.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the opinion signal.",
      "text": "[I believe] the new rules will help.",
      "explanation": "*I believe*.",
      "form": "tap"
    },
    {
      "id": "fact-opinion.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the words that make an opinion sound like a fact.",
      "text": "[Everyone knows] this brand is the best.",
      "explanation": "*Everyone knows*.",
      "form": "tap"
    },
    {
      "id": "fact-opinion.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the opinion word.",
      "text": "Sales rose by 12% after the [brilliant] advert.",
      "explanation": "*brilliant*.",
      "form": "tap"
    },
    {
      "id": "fact-opinion.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the advice (an opinion).",
      "text": "The car costs ₹8 lakh. [You should buy it now.]",
      "explanation": "*should*.",
      "form": "tap"
    },
    {
      "id": "fact-opinion.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Fact or opinion?",
      "columns": [
        "fact",
        "opinion"
      ],
      "rows": [
        {
          "label": "It costs ₹200.",
          "answer": [
            0
          ]
        },
        {
          "label": "It's too expensive.",
          "answer": [
            1
          ]
        },
        {
          "label": "It opened in May.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Can it be checked?",
      "form": "table"
    },
    {
      "id": "fact-opinion.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Fact or opinion?",
      "columns": [
        "fact",
        "opinion"
      ],
      "rows": [
        {
          "label": "The match lasted 3 hours.",
          "answer": [
            0
          ]
        },
        {
          "label": "It was boring.",
          "answer": [
            1
          ]
        },
        {
          "label": "India scored 280.",
          "answer": [
            0
          ]
        },
        {
          "label": "They should change the captain.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Can it be checked?",
      "form": "table"
    },
    {
      "id": "fact-opinion.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Fact, opinion, or opinion dressed as fact?",
      "columns": [
        "fact",
        "opinion",
        "dressed as fact"
      ],
      "rows": [
        {
          "label": "The phone weighs 180 g.",
          "answer": [
            0
          ]
        },
        {
          "label": "I think it's heavy.",
          "answer": [
            1
          ]
        },
        {
          "label": "Obviously, it's the best phone.",
          "answer": [
            2
          ]
        },
        {
          "label": "Everyone agrees it's too heavy.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Watch for obviously, everyone agrees.",
      "form": "table"
    },
    {
      "id": "fact-opinion.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for something that can be checked.",
      "fields": [
        {
          "answers": [
            "fact",
            "a fact"
          ],
          "format": "text"
        }
      ],
      "explanation": "*fact*.",
      "form": "fix"
    },
    {
      "id": "fact-opinion.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for what someone thinks or feels.",
      "fields": [
        {
          "answers": [
            "opinion",
            "an opinion"
          ],
          "format": "text"
        }
      ],
      "explanation": "*opinion*.",
      "form": "fix"
    },
    {
      "id": "fact-opinion.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the opinion signal word: I ___ the plan will work.",
      "fields": [
        {
          "answers": [
            "think",
            "believe",
            "feel"
          ],
          "format": "text"
        }
      ],
      "explanation": "*think*.",
      "form": "fix"
    },
    {
      "id": "fact-opinion.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "*The new park is beautiful and it opened on 1 June.* Type the fact part's date.",
      "fields": [
        {
          "answers": [
            "1 June",
            "1st June",
            "June 1"
          ],
          "format": "text"
        }
      ],
      "explanation": "The date.",
      "form": "fix"
    },
    {
      "id": "fact-opinion.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word that makes this sound like a fact: *___, this is the best plan.* (it starts with C)",
      "fields": [
        {
          "answers": [
            "Clearly",
            "clearly"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Clearly*.",
      "form": "fix"
    },
    {
      "id": "fact-opinion.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the word that shows advice (an opinion): *You ___ visit Munnar.*",
      "fields": [
        {
          "answers": [
            "should",
            "must"
          ],
          "format": "text"
        }
      ],
      "explanation": "*should*.",
      "form": "fix"
    },
    {
      "id": "fact-opinion.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between a fact and an opinion? Give an example of each. [2]",
      "modelAnswer": "A fact can be checked: The film is two hours long.\nAn opinion is what someone thinks: The film is too long.",
      "form": "short"
    },
    {
      "id": "fact-opinion.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What should you do with facts and with opinions when you read a review? [2]",
      "modelAnswer": "Check the important facts with another source.\nWeigh opinions: who is giving them, and do they know?",
      "form": "short"
    },
    {
      "id": "fact-opinion.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain *opinions dressed as facts* and give two signal words. [3]",
      "modelAnswer": "They are opinions written to sound certain, so they seem like facts.\nSignal words include clearly, obviously and everyone knows.\nAsk: could this be checked, and who says so?",
      "form": "short"
    },
  ],
  // practice-bank:end
};
