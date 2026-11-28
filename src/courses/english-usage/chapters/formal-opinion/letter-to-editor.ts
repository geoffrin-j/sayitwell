import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 36 (Formal: public voice). A letter to the editor or an opinion piece.

export const letterToEditor: Topic = {
  id: "letter-to-editor",
  ...usageLesson("letter-to-editor", {
    title: "A letter to the editor",
    summary: "Getting your view published in a newspaper, a magazine or a community website: responding to a recent article or event (Your report on the new parking rules (12 May) said…), one clear point, your experience or evidence, the strongest objection answered fairly, a practical suggestion, a sign-off with your name and place, and under 200 words; the tone that gets published (firm, fair, specific) and the tone that doesn't (insults, capitals, ten complaints at once), and slips like Respected Editor Sir, Through the esteemed columns of your newspaper, and Kindly publish this letter.",
    workshop: "Choose what belongs in a published letter, then write one.",
    notes: [
      {
        heading: "Respond to something recent",
        text: "Editors prefer letters about **something recent**:\n- **Your report on the new parking rules (12 May) said they would reduce traffic. In my street, the opposite has happened.**\n- Start with your point. Skip *Through the esteemed columns of your newspaper, I wish to draw the kind attention of…*",
      },
      {
        heading: "One point, with evidence",
        text: "- **One** clear point, not ten complaints.\n- **Your experience or evidence**: *Since the rules started, cars that used to park on the main road now park on both sides of our lane, and the school bus can no longer get through.*\n- Numbers if you have them.",
      },
      {
        heading: "Be fair, and suggest something",
        text: "- Answer the obvious objection: **I understand the council wants to clear the main road, but…**\n- A practical suggestion: **A short no-parking stretch at the lane entrance would solve this at almost no cost.**\n- Firm and fair gets published; insults and capitals don't.",
      },
      {
        heading: "Shape and sign-off",
        text: "- **Under 200 words**, three or four short paragraphs.\n- Start with **Sir or Madam,** or no greeting at all (many papers don't need one).\n- End with your **name and place**: *Meera Thomas, Kottayam*.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Respected Editor Sir* → **Sir or Madam,** (or none)\n- *Through the esteemed columns of your newspaper…* → start with your point\n- *Kindly publish this letter* → not needed\n- Ten complaints in one letter\n- Insults, capitals or !!!",
      },
    ],
    sheet: {
      definitions: [
        { term: "letter to the editor", meaning: "A short letter giving a reader's view, for publication." },
        { term: "objection", meaning: "A reason someone might disagree." },
      ],
      points: ["Respond to something recent; point first.", "One point, with evidence; answer the objection.", "A practical suggestion; under 200 words; name and place."],
      mistakes: ["Respected Editor Sir", "through the esteemed columns", "ten complaints at once"],
      tip: "Firm and fair gets published.",
    },
    choose: [
      { name: "start", question: "Best opening?", right: ["Your report on the new parking rules (12 May) said they would reduce traffic. In my street, the opposite has happened.", "Yes: recent, point first."], wrong: [["Through the esteemed columns of your newspaper, I wish to draw kind attention…", "Old-fashioned padding."], ["Respected Editor Sir, kindly publish.", "No point."], ["EVERYTHING IS WRONG!!!", "Shouting."]] },
      { name: "one", question: "How many main points should a letter have?", right: ["one", "Yes."], wrong: [["ten", "Too many."], ["as many as possible", "No."], ["none", "Make a point."]] },
      { name: "fair", question: "Which line shows fairness?", right: ["I understand the council wants to clear the main road, but…", "Yes: answers the objection."], wrong: [["The council is stupid.", "Insult."], ["Nobody thinks this rule is good.", "Untrue."], ["Shame on everyone!", "Not fair."]] },
    ],
    write: {
      ideas: "opinion",
      task: "Write a letter to the editor (100–180 words) responding to a news report (**3 June**) that said the town's new **plastic ban** is working well. Give your view (agree or disagree), one or two pieces of evidence from your experience, answer the other side, make a practical suggestion, and sign with a name and place.",
      target: [100, 180],
      frame: [
        { label: "Respond", hint: "*Your report on the plastic ban (3 June) said…*" },
        { label: "Your view", hint: "*In my view, …*" },
        { label: "Evidence", hint: "*For example, at our market…*" },
        { label: "The other side", hint: "*Some people say…, but…*" },
        { label: "Suggestion + sign-off", hint: "*A simple step would be… Name, Place*" },
      ],
      checklist: ["I responded to the report, with its date.", "One clear view.", "Evidence from my experience.", "The other side, fairly.", "A practical suggestion; name and place."],
      model: ["Sir or Madam,", "Your report on the town's plastic ban (3 June) said the ban is working well. In my view, it is working only half way. The main reason is that shops have stopped giving bags, but many stalls at the Sunday market still use thin plastic. For example, last week I counted plastic bags at eleven of the fifteen fish and vegetable stalls. Another reason is that the thin bags are the ones that block our drains in the monsoon.", "Some people say small sellers can't afford paper or cloth bags, and that's a fair point. However, the council could give each stall twenty cloth bags to start, which would cost little compared with clearing blocked drains every monsoon.", "For these reasons, I believe the ban needs one more step, at the markets, before we call it a success.", "Meera Thomas, Kottayam"],
    },
    teach: {
      prompt: "Teach it: how do you write a letter to the editor that gets published?",
      model: "Respond to something recent and say your point at once: Your report on the parking rules (12 May) said… Make one clear point, with your own experience or numbers as evidence. Be fair: answer the obvious objection. Add a practical suggestion, keep it under 200 words, and sign with your name and place. Skip Respected Editor Sir, Through the esteemed columns of your newspaper and Kindly publish this letter; firm and fair gets published, insults and capitals don't.",
    },
    exam: {
      sort: { question: "Keep or cut?", columns: ["keep", "cut"], rows: [["Your report on the plastic ban (3 June) said…", 0], ["Through the esteemed columns of your newspaper…", 1], ["Last week I counted bags at eleven stalls.", 0], ["Kindly publish this letter.", 1]], why: "Point, evidence, no padding." },
      tap: { question: "Tap the old-fashioned greeting.", text: "[Respected Editor Sir,] Your report on 3 June said…", why: "*Sir or Madam,* or none." },
      fix: { question: "Make it a fair line and type it: *The council is stupid.* (start *I understand the council*)", answers: ["I understand the council wants to clear the main road, but this has caused new problems.", "I understand the council wants to help, but this rule isn't working.", "I understand the council's aim, but this rule isn't working."], why: "Fair." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "letter-to-editor.p-recent",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Editors prefer letters about:",
      "options": [
        {
          "text": "something from ten years ago",
          "feedback": "Less likely."
        },
        {
          "text": "your whole life",
          "feedback": "No."
        },
        {
          "text": "something recent",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing in particular",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "letter-to-editor.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many main points?",
      "options": [
        {
          "text": "none",
          "feedback": "No."
        },
        {
          "text": "one",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ten",
          "feedback": "Too many."
        },
        {
          "text": "as many as possible",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "letter-to-editor.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best opening?",
      "options": [
        {
          "text": "Respected Editor Sir, kindly publish.",
          "feedback": "No point."
        },
        {
          "text": "Your report on the parking rules (12 May) said… In my street, the opposite has happened.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Hello.",
          "feedback": "No point."
        },
        {
          "text": "Through the esteemed columns of your newspaper…",
          "feedback": "Padding."
        }
      ]
    },
    {
      "id": "letter-to-editor.p-fair",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which line is fair to the other side?",
      "options": [
        {
          "text": "I understand the council wants to clear the main road, but…",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Shame!",
          "feedback": "No."
        },
        {
          "text": "The council is stupid.",
          "feedback": "Insult."
        },
        {
          "text": "Everyone hates this.",
          "feedback": "Untrue."
        }
      ]
    },
    {
      "id": "letter-to-editor.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Ideal length?",
      "options": [
        {
          "text": "as long as possible",
          "feedback": "No."
        },
        {
          "text": "under about 200 words",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "one line",
          "feedback": "Too short."
        },
        {
          "text": "two pages",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "letter-to-editor.p-sign",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How do you sign off?",
      "options": [
        {
          "text": "Kindly publish",
          "feedback": "Not needed."
        },
        {
          "text": "Yours faithfully only",
          "feedback": "Add your name and place."
        },
        {
          "text": "your name and place",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "no name",
          "feedback": "Editors need it."
        }
      ]
    },
    {
      "id": "letter-to-editor.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the padding.",
      "text": "[Through the esteemed columns of your newspaper, I wish to draw kind attention] to the parking rules.",
      "explanation": "Start with your point.",
      "form": "tap"
    },
    {
      "id": "letter-to-editor.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the evidence.",
      "text": "The rules haven't worked. [The school bus can no longer get through our lane.]",
      "explanation": "Evidence.",
      "form": "tap"
    },
    {
      "id": "letter-to-editor.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the insult.",
      "text": "The plan has problems. [The councillor is an idiot.]",
      "explanation": "Firm and fair.",
      "form": "tap"
    },
    {
      "id": "letter-to-editor.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the suggestion.",
      "text": "[A short no-parking stretch at the lane entrance would solve this.]",
      "explanation": "Suggestion.",
      "form": "tap"
    },
    {
      "id": "letter-to-editor.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the unnecessary request.",
      "text": "Thank you. [Kindly publish this letter.] Meera Thomas, Kottayam",
      "explanation": "Not needed.",
      "form": "tap"
    },
    {
      "id": "letter-to-editor.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the fair answer to an objection.",
      "text": "[I understand small sellers can't afford cloth bags, but] the council could give each stall twenty.",
      "explanation": "Fair.",
      "form": "tap"
    },
    {
      "id": "letter-to-editor.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Keep or cut?",
      "columns": [
        "keep",
        "cut"
      ],
      "rows": [
        {
          "label": "Your report (3 June) said…",
          "answer": [
            0
          ]
        },
        {
          "label": "Through the esteemed columns…",
          "answer": [
            1
          ]
        },
        {
          "label": "Last week I counted eleven stalls…",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Point and evidence.",
      "form": "table"
    },
    {
      "id": "letter-to-editor.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Gets published or not?",
      "columns": [
        "gets published",
        "probably not"
      ],
      "rows": [
        {
          "label": "firm and fair",
          "answer": [
            0
          ]
        },
        {
          "label": "insults and capitals",
          "answer": [
            1
          ]
        },
        {
          "label": "one point with evidence",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Tone.",
      "form": "table"
    },
    {
      "id": "letter-to-editor.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which part of the letter?",
      "columns": [
        "response",
        "evidence",
        "suggestion"
      ],
      "rows": [
        {
          "label": "Your report on 3 June said…",
          "answer": [
            0
          ]
        },
        {
          "label": "I counted bags at eleven stalls.",
          "answer": [
            1
          ]
        },
        {
          "label": "The council could give each stall cloth bags.",
          "answer": [
            2
          ]
        },
        {
          "label": "The school bus can't get through.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "letter-to-editor.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it modern and type it: *Respected Editor Sir,* (start *Sir or*)",
      "fields": [
        {
          "answers": [
            "Sir or Madam,"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Modern.",
      "form": "fix"
    },
    {
      "id": "letter-to-editor.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Your report on the plastic ban said it is working."
      ],
      "explanation": "Response.",
      "form": "fix"
    },
    {
      "id": "letter-to-editor.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it fair and type it: *The council is stupid.* (start *I understand the council*)",
      "fields": [
        {
          "answers": [
            "I understand the council wants to clear the main road, but this has caused new problems.",
            "I understand the council wants to help, but this rule isn't working.",
            "I understand the council's aim, but this rule isn't working."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Fair.",
      "form": "fix"
    },
    {
      "id": "letter-to-editor.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Start with your point and type it: (respond to a report on 3 June about the plastic ban; start *Your report on the plastic ban*)",
      "fields": [
        {
          "answers": [
            "Your report on the plastic ban (3 June) said it is working well.",
            "Your report on the plastic ban (3 June) said the ban is working well."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Point first.",
      "form": "fix"
    },
    {
      "id": "letter-to-editor.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "A simple step would solve this problem."
      ],
      "explanation": "Suggestion.",
      "form": "fix"
    },
    {
      "id": "letter-to-editor.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a sign-off and type it: (Meera Thomas from Kottayam)",
      "fields": [
        {
          "answers": [
            "Meera Thomas, Kottayam"
          ],
          "format": "text"
        }
      ],
      "explanation": "Name and place.",
      "form": "fix"
    },
    {
      "id": "letter-to-editor.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "How should a letter to the editor start? [2]",
      "modelAnswer": "By responding to something recent, with its date.\nWith your point straight away, not padding.",
      "form": "short"
    },
    {
      "id": "letter-to-editor.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What tone gets a letter published? [2]",
      "modelAnswer": "Firm and fair, with evidence.\nNo insults, capitals or ten complaints at once.",
      "form": "short"
    },
    {
      "id": "letter-to-editor.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What are the parts of a good letter to the editor? [3]",
      "modelAnswer": "A response to a recent report, and your one point.\nEvidence, and the other side answered fairly.\nA practical suggestion, and your name and place.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
