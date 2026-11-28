import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Writing for speaking: short sentences, your own words.

export const writingForSpeaking: Topic = {
  id: "writing-for-speaking",
  ...usageLesson("writing-for-speaking", {
    title: "Writing for speaking: say it, don't read it",
    summary: "Turning written information into words you can say: short sentences with one idea each; contractions (it's, we'll, don't); talking to the audience with you and we; questions to the audience; plain words instead of long ones that are hard to say (use instead of utilise, start instead of commence); turning a paragraph from a book or website into your own spoken sentences instead of reading it or learning someone else's text by heart; and saying a rewritten paragraph to the speaking coach.",
    workshop: "Rewrite a written paragraph for speaking, then say it.",
    notes: [
      {
        heading: "Written English is hard to listen to",
        text: "Sentences from reports and textbooks are long, full of long words, and packed with facts. Read aloud, they lose listeners in seconds. Spoken English uses **short sentences, plain words and one idea at a time**.",
      },
      {
        heading: "Five changes",
        text: "1. **Split long sentences**: one idea each.\n2. **Contractions**: *it is* → *it's*, *we will* → *we'll*, *do not* → *don't*.\n3. **You and we**: *Residents are advised to…* → *We can all…*\n4. **Plain words**: *utilise* → *use*, *commence* → *start*, *approximately* → *about*, *in order to* → *to*.\n5. **Questions**: *Have you ever counted how many plastic bags come into your home in a week?*",
      },
      {
        heading: "An example",
        text: "**Written:** *The utilisation of public transport by commuters in the city has demonstrated a significant increase of approximately 40% subsequent to the commencement of metro operations in 2017.*\n**Spoken:** *Since the metro started in 2017, more people are using public transport. About 40% more. That's a big change.*",
      },
      {
        heading: "Your own words, not someone else's",
        tone: "mistake",
        text: "Reading a paragraph from a website, or learning it by heart, is the most common seminar mistake. It sounds flat, you lose your place, and the words aren't yours. Instead: read the source, close it, and **say what it means** in short sentences. Keep only the numbers and names exactly, and say where they come from (later in this unit).",
      },
    ],
    sheet: {
      definitions: [
        { term: "contraction", meaning: "it's, we'll, don't: natural in speech." },
        { term: "plain word", meaning: "use, start, about, help (not utilise, commence, approximately, facilitate)." },
        { term: "audience question", meaning: "Have you ever…? / How many of you…?" },
      ],
      points: ["One idea per sentence.", "You and we; questions.", "Say it in your own words."],
      mistakes: ["reading a website paragraph aloud", "learning someone else's text by heart", "long words you can't say easily"],
      tip: "Read the source, close it, then say what it means.",
    },
    read: {
      label: "From a report",
      title: "Water use in Kerala homes",
      intro: "This is written English from a report. You'll turn it into spoken English.",
      text: "A considerable proportion of household water consumption in urban Kerala is attributable to avoidable wastage, with leaking taps and pipes alone estimated to account for approximately 15% of total domestic usage. Furthermore, the utilisation of water-efficient fittings remains limited, despite their relatively low cost and the potential for substantial reductions in consumption.",
    },
    choose: [
      { name: "spoken", question: "Which is the best spoken version of the first sentence?", right: ["A lot of the water we use at home is wasted. Leaking taps and pipes alone waste about 15%.", "Yes: short, plain, *we*."], wrong: [["A considerable proportion of household water consumption is attributable to wastage.", "Still written English."], ["Water is wasted, which is attributable to taps.", "Still hard to say."], ["Water. Taps. 15%.", "Too broken up."]] },
      { name: "plain", question: "Which word is plainer for speaking than *utilisation*?", right: ["use", "Yes."], wrong: [["usage factor", "No."], ["utilising", "Same word."], ["consumption", "Also formal."]] },
      { name: "own", question: "What's the best way to use a website paragraph in your talk?", right: ["Read it, close it, and say what it means in your own short sentences.", "Yes."], wrong: [["Read it aloud word for word.", "Sounds flat; not your words."], ["Learn it by heart.", "You lose your place, and it isn't yours."], ["Put the whole paragraph on a slide.", "Nobody can read and listen at once."]] },
    ],
    speak: {
      prompt: "Listen to each line, then say it. Notice the short sentences and contractions.",
      lines: ["A lot of the water we use at home is wasted.", "Leaking taps alone waste about 15%.", "That's more than you'd think.", "Have you ever checked your taps at night?", "Water-saving taps don't cost much."],
    },
    talk: {
      task: "Say the report paragraph about water **in your own spoken words** (about 30–60 seconds). Short sentences, plain words, *we* and *you*, and at least one question to the audience. Don't read the original.",
      seconds: [25, 60],
      cues: [
        { label: "Main point", hint: "a lot of water is wasted at home" },
        { label: "Number", hint: "leaks: about 15%" },
        { label: "Question", hint: "*Have you ever…?*" },
        { label: "The fix", hint: "water-saving taps: cheap, save a lot" },
      ],
      parts: [
        { label: "The number", pattern: /\b15\b|fifteen/i, missing: "The coach didn't hear the number: leaks waste about 15%." },
        { label: "A question", pattern: /\b(?:have you|do you|did you|how many of you|can you|would you|has anyone)\b/i, missing: "No question to the audience heard: try *Have you ever checked your taps?*" },
      ],
      checklist: ["I didn't read the original.", "My sentences were short.", "I used plain words (use, about, start).", "I asked the audience a question."],
      model: ["A lot of the water we use at home is simply wasted.", "Leaking taps and pipes alone waste about 15% of it. That's more than you'd think.", "Have you ever checked your taps late at night, when everything's quiet?", "Water-saving taps don't cost much, and they can cut the water we use a lot. So it's an easy place to start."],
    },
    teach: {
      prompt: "Teach it: how do you turn written English into something you can say in a talk?",
      model: "Written English is too long and dense to listen to. Split long sentences so each has one idea, use contractions like it's and we'll, talk to the audience with you and we, swap long words for plain ones like use, start and about, and ask the audience a question. Don't read a paragraph aloud or learn someone else's text by heart: read it, close it, and say what it means in your own words, keeping only the names and numbers exact.",
    },
    exam: {
      sort: { question: "Written style or spoken style?", columns: ["written", "spoken"], rows: [["We'll look at three ideas.", 1], ["Subsequent to the commencement of…", 0], ["Have you ever wondered why?", 1], ["It is to be noted that…", 0]], why: "Speak plainly and directly." },
      tap: { question: "Tap the long word to replace with a plain one.", text: "We need to [utilise] the space better.", why: "*use*." },
      fix: { question: "Make it plainer for speaking and type it: *We will commence at approximately 10 am.*", answers: ["We'll start at about 10 am.", "We will start at about 10 am.", "We'll start at about 10.", "We'll begin at about 10 am.", "We'll start at around 10 am."], why: "*start*, *about*, *we'll*.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "writing-for-speaking.p-why",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why is a report paragraph hard to listen to?",
      "options": [
        {
          "text": "It uses you and we.",
          "feedback": "Reports rarely do."
        },
        {
          "text": "It has no facts.",
          "feedback": "It has too many."
        },
        {
          "text": "long sentences, long words and many facts at once",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's too short.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "writing-for-speaking.p-contract",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sounds natural in a talk?",
      "options": [
        {
          "text": "It is proposed that three ideas be examined.",
          "feedback": "Written style."
        },
        {
          "text": "We shall be looking at three ideas herein.",
          "feedback": "Too formal."
        },
        {
          "text": "We'll look at three ideas.",
          "correct": true,
          "feedback": "Yes: a contraction."
        },
        {
          "text": "Three ideas will be looked at by us.",
          "feedback": "Passive and stiff."
        }
      ]
    },
    {
      "id": "writing-for-speaking.p-plainstart",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Plain word for *commence*?",
      "options": [
        {
          "text": "initiate",
          "feedback": "Also formal."
        },
        {
          "text": "finish",
          "feedback": "Opposite."
        },
        {
          "text": "start",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "commencing",
          "feedback": "Same word."
        }
      ]
    },
    {
      "id": "writing-for-speaking.p-plainabout",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Plain word for *approximately*?",
      "options": [
        {
          "text": "exactly",
          "feedback": "Different meaning."
        },
        {
          "text": "nearly exactly",
          "feedback": "No."
        },
        {
          "text": "about",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "approx",
          "feedback": "Written short form."
        }
      ]
    },
    {
      "id": "writing-for-speaking.p-question",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is a question to the audience?",
      "options": [
        {
          "text": "Buses are used by many.",
          "feedback": "A statement."
        },
        {
          "text": "How many of you came by bus today?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I came by bus.",
          "feedback": "A statement."
        },
        {
          "text": "The bus is late.",
          "feedback": "A statement."
        }
      ]
    },
    {
      "id": "writing-for-speaking.p-memorise",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Why not learn a website paragraph by heart?",
      "options": [
        {
          "text": "It makes the talk too short.",
          "feedback": "No."
        },
        {
          "text": "It's too easy.",
          "feedback": "No."
        },
        {
          "text": "It isn't your words, it sounds flat, and you can lose your place.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Websites are always wrong.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "writing-for-speaking.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the long word to make plainer.",
      "text": "We will [commence] at ten.",
      "explanation": "*start*.",
      "form": "tap"
    },
    {
      "id": "writing-for-speaking.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the contraction.",
      "text": "[It's] easier than you think.",
      "explanation": "*It's* = it is.",
      "form": "tap"
    },
    {
      "id": "writing-for-speaking.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the question to the audience.",
      "text": "Water is precious. [Have you ever counted your buckets?] Most of us haven't.",
      "explanation": "A question.",
      "form": "tap"
    },
    {
      "id": "writing-for-speaking.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the written phrase that should be plainer.",
      "text": "We save water [in order to] lower the bill.",
      "explanation": "*to*.",
      "form": "tap"
    },
    {
      "id": "writing-for-speaking.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the sentence that is still written English.",
      "text": "Metro use is up. [The utilisation rate has demonstrated a significant upward trajectory.] That's good news.",
      "explanation": "Say *More people use it.*",
      "form": "tap"
    },
    {
      "id": "writing-for-speaking.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the formal phrase to replace with *we*.",
      "text": "[Residents are advised to] switch off lights when leaving.",
      "explanation": "*We can all…*",
      "form": "tap"
    },
    {
      "id": "writing-for-speaking.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Written or spoken style?",
      "columns": [
        "written",
        "spoken"
      ],
      "rows": [
        {
          "label": "We'll start at ten.",
          "answer": [
            1
          ]
        },
        {
          "label": "Commencement is at 10:00 hours.",
          "answer": [
            0
          ]
        },
        {
          "label": "It's simple.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Spoken style.",
      "form": "table"
    },
    {
      "id": "writing-for-speaking.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Long word → plain word",
      "columns": [
        "use",
        "help",
        "about"
      ],
      "rows": [
        {
          "label": "utilise",
          "answer": [
            0
          ]
        },
        {
          "label": "facilitate",
          "answer": [
            1
          ]
        },
        {
          "label": "approximately",
          "answer": [
            2
          ]
        },
        {
          "label": "assist",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Plain words.",
      "form": "table"
    },
    {
      "id": "writing-for-speaking.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good habit or bad habit for a talk?",
      "columns": [
        "good",
        "bad"
      ],
      "rows": [
        {
          "label": "say the source in your own words",
          "answer": [
            0
          ]
        },
        {
          "label": "read a website paragraph aloud",
          "answer": [
            1
          ]
        },
        {
          "label": "ask the audience a question",
          "answer": [
            0
          ]
        },
        {
          "label": "learn someone else's text by heart",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Your own words.",
      "form": "table"
    },
    {
      "id": "writing-for-speaking.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the contraction of *we will*.",
      "fields": [
        {
          "answers": [
            "we'll",
            "We'll",
            "we’ll",
            "We’ll"
          ],
          "format": "text"
        }
      ],
      "explanation": "*we'll*.",
      "form": "fix"
    },
    {
      "id": "writing-for-speaking.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Have you ever checked your taps at night?"
      ],
      "explanation": "A question to the audience.",
      "form": "fix"
    },
    {
      "id": "writing-for-speaking.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it plainer and type it: *We need to utilise the hall.*",
      "fields": [
        {
          "answers": [
            "We need to use the hall."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*use*.",
      "form": "fix"
    },
    {
      "id": "writing-for-speaking.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it plainer and type it: *It costs approximately ₹500.*",
      "fields": [
        {
          "answers": [
            "It costs about ₹500.",
            "It costs around ₹500."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*about*.",
      "form": "fix"
    },
    {
      "id": "writing-for-speaking.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "That's more water than you'd think."
      ],
      "explanation": "Spoken style.",
      "form": "fix"
    },
    {
      "id": "writing-for-speaking.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Split it into two spoken sentences and type them: *Since the metro started in 2017, use of public transport has risen by about 40%.*",
      "fields": [
        {
          "answers": [
            "The metro started in 2017. Since then, public transport use has gone up by about 40%.",
            "Since the metro started in 2017, more people use public transport. About 40% more.",
            "The metro started in 2017. Since then, about 40% more people use public transport.",
            "The metro started in 2017. Now about 40% more people use public transport.",
            "The metro started in 2017. Since then, public transport use has risen by about 40%."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One idea each.",
      "form": "fix"
    },
    {
      "id": "writing-for-speaking.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to make written English easier to say. [2]",
      "modelAnswer": "Split long sentences so each has one idea.\nUse contractions and plain words like use and about.",
      "form": "short"
    },
    {
      "id": "writing-for-speaking.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How should you use a paragraph from a website in a talk? [2]",
      "modelAnswer": "Read it, close it, then say what it means in your own words.\nKeep only names and numbers exact, and give the source.",
      "form": "short"
    },
    {
      "id": "writing-for-speaking.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why do questions to the audience help a talk? Give one. [3]",
      "modelAnswer": "They make listeners think and keep them involved.\nThey break up a run of facts.\nFor example: How many of you came by bus today?",
      "form": "short"
    },
  ],
  // practice-bank:end
};
