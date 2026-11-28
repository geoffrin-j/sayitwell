import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words), gap check 3. Words in the news.

export const newsWords: Topic = {
  id: "news-words",
  ...usageLesson("news-words", {
    title: "Words in the news: allegedly, a spokesperson, inflation",
    summary: "The words news reports use, so you can follow real news and report carefully yourself: who said it (a spokesperson, officials, sources, according to), how sure it is (allegedly, reportedly, claimed, confirmed, denied), money and the economy (inflation, prices rose, a budget, a subsidy, unemployment), government (a policy, a bill, a ban, a scheme, the opposition), events (an incident, casualties, a probe, a protest), and headline style (Govt to cut fuel tax = The government will cut fuel tax), with slips like reading allegedly as proof.",
    workshop: "Read a short news report, then match each news word to its meaning and spot how sure each claim is.",
    notes: [
      {
        heading: "Who said it",
        text: "- **a spokesperson** for the company: someone who speaks officially for it\n- **officials said** / **police said**\n- **sources said**: people who aren't named\n- **according to** the report / the minister\nA careful reader always asks: *who* is saying this?",
      },
      {
        heading: "How sure it is",
        text: "- **confirmed**: officially said to be true\n- **denied**: said it isn't true\n- **claimed**: said, but not proven\n- **allegedly / reportedly**: people say so, but it isn't proven: *The man **allegedly** stole the car.*\n*Allegedly* is not proof. Never repeat it as fact.",
      },
      {
        heading: "Money, government, events",
        text: "- **inflation** (prices rising), **the budget**, **a subsidy** (government money to make something cheaper), **unemployment**\n- **a policy** (a plan of action), **a bill** (a proposed law), **a scheme** (a government programme), **a ban**, **the opposition**\n- **an incident**, **casualties** (people hurt or killed), **a probe** (an investigation), **a protest**",
      },
      {
        heading: "Headline style",
        text: "Headlines drop small words and use short forms:\n- *Govt **to** cut fuel tax* = The government **will** cut fuel tax.\n- *Three **held** for theft* = Three people **were arrested**.\n- *Minister **slams** plan* = The minister **strongly criticised** the plan.\n- *Rain **hits** traffic* = Rain **caused problems for** traffic.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Reading *allegedly* or *claimed* as proof\n- Forgetting who said it\n- Taking headline words literally: *slams* doesn't mean hits\n- *to* in a headline means **will**, not *in order to*",
      },
    ],
    sheet: {
      definitions: [
        { term: "allegedly", meaning: "Said to have happened, but not proven." },
        { term: "spokesperson", meaning: "Someone who speaks officially for an organisation." },
        { term: "inflation", meaning: "Prices rising over time." },
        { term: "probe", meaning: "An investigation." },
      ],
      points: ["Ask who is saying it.", "confirmed / denied / claimed / allegedly: how sure.", "Headlines: *to* = will; *held* = arrested; *slams* = criticises."],
      mistakes: ["allegedly read as proof", "no source", "headline words taken literally"],
      tip: "*Allegedly* means not proven.",
    },
    read: {
      label: "Sample news report",
      title: "Govt to review bus fare rise after protests",
      intro: "Read this short invented news report. Notice who says what, and how sure each claim is.",
      text: "The state government will review last week's 10% rise in bus fares, a spokesperson for the transport department confirmed on Monday.\n\nThe rise led to protests in three districts. According to the opposition, the new fares are hitting daily workers hardest. The transport minister denied that the rise was unfair, saying fuel prices and inflation had pushed costs up by nearly 15% this year.\n\nSources in the department said a new scheme offering cheaper monthly passes for students and daily workers is being considered. The bus owners' association claimed that cutting fares would force some services to stop.\n\nIn a separate incident, a private bus driver was allegedly attacked at the Kottayam bus stand on Sunday. Police have started a probe.",
    },
    choose: [
      { name: "confirmed", question: "Who confirmed the review?", right: ["a spokesperson for the transport department", "Yes."], wrong: [["the opposition", "They criticised the fares."], ["the bus owners", "They made a claim."], ["sources", "Sources spoke about the passes."]] },
      { name: "allegedly", question: "Was the bus driver definitely attacked, according to the report?", right: ["Not proven yet: *allegedly*, and police are investigating.", "Yes."], wrong: [["Yes, it's proven.", "*allegedly* = not proven."], ["No, it didn't happen.", "The report doesn't say that."], ["The driver attacked someone.", "No."]] },
      { name: "scheme", question: "What does *a new scheme … is being considered* mean?", right: ["A government programme is being thought about, not decided.", "Yes."], wrong: [["A trick is being planned.", "In news, *scheme* is a programme."], ["The scheme has started.", "Only considered."], ["The scheme was cancelled.", "No."]] },
    ],
    fixes: [
      { name: "headline", question: "Write the headline as a full sentence and type it: *Govt to cut fuel tax.* (start *The government will*)", answers: ["The government will cut fuel tax.", "The government will cut the fuel tax."], why: "*to* = will." },
    ],
    teach: {
      prompt: "Teach it: how do you read the news carefully?",
      model: "Always ask who is saying it: a spokesperson, officials, unnamed sources or according to a report. Notice how sure it is: confirmed means officially true, denied means they say it's false, claimed and allegedly mean said but not proven, so never repeat them as fact. Know common words: inflation, budget, subsidy, policy, bill, scheme, incident, probe. In headlines, to means will, held means arrested, and slams means strongly criticises.",
    },
    exam: {
      sort: { question: "Proven or not proven?", columns: ["proven / official", "not proven"], rows: [["confirmed", 0], ["allegedly", 1], ["claimed", 1], ["officially announced", 0]], why: "How sure." },
      tap: { question: "Tap the word that means it isn't proven.", text: "The official [allegedly] took money from the fund.", why: "*allegedly*." },
      fix: { question: "Type the word for prices rising over time.", answers: ["inflation"], why: "*inflation*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "news-words.p-spokesperson",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A spokesperson is:",
      "options": [
        {
          "text": "a news reader",
          "feedback": "No."
        },
        {
          "text": "someone who speaks officially for an organisation",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a protester",
          "feedback": "No."
        },
        {
          "text": "a police officer",
          "feedback": "Not necessarily."
        }
      ]
    },
    {
      "id": "news-words.p-allegedly",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*He allegedly stole the car* means:",
      "options": [
        {
          "text": "He bought the car.",
          "feedback": "No."
        },
        {
          "text": "He definitely stole it.",
          "feedback": "Not proven."
        },
        {
          "text": "He didn't steal it.",
          "feedback": "Not proven either way."
        },
        {
          "text": "People say he did, but it isn't proven.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "news-words.p-denied",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*The minister denied the claim* means:",
      "options": [
        {
          "text": "The minister said it wasn't true.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The minister proved it.",
          "feedback": "No."
        },
        {
          "text": "The minister didn't speak.",
          "feedback": "No."
        },
        {
          "text": "The minister agreed.",
          "feedback": "Opposite."
        }
      ]
    },
    {
      "id": "news-words.p-inflation",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Inflation* is:",
      "options": [
        {
          "text": "a tax cut",
          "feedback": "No."
        },
        {
          "text": "prices rising over time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a flat tyre",
          "feedback": "Not in the news sense."
        },
        {
          "text": "a new law",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "news-words.p-headline",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Govt to raise bus fares* means:",
      "options": [
        {
          "text": "The government went to the buses.",
          "feedback": "No."
        },
        {
          "text": "The government wants buses.",
          "feedback": "No."
        },
        {
          "text": "The government raised fares last year.",
          "feedback": "*to* = will."
        },
        {
          "text": "The government will raise bus fares.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "news-words.p-probe",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Police have started a probe* means:",
      "options": [
        {
          "text": "Police are on strike.",
          "feedback": "No."
        },
        {
          "text": "Police have started an investigation.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Police closed the case.",
          "feedback": "No."
        },
        {
          "text": "Police have arrested someone.",
          "feedback": "Not yet."
        }
      ]
    },
    {
      "id": "news-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that means not proven.",
      "text": "The official [reportedly] took a bribe.",
      "explanation": "*reportedly*.",
      "form": "tap"
    },
    {
      "id": "news-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the source.",
      "text": "[According to the report], 200 shops closed.",
      "explanation": "Who says it.",
      "form": "tap"
    },
    {
      "id": "news-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that means an investigation.",
      "text": "A [probe] has been ordered into the accident.",
      "explanation": "*probe*.",
      "form": "tap"
    },
    {
      "id": "news-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that means officially true.",
      "text": "The company [confirmed] the job cuts.",
      "explanation": "*confirmed*.",
      "form": "tap"
    },
    {
      "id": "news-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the headline word that means *arrested*.",
      "text": "Two [held] for chain snatching",
      "explanation": "*held* = arrested.",
      "form": "tap"
    },
    {
      "id": "news-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the headline word that means *strongly criticises*.",
      "text": "Opposition [slams] fare hike",
      "explanation": "*slams*.",
      "form": "tap"
    },
    {
      "id": "news-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Proven or not proven?",
      "columns": [
        "proven",
        "not proven"
      ],
      "rows": [
        {
          "label": "confirmed",
          "answer": [
            0
          ]
        },
        {
          "label": "allegedly",
          "answer": [
            1
          ]
        },
        {
          "label": "officially announced",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "How sure.",
      "form": "table"
    },
    {
      "id": "news-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Match the word.",
      "columns": [
        "prices rising",
        "government money to lower a price",
        "a proposed law"
      ],
      "rows": [
        {
          "label": "inflation",
          "answer": [
            0
          ]
        },
        {
          "label": "subsidy",
          "answer": [
            1
          ]
        },
        {
          "label": "bill",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "News words.",
      "form": "table"
    },
    {
      "id": "news-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Headline word: what does it mean?",
      "columns": [
        "will",
        "arrested",
        "strongly criticises"
      ],
      "rows": [
        {
          "label": "to",
          "answer": [
            0
          ]
        },
        {
          "label": "held",
          "answer": [
            1
          ]
        },
        {
          "label": "slams",
          "answer": [
            2
          ]
        },
        {
          "label": "nabbed",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Headline style.",
      "form": "table"
    },
    {
      "id": "news-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for prices rising over time.",
      "fields": [
        {
          "answers": [
            "inflation"
          ],
          "format": "text"
        }
      ],
      "explanation": "*inflation*.",
      "form": "fix"
    },
    {
      "id": "news-words.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "According to the report, prices rose."
      ],
      "explanation": "A source.",
      "form": "fix"
    },
    {
      "id": "news-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write the headline as a full sentence and type it: *Govt to cut fuel tax.* (start *The government will*)",
      "fields": [
        {
          "answers": [
            "The government will cut fuel tax.",
            "The government will cut the fuel tax."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*to* = will.",
      "form": "fix"
    },
    {
      "id": "news-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the word for someone who speaks officially for a company.",
      "fields": [
        {
          "answers": [
            "spokesperson",
            "spokesman",
            "spokeswoman"
          ],
          "format": "text"
        }
      ],
      "explanation": "*spokesperson*.",
      "form": "fix"
    },
    {
      "id": "news-words.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "The minister denied that the plan was unfair."
      ],
      "explanation": "denied.",
      "form": "fix"
    },
    {
      "id": "news-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite as a careful report and type it: *The man stole the car.* (use *allegedly*)",
      "fields": [
        {
          "answers": [
            "The man allegedly stole the car."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*allegedly*: not proven.",
      "form": "fix"
    },
    {
      "id": "news-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do confirmed and denied mean in the news? [2]",
      "modelAnswer": "Confirmed: officially said to be true.\nDenied: said not to be true.",
      "form": "short"
    },
    {
      "id": "news-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is allegedly important? [2]",
      "modelAnswer": "It means people say so, but it isn't proven.\nYou should never repeat it as a fact.",
      "form": "short"
    },
    {
      "id": "news-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Rewrite these headlines as full sentences: Govt to cut tax. Three held for theft. [3]",
      "modelAnswer": "The government will cut taxes.\nThree people were arrested for theft.\nIn headlines, to means will, and held means arrested.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
