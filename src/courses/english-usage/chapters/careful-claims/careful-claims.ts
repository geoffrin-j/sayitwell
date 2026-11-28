import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 23 (Writing for real life), gap check 2. Careful claims: hedging in writing.

export const carefulClaims: Topic = {
  id: "careful-claims",
  ...usageLesson("careful-claims", {
    title: "Careful claims: likely, tends to, the figures suggest",
    summary: "Writing claims that are exactly as strong as your evidence, as reporters and good report writers do: words that soften (likely, probably, tends to, appears to, may, suggests, in most cases, around), words for when you are sure (clearly, the figures show), avoiding over-claiming (all, always, never, proves, everyone knows), not over-hedging every sentence, and saying where a number comes from (according to the survey), then rewriting an over-confident short report.",
    workshop: "Spot over-claims, choose the right strength, then rewrite a short report so every claim fits the evidence.",
    notes: [
      {
        heading: "Match the claim to the evidence",
        text: "A careful writer never says more than the evidence shows.\n- Evidence: 42 of 60 students in one survey take the bus.\n- Over-claim: *All students take the bus. This proves buses are the best.*\n- Careful: **Most students in our survey (42 of 60) take the bus, which suggests that a later bus would help many of them.**",
      },
      {
        heading: "Softening words",
        text: "- **likely / probably**: *The road is **likely** to reopen next week.*\n- **tends to**: *Traffic **tends to** be worse on Mondays.*\n- **appears to / seems to**: *The problem **appears to** be the cable.*\n- **may / might**: *The delay **may** be due to the rain.*\n- **suggests / indicates**: *The figures **suggest** that…*\n- **in most cases / around / about**: *around 40%*",
      },
      {
        heading: "Say where it comes from",
        text: "- **According to** the panchayat office, …\n- **In a survey of** 60 residents, …\n- **The figures from** March **show** that…\nIf you're sure, and you have proof, say so plainly: **The figures show** a 20% rise. Don't soften a fact.",
      },
      {
        heading: "Don't over-hedge",
        text: "*It might possibly perhaps be that some people may sometimes…* says nothing. Use **one** softening word per claim, and only where you aren't sure. Facts stay as facts.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *This proves…* from one small survey → **This suggests…**\n- *Everyone knows…* → **Many people believe…** (and say who)\n- *always / never* without evidence → **usually / rarely**\n- Numbers with no source → **according to…**\n- Softening every sentence, even facts",
      },
    ],
    sheet: {
      definitions: [
        { term: "hedge", meaning: "Soften a claim to match the evidence: *likely, tends to, suggests*." },
        { term: "over-claim", meaning: "Say more than the evidence shows: *proves, everyone, always*." },
      ],
      points: ["Match the claim to the evidence.", "Say where numbers come from.", "One softening word where needed; facts stay plain."],
      mistakes: ["*proves* from a small survey", "*everyone knows*", "softening every sentence"],
      tip: "Ask: what exactly does my evidence show?",
    },
    choose: [
      { name: "survey", question: "In a survey, 18 of 30 shop owners said sales fell. Which claim fits?", right: ["More than half the shop owners we asked said sales had fallen.", "Yes: exact and fair."], wrong: [["All shop owners' sales fell.", "Over-claim."], ["This proves the market is dying.", "Over-claim."], ["Nobody's sales went up.", "Not shown."]] },
      { name: "fact", question: "Your bank statement shows the fee went from ₹100 to ₹150. Which is best?", right: ["The fee rose from ₹100 to ₹150.", "Yes: it's a fact, so say it plainly."], wrong: [["The fee may possibly have perhaps risen.", "Over-hedged: it's a fact."], ["The fee always rises.", "Not shown."], ["Everyone knows the fee rose.", "Just state it."]] },
      { name: "source", question: "Which sentence says where the number comes from?", right: ["According to the municipal office, 3,200 homes lost water.", "Yes."], wrong: [["3,200 homes lost water, everyone says.", "No real source."], ["Many, many homes lost water.", "Vague."], ["It is a fact that a lot of homes lost water.", "No source."]] },
    ],
    fixes: [
      { name: "proves", question: "Make the claim careful and type it: *This survey proves that parking is the main problem.* (use *suggests*)", answers: ["This survey suggests that parking is the main problem.", "The survey suggests that parking is the main problem.", "This survey suggests parking is the main problem."], why: "*suggests*, not *proves*." },
    ],
    write: {
      ideas: "report",
      task: "Rewrite this over-confident report (60–120 words) so every claim fits the evidence. **Evidence**: a survey of **40 residents** of Green Park Colony in October; **26** said street lights on Main Road are often off; **9** reported a fall or a near-accident at night. **Over-confident version**: *Everyone in Green Park hates the street lights. They never work. This proves the colony is dangerous. The council must fix it now.*",
      target: [60, 120],
      work: true,
      frame: [
        { label: "Purpose and source", hint: "*This report summarises a survey of 40 residents…*" },
        { label: "Findings, exactly", hint: "*26 of the 40… 9…*" },
        { label: "Careful conclusion", hint: "*This suggests… / is likely to…*" },
        { label: "Recommendation", hint: "*We recommend that…*" },
      ],
      parts: [
        { label: "The numbers", pattern: /\b26\b[^.]*\b40\b|\b40\b[^.]*\b26\b/, missing: "Give the exact finding: 26 of the 40 residents." },
        { label: "A careful word", pattern: /\b(?:suggests?|likely|appears?|may|indicates?|tends? to)\b/i, missing: "Soften the conclusion: *This suggests… / is likely to…*" },
        { label: "No over-claims", pattern: /^(?![\s\S]*\b(?:everyone|never|proves?)\b)/i, missing: "Remove *everyone*, *never* and *proves*: the survey doesn't show them." },
      ],
      checklist: ["I said what the survey was and how many people.", "I gave the exact numbers.", "My conclusion uses a careful word.", "No *everyone*, *never* or *proves*.", "A clear, polite recommendation."],
      model: ["This report summarises a survey of 40 residents of Green Park Colony, carried out in October.", "Of the 40 residents, 26 said the street lights on Main Road are often off at night, and 9 reported a fall or a near-accident there after dark.", "This suggests that the lighting on Main Road is a real problem for many residents. Because 9 people reported falls or near-accidents, it is also likely to be a safety risk.", "We recommend that the council inspects the street lights on Main Road and repairs any faults as soon as possible."],
    },
    teach: {
      prompt: "Teach it: how do you write claims that match your evidence?",
      model: "Never say more than your evidence shows. Give exact numbers and say where they come from, like according to the survey. When you're not sure, use one softening word: likely, probably, tends to, appears to, may or suggests. Avoid over-claims like all, always, never, proves and everyone knows. But don't soften facts: if the figures show a rise, say so plainly.",
    },
    exam: {
      sort: { question: "Careful or over-claim?", columns: ["careful", "over-claim"], rows: [["The figures suggest a rise.", 0], ["This proves everyone agrees.", 1], ["Prices tend to rise in December.", 0], ["Buses are always late.", 1]], why: "Match the claim to the evidence." },
      tap: { question: "Tap the over-claim.", text: "In our survey of 20 parents, 12 wanted a later start. [This proves all parents want it.]", why: "*This suggests many parents would like it.*" },
      fix: { question: "Type the word that makes this careful: *The delay is ___ to be due to the rain.*", answers: ["likely"], why: "*likely*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "careful-claims.p-survey",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "18 of 30 shop owners said sales fell. Which claim fits?",
      "options": [
        {
          "text": "More than half the shop owners we asked said sales had fallen.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Nobody's sales went up.",
          "feedback": "Not shown."
        },
        {
          "text": "All shop owners' sales fell.",
          "feedback": "Over-claim."
        },
        {
          "text": "This proves the market is dying.",
          "feedback": "Over-claim."
        }
      ]
    },
    {
      "id": "careful-claims.p-soft",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is a softening word?",
      "options": [
        {
          "text": "likely",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "always",
          "feedback": "That's strong."
        },
        {
          "text": "everyone",
          "feedback": "That's strong."
        },
        {
          "text": "proves",
          "feedback": "That's strong."
        }
      ]
    },
    {
      "id": "careful-claims.p-fact",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The figures show the fee went from ₹100 to ₹150. Best sentence?",
      "options": [
        {
          "text": "The fee may possibly have risen.",
          "feedback": "Over-hedged."
        },
        {
          "text": "Everyone knows it rose.",
          "feedback": "Just state it."
        },
        {
          "text": "The fee rose from ₹100 to ₹150.",
          "correct": true,
          "feedback": "Yes: a fact."
        },
        {
          "text": "The fee always rises.",
          "feedback": "Not shown."
        }
      ]
    },
    {
      "id": "careful-claims.p-source",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which says where the number comes from?",
      "options": [
        {
          "text": "According to the municipal office, 3,200 homes lost water.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Lots of homes lost water.",
          "feedback": "Vague."
        },
        {
          "text": "Everyone says 3,200 homes.",
          "feedback": "No real source."
        },
        {
          "text": "It is a fact that many homes lost water.",
          "feedback": "No source."
        }
      ]
    },
    {
      "id": "careful-claims.p-overhedge",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What's wrong with *It might possibly perhaps be that some people may…*?",
      "options": [
        {
          "text": "nothing",
          "feedback": "It's over-hedged."
        },
        {
          "text": "too many softening words: it says nothing",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "it's too strong",
          "feedback": "Opposite."
        },
        {
          "text": "it has no verb",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "careful-claims.p-tends",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Traffic tends to be worse on Mondays* means:",
      "options": [
        {
          "text": "Traffic was worse last Monday.",
          "feedback": "No."
        },
        {
          "text": "Traffic is never bad on Mondays.",
          "feedback": "No."
        },
        {
          "text": "Traffic is usually worse on Mondays.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Traffic is always worse on Mondays.",
          "feedback": "*tends to* = usually."
        }
      ]
    },
    {
      "id": "careful-claims.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the over-claim.",
      "text": "In our survey of 20 parents, 12 wanted a later start. [This proves all parents want it.]",
      "explanation": "*suggests*.",
      "form": "tap"
    },
    {
      "id": "careful-claims.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the softening word.",
      "text": "The road is [likely] to reopen next week.",
      "explanation": "*likely*.",
      "form": "tap"
    },
    {
      "id": "careful-claims.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the over-claim.",
      "text": "[Everyone knows] the new bridge is unsafe.",
      "explanation": "Say who, and how they know.",
      "form": "tap"
    },
    {
      "id": "careful-claims.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the source.",
      "text": "[According to the survey], 70% of residents walk to the market.",
      "explanation": "Where the number comes from.",
      "form": "tap"
    },
    {
      "id": "careful-claims.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the over-hedged part.",
      "text": "The figures show [it might perhaps possibly be that] sales rose by 20%.",
      "explanation": "The figures show it: say it plainly.",
      "form": "tap"
    },
    {
      "id": "careful-claims.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that's too strong.",
      "text": "Our small survey of 15 students [proves] that classes start too early.",
      "explanation": "*suggests*.",
      "form": "tap"
    },
    {
      "id": "careful-claims.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Careful or over-claim?",
      "columns": [
        "careful",
        "over-claim"
      ],
      "rows": [
        {
          "label": "The figures suggest a rise.",
          "answer": [
            0
          ]
        },
        {
          "label": "This proves everyone agrees.",
          "answer": [
            1
          ]
        },
        {
          "label": "Prices tend to rise in December.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Match the evidence.",
      "form": "table"
    },
    {
      "id": "careful-claims.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Softening word or strong word?",
      "columns": [
        "softening",
        "strong"
      ],
      "rows": [
        {
          "label": "appears to",
          "answer": [
            0
          ]
        },
        {
          "label": "always",
          "answer": [
            1
          ]
        },
        {
          "label": "may",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Soften only where you aren't sure.",
      "form": "table"
    },
    {
      "id": "careful-claims.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Careful or over-claim?",
      "columns": [
        "careful",
        "over-claim"
      ],
      "rows": [
        {
          "label": "In most cases, the bus is late.",
          "answer": [
            0
          ]
        },
        {
          "label": "The bus is never on time.",
          "answer": [
            1
          ]
        },
        {
          "label": "About 40% of users agreed.",
          "answer": [
            0
          ]
        },
        {
          "label": "All users hate the new app.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Match the evidence.",
      "form": "table"
    },
    {
      "id": "careful-claims.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word that makes this careful: *The delay is ___ to be due to the rain.*",
      "fields": [
        {
          "answers": [
            "likely"
          ],
          "format": "text"
        }
      ],
      "explanation": "*likely*.",
      "form": "fix"
    },
    {
      "id": "careful-claims.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The figures suggest a small rise."
      ],
      "explanation": "A careful claim.",
      "form": "fix"
    },
    {
      "id": "careful-claims.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make the claim careful and type it: *This survey proves that parking is the main problem.* (use *suggests*)",
      "fields": [
        {
          "answers": [
            "This survey suggests that parking is the main problem.",
            "The survey suggests that parking is the main problem.",
            "This survey suggests parking is the main problem."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*suggests*.",
      "form": "fix"
    },
    {
      "id": "careful-claims.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it careful and type it: *Buses are always late.* (use *usually*)",
      "fields": [
        {
          "answers": [
            "Buses are usually late.",
            "The buses are usually late."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*usually*.",
      "form": "fix"
    },
    {
      "id": "careful-claims.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "According to the survey, most residents walk to work."
      ],
      "explanation": "A source.",
      "form": "fix"
    },
    {
      "id": "careful-claims.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add a source and type it: *60% of residents walk to work.* (start *According to the survey,*)",
      "fields": [
        {
          "answers": [
            "According to the survey, 60% of residents walk to work."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Say where it comes from.",
      "form": "fix"
    },
    {
      "id": "careful-claims.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give four softening words or phrases. [2]",
      "modelAnswer": "likely, and probably, for things you expect.\ntends to, and suggests, for patterns and evidence.",
      "form": "short"
    },
    {
      "id": "careful-claims.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why say where a number comes from? Give an example. [2]",
      "modelAnswer": "So readers can judge how reliable it is.\nAccording to the municipal office, 3,200 homes lost water.",
      "form": "short"
    },
    {
      "id": "careful-claims.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What is over-claiming, and what is over-hedging? How do you avoid both? [3]",
      "modelAnswer": "Over-claiming says more than the evidence shows: proves, always, everyone.\nOver-hedging softens everything, even facts, so it says nothing.\nMatch each claim to the evidence: one softening word where you aren't sure.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
