import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// General English, notes then a workshop (docs/english.md). Present simple / present continuous; state verbs.

export const presentSimpleContinuous: Topic = {
  id: "present-simple-continuous",
  ...usageLesson("present-simple-continuous", {
    title: "Present simple or continuous?",
    summary: "Choosing the present simple (habits, routines, facts: I walk to school) or the present continuous (happening now or around now, temporary: I'm walking), and the state verbs like know, like, want and believe that are not normally used in the continuous.",
    notes: [
      {
        heading: "Present simple: habits and facts",
        text: "- **Habits and routines**: I **walk** to school every day. ✓\n- **Facts**: Water **boils** at 100°C. The sun **rises** in the east. ✓\n- **Timetables**: The train **leaves** at 7. ✓\nSignal words: *every day, usually, often, always, never, on Mondays*.",
      },
      {
        heading: "Present continuous: now and temporary",
        text: "*am / is / are* + **-ing**:\n- **Happening now**: Look! It**'s raining**. ✓\n- **Around now, temporary**: I**'m reading** a great book this week. She**'s staying** with her aunt this month. ✓\n- **Changing situations**: Prices **are rising**. ✓\nSignal words: *now, right now, at the moment, look!, listen!, this week, these days*.",
      },
      {
        heading: "State verbs: no -ing",
        text: "Verbs for states, not actions, aren't normally used in the continuous:\n**know, understand, believe, like, love, hate, want, need, prefer, belong, own, seem, mean**, and **have** when it means *own*.\n- I **know** her. ✓ (✗ *I am knowing her*)\n- I **have** two brothers. ✓ (✗ *I am having two brothers*)\nBut *have* as an action can be continuous: I**'m having** lunch. ✓",
      },
      {
        heading: "Usually or now?",
        tone: "example",
        text: "*I usually ___ (take) the bus, but today I ___ (walk).* → habit / now → **take**, **'m walking**.\n*She ___ (want) a new phone.* → state verb → **wants** (never *is wanting*).",
      },
      { heading: "Common mistakes", tone: "mistake", text: "- *I am knowing the answer* → **I know**\n- *Look! It rains.* → **It's raining**\n- *Every day I am going to the gym* → **I go**\n- *She is liking pizza* → **She likes**\n- *I am having a car* → **I have**" },
    ],
    sheet: {
      definitions: [
        { term: "Present simple", meaning: "Habits, routines, facts, timetables: I walk, it boils." },
        { term: "Present continuous", meaning: "Now, around now, temporary, changing: it's raining, I'm reading." },
        { term: "State verbs", meaning: "know, like, want, need, believe, belong, have (own): no -ing." },
      ],
      points: ["Signal words help: every day → simple; now, look! → continuous."],
      mistakes: ["I am knowing", "Look! It rains.", "Every day I am going", "I am having a car"],
      tip: "A state, not an action? No -ing.",
    },
    choose: [
      { name: "now", question: "Shh! The baby ___.", right: ["is sleeping", "Yes. Happening now."], wrong: [["sleeps", "Habit, not now."], ["sleep", "Wrong form."], ["is sleep", "Needs *-ing*."]] },
      { name: "state", question: "I ___ what you mean.", right: ["understand", "Yes. A state verb."], wrong: [["am understanding", "State verbs aren't normally continuous."], ["understanding", "Not a complete verb."], ["am understand", "Wrong form."]] },
    ],
    message: {
      prompt: "Here's a message. Tap every sentence with a **present simple / continuous** mistake. There are 4.",
      segments: [
        ok("I'm writing this on the train.", "Correct: happening now.", true),
        err(1, "I am going to college by train every day.", "Mistake: a habit: **I go** to college by train every day."),
        err(2, "Right now it rains heavily outside the window.", "Mistake: happening now: **it's raining**."),
        err(3, "I am knowing most of the other passengers by sight.", "Mistake: state verb: **I know**.", true),
        ok("This week I'm studying for my exams.", "Correct: temporary, around now."),
        err(4, "My friend is wanting to meet you at the weekend.", "Mistake: state verb: **wants**."),
      ],
      ideas: ["am going… every day → go", "it rains (now) → it's raining", "am knowing → know", "is wanting → wants"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *Listen! Somebody sings next door.*", answers: ["Listen! Somebody is singing next door.", "Listen! Somebody's singing next door."], why: "Happening now: *is singing*." },
      { name: "fix2", question: "Correct the sentence and type it: *This bag is belonging to my sister.*", answers: ["This bag belongs to my sister."], why: "State verb: *belongs*." },
    ],
    teach: {
      prompt: "Teach it: how do you choose between the present simple and the present continuous?",
      model: "Use the present simple for habits, routines, facts and timetables, as in 'I walk to school every day' or 'water boils at 100 degrees'. Use the present continuous, am, is or are plus -ing, for things happening now or around now, temporary situations and changes, as in 'it's raining'. State verbs like know, like, want, need and have meaning own are not normally used with -ing.",
    },
    exam: {
      sort: { question: "Which form fits?", columns: ["Present simple", "Present continuous"], rows: [["She ___ (drink) coffee every morning.", 0], ["Look, he ___ (wave) at us!", 1], ["I ___ (believe) you.", 0], ["We ___ (stay) with friends this week.", 1]], why: "Habit and state: simple. Now and temporary: continuous." },
      tap: { question: "Tap the wrong words.", text: "I [am preferring] tea to coffee.", why: "State verb: *prefer*." },
      fix: { question: "Correct the sentence and type it: *Look! The bus comes.*", answers: ["Look! The bus is coming."], why: "Happening now: *is coming*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "present-simple-continuous.p-habit",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "I ___ to school every day.",
      "options": [
        {
          "text": "walking",
          "feedback": "Not a full verb."
        },
        {
          "text": "walk",
          "correct": true,
          "feedback": "Yes. A habit."
        },
        {
          "text": "walks",
          "feedback": "*I walk*."
        },
        {
          "text": "am walking",
          "feedback": "Not now: a habit."
        }
      ]
    },
    {
      "id": "present-simple-continuous.p-now",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Be quiet! I ___ to concentrate.",
      "options": [
        {
          "text": "am trying",
          "correct": true,
          "feedback": "Yes. Happening now."
        },
        {
          "text": "tries",
          "feedback": "Wrong form."
        },
        {
          "text": "try",
          "feedback": "Now: continuous."
        },
        {
          "text": "trying",
          "feedback": "Needs *am*."
        }
      ]
    },
    {
      "id": "present-simple-continuous.p-fact",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "The Earth ___ around the sun.",
      "options": [
        {
          "text": "goes",
          "correct": true,
          "feedback": "Yes. A fact."
        },
        {
          "text": "is going",
          "feedback": "Facts: simple."
        },
        {
          "text": "going",
          "feedback": "Wrong."
        },
        {
          "text": "go",
          "feedback": "*The Earth goes*."
        }
      ]
    },
    {
      "id": "present-simple-continuous.p-state",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "She ___ a new bike.",
      "options": [
        {
          "text": "wants",
          "correct": true,
          "feedback": "Yes. A state verb."
        },
        {
          "text": "is wanting",
          "feedback": "State verbs: no -ing."
        },
        {
          "text": "wanting",
          "feedback": "Wrong."
        },
        {
          "text": "want",
          "feedback": "*She wants*."
        }
      ]
    },
    {
      "id": "present-simple-continuous.p-temporary",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "This month I ___ with my aunt while my parents are away.",
      "options": [
        {
          "text": "am staying",
          "correct": true,
          "feedback": "Yes. Temporary."
        },
        {
          "text": "stays",
          "feedback": "Wrong form."
        },
        {
          "text": "staying",
          "feedback": "Needs *am*."
        },
        {
          "text": "stay",
          "feedback": "Temporary: continuous."
        }
      ]
    },
    {
      "id": "present-simple-continuous.p-have",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "We have dinner now, so I can't talk. We're having a big table.",
          "feedback": "Swapped."
        },
        {
          "text": "We're having dinner, so I can't talk. We have a big table.",
          "correct": true,
          "feedback": "Yes. *having dinner* (action); *have* = own."
        },
        {
          "text": "We're having dinner. We're having a big table.",
          "feedback": "*have* = own: no -ing."
        },
        {
          "text": "We have dinner now. We have a big table.",
          "feedback": "Now: *are having dinner*."
        }
      ]
    },
    {
      "id": "present-simple-continuous.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong words.",
      "text": "Every morning I [am drinking] tea.",
      "explanation": "Habit: *drink*.",
      "form": "tap"
    },
    {
      "id": "present-simple-continuous.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Look! It [snows].",
      "explanation": "*It's snowing*.",
      "form": "tap"
    },
    {
      "id": "present-simple-continuous.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong words.",
      "text": "I [am knowing] the way.",
      "explanation": "*know*.",
      "form": "tap"
    },
    {
      "id": "present-simple-continuous.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Listen! The baby [cries].",
      "explanation": "*is crying*.",
      "form": "tap"
    },
    {
      "id": "present-simple-continuous.p-tap-d1",
      "kind": "tap",
      "marks": 2,
      "level": "difficult",
      "question": "Tap the two wrong verbs.",
      "text": "She usually [is taking] the bus, but today she [walks].",
      "explanation": "*takes*; *is walking*.",
      "form": "tap"
    },
    {
      "id": "present-simple-continuous.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong words.",
      "text": "This phone [is belonging] to my brother.",
      "explanation": "*belongs*.",
      "form": "tap"
    },
    {
      "id": "present-simple-continuous.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Simple or continuous?",
      "columns": [
        "Simple",
        "Continuous"
      ],
      "rows": [
        {
          "label": "I ___ (read) every night.",
          "answer": [
            0
          ]
        },
        {
          "label": "I ___ (read) right now.",
          "answer": [
            1
          ]
        },
        {
          "label": "Water ___ (freeze) at 0°C.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits and facts: simple.",
      "form": "table"
    },
    {
      "id": "present-simple-continuous.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "State or action verb?",
      "columns": [
        "State",
        "Action"
      ],
      "rows": [
        {
          "label": "know",
          "answer": [
            0
          ]
        },
        {
          "label": "run",
          "answer": [
            1
          ]
        },
        {
          "label": "believe",
          "answer": [
            0
          ]
        },
        {
          "label": "cook",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "State verbs: no -ing.",
      "form": "table"
    },
    {
      "id": "present-simple-continuous.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or not?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "Prices are rising quickly.",
          "answer": [
            0
          ]
        },
        {
          "label": "I am needing help.",
          "answer": [
            1
          ]
        },
        {
          "label": "He works in a bank.",
          "answer": [
            0
          ]
        },
        {
          "label": "Look! The dog runs away!",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "*need*; *is running*.",
      "form": "table"
    },
    {
      "id": "present-simple-continuous.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *I am going to the gym every Monday.*",
      "fields": [
        {
          "answers": [
            "I go to the gym every Monday."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Habit.",
      "form": "fix"
    },
    {
      "id": "present-simple-continuous.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Look! He climbs the tree.*",
      "fields": [
        {
          "answers": [
            "Look! He is climbing the tree."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Now.",
      "form": "fix"
    },
    {
      "id": "present-simple-continuous.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I am understanding the question.*",
      "fields": [
        {
          "answers": [
            "I understand the question."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "State verb.",
      "form": "fix"
    },
    {
      "id": "present-simple-continuous.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She is having two sisters.*",
      "fields": [
        {
          "answers": [
            "She has two sisters."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*have* = own.",
      "form": "fix"
    },
    {
      "id": "present-simple-continuous.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *I usually am walking to work, but today I take the bus.*",
      "fields": [
        {
          "answers": [
            "I usually walk to work, but today I am taking the bus."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Habit; now.",
      "form": "fix"
    },
    {
      "id": "present-simple-continuous.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *Right now I am wanting a glass of water.*",
      "fields": [
        {
          "answers": [
            "Right now I want a glass of water."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "State verb.",
      "form": "fix"
    },
    {
      "id": "present-simple-continuous.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "When do we use the present simple and when the present continuous? Give an example of each. [2]",
      "modelAnswer": "The present simple is for habits and facts, e.g. I walk to school every day.\nThe present continuous is for things happening now, e.g. It's raining.",
      "form": "short"
    },
    {
      "id": "present-simple-continuous.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is *I am knowing her* wrong? [2]",
      "modelAnswer": "Know is a state verb, describing a state, not an action.\nState verbs are not normally used with -ing: I know her.",
      "form": "short"
    },
    {
      "id": "present-simple-continuous.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Explain why *I'm having lunch* is correct but *I'm having a car* is not. [3]",
      "modelAnswer": "Have can be an action or a state.\nHaving lunch is an action, so the continuous is fine.\nHave meaning own is a state, so it must be I have a car.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
