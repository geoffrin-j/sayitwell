import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 26 (Learning on your own). Reading and listening at the right level.

export const rightLevel: Topic = {
  id: "right-level",
  ...usageLesson("right-level", {
    title: "Reading and listening at the right level",
    summary: "Finding texts at the right level with a quick count of unknown words in the first hundred (two or fewer: easy reading; three to five: good for study; more than five: too hard for now); doing lots of easy reading and listening for fluency and a little careful study with a dictionary; climbing a ladder from this site's library to learner news, then real news on topics you know, then books and long articles; and using subtitles and speaking along for listening.",
    workshop: "Judge texts by level, plan a reading ladder, then choose how to use subtitles.",
    notes: [
      {
        heading: "Too easy, just right, too hard",
        text: "Try the **hundred-word test**. Read the first hundred words of a text and count the words you don't know.\n- **0–2:** easy. Read it fast, for pleasure. This builds fluency.\n- **3–5:** good for study. Read with a dictionary and your notebook.\n- **More than 5:** too hard for now. You'll stop at every line and remember little. Choose something easier and come back later.",
      },
      {
        heading: "Lots of easy, a little hard",
        text: "There are two kinds of reading, and you need both.\n- **Easy and a lot:** stories, simple news, things you enjoy. No dictionary; keep going. This is where most learning happens, and most learners do too little of it.\n- **Careful and a little:** a short text, read slowly, new words in your notebook.\n\nThe same goes for listening: plenty of easy listening, and a little careful listening with the words in front of you.",
      },
      {
        heading: "A ladder to real English",
        text: "1. **This site's library**: short pieces written for learners.\n2. **Learner news and graded readers**: real news and books, rewritten in simpler English at different levels.\n3. **Real news on topics you already know**: cricket, films, your city, your job. Knowing the topic makes hard English easier.\n4. **Books, long articles, talks and podcasts** for anyone.\n\nMove up a step when the hundred-word test says **easy** most of the time.",
      },
      {
        heading: "Subtitles and speaking along",
        tone: "tip",
        text: "Watch a short video once with **English subtitles** (not subtitles in your own language), then once **without**. Choose thirty seconds you like and **speak along** with the speaker a few times, as in Clear speech. Learner podcasts often have the words on their website: listen first, then read.",
      },
    ],
    sheet: {
      definitions: [
        { term: "hundred-word test", meaning: "Count unknown words in the first 100: 0–2 easy, 3–5 study, 5+ too hard." },
        { term: "graded reader", meaning: "A book rewritten in simpler English for a level." },
        { term: "learner news", meaning: "Real news in simpler English." },
      ],
      points: ["Lots of easy reading and listening; a little careful study.", "Climb: library, learner news, real news on known topics, anything.", "Subtitles in English first, then none."],
      mistakes: ["starting with texts that are far too hard", "looking up every word", "always watching with subtitles in your own language"],
      tip: "Read about topics you know: the topic carries you through the hard words.",
    },
    choose: [
      { name: "count", question: "In the first hundred words of an article, you don't know eight words. What should you do?", right: ["choose an easier text for now", "Yes: more than five is too hard."], wrong: [["look up all eight and keep going", "You'll stop at every line."], ["read it aloud faster", "Speed won't help."], ["give up reading English", "Just choose an easier text."]] },
      { name: "easy", question: "Why read lots of easy texts?", right: ["easy reading builds speed and fluency, and you meet words again and again", "Yes."], wrong: [["easy texts have no new words", "They have a few."], ["only hard texts teach you anything", "Easy reading is where most learning happens."], ["to avoid using a dictionary ever", "Use it for careful reading."]] },
      { name: "subtitles", question: "Best way to use subtitles for learning?", right: ["watch with English subtitles, then again without", "Yes."], wrong: [["always use subtitles in your own language", "You read your language, not English."], ["never use subtitles", "They help at first."], ["turn the sound off and read", "Listen too."]] },
    ],
    orders: [
      { name: "ladder", question: "Put the words in order.", answers: ["Read about topics you already know."], why: "Known topics make hard English easier." },
    ],
    fixes: [
      { name: "advice", question: "Correct it and type it: *For listening, he gave me a good advice: use English subtitles.*", answers: ["For listening, he gave me some good advice: use English subtitles.", "For listening, he gave me good advice: use English subtitles.", "For listening, he gave me a good tip: use English subtitles.", "For listening, he gave me a good piece of advice: use English subtitles."], why: "*advice* is uncountable." },
    ],
    teach: {
      prompt: "Teach it: how do you choose what to read and listen to?",
      model: "Use the hundred-word test: count the words you don't know in the first hundred. Two or fewer is easy, so read it fast for pleasure; three to five is good for study with a dictionary; more than five is too hard for now. Do lots of easy reading and listening and a little careful study. Climb a ladder: this site's library, then learner news and graded readers, then real news on topics you know, then anything. For videos, use English subtitles first, then none, and speak along with a short part.",
    },
    exam: {
      sort: { question: "Unknown words in the first hundred: what kind of reading?", columns: ["easy reading", "study", "too hard for now"], rows: [["1 word", 0], ["4 words", 1], ["9 words", 2], ["0 words", 0]], why: "0–2 easy, 3–5 study, more than 5 too hard." },
      tap: { question: "Tap the habit that slows learning.", text: "I read a lot of easy stories, [I look up every single word], and I watch with English subtitles.", why: "Guess first; look up only what matters." },
      fix: { question: "Type the most unknown words in a hundred that still makes a text good for study.", answers: ["5", "five"], why: "3–5 is good for study.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "right-level.p-easy",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "You know almost every word in the first hundred. This text is:",
      "options": [
        {
          "text": "only for careful study",
          "feedback": "It's easy."
        },
        {
          "text": "too hard",
          "feedback": "No."
        },
        {
          "text": "useless",
          "feedback": "Easy reading builds fluency."
        },
        {
          "text": "easy reading: read it fast for pleasure",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "right-level.p-study",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Four unknown words in the first hundred. This text is:",
      "options": [
        {
          "text": "not worth reading",
          "feedback": "It's good for study."
        },
        {
          "text": "easy reading",
          "feedback": "0–2 is easy."
        },
        {
          "text": "too hard for now",
          "feedback": "More than 5 is too hard."
        },
        {
          "text": "good for study, with a dictionary",
          "correct": true,
          "feedback": "Yes: 3–5."
        }
      ]
    },
    {
      "id": "right-level.p-graded",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What is a graded reader?",
      "options": [
        {
          "text": "a textbook of grammar",
          "feedback": "No."
        },
        {
          "text": "a book for teachers",
          "feedback": "No."
        },
        {
          "text": "a book rewritten in simpler English for a level",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a book with marks",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "right-level.p-topic",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why start real news with topics you already know?",
      "options": [
        {
          "text": "they have no new words",
          "feedback": "They do."
        },
        {
          "text": "knowing the topic makes hard English easier",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "they're always short",
          "feedback": "Not always."
        },
        {
          "text": "the news is free",
          "feedback": "Not the reason."
        }
      ]
    },
    {
      "id": "right-level.p-step",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When should you move up a step on the ladder?",
      "options": [
        {
          "text": "never",
          "feedback": "Keep climbing."
        },
        {
          "text": "when you feel bored once",
          "feedback": "Use the test."
        },
        {
          "text": "when the hundred-word test says easy most of the time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "after one day",
          "feedback": "Too soon."
        }
      ]
    },
    {
      "id": "right-level.p-podcast",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Learner podcasts often have the words online. Best use?",
      "options": [
        {
          "text": "skip the words entirely",
          "feedback": "They help."
        },
        {
          "text": "read first and never listen",
          "feedback": "Listen too."
        },
        {
          "text": "listen first, then read the words",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "only read the words",
          "feedback": "It's for listening."
        }
      ]
    },
    {
      "id": "right-level.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the subtitle choice that helps English most.",
      "text": "I watch films with [English subtitles], then again without.",
      "explanation": "English subtitles.",
      "form": "tap"
    },
    {
      "id": "right-level.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the text that's too hard for now.",
      "text": "Text A: 1 unknown word. Text B: 4 unknown words. [Text C: 11 unknown words].",
      "explanation": "More than 5.",
      "form": "tap"
    },
    {
      "id": "right-level.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the habit that slows reading.",
      "text": "I read every evening, but [I stop to look up every word].",
      "explanation": "Guess first.",
      "form": "tap"
    },
    {
      "id": "right-level.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the first step on the ladder.",
      "text": "Ladder: [this site's library], learner news, real news, books.",
      "explanation": "Start with learner texts.",
      "form": "tap"
    },
    {
      "id": "right-level.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong choice for listening practice.",
      "text": "I listen on the bus, I speak along, and [I always use subtitles in my own language].",
      "explanation": "English subtitles.",
      "form": "tap"
    },
    {
      "id": "right-level.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the uncountable noun used wrongly.",
      "text": "She gave me some useful [advices] about podcasts.",
      "explanation": "*advice*.",
      "form": "tap"
    },
    {
      "id": "right-level.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Easy reading, study or too hard?",
      "columns": [
        "easy reading",
        "study",
        "too hard"
      ],
      "rows": [
        {
          "label": "0 unknown words",
          "answer": [
            0
          ]
        },
        {
          "label": "5 unknown words",
          "answer": [
            1
          ]
        },
        {
          "label": "12 unknown words",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "0–2, 3–5, more than 5.",
      "form": "table"
    },
    {
      "id": "right-level.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Easy reading or careful study?",
      "columns": [
        "easy reading",
        "careful study"
      ],
      "rows": [
        {
          "label": "a fun story, no dictionary",
          "answer": [
            0
          ]
        },
        {
          "label": "a short text, read slowly with notes",
          "answer": [
            1
          ]
        },
        {
          "label": "lots of pages, fast",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Both kinds matter.",
      "form": "table"
    },
    {
      "id": "right-level.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Order on the ladder",
      "columns": [
        "first",
        "second",
        "third",
        "fourth"
      ],
      "rows": [
        {
          "label": "this site's library",
          "answer": [
            0
          ]
        },
        {
          "label": "learner news",
          "answer": [
            1
          ]
        },
        {
          "label": "real news on known topics",
          "answer": [
            2
          ]
        },
        {
          "label": "long articles on anything",
          "answer": [
            3
          ]
        }
      ],
      "explanation": "Climb step by step.",
      "form": "table"
    },
    {
      "id": "right-level.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the number: a hundred-word test with more than ___ unknown words is too hard.",
      "fields": [
        {
          "answers": [
            "5",
            "five"
          ],
          "format": "text"
        }
      ],
      "explanation": "More than five.",
      "form": "fix"
    },
    {
      "id": "right-level.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Read a lot of easy texts for pleasure."
      ],
      "explanation": "Easy reading.",
      "form": "fix"
    },
    {
      "id": "right-level.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *He gave me an useful advice about reading.*",
      "fields": [
        {
          "answers": [
            "He gave me some useful advice about reading.",
            "He gave me useful advice about reading.",
            "He gave me a useful piece of advice about reading."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*advice* is uncountable.",
      "form": "fix"
    },
    {
      "id": "right-level.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I read news about cricket since I know the topic well.* (use *because*)",
      "fields": [
        {
          "answers": [
            "I read news about cricket because I know the topic well."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*because* for the reason.",
      "form": "fix"
    },
    {
      "id": "right-level.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Watch it again without subtitles."
      ],
      "explanation": "Then without.",
      "form": "fix"
    },
    {
      "id": "right-level.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Reading many easy book help me read faster.*",
      "fields": [
        {
          "answers": [
            "Reading many easy books helps me read faster."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*books*, *helps*.",
      "form": "fix"
    },
    {
      "id": "right-level.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Explain the hundred-word test. [2]",
      "modelAnswer": "Count the unknown words in the first hundred.\nUp to two is easy, three to five is study, more than five is too hard.",
      "form": "short"
    },
    {
      "id": "right-level.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why do you need both easy reading and careful study? [2]",
      "modelAnswer": "Easy reading builds speed and meets words again and again.\nCareful study teaches new words and grammar in detail.",
      "form": "short"
    },
    {
      "id": "right-level.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe a ladder from learner English to real English. [3]",
      "modelAnswer": "Start with this site's library and learner news or graded readers.\nThen read real news on topics you already know.\nMove up when most texts feel easy.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
