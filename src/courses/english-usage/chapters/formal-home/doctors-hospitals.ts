import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 28 (Formal: running a life). Talking to doctors and hospitals. Communication only:
// never medical advice.

export const doctorsHospitals: Topic = {
  id: "doctors-hospitals",
  ...usageLesson("doctors-hospitals", {
    title: "Doctors and hospitals: describing and understanding",
    summary: "Going beyond the basic doctor phrases: describing a problem precisely (when it started, where, what it feels like: sharp, dull, burning; how bad, from 1 to 10; what makes it better or worse), giving your history (I'm allergic to…, I'm taking…, I had surgery in…), checking you've understood by saying it back (So I take one tablet twice a day after food, for five days?), asking about tests, risks and other options before agreeing, and hospital words (OPD, admission, discharge summary, follow-up). This lesson teaches the English only; it never gives medical advice.",
    workshop: "Match the describing words, choose good questions, then describe a problem to a doctor with the coach.",
    notes: [
      {
        heading: "Describe it precisely",
        text: "Doctors ask the same questions. Prepare the answers:\n- **When did it start?** *Three days ago, on Monday night.*\n- **Where exactly?** *Here, on the right side, just below my ribs.*\n- **What does it feel like?** *a **sharp** pain / a **dull** ache / a **burning** feeling / **throbbing***\n- **How bad, from 1 to 10?** *About a 6.*\n- **What makes it better or worse?** *It's worse after I eat.*\n- **Is it all the time?** *It comes and goes.*",
      },
      {
        heading: "Your history",
        text: "- **I'm allergic to penicillin.**\n- **I'm taking tablets for blood pressure.** (bring the strip or a photo of it)\n- **I had an operation on my knee in 2021.**\n- **My father has diabetes.** (family history)\n- **I'm pregnant. / I might be pregnant.**\nSay these even if the doctor doesn't ask.",
      },
      {
        heading: "Say it back to check",
        text: "Before you leave, repeat the instructions in your own words. Doctors and nurses welcome it:\n- **So I take one tablet twice a day after food, for five days. Is that right?**\n- **Should I stop if I feel better?**\n- **When should I come back? / What should I do if it gets worse?**\nWrite it down, or ask: **Could you write that down for me, please?**",
      },
      {
        heading: "Before agreeing to a test or treatment",
        text: "You can always ask:\n- **What is this test for?**\n- **Are there any risks or side effects?**\n- **Are there any other options?**\n- **How much will it cost? Is it covered by my insurance?**\n- **Can I have some time to think, or talk to my family?**\nHospital words: **OPD** (outpatients), **admission**, **ward**, **discharge summary** (the report when you leave), **follow-up** (the next visit).",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I am having pain since three days* → **I've had pain for three days.**\n- *My leg is paining* → **My leg hurts. / I have a pain in my leg.**\n- *Doctor, give me injection* → **Is an injection needed?**\n- Nodding when you don't understand → **Sorry, could you explain that more simply?**\n- Forgetting to mention allergies or other medicines",
      },
    ],
    sheet: {
      definitions: [
        { term: "sharp / dull / burning", meaning: "Words for what a pain feels like." },
        { term: "allergic to", meaning: "Your body reacts badly to it: *allergic to penicillin*." },
        { term: "side effect", meaning: "An unwanted effect of a medicine or treatment." },
        { term: "discharge summary", meaning: "The report a hospital gives you when you leave." },
      ],
      points: ["When, where, what it feels like, how bad, better or worse.", "Always mention allergies and other medicines.", "Say the instructions back; ask about risks and options."],
      mistakes: ["*having pain since three days*", "*my leg is paining*", "nodding without understanding"],
      tip: "Make a short note before the appointment.",
    },
    talk: {
      task: "You're at a doctor's OPD. Describe a **pain in your back** that started **four days ago**. Answer the doctor's questions, mention one medicine you take, and check what you've understood. Listen first. (Invent the details; this is English practice, not medical advice.)",
      seconds: [30, 75],
      ask: [
        "Doctor: Good morning. Please sit down. What seems to be the problem?",
        "Doctor: I see. What does it feel like, and how bad is it, from one to ten? Are you taking any medicines?",
      ],
      cues: [
        { label: "What and when", hint: "*I've had a pain in my lower back for four days.*" },
        { label: "Where and what it feels like", hint: "*a dull ache / sharp when I bend*" },
        { label: "How bad, better or worse", hint: "*about a 5; worse when I sit for long*" },
        { label: "Medicines and allergies", hint: "*I'm taking… / I'm allergic to…*" },
        { label: "Check", hint: "*So I should…? Is that right?*" },
      ],
      parts: [
        { label: "How long", pattern: /\bfor\s+(?:four|4)\s+days\b|\bfour days ago\b|\b4 days ago\b/i, missing: "Say how long: *for four days*." },
        { label: "What it feels like", pattern: /\b(?:sharp|dull|burning|throbbing|ache|aching)\b/i, missing: "Say what it feels like: sharp, dull, burning, an ache." },
        { label: "A number from 1 to 10", pattern: /\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[1-9]|10)\s+out\s+of\s+ten\b|\babout\s+(?:a\s+)?(?:one|two|three|four|five|six|seven|eight|nine|ten|[1-9]|10)\b/i, missing: "Give a number: *about a five*." },
      ],
      checklist: ["I said what, where and since when.", "I described what it feels like.", "I gave a number from 1 to 10.", "I mentioned medicines or allergies.", "I checked what to do: *So I should…?*"],
      model: ["Good morning, doctor. I've had a pain in my lower back for four days.", "It's a dull ache most of the time, but it's sharp when I bend down.", "It's about a five out of ten, and it's worse when I sit at my desk for a long time.", "I'm taking tablets for blood pressure, and I'm not allergic to anything that I know of.", "So I should use the cream twice a day and come back next week if it isn't better. Is that right?"],
    },
    choose: [
      { name: "feel", question: "Which question is the doctor asking with *What does it feel like?*", right: ["whether the pain is sharp, dull, burning or throbbing", "Yes."], wrong: [["how you feel about the doctor", "No."], ["whether you feel like eating", "No."], ["where you live", "No."]] },
      { name: "check", question: "Best way to check the instructions?", right: ["So I take one tablet twice a day after food, for five days. Is that right?", "Yes: say it back."], wrong: [["nod and leave", "You may have misunderstood."], ["Okay, okay.", "Doesn't check anything."], ["ask a friend later", "Ask now."]] },
      { name: "options", question: "The doctor suggests a scan. Which question is reasonable to ask?", right: ["What is the scan for, and are there any risks?", "Yes: you can always ask."], wrong: [["Why are you wasting my time?", "Rude."], ["Can you do two scans?", "Not your decision to make like this."], ["nothing: never ask doctors questions", "You can always ask."]] },
    ],
    fixes: [
      { name: "since-three", question: "Correct it and type it: *I am having pain since three days.*", answers: ["I've had pain for three days.", "I have had pain for three days.", "I've had a pain for three days.", "I have had a pain for three days."], why: "*I've had… for three days*." },
      { name: "paining", question: "Correct it and type it: *My leg is paining.*", answers: ["My leg hurts.", "My leg is hurting.", "I have a pain in my leg."], why: "*hurts*." },
    ],
    teach: {
      prompt: "Teach it: how do you talk to a doctor clearly?",
      model: "Describe the problem precisely: when it started, where exactly, what it feels like, such as sharp, dull or burning, how bad it is from one to ten, and what makes it better or worse. Always mention allergies, medicines you take and past operations. Before you leave, say the instructions back, like So I take one tablet twice a day after food, is that right? Before a test or treatment, you can ask what it's for, about risks, other options and the cost. This is about the English, not medical advice.",
    },
    exam: {
      sort: { question: "Describes the pain, or your history?", columns: ["the pain", "your history"], rows: [["It's a burning feeling.", 0], ["I'm allergic to penicillin.", 1], ["It's worse after I eat.", 0], ["I had an operation in 2021.", 1]], why: "Both matter." },
      tap: { question: "Tap the mistake.", text: "Doctor, [my stomach is paining] since last night.", why: "*My stomach hurts* / *I've had a stomach ache since last night*." },
      fix: { question: "Type the two words: an unwanted effect of a medicine.", answers: ["side effect", "side-effect", "Side effect"], why: "*side effect*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "doctors-hospitals.p-feel",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*What does it feel like?* is asking whether the pain is:",
      "options": [
        {
          "text": "sharp, dull, burning or throbbing",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "on the left or right",
          "feedback": "That's *where*."
        },
        {
          "text": "new or old",
          "feedback": "That's *when*."
        },
        {
          "text": "expensive",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "doctors-hospitals.p-scale",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "The doctor asks *How bad is it, from 1 to 10?* Good answer?",
      "options": [
        {
          "text": "Very.",
          "feedback": "Give a number."
        },
        {
          "text": "Ten, always.",
          "feedback": "Be accurate."
        },
        {
          "text": "About a six.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I don't know anything.",
          "feedback": "Give your best guess."
        }
      ]
    },
    {
      "id": "doctors-hospitals.p-history",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which should you always tell a doctor, even if they don't ask?",
      "options": [
        {
          "text": "your favourite food",
          "feedback": "No."
        },
        {
          "text": "your salary",
          "feedback": "No."
        },
        {
          "text": "that you're allergic to a medicine",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your school marks",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "doctors-hospitals.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best way to check the instructions before you leave?",
      "options": [
        {
          "text": "nod and leave",
          "feedback": "You may have misunderstood."
        },
        {
          "text": "Okay, okay.",
          "feedback": "Doesn't check."
        },
        {
          "text": "So I take one tablet twice a day after food, for five days. Is that right?",
          "correct": true,
          "feedback": "Yes: say it back."
        },
        {
          "text": "ask a neighbour later",
          "feedback": "Ask now."
        }
      ]
    },
    {
      "id": "doctors-hospitals.p-ask",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Before agreeing to a test, which question is reasonable?",
      "options": [
        {
          "text": "Why are you wasting my time?",
          "feedback": "Rude."
        },
        {
          "text": "Can I do it myself?",
          "feedback": "No."
        },
        {
          "text": "What is this test for, and are there any risks?",
          "correct": true,
          "feedback": "Yes: you can always ask."
        },
        {
          "text": "nothing: never ask",
          "feedback": "You can always ask."
        }
      ]
    },
    {
      "id": "doctors-hospitals.p-discharge",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A discharge summary is:",
      "options": [
        {
          "text": "a bill for parking",
          "feedback": "No."
        },
        {
          "text": "the report a hospital gives you when you leave",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a visitor pass",
          "feedback": "No."
        },
        {
          "text": "a prescription for a cough",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "doctors-hospitals.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the mistake.",
      "text": "Doctor, [my leg is paining] since yesterday.",
      "explanation": "*My leg hurts* / *has hurt since yesterday*.",
      "form": "tap"
    },
    {
      "id": "doctors-hospitals.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap what the pain feels like.",
      "text": "It started on Monday, it's [a burning feeling], and it's worse after I eat.",
      "explanation": "Describing the pain.",
      "form": "tap"
    },
    {
      "id": "doctors-hospitals.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the history detail.",
      "text": "It hurts here, it's about a five, and [I'm allergic to penicillin].",
      "explanation": "Always mention allergies.",
      "form": "tap"
    },
    {
      "id": "doctors-hospitals.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong tense.",
      "text": "I [am having] this cough for two weeks.",
      "explanation": "*I've had this cough for two weeks.*",
      "form": "tap"
    },
    {
      "id": "doctors-hospitals.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the check-back.",
      "text": "Thank you, doctor. [So I use the drops three times a day for a week?]",
      "explanation": "Say it back.",
      "form": "tap"
    },
    {
      "id": "doctors-hospitals.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the question about options.",
      "text": "What's the scan for? [Are there any other options?]",
      "explanation": "You can always ask.",
      "form": "tap"
    },
    {
      "id": "doctors-hospitals.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Describes the pain, or your history?",
      "columns": [
        "the pain",
        "your history"
      ],
      "rows": [
        {
          "label": "It's a sharp pain.",
          "answer": [
            0
          ]
        },
        {
          "label": "I take tablets for diabetes.",
          "answer": [
            1
          ]
        },
        {
          "label": "It comes and goes.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Both matter.",
      "form": "table"
    },
    {
      "id": "doctors-hospitals.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which question does it answer?",
      "columns": [
        "when",
        "where",
        "how bad"
      ],
      "rows": [
        {
          "label": "three days ago",
          "answer": [
            0
          ]
        },
        {
          "label": "just below my ribs",
          "answer": [
            1
          ]
        },
        {
          "label": "about a seven",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Prepare the answers.",
      "form": "table"
    },
    {
      "id": "doctors-hospitals.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Natural English or a translation?",
      "columns": [
        "natural",
        "translation"
      ],
      "rows": [
        {
          "label": "My stomach hurts.",
          "answer": [
            0
          ]
        },
        {
          "label": "My stomach is paining.",
          "answer": [
            1
          ]
        },
        {
          "label": "I've had a fever for two days.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am having fever since two days.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Natural phrases.",
      "form": "table"
    },
    {
      "id": "doctors-hospitals.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the two words for an unwanted effect of a medicine.",
      "fields": [
        {
          "answers": [
            "side effect",
            "side-effect"
          ],
          "format": "text"
        }
      ],
      "explanation": "*side effect*.",
      "form": "fix"
    },
    {
      "id": "doctors-hospitals.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm allergic to penicillin."
      ],
      "explanation": "Your history.",
      "form": "fix"
    },
    {
      "id": "doctors-hospitals.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am having pain since three days.*",
      "fields": [
        {
          "answers": [
            "I've had pain for three days.",
            "I have had pain for three days.",
            "I've had a pain for three days.",
            "I have had a pain for three days."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I've had… for three days*.",
      "form": "fix"
    },
    {
      "id": "doctors-hospitals.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *My leg is paining.*",
      "fields": [
        {
          "answers": [
            "My leg hurts.",
            "My leg is hurting.",
            "I have a pain in my leg."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*hurts*.",
      "form": "fix"
    },
    {
      "id": "doctors-hospitals.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Could you write that down for me, please?"
      ],
      "explanation": "Checking the instructions.",
      "form": "fix"
    },
    {
      "id": "doctors-hospitals.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *I am allergic from penicillin.*",
      "fields": [
        {
          "answers": [
            "I am allergic to penicillin.",
            "I'm allergic to penicillin."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*allergic to*.",
      "form": "fix"
    },
    {
      "id": "doctors-hospitals.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give four questions a doctor may ask about a pain. [2]",
      "modelAnswer": "When did it start, and where exactly?\nWhat does it feel like, and how bad is it from 1 to 10?",
      "form": "short"
    },
    {
      "id": "doctors-hospitals.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why should you say the instructions back to the doctor? [2]",
      "modelAnswer": "To check you've understood.\nFor example: So I take one tablet twice a day after food. Is that right?",
      "form": "short"
    },
    {
      "id": "doctors-hospitals.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three questions you can ask before agreeing to a test or treatment. [3]",
      "modelAnswer": "What is the test or treatment for?\nAre there any risks or side effects?\nAre there any other options, and how much will it cost?",
      "form": "short"
    },
  ],
  // practice-bank:end
};
