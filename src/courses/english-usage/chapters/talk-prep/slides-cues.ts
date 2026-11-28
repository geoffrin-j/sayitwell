import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Slides and cue cards.

export const slidesCues: Topic = {
  id: "slides-cues",
  ...usageLesson("slides-cues", {
    title: "Slides and cue cards",
    summary: "Making slides that help instead of distract: one idea per slide; a title that makes the point (Leaks waste 15% of our water, not Water); three or four short bullets in the same pattern; big numbers; the source of a fact at the bottom; no paragraphs to read aloud; and cue cards with key words, not full sentences, marked with / for a pause and capitals for stressed words; then giving a short talk from a cue card.",
    workshop: "Fix a weak slide, then speak from a cue card.",
    notes: [
      {
        heading: "Slides support you; they don't replace you",
        text: "The audience can't read a paragraph and listen to you at the same time. A slide should show what is easier **seen** than heard: a number, a chart, a photo, three key words. The explanation comes from you.",
      },
      {
        heading: "A good slide",
        text: "- **One idea** per slide.\n- **A title that makes the point**: *Leaks waste 15% of our water*, not just *Water*.\n- **Three or four short bullets** in the same pattern: *Check taps* / *Fix leaks* / *Fit aerators* (all start with a verb).\n- **Big numbers**: *15%* in large type.\n- **The source** at the bottom: *Source: Kerala Water Survey, 2024*.",
      },
      {
        heading: "Common slide mistakes",
        tone: "mistake",
        text: "- Paragraphs copied from a website.\n- Ten bullets on one slide.\n- Reading the slide aloud, with your back to the audience.\n- Fancy animations and sound effects.\n- A last slide that says only *Thank you*: show your main message instead, so it stays on screen during questions.",
      },
      {
        heading: "Cue cards",
        text: "A cue card holds **key words**, not sentences, so you look up and talk instead of reading. Mark it to help your voice:\n- **/** for a pause\n- **CAPITALS** for the word to stress\n- numbers written as you'll say them\n*OPEN: water / we WASTE a lot / 15% = LEAKS / question: checked taps?*",
      },
    ],
    sheet: {
      definitions: [
        { term: "point title", meaning: "A title that states the point: *Leaks waste 15% of our water*." },
        { term: "parallel bullets", meaning: "Same pattern: *Check taps / Fix leaks / Fit aerators*." },
        { term: "cue card", meaning: "Key words, / for pauses, CAPITALS for stress." },
      ],
      points: ["One idea per slide.", "Three or four short bullets.", "Name the source."],
      mistakes: ["paragraphs on slides", "reading the slide aloud", "full sentences on cue cards"],
      tip: "End on your main message, not a slide that only says Thank you.",
    },
    choose: [
      { name: "title", question: "Which is the best slide title?", right: ["Leaks waste 15% of our water", "Yes: it makes the point."], wrong: [["Water", "Says nothing."], ["Slide 4", "Says nothing."], ["Some information regarding water wastage in homes", "Long and vague."]] },
      { name: "bullets", question: "Which set of bullets is parallel?", right: ["Check taps / Fix leaks / Fit aerators", "Yes: each starts with a verb."], wrong: [["Check taps / Leaks / You should fit aerators", "Mixed patterns."], ["Taps / Fixing of leaks / Aerators are good", "Mixed patterns."], ["Taps checked / Fix leaks / Aerator", "Mixed patterns."]] },
      { name: "cue", question: "What belongs on a cue card?", right: ["key words, with / for pauses and CAPITALS for stress", "Yes."], wrong: [["the whole talk in full sentences", "You'd read it."], ["nothing; memorise it", "Risky."], ["the slides printed small", "Not helpful."]] },
    ],
    speak: {
      prompt: "Read each cue line aloud as a full sentence. Pause at /, stress the CAPITALS.",
      lines: ["We waste a LOT of water at home.", "Leaks alone / waste FIFTEEN per cent.", "Have you ever CHECKED your taps?", "Three easy steps: / CHECK, / FIX, / FIT."],
    },
    talk: {
      task: "Give a short talk (30–60 seconds) **from this cue card only**. Turn each line into full spoken sentences. Pause at /, stress the CAPITALS.",
      seconds: [30, 60],
      cues: [
        { label: "Open", hint: "WATER / we WASTE a lot" },
        { label: "Fact", hint: "LEAKS = 15% / Kerala Water Survey 2024" },
        { label: "Question", hint: "checked your TAPS? (at night)" },
        { label: "Steps", hint: "CHECK / FIX / FIT aerators" },
        { label: "End", hint: "small STEPS / BIG saving" },
      ],
      parts: [
        { label: "The number", pattern: /\b15\b|fifteen/i, missing: "The coach didn't hear the 15%: say it slowly and clearly." },
        { label: "The steps", pattern: /\bcheck\b[\s\S]*\bfix\b/i, missing: "The coach didn't hear the three steps: check, fix, fit." },
      ],
      checklist: ["I spoke from key words, not a script.", "I turned each line into full sentences.", "I paused at the / marks.", "I said where the 15% comes from."],
      model: ["Let's talk about water. We waste a lot of it at home.", "Leaks alone waste about fifteen per cent, according to the Kerala Water Survey from 2024.", "Have you ever checked your taps at night, when the house is quiet?", "There are three easy steps: check your taps, fix any leaks, and fit aerators.", "Small steps, but a big saving."],
    },
    teach: {
      prompt: "Teach it: how do you make good slides and cue cards?",
      model: "Put one idea on each slide, with a title that makes the point, three or four short bullets in the same pattern, big numbers and the source at the bottom. Never put paragraphs on slides or read the slide aloud; the explanation comes from you. On cue cards write only key words, with a slash for each pause and capitals for the stressed word, so you look up and talk. End on your main message, not a slide that only says thank you.",
    },
    exam: {
      sort: { question: "Good slide or poor slide?", columns: ["good", "poor"], rows: [["a title that states the point", 0], ["a copied paragraph", 1], ["three parallel bullets", 0], ["twelve bullets", 1]], why: "One idea, few words." },
      tap: { question: "Tap the bullet that breaks the pattern.", text: "Check taps / Fix leaks / [Aerators are a good idea]", why: "*Fit aerators*." },
      fix: { question: "Make the bullet parallel and type it (start with a verb): *Aerators are a good idea*", answers: ["Fit aerators", "Fit aerators.", "Install aerators", "Install aerators.", "Use aerators", "Use aerators.", "Add aerators", "Add aerators."], why: "Verb first, like the others.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "slides-cues.p-what",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What should a slide show?",
      "options": [
        {
          "text": "your whole script",
          "feedback": "No."
        },
        {
          "text": "paragraphs from a website",
          "feedback": "No."
        },
        {
          "text": "as much text as possible",
          "feedback": "No."
        },
        {
          "text": "what's easier seen than heard: a number, a chart, a few key words",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "slides-cues.p-one",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "How many ideas per slide?",
      "options": [
        {
          "text": "none",
          "feedback": "One."
        },
        {
          "text": "one",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "five",
          "feedback": "Too many."
        },
        {
          "text": "as many as fit",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "slides-cues.p-bullets",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many bullets on a slide?",
      "options": [
        {
          "text": "twelve",
          "feedback": "Too many."
        },
        {
          "text": "one very long one",
          "feedback": "No."
        },
        {
          "text": "three or four short ones",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a paragraph instead",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "slides-cues.p-source",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Where do you name the source of a number?",
      "options": [
        {
          "text": "in the title only",
          "feedback": "Bottom of the slide."
        },
        {
          "text": "nowhere",
          "feedback": "Say where facts come from."
        },
        {
          "text": "only if asked",
          "feedback": "Always."
        },
        {
          "text": "at the bottom of the slide, and say it aloud",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "slides-cues.p-last",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What should the last slide show during questions?",
      "options": [
        {
          "text": "only Thank you",
          "feedback": "A wasted slide."
        },
        {
          "text": "a blank screen",
          "feedback": "No."
        },
        {
          "text": "your main message",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "all the slides again",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "slides-cues.p-stress",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "On a cue card, what do CAPITALS mean?",
      "options": [
        {
          "text": "shout the whole line",
          "feedback": "Only that word."
        },
        {
          "text": "the word to stress",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "read it slowly",
          "feedback": "Stress it."
        },
        {
          "text": "skip the word",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "slides-cues.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the weak slide title.",
      "text": "Titles: [Information] / Leaks waste 15% of our water / Three ways to save",
      "explanation": "Says nothing.",
      "form": "tap"
    },
    {
      "id": "slides-cues.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the pause mark.",
      "text": "We waste a LOT [/] fifteen per cent is leaks",
      "explanation": "/ = pause.",
      "form": "tap"
    },
    {
      "id": "slides-cues.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the bullet that breaks the pattern.",
      "text": "Switch off fans / Use LED bulbs / [The AC should be at 24]",
      "explanation": "*Set the AC to 24*.",
      "form": "tap"
    },
    {
      "id": "slides-cues.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap what shouldn't be on a slide.",
      "text": "Title: Cut your bill. [A 120-word paragraph from a website.] One chart.",
      "explanation": "No paragraphs.",
      "form": "tap"
    },
    {
      "id": "slides-cues.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the stressed word on the cue card.",
      "text": "Leaks waste [FIFTEEN] per cent",
      "explanation": "Capitals = stress.",
      "form": "tap"
    },
    {
      "id": "slides-cues.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the full sentence that should be key words on a cue card.",
      "text": "OPEN: water / [Today I would like to begin by telling you all about water.] / FACT: 15%",
      "explanation": "Key words only.",
      "form": "tap"
    },
    {
      "id": "slides-cues.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good slide or poor slide?",
      "columns": [
        "good",
        "poor"
      ],
      "rows": [
        {
          "label": "one big number",
          "answer": [
            0
          ]
        },
        {
          "label": "a full paragraph",
          "answer": [
            1
          ]
        },
        {
          "label": "a title that makes the point",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Less is clearer.",
      "form": "table"
    },
    {
      "id": "slides-cues.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Cue card or slide?",
      "columns": [
        "cue card",
        "slide"
      ],
      "rows": [
        {
          "label": "key words for you to say",
          "answer": [
            0
          ]
        },
        {
          "label": "a chart for the audience",
          "answer": [
            1
          ]
        },
        {
          "label": "/ marks for pauses",
          "answer": [
            0
          ]
        },
        {
          "label": "the source of a number",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Different jobs.",
      "form": "table"
    },
    {
      "id": "slides-cues.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Parallel bullet (starts with a verb) or not?",
      "columns": [
        "parallel",
        "breaks the pattern"
      ],
      "rows": [
        {
          "label": "Check the taps",
          "answer": [
            0
          ]
        },
        {
          "label": "Leaks",
          "answer": [
            1
          ]
        },
        {
          "label": "Fix the pipes",
          "answer": [
            0
          ]
        },
        {
          "label": "It is good to fit aerators",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Same pattern.",
      "form": "table"
    },
    {
      "id": "slides-cues.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the mark used on a cue card for a pause.",
      "fields": [
        {
          "answers": [
            "/"
          ],
          "format": "text"
        }
      ],
      "explanation": "A slash.",
      "form": "fix"
    },
    {
      "id": "slides-cues.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Leaks waste a lot of our water."
      ],
      "explanation": "A point title as a sentence.",
      "form": "fix"
    },
    {
      "id": "slides-cues.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make the title state the point and type it: *Electricity* (LED bulbs use 80% less power)",
      "fields": [
        {
          "answers": [
            "LED bulbs use 80% less power",
            "LED bulbs use 80% less power.",
            "LED bulbs use 80% less electricity",
            "LED bulbs use 80% less electricity."
          ],
          "format": "text"
        }
      ],
      "explanation": "A point title.",
      "form": "fix"
    },
    {
      "id": "slides-cues.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make the bullet parallel and type it: *Check taps / Fix leaks / Aerators*",
      "fields": [
        {
          "answers": [
            "Fit aerators",
            "Fit aerators.",
            "Install aerators",
            "Install aerators.",
            "Use aerators",
            "Use aerators.",
            "Add aerators",
            "Add aerators."
          ],
          "format": "text"
        }
      ],
      "explanation": "Verb first.",
      "form": "fix"
    },
    {
      "id": "slides-cues.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Look up from your notes and talk to people."
      ],
      "explanation": "Cue-card advice.",
      "form": "fix"
    },
    {
      "id": "slides-cues.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a source line for a 2024 survey by the city council and type it (start with *Source:*).",
      "fields": [
        {
          "answers": [
            "Source: City Council survey, 2024",
            "Source: City Council Survey, 2024",
            "Source: city council survey, 2024",
            "Source: City Council, 2024",
            "Source: City Council survey 2024",
            "Source: The City Council survey, 2024"
          ],
          "format": "text"
        }
      ],
      "explanation": "Name and year.",
      "form": "fix"
    },
    {
      "id": "slides-cues.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two rules for a good slide. [2]",
      "modelAnswer": "Put one idea on each slide, with a title that makes the point.\nUse three or four short bullets, not paragraphs.",
      "form": "short"
    },
    {
      "id": "slides-cues.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What goes on a cue card, and why not full sentences? [2]",
      "modelAnswer": "Key words, with slashes for pauses and capitals for stress.\nFull sentences make you read instead of talking to people.",
      "form": "short"
    },
    {
      "id": "slides-cues.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why shouldn't you read your slides aloud? [3]",
      "modelAnswer": "The audience can read the slide faster than you can say it.\nYou turn your back on them and lose eye contact.\nYour job is to explain what the slide means.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
