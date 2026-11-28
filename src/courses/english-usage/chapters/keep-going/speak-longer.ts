import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 8 (Longer sentences and stories). Speaking for 30–60 seconds: point, reason, example, point.

export const speakLonger: Topic = {
  id: "speak-longer",
  ...usageLesson("speak-longer", {
    title: "Speaking for a minute: point, reason, example",
    summary: "Speaking for 30–60 seconds without going silent, with a simple shape: Point (say your answer), Reason (because…), Example (for example, last month…), Point again (so…); adding ideas with also, another reason is and on top of that; starting with a thinking phrase; and slips like one-word answers, a list of short unjoined sentences, and stopping without an ending.",
    notes: [
      {
        heading: "Why one minute?",
        text: "Interviews, meetings, calls and small talk all ask for answers longer than one sentence. About **one minute** is five or six sentences, around 100 words. With a simple shape, anyone can fill it.",
      },
      {
        heading: "The shape: P, R, E, P",
        text: "1. **Point**: say your answer. *I think trains are better than buses.*\n2. **Reason**: *because* … *They're more comfortable and you can walk around.*\n3. **Example**: *For example*, … *Last month I went to Chennai by train and slept all the way.*\n4. **Point again**: *So* … *So for long trips, I always choose the train.*",
      },
      {
        heading: "Adding more",
        text: "To go on longer, add a second reason:\n- **Also**, … / **Another reason is that** … / **On top of that**, …\nTo start when you need a second to think:\n- **Well, …** / **That's a good question.** / **Let me think…**",
      },
      {
        heading: "A one-minute answer",
        tone: "example",
        text: "*Question: Do you like living in a city?*\n**Well,** mostly **yes**. **I like it because** everything is close: shops, hospitals, my office. **Also,** there's always something to do. **For example,** last weekend I went to a book fair and a concert on the same day. **But** the traffic is terrible, and the air isn't clean. **So** overall I like it, but one day I'd like to move somewhere quieter.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- A one-word answer: *Yes.* → **Yes, I do, because…**\n- Short unjoined sentences: *City is good. Shops are near. Traffic is bad.* → **I like the city because the shops are near, but the traffic is bad.**\n- Stopping without an ending → finish with **So…**\n- Reading a memorised speech → build it from P, R, E, P; it sounds natural and you won't lose your place.",
      },
    ],
    sheet: {
      definitions: [
        { term: "Point", meaning: "Say your answer first." },
        { term: "Reason", meaning: "because…" },
        { term: "Example", meaning: "For example, last month…" },
        { term: "Point again", meaning: "So… (your ending)." },
      ],
      points: ["About a minute = 5–6 sentences.", "Join ideas: because, also, but, so.", "Finish with So…"],
      mistakes: ["one-word answers", "short unjoined sentences", "no ending", "a memorised speech"],
      tip: "Answer one question a day out loud with P, R, E, P. Time yourself.",
    },
    choose: [
      { name: "first", question: "Question: *Do you like cooking?* Best first sentence?", right: ["Yes, I really enjoy it, especially on weekends.", "Yes: answer first, with a little detail."], wrong: [["Yes.", "Too short to start a minute."], ["Cooking is a process of preparing food.", "A definition, not your answer."], ["Myself I am liking cooking.", "Not correct."]] },
      { name: "example", question: "Which sentence is an Example?", right: ["For example, last Sunday I made biryani for ten people.", "Yes: a real event."], wrong: [["I like cooking.", "That's the Point."], ["So that's why I enjoy it.", "That's the Point again."], ["Because it relaxes me.", "That's the Reason."]] },
      { name: "end", question: "Best way to end your answer?", right: ["So for me, cooking is the best way to relax.", "Yes: back to your point."], wrong: [["That's all.", "Sounds abrupt."], ["Finished.", "Sounds abrupt."], ["…(silence)", "The listener isn't sure you're done."]] },
    ],
    speak: {
      prompt: "Listen to a one-minute answer, line by line. Then answer this yourself, out loud, with P, R, E, P: *Do you prefer tea or coffee?*",
      lines: ["Well, I prefer tea to coffee.", "I like it because it's lighter and it doesn't keep me awake.", "Also, it reminds me of home.", "For example, every evening my mother makes ginger tea for the whole family.", "So for me, nothing beats a cup of tea."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["Another reason is that it's cheap."], why: "*Another reason is that…* adds a reason." },
      { name: "ord2", question: "Put the words in order.", answers: ["So overall, I really like it."], why: "End with *So…*" },
    ],
    message: {
      prompt: "An answer to *What do you do at weekends?* Tap every sentence that **breaks the shape** or has a **mistake**. There are 4.",
      segments: [
        ok("Well, at weekends I mostly relax with my family.", "Correct: the Point.", true),
        err(1, "Family good. Home good. Rest good.", "Unjoined fragments: **I like being at home because I can rest and spend time with my family.**"),
        err(2, "Also I am going to market and also I am cooking and also.", "**I also go to the market and cook.**"),
        ok("For example, last Sunday we made appam and stew for my grandparents.", "Correct: the Example."),
        err(3, "Because of I love cooking.", "**I love it because I enjoy cooking.**"),
        err(4, "That's all.", "Abrupt: **So weekends are my favourite time of the week.**"),
      ],
      ideas: ["fragments → joined sentence", "also… also… → I also go… and cook", "Because of I love → I love it because", "That's all → So…"],
    },
    fixes: [
      { name: "fix1", question: "Join into one sentence and type it: *The flat is small. It is near my office.* (use but)", answers: ["The flat is small, but it is near my office.", "The flat is small, but it's near my office.", "The flat is small but it is near my office.", "The flat is small but it's near my office."], why: "Join with *but*." },
      { name: "fix2", question: "Give a better first sentence and type it. Question: *Do you like your job?* (you do; it's interesting)", answers: ["Yes, I really like it because it's interesting.", "Yes, I like it because it's interesting.", "Yes, I really like my job because it's interesting.", "Yes, I like my job because it's interesting.", "Yes, I do, because it's interesting."], why: "Answer, then a reason." },
    ],
    talk: {
      task: "Answer this question for about **45 seconds** without stopping: **Do you prefer living in a city or a village?** Use point, reason, example, point again.",
      seconds: [30, 60],
      cues: [
        { label: "Point", hint: "*Well, I prefer…*" },
        { label: "Reason", hint: "*because… / Another reason is that…*" },
        { label: "Example", hint: "*For example, last month…*" },
        { label: "Point again", hint: "*So overall, …*" },
      ],
      parts: [
        { label: "A reason", pattern: /\bbecause\b|another reason/i, missing: "Give a reason: *because…*" },
        { label: "An example", pattern: /\bfor example\b|\bfor instance\b/i, missing: "Give an example: *For example, …*" },
        { label: "Back to the point", pattern: /\bso overall\b|\bso,? I\b|\bthat's why\b/i, missing: "Come back to your point: *So overall, …*" },
      ],
      checklist: ["I said my answer first.", "A reason with because.", "An example.", "Back to my point at the end.", "No long silence."],
      model: ["Well, I prefer living in a village, because life is slower and the air is cleaner.", "Another reason is that people know each other and help each other.", "For example, last month, when my father was ill, our neighbours brought food every day.", "So overall, I'd choose a village, even though the city has more jobs."],
    },
    teach: {
      prompt: "Teach it: how can you speak for a minute without going silent?",
      model: "Use the shape P, R, E, P. First the Point: say your answer. Then the Reason, with because. Then an Example, with for example and something that really happened. Then the Point again, starting with So, to finish. To go longer, add another reason with also or another reason is that. Start with Well or Let me think if you need a second. Avoid one-word answers and lists of short unjoined sentences, and don't recite a memorised speech.",
    },
    exam: {
      sort: { question: "Which part of P, R, E, P?", columns: ["Point", "Reason", "Example"], rows: [["I prefer the train.", 0], ["because it's more comfortable", 1], ["For example, last month I slept all the way to Chennai.", 2], ["So I always book the train.", 0]], why: "Point, reason, example, point again." },
      tap: { question: "Tap the words that end the answer badly.", text: "So that's why I like Kochi. [That's all.]", why: "End with your point: *So…*" },
      fix: { question: "Write a Point-again ending and type it: (your answer was about why you like your home town)", answers: ["So I really love my home town.", "So for me, my home town is the best place to live.", "So I'm happy to live in my home town.", "So my home town will always be special to me.", "So overall, I love my home town."], why: "Start with *So…* and repeat your point." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "speak-longer.p-p",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "In P, R, E, P, what comes first?",
      "options": [
        {
          "text": "a reason",
          "feedback": "Second."
        },
        {
          "text": "an example",
          "feedback": "Third."
        },
        {
          "text": "your point: the answer",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a joke",
          "feedback": "Not part of the shape."
        }
      ]
    },
    {
      "id": "speak-longer.p-r",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which sentence is a Reason?",
      "options": [
        {
          "text": "I prefer the metro.",
          "feedback": "Point."
        },
        {
          "text": "For example, yesterday it took ten minutes.",
          "feedback": "Example."
        },
        {
          "text": "because it saves time",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "So I always take the metro.",
          "feedback": "Point again."
        }
      ]
    },
    {
      "id": "speak-longer.p-e",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is the best Example?",
      "options": [
        {
          "text": "For example, metro.",
          "feedback": "Too short."
        },
        {
          "text": "Example is there.",
          "feedback": "Not natural."
        },
        {
          "text": "For example, last week the metro got me to work in twenty minutes.",
          "correct": true,
          "feedback": "Yes: a real event."
        },
        {
          "text": "For example, it is good.",
          "feedback": "Not a real event."
        }
      ]
    },
    {
      "id": "speak-longer.p-add",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which adds a second reason?",
      "options": [
        {
          "text": "Because of cheap.",
          "feedback": "Not correct."
        },
        {
          "text": "So that's all.",
          "feedback": "An ending, and an abrupt one."
        },
        {
          "text": "Another reason is that it's cheap.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "For example, cheap.",
          "feedback": "Not a full sentence."
        }
      ]
    },
    {
      "id": "speak-longer.p-join",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which sounds most natural?",
      "options": [
        {
          "text": "Kochi is good and good and good.",
          "feedback": "Repetitive."
        },
        {
          "text": "Kochi, shops, traffic.",
          "feedback": "A list, not an answer."
        },
        {
          "text": "I like Kochi because the shops are near, but the traffic is bad.",
          "correct": true,
          "feedback": "Yes: joined ideas."
        },
        {
          "text": "Kochi good. Shops near. Traffic bad.",
          "feedback": "Unjoined fragments."
        }
      ]
    },
    {
      "id": "speak-longer.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best ending?",
      "options": [
        {
          "text": "Over.",
          "feedback": "Abrupt."
        },
        {
          "text": "Finish.",
          "feedback": "Abrupt."
        },
        {
          "text": "That's all.",
          "feedback": "Abrupt."
        },
        {
          "text": "So overall, I really enjoy living there.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "speak-longer.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the abrupt ending.",
      "text": "So I like my job a lot. [That's all.]",
      "explanation": "End with your point: *So…*",
      "form": "tap"
    },
    {
      "id": "speak-longer.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the one-word answer that needs more.",
      "text": "Do you like music? [Yes.]",
      "explanation": "*Yes, I love it because…*",
      "form": "tap"
    },
    {
      "id": "speak-longer.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word to remove.",
      "text": "I also play cricket and [also] I watch films.",
      "explanation": "*I also play cricket and watch films.*",
      "form": "tap"
    },
    {
      "id": "speak-longer.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong words.",
      "text": "[Because of] I enjoy it, I cook every day.",
      "explanation": "*Because*.",
      "form": "tap"
    },
    {
      "id": "speak-longer.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that isn't a real example.",
      "text": "I love trains. For example, [trains are good]. So I always book the train.",
      "explanation": "A real event: *last month I…*",
      "form": "tap"
    },
    {
      "id": "speak-longer.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the sentence that breaks the shape: it's a new topic.",
      "text": "I prefer tea because it's light. [My cousin lives in Dubai.] So tea is my choice.",
      "explanation": "Stay on your point.",
      "form": "tap"
    },
    {
      "id": "speak-longer.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Point, Reason or Example?",
      "columns": [
        "Point",
        "Reason",
        "Example"
      ],
      "rows": [
        {
          "label": "I prefer buses.",
          "answer": [
            0
          ]
        },
        {
          "label": "because they're cheap",
          "answer": [
            1
          ]
        },
        {
          "label": "For example, my ticket costs ₹20.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "P, R, E.",
      "form": "table"
    },
    {
      "id": "speak-longer.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Good or bad for a one-minute answer?",
      "columns": [
        "good",
        "bad"
      ],
      "rows": [
        {
          "label": "joined sentences",
          "answer": [
            0
          ]
        },
        {
          "label": "one-word answers",
          "answer": [
            1
          ]
        },
        {
          "label": "a real example",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Join, explain, give an example.",
      "form": "table"
    },
    {
      "id": "speak-longer.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Which job does it do?",
      "columns": [
        "start",
        "add a reason",
        "end"
      ],
      "rows": [
        {
          "label": "Well, …",
          "answer": [
            0
          ]
        },
        {
          "label": "Another reason is that…",
          "answer": [
            1
          ]
        },
        {
          "label": "So overall, …",
          "answer": [
            2
          ]
        },
        {
          "label": "On top of that, …",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Starting, adding and ending phrases.",
      "form": "table"
    },
    {
      "id": "speak-longer.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it a full answer and type it. Question: *Do you like rain?* Answer: *Yes.* (it's cool)",
      "fields": [
        {
          "answers": [
            "Yes, I like it because it's cool.",
            "Yes, I love it because it's cool.",
            "Yes, I do, because it's cool.",
            "Yes, I like rain because it's cool.",
            "Yes, I really like it because it's cool."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Answer + reason.",
      "form": "fix"
    },
    {
      "id": "speak-longer.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I prefer the train to the bus."
      ],
      "explanation": "A clear Point.",
      "form": "fix"
    },
    {
      "id": "speak-longer.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Join and type it: *The job is hard. I enjoy it.* (use but)",
      "fields": [
        {
          "answers": [
            "The job is hard, but I enjoy it.",
            "The job is hard but I enjoy it."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*but*.",
      "form": "fix"
    },
    {
      "id": "speak-longer.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Write a sentence that adds a second reason, and type it: (the reason: it's cheap)",
      "fields": [
        {
          "answers": [
            "Another reason is that it's cheap.",
            "Also, it's cheap.",
            "On top of that, it's cheap.",
            "Another reason is that it is cheap."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Another reason is that…*",
      "form": "fix"
    },
    {
      "id": "speak-longer.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "For example, last month I went to Chennai."
      ],
      "explanation": "A real Example.",
      "form": "fix"
    },
    {
      "id": "speak-longer.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a Point-again ending and type it: (your answer was about why you like cricket)",
      "fields": [
        {
          "answers": [
            "So I really love cricket.",
            "So cricket is my favourite sport.",
            "So overall, I love cricket.",
            "So for me, cricket is the best sport.",
            "So I'll always love cricket."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*So…* + your point.",
      "form": "fix"
    },
    {
      "id": "speak-longer.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What do the letters P, R, E, P stand for? [2]",
      "modelAnswer": "Point, then Reason.\nThen Example, then Point again.",
      "form": "short"
    },
    {
      "id": "speak-longer.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is a one-word answer like *Yes* not enough in an interview or meeting? [2]",
      "modelAnswer": "It gives no reason or detail, so the listener learns nothing.\nAdd a reason and an example: Yes, because…",
      "form": "short"
    },
    {
      "id": "speak-longer.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Answer *Do you like your town?* with P, R, E, P in four sentences. [3]",
      "modelAnswer": "Point: Yes, I really like my town.\nReason and example: because people are friendly; for example, my neighbours helped when I was ill.\nPoint again: So I'd never want to move.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
