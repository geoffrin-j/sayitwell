import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 37 (Casual: fast natural speech). Vague language and fillers.

export const vagueLanguage: Topic = {
  id: "vague-language",
  ...usageLesson("vague-language", {
    title: "Sort of, and stuff, or something: vague language",
    summary: "Understanding the small vague words fluent speakers use all the time: sort of / kind of (a bit, not exactly: It's sort of blue), and stuff / and things like that (and other similar things), or something / or whatever (or something similar), about / around / -ish (roughly: sixish, about twenty), a bit (a little, or politely a lot: It's a bit expensive), like (I was like, …; it was, like, huge), you know / I mean (checking, explaining), and why native speakers use them (to sound relaxed, not too exact or too direct); with when a little of it helps your own speech and when it's too much (every sentence, or in formal writing).",
    workshop: "Listen for vague words in a chat, then decide what each one means.",
    notes: [
      {
        heading: "Not exactly",
        text: "- **sort of / kind of** = a bit, not exactly: *It's sort of blue, sort of green.* / *I kind of like it.*\n- **-ish** = roughly: *See you at sixish.* / *It's greenish.*\n- **about / around** = roughly: *about twenty people*.",
      },
      {
        heading: "And other things",
        text: "- **and stuff / and things like that**: *We bought snacks and drinks and stuff.* (and other similar things)\n- **or something / or whatever**: *Let's get coffee or something.* (or something similar)\n- **that kind of thing**: *He's into cricket, football, that kind of thing.*",
      },
      {
        heading: "A bit: careful",
        text: "**A bit** can mean *a little*, but it's often a **polite** way to say *quite* or *very*:\n- *It's a bit expensive.* (it may be very expensive!)\n- *I'm a bit busy right now.* (often: I can't talk now)\nListen to the situation and the tone.",
      },
      {
        heading: "Like, you know, I mean",
        text: "- **like** before speech or a thought: *And I was like, \"No way!\"* (= I said / thought)\n- **like** as a filler: *It was, like, huge.*\n- **you know** = checking you follow; **I mean** = I'll explain or correct myself.\nA **little** of this in your own casual speech sounds natural. In every sentence, or in formal speech and writing, it's too much.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Taking *a bit expensive* as *only a little expensive*\n- Thinking vague words mean the speaker is unsure or careless (they're usually just relaxed)\n- *like*, *sort of* and *you know* in every sentence of a job interview\n- *and stuff* in a formal report",
      },
    ],
    sheet: {
      definitions: [
        { term: "vague language", meaning: "Words that make speech less exact on purpose: *sort of, and stuff, -ish*." },
        { term: "filler", meaning: "A word that fills a pause: *like, you know, I mean*." },
      ],
      points: ["sort of, kind of, -ish, about: not exactly.", "and stuff, or something: and similar things.", "A bit can politely mean quite a lot."],
      mistakes: ["a bit = only a little (always)", "vague words in formal writing", "fillers in every sentence"],
      tip: "A little vagueness sounds relaxed; a lot sounds unprepared.",
    },
    listen: {
      title: "After the party",
      intro: "Play the chat. Listen for the vague words.",
      rate: 1.0,
      lines: [
        "Anu: How was the party?",
        "Divya: It was sort of fun. Loads of people, music and stuff.",
        "Anu: Did you stay late?",
        "Divya: Till elevenish. I was a bit tired, you know.",
        "Anu: Shall we get coffee tomorrow or something?",
        "Divya: Yeah, around four? I mean, if you're free.",
      ],
    },
    choose: [
      { name: "sortof", question: "*It was sort of fun* means:", right: ["It was quite fun, but not completely.", "Yes."], wrong: [["It was a kind of game.", "No."], ["It was terrible.", "No."], ["It was the most fun ever.", "No."]] },
      { name: "elevenish", question: "*Till elevenish* means:", right: ["until about eleven", "Yes."], wrong: [["until exactly eleven", "Roughly."], ["for eleven hours", "No."], ["until eleven people left", "No."]] },
      { name: "abit", question: "Your colleague says *I'm a bit busy right now.* It probably means:", right: ["I can't really talk now.", "Yes: polite."], wrong: [["I have nothing to do.", "No."], ["I'm slightly free.", "No."], ["Talk to me for an hour.", "No."]] },
    ],
    fixes: [
      { name: "formal", question: "Make it formal and type it: *We bought chairs and stuff.* (start *We bought chairs*)", answers: ["We bought chairs and other furniture.", "We bought chairs and tables.", "We bought chairs and other items."], why: "No *and stuff* in formal writing." },
    ],
    orders: [
      { name: "ish", question: "Put the words in order.", answers: ["See you at sixish, then."], why: "Roughly six." },
    ],
    teach: {
      prompt: "Teach it: what does vague language mean, and when is it fine?",
      model: "Fluent speakers often make things less exact on purpose. Sort of, kind of, about, around and -ish mean roughly or not exactly. And stuff, or something and that kind of thing mean and other similar things. A bit can mean a little, but it's often a polite way to say quite a lot, so listen to the situation. Like, you know and I mean are fillers. A little of this sounds relaxed in casual speech, but not in every sentence, and not in formal speech or writing.",
    },
    exam: {
      sort: { question: "What does it mean?", columns: ["roughly", "and similar things", "politely, quite a lot"], rows: [["about twenty", 0], ["and stuff", 1], ["a bit expensive", 2], ["sixish", 0]], why: "Vague language." },
      tap: { question: "Tap the vague word that's too casual for a report.", text: "We ordered pens, folders [and stuff] for the new staff.", why: "*and other supplies*." },
      fix: { question: "Type the ending that means *roughly*: *See you at six___.*", answers: ["ish", "-ish"], why: "*sixish*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "vague-language.p-sortof",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*It's sort of blue* means:",
      "options": [
        {
          "text": "It's not blue at all.",
          "feedback": "No."
        },
        {
          "text": "It's a bit blue, not exactly.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's a type of blue paint.",
          "feedback": "No."
        },
        {
          "text": "It's very blue.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "vague-language.p-ish",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Around sixish* means:",
      "options": [
        {
          "text": "after midnight",
          "feedback": "No."
        },
        {
          "text": "exactly six",
          "feedback": "Roughly."
        },
        {
          "text": "six times",
          "feedback": "No."
        },
        {
          "text": "roughly six",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "vague-language.p-stuff",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Snacks and drinks and stuff* means:",
      "options": [
        {
          "text": "snacks, drinks and similar things",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only snacks",
          "feedback": "No."
        },
        {
          "text": "nothing",
          "feedback": "No."
        },
        {
          "text": "a lot of luggage",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "vague-language.p-abit",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*It's a bit expensive* often politely means:",
      "options": [
        {
          "text": "It's quite expensive.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It's very cheap.",
          "feedback": "No."
        },
        {
          "text": "It's free.",
          "feedback": "No."
        },
        {
          "text": "It costs one rupee more.",
          "feedback": "Not literally."
        }
      ]
    },
    {
      "id": "vague-language.p-like",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*And I was like, \"No way!\"* means:",
      "options": [
        {
          "text": "I was similar to no way.",
          "feedback": "No."
        },
        {
          "text": "I liked it.",
          "feedback": "Not here."
        },
        {
          "text": "I disagreed politely.",
          "feedback": "No."
        },
        {
          "text": "And I said or thought, \"No way!\"",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "vague-language.p-formal",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Where do *and stuff* and *sort of* not belong?",
      "options": [
        {
          "text": "chats with friends",
          "feedback": "Fine there."
        },
        {
          "text": "formal reports",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "text messages to family",
          "feedback": "Fine there."
        },
        {
          "text": "casual talk",
          "feedback": "Fine there."
        }
      ]
    },
    {
      "id": "vague-language.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague word for roughly.",
      "text": "Let's meet at [sevenish].",
      "explanation": "Roughly seven.",
      "form": "tap"
    },
    {
      "id": "vague-language.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the vague phrase.",
      "text": "We bought chairs, tables [and stuff].",
      "explanation": "And similar things.",
      "form": "tap"
    },
    {
      "id": "vague-language.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the polite understatement.",
      "text": "Sorry, [I'm a bit busy] right now.",
      "explanation": "Often: I can't talk now.",
      "form": "tap"
    },
    {
      "id": "vague-language.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the filler.",
      "text": "It was, [like], huge.",
      "explanation": "A filler.",
      "form": "tap"
    },
    {
      "id": "vague-language.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the vague phrase that doesn't fit a report.",
      "text": "We ordered pens, folders [and stuff] for new staff.",
      "explanation": "*and other supplies*.",
      "form": "tap"
    },
    {
      "id": "vague-language.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase that means *or something similar*.",
      "text": "Let's get coffee [or something].",
      "explanation": "*or something*.",
      "form": "tap"
    },
    {
      "id": "vague-language.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "What does it mean?",
      "columns": [
        "roughly",
        "and similar things"
      ],
      "rows": [
        {
          "label": "about twenty",
          "answer": [
            0
          ]
        },
        {
          "label": "and stuff",
          "answer": [
            1
          ]
        },
        {
          "label": "sixish",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Vague words.",
      "form": "table"
    },
    {
      "id": "vague-language.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Casual or formal?",
      "columns": [
        "casual",
        "formal"
      ],
      "rows": [
        {
          "label": "We got snacks and stuff.",
          "answer": [
            0
          ]
        },
        {
          "label": "We bought snacks and drinks.",
          "answer": [
            1
          ]
        },
        {
          "label": "It's sort of OK.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Register.",
      "form": "table"
    },
    {
      "id": "vague-language.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "What does it really mean?",
      "columns": [
        "a little",
        "politely, quite a lot",
        "roughly"
      ],
      "rows": [
        {
          "label": "a bit of sugar",
          "answer": [
            0
          ]
        },
        {
          "label": "a bit expensive",
          "answer": [
            1
          ]
        },
        {
          "label": "around ten",
          "answer": [
            2
          ]
        },
        {
          "label": "I'm a bit busy right now",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Listen to the situation.",
      "form": "table"
    },
    {
      "id": "vague-language.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the ending that means roughly: *See you at six___.*",
      "fields": [
        {
          "answers": [
            "ish",
            "-ish"
          ],
          "format": "text"
        }
      ],
      "explanation": "*-ish*.",
      "form": "fix"
    },
    {
      "id": "vague-language.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "See you at sixish, then."
      ],
      "explanation": "Roughly.",
      "form": "fix"
    },
    {
      "id": "vague-language.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it formal and type it: *We bought chairs and stuff.* (start *We bought chairs*)",
      "fields": [
        {
          "answers": [
            "We bought chairs and other furniture.",
            "We bought chairs and tables.",
            "We bought chairs and other items."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Formal.",
      "form": "fix"
    },
    {
      "id": "vague-language.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say it plainly and type it: *It's sort of far.* (start *It's quite*)",
      "fields": [
        {
          "answers": [
            "It's quite far.",
            "It's quite a long way."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Plain.",
      "form": "fix"
    },
    {
      "id": "vague-language.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "We bought snacks and drinks and stuff."
      ],
      "explanation": "Casual.",
      "form": "fix"
    },
    {
      "id": "vague-language.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it exact for a report and type it: *About twentyish people came.* (22 people; start *Twenty-two*)",
      "fields": [
        {
          "answers": [
            "Twenty-two people came.",
            "Twenty-two people attended."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Exact.",
      "form": "fix"
    },
    {
      "id": "vague-language.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do sort of and -ish mean? [2]",
      "modelAnswer": "sort of means a bit, or not exactly.\n-ish means roughly, as in sixish.",
      "form": "short"
    },
    {
      "id": "vague-language.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you be careful with a bit? [2]",
      "modelAnswer": "It can mean a little.\nBut it's often a polite way to say quite a lot.",
      "form": "short"
    },
    {
      "id": "vague-language.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "When is vague language fine, and when is it too much? [3]",
      "modelAnswer": "A little sounds relaxed in casual speech.\nIn every sentence it sounds unprepared.\nIn formal speech and writing, be exact instead.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
