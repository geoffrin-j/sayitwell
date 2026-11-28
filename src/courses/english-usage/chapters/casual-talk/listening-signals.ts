import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 27 (Casual: conversation skills). Showing you're listening; reacting to news.

export const listeningSignals: Topic = {
  id: "listening-signals",
  ...usageLesson("listening-signals", {
    title: "Really? No way! Showing you're listening",
    summary: "The small sounds and phrases that tell a speaker you're with them: listening noises (Mm, Right, Yeah), echo questions (You did what? Since when?), reactions to good news (That's brilliant! Congratulations!), to bad news (Oh no, I'm sorry to hear that) and to surprises (Seriously? You're joking!), matching your reaction to the size of the news, and slips like silence on the phone, a flat okay to big news, and laughing at someone's bad luck.",
    workshop: "Listen to a chat, pick the reaction that fits each piece of news, then practise saying them aloud.",
    notes: [
      {
        heading: "Listening noises",
        text: "In English, silence while someone talks can sound like you're bored, or like the call has dropped. Small noises keep the speaker going:\n- **Mm. / Mm-hm. / Right. / Yeah. / Okay.**\n- **I see. / Oh, really?**\nOn the phone you need more of them, because the other person can't see you nod.",
      },
      {
        heading: "Echo questions",
        text: "Repeat a surprising part as a question, with your voice going **up**. It shows you heard, and invites more.\n- *I met a film star at the airport.* → **You met a film star?**\n- *I've been living here ten years.* → **Ten years? Wow.**\n- *She quit her job.* → **She did what?** (casual) / **She quit?**",
      },
      {
        heading: "React to the news",
        text: "**Good news**: That's brilliant! / Congratulations! / Well done! / I'm so happy for you!\n**Bad news**: Oh no. / I'm so sorry to hear that. / That's awful. / That must be hard.\n**Surprise**: Seriously? / You're joking! / No way! (casual) / I don't believe it!\n**Annoying news**: Oh, that's so annoying. / What a pain.\nThen add a follow-up: *Congratulations! When do you start?*",
      },
      {
        heading: "Match the size of the news",
        text: "Your reaction should be as big as the news.\n- *I passed my driving test!* → **That's brilliant, well done!** (not just *Okay*)\n- *The shop was out of milk.* → **Oh, annoying.** (not *That's awful, I'm so sorry*)\n- *My grandfather is in hospital.* → **Oh no, I'm sorry. How is he?** (not *No way!*)",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Long silence on the phone → **Mm, right, yeah…**\n- A flat *Okay* to big news → **That's brilliant!**\n- *No way!* or laughing at bad news → **Oh no, I'm sorry.**\n- *Very nice* to everything → vary it: **brilliant, lovely, great**\n- *Congrats for your job* → **Congratulations on your new job!**",
      },
    ],
    sheet: {
      definitions: [
        { term: "listening noises", meaning: "Mm, right, yeah: sounds that show you're following." },
        { term: "echo question", meaning: "Repeating a surprising part as a question: *Ten years?*" },
        { term: "congratulations on", meaning: "The pattern for good news: *Congratulations on your exam results!*" },
      ],
      points: ["Use small noises, more on the phone.", "Echo the surprising part with a rising voice.", "Match the size of the news, then ask a follow-up."],
      mistakes: ["silence on the phone", "a flat *okay* to big news", "*No way!* to bad news"],
      tip: "React first, then ask.",
    },
    listen: {
      title: "Two friends catch up",
      intro: "Play the chat. Notice how Ravi shows he's listening and reacts to each piece of news.",
      rate: 0.9,
      lines: [
        "Anju: Guess what? I got the job at the hospital!",
        "Ravi: No way! That's brilliant, congratulations! When do you start?",
        "Anju: Next month. But I have to move to Kozhikode.",
        "Ravi: Kozhikode? Oh, that's a big change. How do you feel about it?",
        "Anju: A bit nervous. And my scooter broke down this morning, so I was late for everything.",
        "Ravi: Oh, what a pain. Is it fixed now?",
        "Anju: Not yet. Mm. Anyway, how are you?",
      ],
    },
    choose: [
      { name: "job", question: "What did Ravi say first to Anju's job news?", right: ["No way! That's brilliant, congratulations!", "Yes: a big reaction to big news."], wrong: [["Okay, nice.", "Too flat for big news."], ["Oh no, I'm sorry.", "That's for bad news."], ["Why?", "Not what he said."]] },
      { name: "echo", question: "How did Ravi show surprise about the move?", right: ["He repeated *Kozhikode?* as a question.", "Yes: an echo question."], wrong: [["He laughed.", "No."], ["He said nothing.", "No."], ["He changed the subject.", "No: he asked how she felt."]] },
      { name: "scooter", question: "Best reaction to *My scooter broke down this morning*?", right: ["Oh, what a pain. Is it fixed now?", "Yes: the right size, plus a follow-up."], wrong: [["That's awful, I'm so sorry for your loss.", "Far too big."], ["No way, that's hilarious!", "Don't laugh at bad luck."], ["Okay.", "Show some sympathy."]] },
    ],
    fixes: [
      { name: "congrats", question: "Correct it and type it: *Congrats for your new job!*", answers: ["Congratulations on your new job!", "Congrats on your new job!"], why: "*congratulations on*." },
      { name: "sorry-hear", question: "Correct it and type it: *I am sorry for hearing that.*", answers: ["I'm sorry to hear that.", "I am sorry to hear that."], why: "*sorry to hear that*." },
    ],
    teach: {
      prompt: "Teach it: how do you show someone you're listening?",
      model: "Use small listening noises like mm, right and yeah, especially on the phone, so the other person knows you're there. Repeat a surprising part as a question, like Ten years? React to the news at the right size: That's brilliant! for good news, Oh no, I'm sorry to hear that for bad news, and What a pain for small problems. Then ask a follow-up question. Never laugh at someone's bad luck.",
    },
    exam: {
      sort: { question: "Good news or bad news reaction?", columns: ["good news", "bad news"], rows: [["I'm so happy for you!", 0], ["That must be hard.", 1], ["Well done!", 0], ["I'm sorry to hear that.", 1]], why: "Match the news." },
      tap: { question: "Tap the reaction that doesn't fit.", text: "A: *My father is in hospital.* B: [No way! Seriously?]", why: "For bad news: *Oh no, I'm sorry. How is he?*" },
      fix: { question: "Type the echo question for: *I've been here twenty years.* (two words and a question mark)", answers: ["Twenty years?"], why: "Repeat the surprising part." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "listening-signals.p-phone",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why do you need more listening noises on the phone?",
      "options": [
        {
          "text": "it's more polite to interrupt",
          "feedback": "No."
        },
        {
          "text": "phones are noisy",
          "feedback": "Not the reason."
        },
        {
          "text": "you don't",
          "feedback": "You need more."
        },
        {
          "text": "the other person can't see you nod",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "listening-signals.p-good",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your friend says *I passed my driving test!* Best reaction?",
      "options": [
        {
          "text": "That's brilliant, well done!",
          "correct": true,
          "feedback": "Yes: big news, big reaction."
        },
        {
          "text": "Okay.",
          "feedback": "Too flat."
        },
        {
          "text": "Why?",
          "feedback": "Odd."
        },
        {
          "text": "Oh no, I'm sorry.",
          "feedback": "That's for bad news."
        }
      ]
    },
    {
      "id": "listening-signals.p-bad",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Your neighbour says *My mother is in hospital.* Best reaction?",
      "options": [
        {
          "text": "No way!",
          "feedback": "Sounds like excitement."
        },
        {
          "text": "Oh no, I'm sorry to hear that. How is she?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Okay, nice.",
          "feedback": "Wrong reaction."
        },
        {
          "text": "Seriously? Ha!",
          "feedback": "Never laugh at bad news."
        }
      ]
    },
    {
      "id": "listening-signals.p-size",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*The shop was out of milk.* Which reaction is the right size?",
      "options": [
        {
          "text": "Congratulations!",
          "feedback": "Wrong."
        },
        {
          "text": "No way, I don't believe it!",
          "feedback": "Too big."
        },
        {
          "text": "Oh, annoying.",
          "correct": true,
          "feedback": "Yes: a small problem."
        },
        {
          "text": "That's awful. I'm so sorry for you.",
          "feedback": "Far too big."
        }
      ]
    },
    {
      "id": "listening-signals.p-echo",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*I've lived here for thirty years.* Which echo question fits?",
      "options": [
        {
          "text": "Here?",
          "feedback": "Thirty years is the surprise."
        },
        {
          "text": "Thirty years? Wow.",
          "correct": true,
          "feedback": "Yes: repeat the surprising part."
        },
        {
          "text": "Years thirty?",
          "feedback": "Wrong order."
        },
        {
          "text": "You lived?",
          "feedback": "Not the surprising part."
        }
      ]
    },
    {
      "id": "listening-signals.p-then",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "After reacting to news, what should you usually do?",
      "options": [
        {
          "text": "tell your own bigger news",
          "feedback": "Not yet."
        },
        {
          "text": "say nothing",
          "feedback": "Keep it going."
        },
        {
          "text": "change the subject at once",
          "feedback": "Stay with it."
        },
        {
          "text": "ask a follow-up question",
          "correct": true,
          "feedback": "Yes: react first, then ask."
        }
      ]
    },
    {
      "id": "listening-signals.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the reaction that doesn't fit good news.",
      "text": "A: *I got the job!* B: [Oh no.]",
      "explanation": "*That's brilliant!*",
      "form": "tap"
    },
    {
      "id": "listening-signals.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the echo question.",
      "text": "A: *She quit her job.* B: [She quit?] Why?",
      "explanation": "Repeating the surprising part.",
      "form": "tap"
    },
    {
      "id": "listening-signals.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong preposition.",
      "text": "Congratulations [for] your new job!",
      "explanation": "*congratulations on*.",
      "form": "tap"
    },
    {
      "id": "listening-signals.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the reaction that is too big.",
      "text": "A: *I missed the bus.* B: [That's terrible, I'm so sorry for your loss.]",
      "explanation": "*Oh, what a pain.*",
      "form": "tap"
    },
    {
      "id": "listening-signals.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the mistake.",
      "text": "I am sorry [for hearing] that.",
      "explanation": "*sorry to hear that*.",
      "form": "tap"
    },
    {
      "id": "listening-signals.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reaction that should never follow bad news.",
      "text": "A: *My father lost his job.* B: [Haha, seriously?]",
      "explanation": "Don't laugh at bad news.",
      "form": "tap"
    },
    {
      "id": "listening-signals.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good news or bad news reaction?",
      "columns": [
        "good news",
        "bad news"
      ],
      "rows": [
        {
          "label": "Well done!",
          "answer": [
            0
          ]
        },
        {
          "label": "That must be hard.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm so happy for you!",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Match the news.",
      "form": "table"
    },
    {
      "id": "listening-signals.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Listening noise, echo question, or reaction?",
      "columns": [
        "listening noise",
        "echo question",
        "reaction"
      ],
      "rows": [
        {
          "label": "Mm-hm.",
          "answer": [
            0
          ]
        },
        {
          "label": "Ten years?",
          "answer": [
            1
          ]
        },
        {
          "label": "That's brilliant!",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Three ways to show you're listening.",
      "form": "table"
    },
    {
      "id": "listening-signals.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Right size, or too big?",
      "columns": [
        "right size",
        "too big"
      ],
      "rows": [
        {
          "label": "*My tea's cold.* → Oh, annoying.",
          "answer": [
            0
          ]
        },
        {
          "label": "*My tea's cold.* → That's awful, I'm so sorry.",
          "answer": [
            1
          ]
        },
        {
          "label": "*I got married!* → Congratulations!",
          "answer": [
            0
          ]
        },
        {
          "label": "*I lost my pen.* → I don't believe it, how terrible!",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Match the size of the news.",
      "form": "table"
    },
    {
      "id": "listening-signals.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct it and type it: *Congrats for your exam results!*",
      "fields": [
        {
          "answers": [
            "Congratulations on your exam results!",
            "Congrats on your exam results!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*congratulations on*.",
      "form": "fix"
    },
    {
      "id": "listening-signals.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I'm so happy for you!"
      ],
      "explanation": "A reaction to good news.",
      "form": "fix"
    },
    {
      "id": "listening-signals.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *I am sorry for hearing that.*",
      "fields": [
        {
          "answers": [
            "I'm sorry to hear that.",
            "I am sorry to hear that."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*sorry to hear that*.",
      "form": "fix"
    },
    {
      "id": "listening-signals.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a bigger reaction and type it: *Okay.* (to *I got into medical college!*; start *That's*)",
      "fields": [
        {
          "answers": [
            "That's brilliant!",
            "That's amazing!",
            "That's fantastic!",
            "That's great!",
            "That's wonderful!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Big news, big reaction.",
      "form": "fix"
    },
    {
      "id": "listening-signals.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "That must be really hard for you."
      ],
      "explanation": "A reaction to bad news.",
      "form": "fix"
    },
    {
      "id": "listening-signals.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct it and type it: *Congratulation on your new baby!*",
      "fields": [
        {
          "answers": [
            "Congratulations on your new baby!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Congratulations* always has an *s*.",
      "form": "fix"
    },
    {
      "id": "listening-signals.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two listening noises and say when you need them most. [2]",
      "modelAnswer": "Mm, right, yeah, I see.\nOn the phone, because people can't see you nod.",
      "form": "short"
    },
    {
      "id": "listening-signals.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is an echo question? Give an example. [2]",
      "modelAnswer": "Repeating the surprising part of what someone said, as a question.\nFor example: Ten years?",
      "form": "short"
    },
    {
      "id": "listening-signals.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give a reaction for good news, bad news and a small problem. [3]",
      "modelAnswer": "Good news: That's brilliant, congratulations!\nBad news: Oh no, I'm sorry to hear that.\nSmall problem: Oh, what a pain.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
