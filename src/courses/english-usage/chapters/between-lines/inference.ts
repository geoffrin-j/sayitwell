import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 11 (Reading for real life), gap check 4. Reading between the lines: inference and tone.

export const inference: Topic = {
  id: "inference",
  ...usageLesson("inference", {
    title: "Reading between the lines: what the writer means",
    summary: "Understanding what a text suggests but doesn't say: making inferences from clues (She checked her watch for the third time → she's worried about the time), separating what the text says from what you guess, the writer's tone and attitude (pleased, worried, annoyed, sarcastic, neutral) from word choices (finally, of course, just, so-called), polite messages that mean more than they say (We will keep your CV on file = probably no job now), and not reading in more than the clues support.",
    workshop: "Read a short email and a story, then decide what each clue tells you and what it doesn't.",
    notes: [
      {
        heading: "Inference: using clues",
        text: "Writers often **show** rather than **tell**:\n- *Ravi checked his watch for the third time and tapped his foot.* → He's **impatient or worried** about the time.\n- *The fridge was empty, and the dishes from last night were still in the sink.* → Someone has been **busy or away**.\nAn inference is a **careful guess based on clues**, not a wild guess.",
      },
      {
        heading: "Says or suggests?",
        text: "Ask two questions:\n1. **What does the text actually say?** (a fact you can point to)\n2. **What does it suggest?** (what the clues point to)\nIf you can't point to a clue, it's not an inference; it's your imagination.",
      },
      {
        heading: "Tone and attitude",
        text: "Small words show how the writer feels:\n- **finally** (*The road has finally been repaired*) → they're annoyed it took so long\n- **so-called** (*the so-called expert*) → they doubt it\n- **just / only** (*It's just a small mistake*) → they think it doesn't matter much\n- **of course** → they think it's obvious\n- **sadly / luckily** → their feeling about it",
      },
      {
        heading: "Polite messages that mean more",
        text: "- *We will keep your CV on file.* → probably **no job for now**\n- *I'll try my best to come.* → maybe **not**\n- *It's an interesting idea.* (at work, nothing more) → they may **not like** it\n- *Let's discuss it later.* → maybe **not now, or not at all**\nRead the whole message and the situation before you decide.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Reading in more than the clues show\n- Missing small tone words (*finally, so-called, just*)\n- Taking every polite phrase at face value\n- Treating your guess as a fact: say **It seems… / This suggests…**",
      },
    ],
    sheet: {
      definitions: [
        { term: "inference", meaning: "A careful guess based on clues in the text." },
        { term: "tone", meaning: "How the writer feels, shown by word choices." },
        { term: "so-called", meaning: "Shows the writer doubts the name or claim." },
      ],
      points: ["Ask: what does it say, and what does it suggest?", "Small words show tone: finally, so-called, just.", "Polite messages can mean more than they say."],
      mistakes: ["reading in too much", "missing tone words", "guesses as facts"],
      tip: "Point to the clue for every inference.",
    },
    read: {
      label: "An email",
      title: "Re: Your application for the trainee position",
      intro: "Read this email. What does it say, and what does it suggest?",
      text: "Dear Ms Nair,\n\nThank you for your interest in the trainee position at Riverside Hotels, and for taking the time to attend the interview last Thursday.\n\nWe were impressed by your enthusiasm and your experience at the front desk. However, we received a very large number of applications, and on this occasion we have decided to offer the position to a candidate with more experience in hotel accounts.\n\nWe will keep your CV on file and may contact you if a suitable position becomes available in the future.\n\nWe wish you every success in your search.\n\nKind regards,\nHuman Resources Team",
    },
    choose: [
      { name: "result", question: "Did Ms Nair get the job?", right: ["No: it went to someone with more experience in hotel accounts.", "Yes: the text says so, politely."], wrong: [["Yes, she starts soon.", "Read *offer the position to a candidate*."], ["They haven't decided yet.", "They have decided."], ["She must call them.", "Not in the email."]] },
      { name: "file", question: "*We will keep your CV on file* most likely means:", right: ["There's no job for her now, but there might be one day.", "Yes: a polite inference."], wrong: [["She will get the next job for sure.", "*may* contact: not sure."], ["They lost her CV.", "No."], ["She should send her CV again.", "No."]] },
      { name: "infer", question: "What can you infer about why she wasn't chosen?", right: ["She probably has less experience in hotel accounts.", "Yes: the clue is *a candidate with more experience in hotel accounts*."], wrong: [["She was rude in the interview.", "No clue for that."], ["She was late.", "No clue."], ["They didn't like her CV design.", "No clue."]] },
    ],
    fixes: [
      { name: "careful", question: "Make it a careful inference and type it: *He is definitely angry.* (start *He seems*)", answers: ["He seems angry.", "He seems to be angry."], why: "An inference, not a fact." },
    ],
    teach: {
      prompt: "Teach it: how do you read between the lines?",
      model: "An inference is a careful guess based on clues: if someone checks their watch three times, they're probably worried about the time. Always ask what the text actually says and what it suggests, and point to the clue for every inference. Notice small tone words like finally, so-called and just, which show how the writer feels. Polite messages often mean more: We will keep your CV on file usually means no job for now. Say It seems or This suggests, not It's a fact.",
    },
    exam: {
      sort: { question: "Said, or suggested?", columns: ["said in the text", "suggested by clues"], rows: [["*The road has finally been repaired.* → It has been repaired.", 0], ["*The road has finally been repaired.* → The writer is annoyed it took so long.", 1], ["*She checked her watch again.* → She checked her watch.", 0], ["*She checked her watch again.* → She's worried about the time.", 1]], why: "Facts vs inferences." },
      tap: { question: "Tap the word that shows the writer doubts the expert.", text: "The [so-called] expert said the bridge was safe.", why: "*so-called*." },
      fix: { question: "Type the word for a careful guess based on clues.", answers: ["inference"], why: "*inference*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "inference.p-what",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "An inference is:",
      "options": [
        {
          "text": "a careful guess based on clues",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "a summary",
          "feedback": "No."
        },
        {
          "text": "a wild guess",
          "feedback": "Needs clues."
        },
        {
          "text": "a fact the text says",
          "feedback": "That's a statement."
        }
      ]
    },
    {
      "id": "inference.p-watch",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*She checked her watch for the third time.* What can you infer?",
      "options": [
        {
          "text": "She's bored of her watch.",
          "feedback": "No."
        },
        {
          "text": "She's worried about the time.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She bought a new watch.",
          "feedback": "No."
        },
        {
          "text": "Her watch is broken.",
          "feedback": "No clue."
        }
      ]
    },
    {
      "id": "inference.p-finally",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*The road has finally been repaired.* The writer probably feels:",
      "options": [
        {
          "text": "nothing",
          "feedback": "*finally* shows a feeling."
        },
        {
          "text": "sad it was repaired",
          "feedback": "No."
        },
        {
          "text": "surprised it was ever broken",
          "feedback": "No."
        },
        {
          "text": "annoyed it took so long",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "inference.p-socalled",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*The so-called expert* shows the writer:",
      "options": [
        {
          "text": "doubts the person is really an expert",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "admires the expert",
          "feedback": "Opposite."
        },
        {
          "text": "is the expert",
          "feedback": "No."
        },
        {
          "text": "doesn't know the name",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "inference.p-file",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*We will keep your CV on file* usually means:",
      "options": [
        {
          "text": "no job for now",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "send it again",
          "feedback": "No."
        },
        {
          "text": "they lost it",
          "feedback": "No."
        },
        {
          "text": "you've got the job",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "inference.p-careful",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is a careful way to state an inference?",
      "options": [
        {
          "text": "Everyone knows he was worried.",
          "feedback": "Over-claim."
        },
        {
          "text": "He worried, fact.",
          "feedback": "No."
        },
        {
          "text": "He was definitely worried.",
          "feedback": "Too sure."
        },
        {
          "text": "It seems that he was worried.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "inference.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the clue that suggests someone is impatient.",
      "text": "Ravi [tapped his foot and checked his watch again].",
      "explanation": "Clues.",
      "form": "tap"
    },
    {
      "id": "inference.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the tone word.",
      "text": "The bus was [finally] on time today.",
      "explanation": "*finally*: annoyed it's rare.",
      "form": "tap"
    },
    {
      "id": "inference.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word that shows doubt.",
      "text": "The [so-called] free offer cost me ₹500.",
      "explanation": "*so-called*.",
      "form": "tap"
    },
    {
      "id": "inference.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the polite phrase that probably means no.",
      "text": "Thank you for applying. [We will keep your CV on file.]",
      "explanation": "No job for now.",
      "form": "tap"
    },
    {
      "id": "inference.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that makes the problem seem small.",
      "text": "It's [just] a small delay, nothing to worry about.",
      "explanation": "*just*.",
      "form": "tap"
    },
    {
      "id": "inference.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the careful phrase.",
      "text": "[This suggests] that the shop is in trouble.",
      "explanation": "Careful inference.",
      "form": "tap"
    },
    {
      "id": "inference.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Said in the text, or inferred?",
      "columns": [
        "said",
        "inferred"
      ],
      "rows": [
        {
          "label": "*The shop is closed.* → The shop is closed.",
          "answer": [
            0
          ]
        },
        {
          "label": "*The shutters were down and dust covered the sign.* → The shop has been closed for a while.",
          "answer": [
            1
          ]
        },
        {
          "label": "*She smiled.* → She smiled.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Says vs suggests.",
      "form": "table"
    },
    {
      "id": "inference.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "What does the word show?",
      "columns": [
        "annoyed it took long",
        "doubt",
        "it doesn't matter much"
      ],
      "rows": [
        {
          "label": "finally",
          "answer": [
            0
          ]
        },
        {
          "label": "so-called",
          "answer": [
            1
          ]
        },
        {
          "label": "just",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Tone words.",
      "form": "table"
    },
    {
      "id": "inference.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good inference or reading in too much? *He didn't reply to my message all day.*",
      "columns": [
        "good inference",
        "too much"
      ],
      "rows": [
        {
          "label": "He may have been busy.",
          "answer": [
            0
          ]
        },
        {
          "label": "He hates me.",
          "answer": [
            1
          ]
        },
        {
          "label": "He probably didn't see it.",
          "answer": [
            0
          ]
        },
        {
          "label": "He's leaving the country.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Stick to the clues.",
      "form": "table"
    },
    {
      "id": "inference.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a careful guess based on clues.",
      "fields": [
        {
          "answers": [
            "inference"
          ],
          "format": "text"
        }
      ],
      "explanation": "*inference*.",
      "form": "fix"
    },
    {
      "id": "inference.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It seems that he was worried."
      ],
      "explanation": "A careful inference.",
      "form": "fix"
    },
    {
      "id": "inference.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a careful inference and type it: *He is definitely angry.* (start *He seems*)",
      "fields": [
        {
          "answers": [
            "He seems angry.",
            "He seems to be angry."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Careful.",
      "form": "fix"
    },
    {
      "id": "inference.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it careful and type it: *She was sad.* (start *It seems that*)",
      "fields": [
        {
          "answers": [
            "It seems that she was sad.",
            "It seems that she was upset."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Careful.",
      "form": "fix"
    },
    {
      "id": "inference.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "This suggests that the writer is annoyed."
      ],
      "explanation": "Tone.",
      "form": "fix"
    },
    {
      "id": "inference.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it careful and type it: *The shop is losing money.* (start *This suggests that*)",
      "fields": [
        {
          "answers": [
            "This suggests that the shop is losing money."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Careful.",
      "form": "fix"
    },
    {
      "id": "inference.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What is the difference between what a text says and what it suggests? [2]",
      "modelAnswer": "What it says is a fact you can point to.\nWhat it suggests is what the clues point to.",
      "form": "short"
    },
    {
      "id": "inference.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What do finally and so-called show about the writer? [2]",
      "modelAnswer": "Finally shows they're annoyed it took so long.\nSo-called shows they doubt the name or claim.",
      "form": "short"
    },
    {
      "id": "inference.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give two polite phrases that may mean more than they say, and their likely meaning. [3]",
      "modelAnswer": "We will keep your CV on file: no job for now.\nIt's an interesting idea: they may not like it.\nRead the whole message before you decide.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
