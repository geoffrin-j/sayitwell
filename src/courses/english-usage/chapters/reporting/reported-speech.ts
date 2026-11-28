import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 21 (Linking and structure). Reported speech: She said that she was busy.

export const reportedSpeech: Topic = {
  id: "reported-speech",
  ...usageLesson("reported-speech", {
    title: "Reported speech: She said that she was busy",
    summary: "Telling someone what another person said: said (that) / told me (that); moving the verb one step back (is → was, will → would, can → could, am going → was going) when the words are no longer true or new; reporting questions with asked if / asked where… in statement order; reporting requests with asked me to; and slips like He told that, She said me, She asked where do I live and He asked me that will I come.",
    notes: [
      {
        heading: "said or told?",
        text: "- **said** (that) + what was said: She **said that** she was busy.\n- **told** + a person + (that): She **told me that** she was busy.\nNever *told that* without a person, and never *said me* (see Unit 5 and the lesson on better than \"said\").",
      },
      {
        heading: "Move the verb one step back",
        text: "When you report later, the verb usually moves one step into the past:\n- \"I **am** busy.\" → She said she **was** busy.\n- \"I **will** call.\" → He said he **would** call.\n- \"I **can** help.\" → She said she **could** help.\n- \"We**'re going** to Ooty.\" → They said they **were going** to Ooty.\n- \"I **saw** it.\" → He said he **had seen** it. (or *saw*, in speech)\nIf it's still true, you can keep it: *She said she **lives** in Pune.*",
      },
      {
        heading: "Reporting questions and requests",
        text: "- Yes / no questions: **asked if** (or **whether**): \"Are you free?\" → She **asked if** I was free.\n- Wh- questions keep **statement order** (no *do*, no swapped verb): \"Where do you live?\" → He **asked where I lived**.\n- Requests: **asked me to** + verb: \"Please call me.\" → She **asked me to call** her.",
      },
      {
        heading: "Time and place words",
        tone: "tip",
        text: "If you report on another day, change words that point to *now*:\n- today → **that day**; tomorrow → **the next day**; yesterday → **the day before**; here → **there**\nIf you report the same day, keep them: *He said he'd call me tomorrow.*",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *He told that he was tired.* → **He said that he was tired.** / **He told me that he was tired.**\n- *She said me to wait.* → **She told me to wait.** / **She asked me to wait.**\n- *She asked where do I live.* → **She asked where I lived.**\n- *He asked me that will I come.* → **He asked if I would come.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "said (that) / told me (that)", meaning: "told needs a person." },
        { term: "is → was, will → would, can → could", meaning: "One step back when reporting later." },
        { term: "asked if / asked where I lived", meaning: "Questions in statement order." },
        { term: "asked me to + verb", meaning: "Reporting a request." },
      ],
      points: ["told + person; said + no person.", "Questions: statement order, no do.", "Keep the tense if it's still true."],
      mistakes: ["told that", "said me", "asked where do I live", "asked me that will I come"],
      tip: "Report one thing someone said to you today, out loud.",
    },
    choose: [
      { name: "told", question: "Which is correct?", right: ["She told me that the shop was closed.", "Yes: *told* + a person."], wrong: [["She told that the shop was closed.", "*told* needs a person."], ["She said me that the shop was closed.", "*said* takes no person."], ["She told to me that the shop was closed.", "No *to*."]] },
      { name: "where", question: "\"Where do you work?\" Report it:", right: ["He asked where I worked.", "Yes: statement order."], wrong: [["He asked where do I work.", "No *do*; statement order."], ["He asked where did I work.", "No *did*."], ["He asked me that where I work.", "No *that*."]] },
      { name: "would", question: "\"I'll send the file tonight.\" Report it the next week:", right: ["He said he would send the file that night.", "Yes: will → would; tonight → that night."], wrong: [["He said he will send the file tonight.", "A week later: *would… that night*."], ["He told that he would send the file.", "*told* needs a person."], ["He said me he would send the file.", "*said* takes no person."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Then report something a friend said to you this week.",
      lines: ["She said she was busy.", "He told me he would call later.", "She asked if I was free on Friday.", "He asked where I lived.", "My manager asked me to send the report."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["She asked if I was free."], why: "*asked if* + statement order." },
      { name: "ord2", question: "Put the words in order.", answers: ["He told me to wait outside."], why: "*told* + a person + *to*." },
    ],
    message: {
      prompt: "Minutes of a call with a client. Tap every sentence with a **mistake**. There are 4.",
      segments: [
        ok("Call with Ms Thomas, 12 November", "Correct.", true),
        err(1, "Ms Thomas told that the order was late.", "**Ms Thomas said that the order was late.** / **told us that…**"),
        err(2, "She asked when will we deliver it.", "**She asked when we would deliver it.**"),
        ok("We said we would deliver it by Friday.", "Correct."),
        err(3, "She said us to send a tracking number.", "**She asked us to send a tracking number.**"),
        err(4, "She also asked that is there a discount.", "**She also asked if there was a discount.**"),
      ],
      ideas: ["told that → said that / told us that", "asked when will we → asked when we would", "said us to → asked us to", "asked that is there → asked if there was"],
    },
    fixes: [
      { name: "fix1", question: "Report it and type it: \"I am tired.\" (Ravi said…)", answers: ["Ravi said that he was tired.", "Ravi said he was tired.", "Ravi said he is tired.", "Ravi said that he is tired."], why: "*said (that) he was tired*." },
      { name: "fix2", question: "Correct the sentence and type it: *She asked where do I live.*", answers: ["She asked where I lived.", "She asked where I live."], why: "Statement order, no *do*." },
    ],
    teach: {
      prompt: "Teach it: how do you report what someone said?",
      model: "Use said, with no person, or told, with a person: She said she was busy, or She told me she was busy. When you report later, move the verb one step back: is becomes was, will becomes would, can becomes could. If it's still true, you can keep it. Report yes-or-no questions with asked if, and wh-questions in statement order with no do: He asked where I lived. Report requests with asked me to plus the verb.",
    },
    exam: {
      sort: { question: "said or told?", columns: ["said", "told"], rows: [["She ___ that she was late.", 0], ["She ___ me that she was late.", 1], ["He ___ us a story.", 1], ["He ___ goodbye.", 0]], why: "told + a person; said + what." },
      tap: { question: "Tap the wrong word.", text: "He [said] me to switch off my phone.", why: "*told me* / *asked me*." },
      fix: { question: "Report it and type it: \"Can you help me?\" (Meena asked…)", answers: ["Meena asked if I could help her.", "Meena asked whether I could help her.", "Meena asked me if I could help her.", "Meena asked me to help her."], why: "*asked if I could…*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "reported-speech.p-told",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He said me that he was busy.",
          "feedback": "*said* takes no person."
        },
        {
          "text": "He told to me that he was busy.",
          "feedback": "No *to*."
        },
        {
          "text": "He told that he was busy.",
          "feedback": "*told* needs a person."
        },
        {
          "text": "He told me that he was busy.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "reported-speech.p-was",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "\"I am hungry.\" Reported later:",
      "options": [
        {
          "text": "She said she is hungry yesterday.",
          "feedback": "Mixed times."
        },
        {
          "text": "She said she was hungry.",
          "correct": true,
          "feedback": "Yes: am → was."
        },
        {
          "text": "She told she was hungry.",
          "feedback": "*told* needs a person."
        },
        {
          "text": "She said me she was hungry.",
          "feedback": "No *me* after *said*."
        }
      ]
    },
    {
      "id": "reported-speech.p-would",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"I will help you.\" Reported later:",
      "options": [
        {
          "text": "He told he would help me.",
          "feedback": "*told* needs a person."
        },
        {
          "text": "He said that would he help me.",
          "feedback": "Wrong order."
        },
        {
          "text": "He said he will help me last week.",
          "feedback": "Mixed times."
        },
        {
          "text": "He said he would help me.",
          "correct": true,
          "feedback": "Yes: will → would."
        }
      ]
    },
    {
      "id": "reported-speech.p-if",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "\"Are you coming?\" Reported:",
      "options": [
        {
          "text": "She said if I was coming.",
          "feedback": "*asked*."
        },
        {
          "text": "She asked that I am coming.",
          "feedback": "*asked if*."
        },
        {
          "text": "She asked if I was coming.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She asked am I coming.",
          "feedback": "Statement order with *if*."
        }
      ]
    },
    {
      "id": "reported-speech.p-where",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Where do you live?\" Reported:",
      "options": [
        {
          "text": "He asked where do I live.",
          "feedback": "No *do*."
        },
        {
          "text": "He asked where I lived.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "He asked where did I live.",
          "feedback": "No *did*."
        },
        {
          "text": "He asked me that where I live.",
          "feedback": "No *that*."
        }
      ]
    },
    {
      "id": "reported-speech.p-asked",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "\"Please close the door.\" Reported:",
      "options": [
        {
          "text": "She said me to close the door.",
          "feedback": "*asked* / *told me to*."
        },
        {
          "text": "She asked me to close the door.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She asked me that close the door.",
          "feedback": "*asked me to*."
        },
        {
          "text": "She asked to me close the door.",
          "feedback": "Wrong order."
        }
      ]
    },
    {
      "id": "reported-speech.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "He [said] me to wait outside.",
      "explanation": "*told* / *asked*.",
      "form": "tap"
    },
    {
      "id": "reported-speech.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the place where a person is missing.",
      "text": "She [told] that the shop was closed.",
      "explanation": "*said* / *told me*.",
      "form": "tap"
    },
    {
      "id": "reported-speech.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "He asked where [do] I work.",
      "explanation": "*He asked where I worked.*",
      "form": "tap"
    },
    {
      "id": "reported-speech.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "She asked [that] I was free on Sunday.",
      "explanation": "*if*.",
      "form": "tap"
    },
    {
      "id": "reported-speech.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word: reported a week later.",
      "text": "Last week he said he [will] send the money.",
      "explanation": "*would*.",
      "form": "tap"
    },
    {
      "id": "reported-speech.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word order.",
      "text": "My mother asked me [what time is it].",
      "explanation": "*what time it was*.",
      "form": "tap"
    },
    {
      "id": "reported-speech.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "said or told?",
      "columns": [
        "said",
        "told"
      ],
      "rows": [
        {
          "label": "He ___ he was late.",
          "answer": [
            0
          ]
        },
        {
          "label": "He ___ me he was late.",
          "answer": [
            1
          ]
        },
        {
          "label": "She ___ us a story.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "told + a person.",
      "form": "table"
    },
    {
      "id": "reported-speech.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "One step back:",
      "columns": [
        "was",
        "would",
        "could"
      ],
      "rows": [
        {
          "label": "is",
          "answer": [
            0
          ]
        },
        {
          "label": "will",
          "answer": [
            1
          ]
        },
        {
          "label": "can",
          "answer": [
            2
          ]
        },
        {
          "label": "am",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Reporting later.",
      "form": "table"
    },
    {
      "id": "reported-speech.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "She asked where I lived.",
          "answer": [
            0
          ]
        },
        {
          "label": "She asked where do I live.",
          "answer": [
            1
          ]
        },
        {
          "label": "He asked if I was free.",
          "answer": [
            0
          ]
        },
        {
          "label": "He asked that am I free.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Statement order; asked if.",
      "form": "table"
    },
    {
      "id": "reported-speech.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *He told that he was tired.*",
      "fields": [
        {
          "answers": [
            "He said that he was tired.",
            "He said he was tired.",
            "He told me that he was tired.",
            "He told me he was tired."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*said* / *told me*.",
      "form": "fix"
    },
    {
      "id": "reported-speech.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "She said she was busy."
      ],
      "explanation": "*said* + what she said.",
      "form": "fix"
    },
    {
      "id": "reported-speech.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Report it and type it: \"I can drive.\" (Asha said…)",
      "fields": [
        {
          "answers": [
            "Asha said that she could drive.",
            "Asha said she could drive.",
            "Asha said she can drive.",
            "Asha said that she can drive."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*can* → *could*.",
      "form": "fix"
    },
    {
      "id": "reported-speech.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She asked where do I work.*",
      "fields": [
        {
          "answers": [
            "She asked where I worked.",
            "She asked where I work."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Statement order.",
      "form": "fix"
    },
    {
      "id": "reported-speech.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "He asked where I lived."
      ],
      "explanation": "Statement order, no *do*.",
      "form": "fix"
    },
    {
      "id": "reported-speech.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Report it and type it: \"Please send the bill.\" (The client asked us…)",
      "fields": [
        {
          "answers": [
            "The client asked us to send the bill."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*asked us to send*.",
      "form": "fix"
    },
    {
      "id": "reported-speech.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between *said* and *told*? [2]",
      "modelAnswer": "Said takes no person: She said she was busy.\nTold needs a person: She told me she was busy.",
      "form": "short"
    },
    {
      "id": "reported-speech.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you report a question like *Where do you live?* [2]",
      "modelAnswer": "Use asked plus the question word, in statement order, with no do.\nHe asked where I lived.",
      "form": "short"
    },
    {
      "id": "reported-speech.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Report three sentences: *I am busy*, *Are you free?*, *Please wait.* [3]",
      "modelAnswer": "She said she was busy.\nShe asked if I was free.\nShe asked me to wait.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
