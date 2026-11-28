import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Giving opinions beyond "I think", showing how sure you are, softening.

export const opinionWords: Topic = {
  id: "opinion-words",
  ...usageLesson("opinion-words", {
    title: "Opinions and how sure you are: better than “I think”",
    summary: "Ways to give an opinion beyond I think (in my view, I'd say, it seems to me, personally, I feel that), a ladder of how sure you are (I doubt, I'm not sure, I suspect, I think, I'm fairly sure, I'm certain), softening a suggestion (perhaps we could, it might be better to, I wonder if), reacting (fair point, I see what you mean, but), and slips like according to me, I am agree, in my opinion I think and I think so that.",
    notes: [
      {
        heading: "More than “I think”",
        text: "*I think* is fine, but starting every sentence with it sounds unsure and repetitive. Mix in:\n- **In my view**, … / **In my opinion**, … (more formal, good in meetings and writing)\n- **I'd say** … (relaxed, confident)\n- **It seems to me that** … (careful, thoughtful)\n- **Personally**, … (this is just me)\n- **I feel that** … (softer)\n- **As far as I can tell**, … (based on what I know)\nFor agreeing and disagreeing in meetings, see Unit 19.",
      },
      {
        heading: "How sure are you?",
        text: "Choose a step that matches what you know. Saying **I'm certain** about a guess can sound rude; saying **I suspect** about a fact sounds weak.",
        ladders: [{ name: "How sure you are", key: "less → more sure", steps: ["I doubt it", "I'm not sure", "I suspect", "I think", "I'm fairly sure", "I'm certain"] }],
      },
      {
        heading: "Softening a suggestion",
        text: "At work, a soft suggestion is easier to accept:\n- *Change the colour.* → **Perhaps we could change the colour?**\n- *This plan is wrong.* → **It might be better to start in March.**\n- *Send it today.* → **I wonder if we could send it today.**\nReacting to someone else's view:\n- **Fair point.** / **That's true.**\n- **I see what you mean, but** …\n- **I'm not sure I agree.**",
      },
      {
        heading: "Say it once",
        tone: "tip",
        text: "One opinion phrase per sentence is enough:\n- *In my opinion, I think the price is high* → **In my opinion, the price is high.** / **I think the price is high.**\n**According to** is for other people and sources (*According to the report…*), not for yourself (see Unit 13).",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *In my view, we should wait a week.* Natural.\n- *I'd say it's about two kilometres.* Natural.\n- *I'm certain it will rain next Tuesday.* Too sure for a guess: **I suspect** / **I think**.\n- *Personally, I feel, in my opinion, it's good.* Odd: one phrase is enough.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *According to me, the plan is good* → **In my opinion, the plan is good.**\n- *I am agree with you* → **I agree with you.**\n- *In my opinion, I think it's late* → **In my opinion, it's late.**\n- *I think so that he's right* → **I think (that) he's right.** (*I think so* is a short answer on its own: *Is he right? I think so.*)",
      },
    ],
    sheet: {
      definitions: [
        { term: "In my view / In my opinion", meaning: "Formal: meetings and writing." },
        { term: "I'd say", meaning: "Relaxed, confident opinion." },
        { term: "I suspect", meaning: "Probably true, but not sure." },
        { term: "Perhaps we could…", meaning: "A soft suggestion." },
      ],
      points: ["Mix opinion phrases; one per sentence.", "Match how sure you sound to what you know.", "Soften suggestions at work."],
      mistakes: ["according to me", "I am agree", "in my opinion, I think", "I think so that"],
      tip: "Guess → I suspect / I think. Fact you checked → I'm certain.",
    },
    choose: [
      { name: "according", question: "Most natural way to give your own opinion in a meeting?", right: ["In my opinion, we need more time.", "Yes."], wrong: [["According to me, we need more time.", "*According to* is for other people and sources."], ["As per me, we need more time.", "Not standard."], ["In my opinion, I think we need more time.", "Two opinion phrases: one is enough."]] },
      { name: "agree", question: "Which is correct?", right: ["I agree with you.", "Yes: *agree* is a verb."], wrong: [["I am agree with you.", "No *am*."], ["I am agreed with you.", "No *am*."], ["I agreeing with you.", "Needs *agree*."]] },
      { name: "sure", question: "You haven't checked, but the shop probably closes at 9. Best?", right: ["I think the shop closes at 9, but I'm not certain.", "Yes: honest about how sure you are."], wrong: [["I'm certain the shop closes at 9.", "Too sure for a guess."], ["I doubt the shop closes at 9.", "That means you think it doesn't."], ["According to me, the shop closes at 9.", "Not natural."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Keep your voice calm and confident.",
      lines: ["In my view, we should wait a week.", "I'd say it's about two kilometres.", "Perhaps we could change the date?", "I see what you mean, but I'm not sure I agree.", "I'm fairly sure the meeting is at ten."],
    },
    message: {
      prompt: "A message in a project group. Tap every sentence with a **mistake** in how the opinion is given. There are 4.",
      segments: [
        ok("Thanks for the draft, Kiran.", "Correct.", true),
        err(1, "According to me, the second slide is too long.", "**In my opinion, the second slide is too long.**"),
        ok("I'd say we can cut it to three points.", "Correct."),
        err(2, "In my opinion, I think the colours are fine.", "One phrase: **I think the colours are fine.**"),
        err(3, "I am agree with Sana about the title.", "**I agree with Sana about the title.**"),
        err(4, "I think so that we can finish by Thursday.", "**I think (that) we can finish by Thursday.**"),
        ok("Perhaps we could meet tomorrow to check?", "Correct: a soft suggestion.", true),
      ],
      ideas: ["According to me → In my opinion", "In my opinion, I think → one phrase", "I am agree → I agree", "I think so that → I think (that)"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *According to me, the price is too high.*", answers: ["In my opinion, the price is too high.", "In my view, the price is too high.", "I think the price is too high.", "Personally, I think the price is too high.", "I'd say the price is too high."], why: "*In my opinion* / *In my view*." },
      { name: "fix2", question: "Correct the sentence and type it: *I am agree with the plan.*", answers: ["I agree with the plan."], why: "No *am*." },
    ],
    teach: {
      prompt: "Teach it: how do you give an opinion well in English?",
      model: "Mix phrases instead of starting every sentence with I think: in my view, in my opinion, I'd say, it seems to me, personally. Use only one per sentence. Match how sure you sound to what you know, on a ladder from I doubt it, through I suspect and I think, to I'm fairly sure and I'm certain. At work, soften suggestions: perhaps we could, it might be better to. According to is for other people's views, not yours, so say in my opinion. And it's I agree, not I am agree.",
    },
    exam: {
      sort: { question: "Less sure or more sure?", columns: ["less sure", "more sure"], rows: [["I suspect", 0], ["I'm certain", 1], ["I'm not sure", 0], ["I'm fairly sure", 1]], why: "Up the ladder: not sure, suspect, think, fairly sure, certain." },
      tap: { question: "Tap the extra word.", text: "I [am] agree that we need a break.", why: "*I agree*." },
      fix: { question: "Make it a soft suggestion and type it: *Change the deadline.*", answers: ["Perhaps we could change the deadline?", "Perhaps we could change the deadline.", "Could we change the deadline?", "It might be better to change the deadline.", "I wonder if we could change the deadline.", "Maybe we could change the deadline?"], why: "*Perhaps we could…?*" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "opinion-words.p-agree",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I agree with Asha.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "I am agreeing with Asha.",
          "feedback": "Not used like this."
        },
        {
          "text": "I agreed to Asha.",
          "feedback": "*agree with* a person."
        },
        {
          "text": "I am agree with Asha.",
          "feedback": "No *am*."
        }
      ]
    },
    {
      "id": "opinion-words.p-view",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Most natural for your opinion in a formal meeting?",
      "options": [
        {
          "text": "In my view, we should wait.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "According to me, we should wait.",
          "feedback": "*According to* is for others."
        },
        {
          "text": "As per me, we should wait.",
          "feedback": "Not standard."
        },
        {
          "text": "To my opinion, we should wait.",
          "feedback": "*In my opinion*."
        }
      ]
    },
    {
      "id": "opinion-words.p-soft",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Softest way to suggest a change to a colleague's slide?",
      "options": [
        {
          "text": "Make the font bigger.",
          "feedback": "An order."
        },
        {
          "text": "Perhaps we could make the font bigger?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "The font is wrong.",
          "feedback": "Blunt."
        },
        {
          "text": "You must make the font bigger.",
          "feedback": "Too strong."
        }
      ]
    },
    {
      "id": "opinion-words.p-doubt",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*I doubt he'll come* means:",
      "options": [
        {
          "text": "You're certain he'll come.",
          "feedback": "No."
        },
        {
          "text": "You have a question about him.",
          "feedback": "That's Indian English *doubt*."
        },
        {
          "text": "You think he probably won't come.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "You think he will come.",
          "feedback": "Opposite."
        }
      ]
    },
    {
      "id": "opinion-words.p-once",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which says the opinion once?",
      "options": [
        {
          "text": "In my opinion, I think the hall is too small.",
          "feedback": "Two phrases."
        },
        {
          "text": "I think, in my opinion, the hall is too small.",
          "feedback": "Two phrases."
        },
        {
          "text": "In my opinion, the hall is too small.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Personally, in my view, the hall is too small.",
          "feedback": "Two phrases."
        }
      ]
    },
    {
      "id": "opinion-words.p-sure",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "You checked the timetable: the bus leaves at 7:10. Best?",
      "options": [
        {
          "text": "I doubt the bus leaves at 7:10.",
          "feedback": "That means you think it doesn't."
        },
        {
          "text": "I suspect the bus leaves at 7:10.",
          "feedback": "Too weak for a fact you checked."
        },
        {
          "text": "I'm certain the bus leaves at 7:10.",
          "correct": true,
          "feedback": "Yes: you checked."
        },
        {
          "text": "According to me, the bus leaves at 7:10.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "opinion-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "I [am] agree with your idea.",
      "explanation": "*I agree*.",
      "form": "tap"
    },
    {
      "id": "opinion-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the words to change.",
      "text": "[According to me], the film was too long.",
      "explanation": "*In my opinion*.",
      "form": "tap"
    },
    {
      "id": "opinion-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra phrase.",
      "text": "In my opinion, [I think] we need a bigger room.",
      "explanation": "One opinion phrase is enough.",
      "form": "tap"
    },
    {
      "id": "opinion-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "I think [so] that she will win.",
      "explanation": "*I think (that) she will win*.",
      "form": "tap"
    },
    {
      "id": "opinion-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that is too sure for a guess.",
      "text": "I haven't checked, but I'm [certain] it's on Friday.",
      "explanation": "*I think* / *I suspect*.",
      "form": "tap"
    },
    {
      "id": "opinion-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that is too weak for a fact you checked.",
      "text": "I've just looked at the ticket and I [suspect] we're in coach B4.",
      "explanation": "*I'm sure* / *We're in B4*.",
      "form": "tap"
    },
    {
      "id": "opinion-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Natural or not?",
      "columns": [
        "natural",
        "not natural"
      ],
      "rows": [
        {
          "label": "In my view…",
          "answer": [
            0
          ]
        },
        {
          "label": "According to me…",
          "answer": [
            1
          ]
        },
        {
          "label": "I'd say…",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "According to is for others.",
      "form": "table"
    },
    {
      "id": "opinion-words.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Less sure or more sure?",
      "columns": [
        "less sure",
        "more sure"
      ],
      "rows": [
        {
          "label": "I doubt it.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm fairly sure.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm not sure.",
          "answer": [
            0
          ]
        },
        {
          "label": "I'm certain.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "The certainty ladder.",
      "form": "table"
    },
    {
      "id": "opinion-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Soft or blunt?",
      "columns": [
        "soft",
        "blunt"
      ],
      "rows": [
        {
          "label": "Perhaps we could start later?",
          "answer": [
            0
          ]
        },
        {
          "label": "Start later.",
          "answer": [
            1
          ]
        },
        {
          "label": "It might be better to wait.",
          "answer": [
            0
          ]
        },
        {
          "label": "Your plan is wrong.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Soft suggestions are easier to accept.",
      "form": "table"
    },
    {
      "id": "opinion-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I am agree.*",
      "fields": [
        {
          "answers": [
            "I agree."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *am*.",
      "form": "fix"
    },
    {
      "id": "opinion-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *According to me, it's too expensive.*",
      "fields": [
        {
          "answers": [
            "In my opinion, it's too expensive.",
            "In my view, it's too expensive.",
            "I think it's too expensive.",
            "I'd say it's too expensive.",
            "Personally, I think it's too expensive."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*In my opinion*.",
      "form": "fix"
    },
    {
      "id": "opinion-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Say the opinion once and type it: *In my opinion, I think the test was easy.*",
      "fields": [
        {
          "answers": [
            "In my opinion, the test was easy.",
            "I think the test was easy.",
            "In my view, the test was easy."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "One phrase.",
      "form": "fix"
    },
    {
      "id": "opinion-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I think so that he is right.*",
      "fields": [
        {
          "answers": [
            "I think that he is right.",
            "I think he is right.",
            "I think he's right.",
            "I think that he's right."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *so*.",
      "form": "fix"
    },
    {
      "id": "opinion-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a soft suggestion and type it: *Move the meeting to Friday.*",
      "fields": [
        {
          "answers": [
            "Perhaps we could move the meeting to Friday?",
            "Perhaps we could move the meeting to Friday.",
            "Could we move the meeting to Friday?",
            "It might be better to move the meeting to Friday.",
            "I wonder if we could move the meeting to Friday.",
            "Maybe we could move the meeting to Friday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Perhaps we could…?*",
      "form": "fix"
    },
    {
      "id": "opinion-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it less certain and type it: *The shop is definitely closed on Sundays.* (you're guessing)",
      "fields": [
        {
          "answers": [
            "I think the shop is closed on Sundays.",
            "I suspect the shop is closed on Sundays.",
            "I think the shop's closed on Sundays.",
            "I'm not sure, but I think the shop is closed on Sundays.",
            "The shop might be closed on Sundays."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Match how sure you sound to what you know.",
      "form": "fix"
    },
    {
      "id": "opinion-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two ways to give an opinion other than *I think*. [2]",
      "modelAnswer": "In my view, … or In my opinion, …\nI'd say … (or It seems to me that …, Personally, …).",
      "form": "short"
    },
    {
      "id": "opinion-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *According to me* not used for your own opinion? What should you say? [2]",
      "modelAnswer": "According to is used for other people and sources, like According to the report.\nFor yourself, say In my opinion or In my view.",
      "form": "short"
    },
    {
      "id": "opinion-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Why should you match how sure you sound to what you know? Give a weak and a strong example. [3]",
      "modelAnswer": "Sounding certain about a guess can mislead people or sound rude.\nFor a guess: I suspect the shop closes at nine.\nFor a fact you checked: I'm certain the train leaves at 7:10.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
