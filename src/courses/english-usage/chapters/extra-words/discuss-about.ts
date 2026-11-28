import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Extra and wrong prepositions after verbs and adjectives.

export const discussAbout: Topic = {
  id: "discuss-about",
  ...usageLesson("discuss-about", {
    title: "Discuss about, cope up and other extra prepositions",
    summary: "Verbs that take no preposition (discuss, emphasise, reach, approach, resemble, marry), phrases with a wrong extra word (cope up with), and common verb and adjective + preposition pairs (depend on, married to, good at, interested in).",
    notes: [
      {
        heading: "No preposition needed",
        text: "These verbs go straight to their object:\n- **discuss** the plan ✓ (✗ *discuss about*) · but *talk **about***, *a discussion **about***\n- **emphasise** a point ✓ (✗ *emphasise on*) · but *put emphasis **on***\n- **reach** the station ✓ (✗ *reach at / reach to*)\n- **approach** the door ✓ (✗ *approach to*)\n- **resemble** your mother ✓ (✗ *resemble to*)\n- **marry** someone ✓ (✗ *marry with*) · but *married **to***\n- **request** information ✓ (✗ *request for*) · but *a request **for***",
      },
      {
        heading: "Wrong extra words",
        text: "- **cope with** ✓ (✗ *cope up with*)\n- **comprise** five parts ✓ (✗ *comprise of*) · but *consist **of***\n- **order** a pizza ✓ (✗ *order for*)",
      },
      {
        heading: "Pairs to learn",
        text: "- depend **on** · insist **on** · concentrate **on** · congratulate someone **on**\n- married **to** · listen **to** · pay attention **to** · similar **to**\n- good **at** · arrive **at** / **in** · angry **with** a person, **about** a thing\n- interested **in** · believe **in** · different **from**",
      },
      {
        heading: "Noun or verb?",
        tone: "example",
        text: "*We discussed ___ the holiday.* → verb *discuss* → **no preposition**: *We discussed the holiday.*\n*We had a discussion ___ the holiday.* → noun → **about**.\n*She married ___ an engineer.* → verb → **no preposition**; *She is married **to** an engineer.*",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *discuss about* → **discuss**\n- *cope up with* → **cope with**\n- *reached to the hotel* → **reached the hotel**\n- *married with* → **married to**\n- *depend of* → **depend on**\n- *good in maths* → **good at maths**" },
    ],
    sheet: {
      definitions: [
        { term: "No preposition", meaning: "discuss, emphasise, reach, approach, resemble, marry, request, comprise." },
        { term: "Fixed pairs", meaning: "depend on, married to, good at, interested in, cope with, consist of." },
      ],
      points: ["The noun often takes a preposition the verb doesn't: discuss it / a discussion about it."],
      mistakes: ["discuss about", "cope up with", "reach to", "married with", "good in"],
      tip: "Verb + object straight away? discuss, reach, marry, emphasise.",
    },
    choose: [
      { name: "discuss", question: "Let's ___ the problem tomorrow.", right: ["discuss", "Yes. No preposition."], wrong: [["discuss about", "*discuss* takes no preposition."], ["discuss on", "No preposition."], ["discuss over", "No preposition."]] },
      { name: "cope", question: "How do you ___ so much homework?", right: ["cope with", "Yes."], wrong: [["cope up with", "No *up*."], ["cope", "Needs *with*."], ["cope up", "Wrong."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **preposition** mistake. There are 4.",
      segments: [
        err(1, "We reached to the hotel late last night.", "Mistake: **reached the hotel** (no *to*).", true),
        err(2, "At breakfast we discussed about our plans for the day.", "Mistake: **discussed our plans**."),
        ok("My sister is interested in the museum, so we'll start there.", "Correct: *interested in*."),
        err(3, "Our guide is married with a famous chef.", "Mistake: **married to**.", true),
        err(4, "I'm still learning to cope up with the heat.", "Mistake: **cope with** the heat."),
        ok("Everything depends on the weather, though.", "Correct: *depends on*."),
      ],
      ideas: ["reached to → reached", "discussed about → discussed", "married with → married to", "cope up with → cope with"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *The teacher emphasised on the main points.*", answers: ["The teacher emphasised the main points."], why: "*emphasise* takes no preposition." },
      { name: "fix2", question: "Correct the sentence and type it: *She is very good in drawing.*", answers: ["She is very good at drawing."], why: "*good at*." },
    ],
    teach: {
      prompt: "Teach it: why is 'discuss about' wrong, and how do you avoid extra prepositions?",
      model: "Some verbs take their object directly, with no preposition: discuss, emphasise, reach, approach, resemble, marry and request, so 'discuss the plan', not 'discuss about'. Often the noun does take a preposition, as in 'a discussion about' or 'married to'. Some phrases have a wrong extra word, like cope up with, which should be cope with. Learn common pairs as units: depend on, good at, interested in, married to.",
    },
    exam: {
      sort: { question: "Which preposition, if any?", columns: ["none", "on", "at", "to"], rows: [["We discussed ___ the film.", 0], ["It depends ___ the price.", 1], ["She's good ___ chess.", 2], ["He's married ___ my cousin.", 3]], why: "discuss: none; depend on; good at; married to." },
      tap: { question: "Tap the extra word.", text: "This book comprises [of] ten chapters.", why: "*comprises ten chapters* (or *consists of*)." },
      fix: { question: "Correct the sentence and type it: *We need to discuss about the budget.*", answers: ["We need to discuss the budget."], why: "*discuss* takes no preposition." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "discuss-about.p-discuss",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "We ___ the trip at lunch.",
      "options": [
        {
          "text": "discussed over",
          "feedback": "No *over*."
        },
        {
          "text": "discussed about",
          "feedback": "No *about*."
        },
        {
          "text": "discussed on",
          "feedback": "No *on*."
        },
        {
          "text": "discussed",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "discuss-about.p-cope",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How do you ___ stress?",
      "options": [
        {
          "text": "cope up",
          "feedback": "Wrong."
        },
        {
          "text": "cope with",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "cope on",
          "feedback": "Wrong."
        },
        {
          "text": "cope up with",
          "feedback": "No *up*."
        }
      ]
    },
    {
      "id": "discuss-about.p-reach",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "We ___ the village at noon.",
      "options": [
        {
          "text": "reached at",
          "feedback": "No *at*."
        },
        {
          "text": "reached in",
          "feedback": "No *in*."
        },
        {
          "text": "reached",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "reached to",
          "feedback": "No *to*."
        }
      ]
    },
    {
      "id": "discuss-about.p-depend",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "It ___ the weather.",
      "options": [
        {
          "text": "depends",
          "feedback": "Needs *on*."
        },
        {
          "text": "depends of",
          "feedback": "*on*."
        },
        {
          "text": "depends on",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "depends from",
          "feedback": "*on*."
        }
      ]
    },
    {
      "id": "discuss-about.p-married",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "She is married ___ a pilot.",
      "options": [
        {
          "text": "(no preposition)",
          "feedback": "*married to*."
        },
        {
          "text": "at",
          "feedback": "Wrong."
        },
        {
          "text": "to",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "with",
          "feedback": "*married to*."
        }
      ]
    },
    {
      "id": "discuss-about.p-which",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He's good at maths and interested for science.",
          "feedback": "*interested in*."
        },
        {
          "text": "He's good on maths and interested on science.",
          "feedback": "Wrong."
        },
        {
          "text": "He's good in maths and interested about science.",
          "feedback": "*good at*; *interested in*."
        },
        {
          "text": "He's good at maths and interested in science.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "discuss-about.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "Let's discuss [about] the plan.",
      "explanation": "*discuss the plan*.",
      "form": "tap"
    },
    {
      "id": "discuss-about.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I'm learning to cope [up] with change.",
      "explanation": "*cope with*.",
      "form": "tap"
    },
    {
      "id": "discuss-about.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "We reached [to] the airport on time.",
      "explanation": "*reached the airport*.",
      "form": "tap"
    },
    {
      "id": "discuss-about.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "She is married [with] my cousin.",
      "explanation": "*married to*.",
      "form": "tap"
    },
    {
      "id": "discuss-about.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong words.",
      "text": "The teacher emphasised [on] grammar and said success depends [of] practice.",
      "explanation": "*emphasised grammar*; *depends on*.",
      "form": "tap"
    },
    {
      "id": "discuss-about.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the extra word.",
      "text": "The course comprises [of] six units.",
      "explanation": "*comprises six units*.",
      "form": "tap"
    },
    {
      "id": "discuss-about.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Preposition or none?",
      "columns": [
        "none",
        "with"
      ],
      "rows": [
        {
          "label": "discuss ___ the idea",
          "answer": [
            0
          ]
        },
        {
          "label": "cope ___ pressure",
          "answer": [
            1
          ]
        },
        {
          "label": "reach ___ the top",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "discuss / reach: none; cope with.",
      "form": "table"
    },
    {
      "id": "discuss-about.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Which preposition?",
      "columns": [
        "on",
        "to",
        "at",
        "in"
      ],
      "rows": [
        {
          "label": "depend ___",
          "answer": [
            0
          ]
        },
        {
          "label": "married ___",
          "answer": [
            1
          ]
        },
        {
          "label": "good ___",
          "answer": [
            2
          ]
        },
        {
          "label": "interested ___",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Learn the pairs.",
      "form": "table"
    },
    {
      "id": "discuss-about.p-sort-d",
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
          "label": "He resembles his father.",
          "answer": [
            0
          ]
        },
        {
          "label": "We discussed about it.",
          "answer": [
            1
          ]
        },
        {
          "label": "I approached the desk.",
          "answer": [
            0
          ]
        },
        {
          "label": "She emphasised on the point.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "No preposition after these verbs.",
      "form": "table"
    },
    {
      "id": "discuss-about.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *We discussed about the film.*",
      "fields": [
        {
          "answers": [
            "We discussed the film."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *about*.",
      "form": "fix"
    },
    {
      "id": "discuss-about.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I can't cope up with this.*",
      "fields": [
        {
          "answers": [
            "I can't cope with this."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *up*.",
      "form": "fix"
    },
    {
      "id": "discuss-about.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *They reached to Mumbai at night.*",
      "fields": [
        {
          "answers": [
            "They reached Mumbai at night."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *to*.",
      "form": "fix"
    },
    {
      "id": "discuss-about.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *He is married with a doctor.*",
      "fields": [
        {
          "answers": [
            "He is married to a doctor."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*married to*.",
      "form": "fix"
    },
    {
      "id": "discuss-about.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *She is good in English and interested about history.*",
      "fields": [
        {
          "answers": [
            "She is good at English and interested in history."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*good at*; *interested in*.",
      "form": "fix"
    },
    {
      "id": "discuss-about.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *The report emphasises on safety and comprises of three parts.*",
      "fields": [
        {
          "answers": [
            "The report emphasises safety and comprises three parts."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *on*; no *of*.",
      "form": "fix"
    },
    {
      "id": "discuss-about.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is *discuss about* wrong? Give the correct form. [2]",
      "modelAnswer": "Discuss takes its object directly, with no preposition.\nCorrect: We discussed the plan.",
      "form": "short"
    },
    {
      "id": "discuss-about.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Give two verbs that take no preposition, like *discuss*, with examples. [2]",
      "modelAnswer": "Reach, e.g. We reached the station.\nEmphasise, marry or resemble, e.g. She resembles her mother.",
      "form": "short"
    },
    {
      "id": "discuss-about.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *discuss the plan* has no preposition but *a discussion about the plan* does. [3]",
      "modelAnswer": "Discuss is a verb that takes a direct object.\nDiscussion is a noun, and nouns often need a preposition.\nSo the verb and the noun follow different patterns.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
