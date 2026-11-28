import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Explaining how something works and why it happens.

export const explainingHow: Topic = {
  id: "explaining-how",
  ...usageLesson("explaining-how", {
    title: "Explaining how and why",
    summary: "Explaining a process or a cause clearly in a talk: sequence words (first, then, after that, once, finally); the passive for processes where the doer doesn't matter (the waste is collected, then sorted); cause and effect (because, because of, due to, as a result, so, this leads to, this means that); one step per sentence with a pause between; checking the audience is with you (Does that make sense so far?); and explaining a simple process aloud to the speaking coach.",
    workshop: "Read the steps of a process, then explain it aloud.",
    notes: [
      {
        heading: "Steps in order",
        text: "Number the steps with your voice:\n- **First, …** / **To start with, …**\n- **Then, …** / **Next, …** / **After that, …**\n- **Once** it's dry, … / **When** that's done, …\n- **Finally, …**\nOne step per sentence, and a short pause between steps.",
      },
      {
        heading: "The passive for processes",
        text: "When **what happens** matters more than **who does it**, use the passive (21.2):\n- *The waste **is collected** from homes. Then it **is sorted** into wet and dry. The wet waste **is turned** into compost.*\n- Past: *The bridge **was built** in 1998.*\nNot every sentence: mix in active ones (*Workers check each bag*) so it doesn't sound like a manual.",
      },
      {
        heading: "Cause and effect",
        text: "- **because** + a sentence: *because the drains are blocked*\n- **because of / due to** + a noun: *because of the rain / due to heavy rain*\n- **so / as a result:** *The drains were blocked, so the road flooded.* / *As a result, schools closed.*\n- **This leads to… / This means that…:** *This leads to more mosquitoes.*",
      },
      {
        heading: "Keep the audience with you",
        tone: "tip",
        text: "After three or four steps, check: **Does that make sense so far?** / **Is everyone with me?** Then sum up the process in one sentence: **So, in short: collect, sort, compost.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "First / Then / Once… / Finally", meaning: "Steps in order." },
        { term: "is collected / was built", meaning: "The passive: what happens, not who." },
        { term: "because of / due to + noun", meaning: "Cause." },
      ],
      points: ["One step per sentence; pause between.", "Passive when the doer doesn't matter.", "Check: Does that make sense so far?"],
      mistakes: ["due to + a full sentence (due to it rained)", "every sentence passive", "steps with no order words"],
      tip: "Sum up a process in three words: collect, sort, compost.",
    },
    read: {
      label: "The steps",
      title: "How our ward handles household waste",
      intro: "Read the steps. You'll explain them aloud.",
      text: "1. Homes separate waste into wet (food) and dry (plastic, paper).\n2. Haritha Karma Sena workers collect dry waste every two weeks; wet waste stays at home.\n3. Dry waste goes to the ward's collection centre and is sorted by type.\n4. Clean plastic is sold for recycling; the money pays the workers.\n5. Wet waste goes into a compost bin at home and becomes compost in about 45 days.\nWhy it matters: unsorted waste is burnt or dumped, which pollutes the air and blocks drains; blocked drains lead to flooding and mosquitoes.",
    },
    choose: [
      { name: "passive", question: "Which uses the passive for a process?", right: ["Dry waste is collected every two weeks.", "Yes."], wrong: [["Dry waste collects every two weeks.", "Sounds like the waste does it."], ["Dry waste is collect every two weeks.", "*is collected*."], ["Dry waste was collecting every two weeks.", "Not the passive."]] },
      { name: "due", question: "Which is correct?", right: ["The road flooded due to blocked drains.", "Yes: *due to* + noun."], wrong: [["The road flooded due to the drains were blocked.", "*because the drains were blocked*."], ["The road flooded because of the drains were blocked.", "*because* + sentence."], ["The road flooded due blocked drains.", "*due to*."]] },
      { name: "check", question: "What's a good way to check the audience is following?", right: ["Does that make sense so far?", "Yes."], wrong: [["You understood or not?", "Sounds rude."], ["Is it clear, no?", "Not natural."], ["Got it, right?", "Too casual for a talk."]] },
    ],
    speak: {
      prompt: "Listen and say each line. Pause between the steps.",
      lines: ["First, homes separate their waste into wet and dry.", "Then, dry waste is collected every two weeks.", "After that, it's sorted at the collection centre.", "Unsorted waste blocks drains, and this leads to flooding.", "Does that make sense so far?"],
    },
    talk: {
      task: "Explain how the ward handles waste (**45–75 seconds**). Use order words for the steps, at least one passive (*is collected*), one cause-and-effect sentence, a check (*Does that make sense?*) and a one-line summary.",
      seconds: [45, 75],
      cues: [
        { label: "Steps", hint: "First / Then / After that / Finally" },
        { label: "Passive", hint: "is collected / is sorted / is sold" },
        { label: "Why", hint: "unsorted → burnt or dumped → drains blocked → flooding" },
        { label: "Check", hint: "*Does that make sense so far?*" },
        { label: "Sum up", hint: "*So, in short: sort, collect, recycle.*" },
      ],
      parts: [
        { label: "Order words", pattern: /\b(?:first|then|after that|next|finally|once)\b[\s\S]*\b(?:then|after that|next|finally)\b/i, missing: "Use order words for the steps: *First, … Then, … Finally, …*" },
        { label: "Passive", pattern: /\b(?:is|are|was|were|gets|get)\s+(?:\w+ly\s+)?(?:collected|sorted|sold|taken|turned|separated|burnt|burned|dumped|recycled|used|made|kept|put)\b/i, missing: "No passive heard: try *Dry waste is collected…*" },
        { label: "Cause and effect", pattern: /\b(?:because|due to|as a result|so|leads to|this means)\b/i, missing: "No cause-and-effect heard: try *This leads to flooding.*" },
      ],
      checklist: ["Each step had an order word.", "I used the passive for some steps.", "I explained why it matters (cause and effect).", "I checked the audience was with me.", "I summed up in one line."],
      model: ["Let me explain how our ward handles waste.", "First, each home separates its waste into wet and dry. Then, every two weeks, the dry waste is collected by the Haritha Karma Sena.", "After that, it's taken to the collection centre and sorted. Clean plastic is sold for recycling, and that money pays the workers.", "Meanwhile, wet waste stays at home and becomes compost in about forty-five days. Does that make sense so far?", "Why does this matter? Unsorted waste is often burnt or dumped. This blocks drains, and as a result, we get flooding and mosquitoes. So, in short: sort it, hand it over, and compost the rest."],
    },
    teach: {
      prompt: "Teach it: how do you explain a process and its causes in a talk?",
      model: "Give one step per sentence with order words like First, Then, After that and Finally, and pause between steps. Use the passive when what happens matters more than who does it, such as the waste is collected, but mix in active sentences. For causes, use because with a sentence and because of or due to with a noun; for results, use so, as a result or this leads to. Check the audience with Does that make sense so far, then sum up the process in one line.",
    },
    exam: {
      sort: { question: "Cause or result?", columns: ["introduces a cause", "introduces a result"], rows: [["because of the rain", 0], ["as a result, schools closed", 1], ["due to heavy traffic", 0], ["so the road flooded", 1]], why: "Cause and effect." },
      tap: { question: "Tap the mistake.", text: "The match was cancelled [due to it rained].", why: "*because it rained* / *due to rain*." },
      fix: { question: "Make it passive and type it: *Workers sort the waste at the centre.* (start with *The waste*)", answers: ["The waste is sorted at the centre.", "The waste is sorted at the centre by workers.", "The waste is sorted by workers at the centre."], why: "*is sorted*.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "explaining-how.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which word starts the last step?",
      "options": [
        {
          "text": "First",
          "feedback": "The first step."
        },
        {
          "text": "Because",
          "feedback": "A cause."
        },
        {
          "text": "Then",
          "feedback": "A middle step."
        },
        {
          "text": "Finally",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "explaining-how.p-passive",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "When is the passive useful in a talk?",
      "options": [
        {
          "text": "when what happens matters more than who does it",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only in questions",
          "feedback": "No."
        },
        {
          "text": "always",
          "feedback": "Mix in active sentences."
        },
        {
          "text": "never",
          "feedback": "It's useful for processes."
        }
      ]
    },
    {
      "id": "explaining-how.p-pform",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is a correct passive?",
      "options": [
        {
          "text": "The bottles washing and reusing.",
          "feedback": "Not a sentence."
        },
        {
          "text": "The bottles are washed and reused.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The bottles were wash.",
          "feedback": "*washed*."
        },
        {
          "text": "The bottles are wash and reuse.",
          "feedback": "*washed*, *reused*."
        }
      ]
    },
    {
      "id": "explaining-how.p-because",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Schools closed because of it rained.",
          "feedback": "*because it rained*."
        },
        {
          "text": "Schools closed because of the rain.",
          "correct": true,
          "feedback": "Yes: *because of* + noun."
        },
        {
          "text": "Schools closed due to it was raining.",
          "feedback": "*because it was raining*."
        },
        {
          "text": "Schools closed because the rain.",
          "feedback": "*because of the rain*."
        }
      ]
    },
    {
      "id": "explaining-how.p-result",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which word introduces a result?",
      "options": [
        {
          "text": "Due to …",
          "feedback": "A cause."
        },
        {
          "text": "First, …",
          "feedback": "A step."
        },
        {
          "text": "As a result, …",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Because …",
          "feedback": "A cause."
        }
      ]
    },
    {
      "id": "explaining-how.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Polite check during an explanation?",
      "options": [
        {
          "text": "Is everyone with me so far?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You people understood?",
          "feedback": "Rude."
        },
        {
          "text": "Clear, no?",
          "feedback": "Not natural."
        },
        {
          "text": "Understood or not?",
          "feedback": "Abrupt."
        }
      ]
    },
    {
      "id": "explaining-how.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the order word.",
      "text": "[Then], the tea leaves are dried.",
      "explanation": "Order.",
      "form": "tap"
    },
    {
      "id": "explaining-how.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the passive.",
      "text": "The parcels [are packed] by hand.",
      "explanation": "*are packed*.",
      "form": "tap"
    },
    {
      "id": "explaining-how.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the cause.",
      "text": "The road flooded [because of the blocked drains].",
      "explanation": "Cause.",
      "form": "tap"
    },
    {
      "id": "explaining-how.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the result phrase.",
      "text": "Plastic blocks drains. [This leads to] flooding.",
      "explanation": "Result.",
      "form": "tap"
    },
    {
      "id": "explaining-how.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "The meeting was cancelled [due to] the manager was ill.",
      "explanation": "*because the manager was ill*.",
      "form": "tap"
    },
    {
      "id": "explaining-how.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the step with no order word.",
      "text": "First, wash the rice. Then, soak it. [Cook it for twenty minutes.] Finally, serve.",
      "explanation": "*After that, cook it…*",
      "form": "tap"
    },
    {
      "id": "explaining-how.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Order word or cause word?",
      "columns": [
        "order",
        "cause"
      ],
      "rows": [
        {
          "label": "Next, …",
          "answer": [
            0
          ]
        },
        {
          "label": "because …",
          "answer": [
            1
          ]
        },
        {
          "label": "After that, …",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Order and cause.",
      "form": "table"
    },
    {
      "id": "explaining-how.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Passive or active?",
      "columns": [
        "passive",
        "active"
      ],
      "rows": [
        {
          "label": "The forms are checked.",
          "answer": [
            0
          ]
        },
        {
          "label": "The clerk checks the forms.",
          "answer": [
            1
          ]
        },
        {
          "label": "The bridge was built in 1998.",
          "answer": [
            0
          ]
        },
        {
          "label": "Engineers built the bridge.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Passive: what happens.",
      "form": "table"
    },
    {
      "id": "explaining-how.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "+ noun or + sentence?",
      "columns": [
        "+ noun",
        "+ sentence"
      ],
      "rows": [
        {
          "label": "because of …",
          "answer": [
            0
          ]
        },
        {
          "label": "because …",
          "answer": [
            1
          ]
        },
        {
          "label": "due to …",
          "answer": [
            0
          ]
        },
        {
          "label": "so …",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Grammar after the cause word.",
      "form": "table"
    },
    {
      "id": "explaining-how.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word that starts the last step: ___, serve hot.",
      "fields": [
        {
          "answers": [
            "Finally"
          ],
          "format": "text"
        }
      ],
      "explanation": "*Finally*.",
      "form": "fix"
    },
    {
      "id": "explaining-how.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Then the dry waste is collected."
      ],
      "explanation": "A step.",
      "form": "fix"
    },
    {
      "id": "explaining-how.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it passive and type it: *They make the dosa batter the night before.* (start with *The dosa batter*)",
      "fields": [
        {
          "answers": [
            "The dosa batter is made the night before."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*is made*.",
      "form": "fix"
    },
    {
      "id": "explaining-how.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *The train was late because of it was foggy.*",
      "fields": [
        {
          "answers": [
            "The train was late because it was foggy.",
            "The train was late because of the fog.",
            "The train was late due to the fog.",
            "The train was late due to fog.",
            "The train was late because of fog."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*because* + sentence; *because of* + noun.",
      "form": "fix"
    },
    {
      "id": "explaining-how.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Does that make sense so far?"
      ],
      "explanation": "A check.",
      "form": "fix"
    },
    {
      "id": "explaining-how.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Join with a result phrase and type it: *Unsorted waste is burnt. The air gets polluted.* (use *As a result*)",
      "fields": [
        {
          "answers": [
            "Unsorted waste is burnt. As a result, the air gets polluted.",
            "Unsorted waste is burnt; as a result, the air gets polluted.",
            "Unsorted waste is burnt, and as a result, the air gets polluted.",
            "Unsorted waste is burnt. As a result, the air is polluted."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*As a result*.",
      "form": "fix"
    },
    {
      "id": "explaining-how.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give four order words for explaining steps. [2]",
      "modelAnswer": "First and then for the early steps.\nAfter that and finally for the later ones.",
      "form": "short"
    },
    {
      "id": "explaining-how.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "When should you use the passive in a talk, and why mix in active sentences? [2]",
      "modelAnswer": "Use it when what happens matters more than who does it.\nToo many passives make a talk sound like a manual.",
      "form": "short"
    },
    {
      "id": "explaining-how.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain the difference between because and because of, with examples. [3]",
      "modelAnswer": "Because is followed by a full sentence.\nFor example: because it rained.\nBecause of is followed by a noun: because of the rain.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
