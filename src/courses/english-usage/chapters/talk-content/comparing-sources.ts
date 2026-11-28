import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Comparing, giving examples and naming sources.

export const comparingSources: Topic = {
  id: "comparing-sources",
  ...usageLesson("comparing-sources", {
    title: "Comparing, examples and sources",
    summary: "Making a talk convincing with comparisons, examples and sources: comparatives and superlatives (cheaper than, the most common, twice as much as, not as fast as); contrasting two things (whereas, while, unlike, similar to); examples (for example, for instance, such as, take…); naming where a fact comes from (According to…, A 2024 survey by… found that…, Research shows…) without copying the source's sentences; avoiding more better and most best; and giving a short comparison with an example and a source to the speaking coach.",
    workshop: "Read two options, then compare them aloud with an example and a source.",
    notes: [
      {
        heading: "Comparing",
        text: "- **-er / more … than:** *The metro is faster than the bus. It's more comfortable than the bus.*\n- **the -est / the most:** *the cheapest option, the most common problem*\n- **as … as / not as … as:** *The bus is not as fast as the metro.*\n- **twice as … as / three times as …:** *The car costs three times as much as the metro.*\n- Never **more better** or **most best**: *better*, *the best* (Unit 13).",
      },
      {
        heading: "Contrasting two things",
        text: "- **whereas / while:** *The bus costs ₹30, whereas the metro costs ₹40.*\n- **unlike:** *Unlike the bus, the metro is never stuck in traffic.*\n- **similar to / like:** *The new route is similar to the old one.*\n- **on the other hand:** a new sentence for the other side.",
      },
      {
        heading: "Examples",
        text: "An example turns an idea into a picture:\n- *Some trips are faster by metro, **for example** Aluva to Kaloor.*\n- *Small costs add up, **such as** parking and fuel.*\n- ***Take** my neighbour: she saves ₹2,000 a month since switching.*",
      },
      {
        heading: "Saying where a fact comes from",
        text: "Naming the source makes you believable and keeps you honest:\n- **According to** the city transport department, …\n- **A 2024 survey by** our college **found that** …\n- **Research shows that** … (only if you can name the research)\nSay the fact **in your own words**; keep the numbers exact. Don't present a WhatsApp forward as a source (11.3).",
      },
    ],
    sheet: {
      definitions: [
        { term: "twice as … as", meaning: "Two times." },
        { term: "whereas / unlike", meaning: "Contrasting two things." },
        { term: "According to… / A 2024 survey found that…", meaning: "Naming the source." },
      ],
      points: ["Compare with -er / more, the most, as … as.", "Give an example for each point.", "Name the source; use your own words."],
      mistakes: ["more better / most best", "a fact with no source", "copying the source's sentences"],
      tip: "Each point: a claim, an example, a source.",
    },
    read: {
      label: "Two options",
      title: "Getting from Edappally to Vyttila",
      intro: "Read the facts. You'll compare the two options aloud.",
      text: "Metro: 22 minutes, ₹40, air-conditioned, every 8 minutes.\nBus: 35–60 minutes depending on traffic, ₹25, often crowded at 9 am.\nSource: the city's public transport website, checked March 2025.\nExample: Meera, a nurse, switched to the metro in 2024 and says she now reaches the hospital on time every day.",
    },
    choose: [
      { name: "comp", question: "Which comparison is correct?", right: ["The metro is faster than the bus.", "Yes."], wrong: [["The metro is more faster than the bus.", "*faster*, not *more faster*."], ["The metro is fast than the bus.", "*faster than*."], ["The metro is fastest than the bus.", "*faster than*."]] },
      { name: "contrast", question: "Which sentence contrasts the two?", right: ["The bus costs ₹25, whereas the metro costs ₹40.", "Yes."], wrong: [["The bus costs ₹25 and the metro.", "Unclear."], ["The bus costs ₹25, the metro costs ₹40, the bus.", "Messy."], ["Bus ₹25. Metro ₹40.", "Not a spoken comparison."]] },
      { name: "source", question: "Which line names the source well?", right: ["According to the city's public transport website, the metro takes 22 minutes.", "Yes."], wrong: [["Everyone knows it takes 22 minutes.", "No source."], ["I got a forward that says 22 minutes.", "Not a reliable source."], ["It's 22 minutes, trust me.", "No source."]] },
    ],
    speak: {
      prompt: "Listen and say each line.",
      lines: ["The metro is faster than the bus.", "The bus costs twenty-five rupees, whereas the metro costs forty.", "Unlike the bus, the metro is never stuck in traffic.", "Take Meera, a nurse: she now reaches work on time every day.", "According to the city's transport website, the trip takes twenty-two minutes."],
    },
    talk: {
      task: "Compare the metro and the bus for the trip from Edappally to Vyttila (**45–75 seconds**). Use at least two comparisons, one contrast word (*whereas*, *unlike*), one example, and name the source. Say which you'd choose.",
      seconds: [45, 75],
      cues: [
        { label: "Time", hint: "faster than; 22 vs 35–60 minutes" },
        { label: "Cost", hint: "*whereas*: ₹25 vs ₹40" },
        { label: "Comfort", hint: "*unlike* the bus…" },
        { label: "Example", hint: "*Take Meera…*" },
        { label: "Source + choice", hint: "*According to…* / *So I'd choose…*" },
      ],
      parts: [
        { label: "Comparison", pattern: /\b(?:\w+er than|more \w+ than|less \w+ than|as \w+ as|the most|the cheapest|the fastest)\b/i, missing: "No comparison heard: try *faster than* or *not as cheap as*." },
        { label: "Contrast", pattern: /\b(?:whereas|while|unlike|on the other hand|but)\b/i, missing: "No contrast heard: try *whereas* or *unlike*." },
        { label: "Example", pattern: /\b(?:for example|for instance|such as|take)\b/i, missing: "No example heard: try *Take Meera, a nurse…*" },
        { label: "Source", pattern: /\b(?:according to|survey|website|found that|report)\b/i, missing: "No source heard: try *According to the city's transport website…*" },
      ],
      checklist: ["I made at least two comparisons correctly (no *more better*).", "I contrasted the two with *whereas* or *unlike*.", "I gave an example.", "I named the source in my own words.", "I said which I'd choose."],
      model: ["Let's compare the metro and the bus from Edappally to Vyttila.", "According to the city's public transport website, the metro takes twenty-two minutes, whereas the bus can take up to an hour in traffic. So the metro is often more than twice as fast.", "The bus is cheaper than the metro: twenty-five rupees, compared with forty. But unlike the bus, the metro is air-conditioned and never crowded in the same way.", "Take Meera, a nurse. Since she switched to the metro, she says she reaches the hospital on time every day.", "So for a daily trip at nine, I'd choose the metro."],
    },
    teach: {
      prompt: "Teach it: how do you use comparisons, examples and sources in a talk?",
      model: "Compare with -er or more than, the most, as … as and twice as … as, but never more better or most best. Contrast two things with whereas, while or unlike. Give an example for each point with for example, such as or take, because examples turn ideas into pictures. Name where each fact comes from with According to or A 2024 survey found that, say it in your own words, and keep the numbers exact.",
    },
    exam: {
      sort: { question: "Which job?", columns: ["compare", "example", "source"], rows: [["cheaper than", 0], ["for instance", 1], ["according to", 2], ["twice as fast as", 0]], why: "Three ways to convince." },
      tap: { question: "Tap the mistake.", text: "The new phone is [more better] than the old one.", why: "*better*." },
      fix: { question: "Correct it and type it: *This is the most cheapest option.*", answers: ["This is the cheapest option."], why: "*the cheapest*.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "comparing-sources.p-comp",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Kochi is more bigger than Thrissur.",
          "feedback": "*bigger*."
        },
        {
          "text": "Kochi is biggest than Thrissur.",
          "feedback": "*bigger than*."
        },
        {
          "text": "Kochi is bigger than Thrissur.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Kochi is big than Thrissur.",
          "feedback": "*bigger than*."
        }
      ]
    },
    {
      "id": "comparing-sources.p-super",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "It's the commonest most mistake.",
          "feedback": "No."
        },
        {
          "text": "It's the most common mistake.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's the more common mistake of all.",
          "feedback": "*the most common*."
        },
        {
          "text": "It's most common mistake.",
          "feedback": "*the most common*."
        }
      ]
    },
    {
      "id": "comparing-sources.p-twice",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "₹200 vs ₹100. Which sentence fits?",
      "options": [
        {
          "text": "The first costs as much twice.",
          "feedback": "Not natural."
        },
        {
          "text": "The first costs twice as much as the second.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The first costs two times more as the second.",
          "feedback": "*twice as much as*."
        },
        {
          "text": "The first is double cheaper.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "comparing-sources.p-unlike",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which contrasts two things?",
      "options": [
        {
          "text": "Unlike buses, trains have toilets.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Buses trains toilets.",
          "feedback": "No."
        },
        {
          "text": "Like buses, trains have toilets.",
          "feedback": "That's a similarity."
        },
        {
          "text": "Trains, buses, have toilets.",
          "feedback": "Unclear."
        }
      ]
    },
    {
      "id": "comparing-sources.p-source",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which gives a source?",
      "options": [
        {
          "text": "A 2024 survey by our college found that most students sleep after midnight.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "A forward said students sleep late.",
          "feedback": "Not reliable."
        },
        {
          "text": "Everyone sleeps late these days.",
          "feedback": "No source."
        },
        {
          "text": "I feel most students sleep late.",
          "feedback": "An opinion."
        }
      ]
    },
    {
      "id": "comparing-sources.p-own",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How should you use a fact from a report?",
      "options": [
        {
          "text": "Say it in your own words, keep the numbers exact, and name the report.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Don't mention where it came from.",
          "feedback": "Name the source."
        },
        {
          "text": "Change the numbers to round ones without saying so.",
          "feedback": "Keep numbers exact (you can round aloud)."
        },
        {
          "text": "Copy its sentences.",
          "feedback": "Use your own words."
        }
      ]
    },
    {
      "id": "comparing-sources.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the comparison.",
      "text": "The new road is [shorter than] the old one.",
      "explanation": "*shorter than*.",
      "form": "tap"
    },
    {
      "id": "comparing-sources.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the example signal.",
      "text": "Some fees went up, [such as] the lab fee.",
      "explanation": "*such as*.",
      "form": "tap"
    },
    {
      "id": "comparing-sources.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the contrast word.",
      "text": "Ravi likes tea, [whereas] Anu prefers coffee.",
      "explanation": "*whereas*.",
      "form": "tap"
    },
    {
      "id": "comparing-sources.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the source phrase.",
      "text": "[According to the bank], the new rule starts in May.",
      "explanation": "The source.",
      "form": "tap"
    },
    {
      "id": "comparing-sources.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "This is the [most best] option.",
      "explanation": "*the best*.",
      "form": "tap"
    },
    {
      "id": "comparing-sources.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the claim with no reliable source.",
      "text": "[A forward says the water is unsafe.] According to the water authority, it was tested last week.",
      "explanation": "Check before you repeat it.",
      "form": "tap"
    },
    {
      "id": "comparing-sources.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Compare, example or source?",
      "columns": [
        "compare",
        "example",
        "source"
      ],
      "rows": [
        {
          "label": "cheaper than",
          "answer": [
            0
          ]
        },
        {
          "label": "for example",
          "answer": [
            1
          ]
        },
        {
          "label": "according to",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three tools.",
      "form": "table"
    },
    {
      "id": "comparing-sources.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Correct or wrong?",
      "columns": [
        "correct",
        "wrong"
      ],
      "rows": [
        {
          "label": "better than",
          "answer": [
            0
          ]
        },
        {
          "label": "more better than",
          "answer": [
            1
          ]
        },
        {
          "label": "the best",
          "answer": [
            0
          ]
        },
        {
          "label": "most best",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Comparatives.",
      "form": "table"
    },
    {
      "id": "comparing-sources.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Reliable source or not?",
      "columns": [
        "reliable",
        "not reliable"
      ],
      "rows": [
        {
          "label": "the city transport website",
          "answer": [
            0
          ]
        },
        {
          "label": "a forwarded message",
          "answer": [
            1
          ]
        },
        {
          "label": "a 2024 college survey",
          "answer": [
            0
          ]
        },
        {
          "label": "someone at the bus stop",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Name sources you can trust.",
      "form": "table"
    },
    {
      "id": "comparing-sources.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the comparative of *good*.",
      "fields": [
        {
          "answers": [
            "better"
          ],
          "format": "text"
        }
      ],
      "explanation": "*better*.",
      "form": "fix"
    },
    {
      "id": "comparing-sources.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "The metro is faster than the bus."
      ],
      "explanation": "A comparison.",
      "form": "fix"
    },
    {
      "id": "comparing-sources.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Bus is more cheaper than metro.*",
      "fields": [
        {
          "answers": [
            "The bus is cheaper than the metro.",
            "Buses are cheaper than the metro.",
            "The bus is cheaper than metro."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*cheaper*.",
      "form": "fix"
    },
    {
      "id": "comparing-sources.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Compare with *twice as … as* and type it: the car takes 40 minutes; the metro takes 20.",
      "fields": [
        {
          "answers": [
            "The car takes twice as long as the metro.",
            "The car takes twice as long as the metro does.",
            "The metro is twice as fast as the car."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*twice as long as*.",
      "form": "fix"
    },
    {
      "id": "comparing-sources.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "According to the survey, most students cycle."
      ],
      "explanation": "A source.",
      "form": "fix"
    },
    {
      "id": "comparing-sources.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Add a source and type it (start with *According to*): *The library has 20,000 books.* (the college website)",
      "fields": [
        {
          "answers": [
            "According to the college website, the library has 20,000 books."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*According to…*",
      "form": "fix"
    },
    {
      "id": "comparing-sources.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to compare and one mistake to avoid. [2]",
      "modelAnswer": "Use -er or more than, and as … as.\nAvoid more better and most best.",
      "form": "short"
    },
    {
      "id": "comparing-sources.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why give examples in a talk? Give a signal word. [2]",
      "modelAnswer": "Examples turn ideas into pictures people remember.\nSignal them with for example, for instance or such as.",
      "form": "short"
    },
    {
      "id": "comparing-sources.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you present a fact from a report in a talk? [3]",
      "modelAnswer": "Name the source, for example with According to.\nSay the fact in your own words.\nKeep the numbers exact, and don't use forwards as sources.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
