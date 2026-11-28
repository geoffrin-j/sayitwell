import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 27 (Casual: conversation skills). Comforting someone who is having a hard time.

export const comforting: Topic = {
  id: "comforting",
  ...usageLesson("comforting", {
    title: "When someone's having a hard time",
    summary: "What to say when a friend, neighbour or colleague shares something sad or worrying: naming it gently (That sounds really hard, I'm so sorry), listening more than advising, asking what would help (Do you want to talk about it? Is there anything I can do?), offering something specific (Can I drop off some food on Friday?), checking in later, and what not to say: Don't worry, it's nothing, At least…, I know exactly how you feel, and turning to your own story.",
    workshop: "Listen to a friend's news, choose kind replies, then practise saying them aloud.",
    notes: [
      {
        heading: "Name it, gently",
        text: "You don't need perfect words. Short and sincere is best:\n- **I'm so sorry. / That sounds really hard.**\n- **That must be so stressful.**\n- **I'm here if you want to talk.**\nYour voice matters more than your words: slow and quiet.",
      },
      {
        heading: "Listen more than you advise",
        text: "Most people want to be **heard** before they want advice. Ask:\n- **Do you want to talk about it?**\n- **How are you holding up?** (how are you coping)\n- **Do you want advice, or do you just want to vent?** (between close friends)\nThen listen. Use the listening noises from earlier: *Mm. Right. That's awful.*",
      },
      {
        heading: "Offer something specific",
        text: "*Let me know if you need anything* is kind but vague; people rarely ask. A specific offer is easier to accept:\n- **Can I drop off some food on Friday?**\n- **I can pick up your kids from school tomorrow.**\n- **Shall I come with you to the hospital?**\nThen **check in later**: *Just thinking of you. How did the appointment go?*",
      },
      {
        heading: "Don't say…",
        tone: "mistake",
        text: "- **Don't worry, it's nothing.** (it isn't nothing to them)\n- **At least…** *At least you have another job offer.* (makes the pain smaller)\n- **I know exactly how you feel.** (you don't, quite) → **I can only imagine.**\n- **Everything happens for a reason.**\n- Turning to your own story: *When my exam went badly, I…* (keep it about them)\n- *I am feeling very sad for you* → **I'm so sorry.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "How are you holding up?", meaning: "How are you coping with this hard time?" },
        { term: "vent", meaning: "Talk about your feelings to let them out, without needing advice." },
        { term: "check in", meaning: "Contact someone later to see how they are." },
      ],
      points: ["Short and sincere: *I'm so sorry. That sounds really hard.*", "Listen first; ask before advising.", "Offer something specific, then check in later."],
      mistakes: ["*Don't worry, it's nothing.*", "*At least…*", "turning to your own story"],
      tip: "Listen more than you speak.",
    },
    listen: {
      title: "A friend shares bad news",
      intro: "Play the conversation. Notice what Sameer says, and what he doesn't say.",
      rate: 0.88,
      lines: [
        "Divya: My dad's been admitted to hospital. They think it's his heart.",
        "Sameer: Oh, Divya, I'm so sorry. That must be really frightening.",
        "Divya: It is. I've hardly slept. I don't even know what to ask the doctors.",
        "Sameer: Of course. How are you holding up?",
        "Divya: I'm just tired. My brother is with him tonight.",
        "Sameer: Can I bring you some dinner tomorrow, so you don't have to cook?",
        "Divya: That would be really kind. Thank you.",
        "Sameer: I'll message you tomorrow evening to see how he is.",
      ],
    },
    choose: [
      { name: "first", question: "What was the first thing Sameer said?", right: ["I'm so sorry. That must be really frightening.", "Yes: he named the feeling."], wrong: [["Don't worry, it's nothing.", "He didn't say that, rightly."], ["At least he's in hospital.", "He didn't say that."], ["My uncle had that too.", "He kept it about her."]] },
      { name: "offer", question: "What specific help did Sameer offer?", right: ["dinner tomorrow", "Yes: specific and easy to accept."], wrong: [["money", "No."], ["a lift to work", "No."], ["Let me know if you need anything.", "He made a specific offer instead."]] },
      { name: "at-least", question: "A friend didn't get into the college they wanted. Which reply is kind?", right: ["Oh no, I'm sorry. You worked so hard for that.", "Yes."], wrong: [["At least you got into another one.", "Makes it smaller."], ["Everything happens for a reason.", "Not helpful now."], ["I know exactly how you feel.", "Say *I can only imagine*."]] },
    ],
    fixes: [
      { name: "sad", question: "Make it natural and type it: *I am feeling very sad for you.*", answers: ["I'm so sorry.", "I'm so sorry to hear that.", "I'm really sorry.", "I'm really sorry to hear that."], why: "*I'm so sorry.*" },
    ],
    orders: [
      { name: "holding", question: "Put the words in order.", answers: ["How are you holding up?"], why: "How are you coping?" },
    ],
    teach: {
      prompt: "Teach it: what do you say when someone is having a hard time?",
      model: "Keep it short and sincere: I'm so sorry, that sounds really hard. Listen more than you advise, and ask Do you want to talk about it? or How are you holding up? Offer something specific, like bringing food on Friday, instead of a vague Let me know if you need anything, and check in later. Don't say Don't worry, it's nothing, At least…, or I know exactly how you feel, and don't turn to your own story.",
    },
    exam: {
      sort: { question: "Helpful or unhelpful?", columns: ["helpful", "unhelpful"], rows: [["That sounds really hard.", 0], ["At least it wasn't worse.", 1], ["Can I come with you to the appointment?", 0], ["Don't worry, it's nothing.", 1]], why: "Name it, listen, offer something specific." },
      tap: { question: "Tap the part that turns it to the speaker's own story.", text: "Oh no, I'm sorry. [When my bike was stolen, I was so angry, and I…]", why: "Keep it about them." },
      fix: { question: "Type the phrase: contact someone later to see how they are (two words).", answers: ["check in", "Check in"], why: "*check in*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "comforting.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "A friend says her father is in hospital. Best first words?",
      "options": [
        {
          "text": "I'm so sorry. That must be really frightening.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Don't worry, it's nothing.",
          "feedback": "It isn't nothing to her."
        },
        {
          "text": "My uncle was in hospital too.",
          "feedback": "Keep it about her."
        },
        {
          "text": "At least he's in a good hospital.",
          "feedback": "Makes it smaller."
        }
      ]
    },
    {
      "id": "comforting.p-advice",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Most people having a hard time want first to:",
      "options": [
        {
          "text": "be heard",
          "correct": true,
          "feedback": "Yes: listen before advising."
        },
        {
          "text": "get a list of advice",
          "feedback": "Ask first."
        },
        {
          "text": "hear your similar story",
          "feedback": "Keep it about them."
        },
        {
          "text": "change the subject",
          "feedback": "Not yet."
        }
      ]
    },
    {
      "id": "comforting.p-holding",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*How are you holding up?* means:",
      "options": [
        {
          "text": "How are you coping?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Are you waiting?",
          "feedback": "No."
        },
        {
          "text": "How heavy is it?",
          "feedback": "No."
        },
        {
          "text": "Are you holding something?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "comforting.p-specific",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which offer is easiest to accept?",
      "options": [
        {
          "text": "Can I drop off some food on Friday?",
          "correct": true,
          "feedback": "Yes: specific."
        },
        {
          "text": "Call me sometime.",
          "feedback": "Vague."
        },
        {
          "text": "I'm always here.",
          "feedback": "Kind but vague."
        },
        {
          "text": "Let me know if you need anything.",
          "feedback": "Kind but vague."
        }
      ]
    },
    {
      "id": "comforting.p-at-least",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Your colleague didn't get the promotion. Which reply is unhelpful?",
      "options": [
        {
          "text": "Oh no, I'm sorry. You worked so hard for it.",
          "feedback": "Kind."
        },
        {
          "text": "How are you feeling about it?",
          "feedback": "Kind."
        },
        {
          "text": "At least you still have a job.",
          "correct": true,
          "feedback": "Yes: *at least* makes it smaller."
        },
        {
          "text": "That's disappointing. Do you want to talk about it?",
          "feedback": "Kind."
        }
      ]
    },
    {
      "id": "comforting.p-check",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What does *check in* mean here: *I'll check in with you tomorrow*?",
      "options": [
        {
          "text": "arrive at a hotel",
          "feedback": "A different meaning."
        },
        {
          "text": "contact you to see how you are",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "visit the hospital",
          "feedback": "Not exactly."
        },
        {
          "text": "test you",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "comforting.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the unhelpful line.",
      "text": "Oh no, I'm sorry. [Don't worry, it's nothing.]",
      "explanation": "It isn't nothing to them.",
      "form": "tap"
    },
    {
      "id": "comforting.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the specific offer.",
      "text": "I'm so sorry. [Shall I pick up the kids from school tomorrow?]",
      "explanation": "Specific help.",
      "form": "tap"
    },
    {
      "id": "comforting.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the part that makes the pain smaller.",
      "text": "You didn't get in? [At least you got into another college.]",
      "explanation": "Avoid *at least*.",
      "form": "tap"
    },
    {
      "id": "comforting.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unnatural phrase.",
      "text": "[I am feeling very sad for you.] Is there anything I can do?",
      "explanation": "*I'm so sorry.*",
      "form": "tap"
    },
    {
      "id": "comforting.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the part that turns to the speaker's own story.",
      "text": "That sounds hard. [When I lost my job, I was so angry, and I…]",
      "explanation": "Keep it about them.",
      "form": "tap"
    },
    {
      "id": "comforting.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase to replace with *I can only imagine*.",
      "text": "Your house flooded? [I know exactly how you feel.]",
      "explanation": "You don't, quite.",
      "form": "tap"
    },
    {
      "id": "comforting.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Helpful or unhelpful?",
      "columns": [
        "helpful",
        "unhelpful"
      ],
      "rows": [
        {
          "label": "That sounds really hard.",
          "answer": [
            0
          ]
        },
        {
          "label": "Everything happens for a reason.",
          "answer": [
            1
          ]
        },
        {
          "label": "Do you want to talk about it?",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Name it, listen.",
      "form": "table"
    },
    {
      "id": "comforting.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Specific offer or vague offer?",
      "columns": [
        "specific",
        "vague"
      ],
      "rows": [
        {
          "label": "Can I bring dinner on Wednesday?",
          "answer": [
            0
          ]
        },
        {
          "label": "Let me know if you need anything.",
          "answer": [
            1
          ]
        },
        {
          "label": "I can drive you to the hospital on Monday.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Specific offers are easier to accept.",
      "form": "table"
    },
    {
      "id": "comforting.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Helpful or unhelpful?",
      "columns": [
        "helpful",
        "unhelpful"
      ],
      "rows": [
        {
          "label": "How are you holding up?",
          "answer": [
            0
          ]
        },
        {
          "label": "I know exactly how you feel.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'll message you tomorrow to see how it went.",
          "answer": [
            0
          ]
        },
        {
          "label": "At least it wasn't worse.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Listen, offer, check in.",
      "form": "table"
    },
    {
      "id": "comforting.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it natural and type it: *I am feeling very sad for you.*",
      "fields": [
        {
          "answers": [
            "I'm so sorry.",
            "I'm so sorry to hear that.",
            "I'm really sorry.",
            "I'm really sorry to hear that."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I'm so sorry.*",
      "form": "fix"
    },
    {
      "id": "comforting.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Do you want to talk about it?"
      ],
      "explanation": "Listening first.",
      "form": "fix"
    },
    {
      "id": "comforting.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Type the missing word: *How are you ___ up?*",
      "fields": [
        {
          "answers": [
            "holding"
          ],
          "format": "text"
        }
      ],
      "explanation": "*How are you holding up?*",
      "form": "fix"
    },
    {
      "id": "comforting.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it more helpful and type it: *I know exactly how you feel.* (start *I can only*)",
      "fields": [
        {
          "answers": [
            "I can only imagine.",
            "I can only imagine how you feel.",
            "I can only imagine how hard this is."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*I can only imagine.*",
      "form": "fix"
    },
    {
      "id": "comforting.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'll message you tomorrow to see how you are."
      ],
      "explanation": "Checking in.",
      "form": "fix"
    },
    {
      "id": "comforting.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it a specific offer and type it: *Let me know if you need anything.* (offer food on Friday; start *Can I*)",
      "fields": [
        {
          "answers": [
            "Can I bring you some food on Friday?",
            "Can I drop off some food on Friday?",
            "Can I bring some food on Friday?",
            "Can I bring you food on Friday?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific is easier to accept.",
      "form": "fix"
    },
    {
      "id": "comforting.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two short, sincere things to say to someone having a hard time. [2]",
      "modelAnswer": "I'm so sorry to hear that.\nThat sounds really hard for you.",
      "form": "short"
    },
    {
      "id": "comforting.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why offer something specific instead of *Let me know if you need anything*? [2]",
      "modelAnswer": "People rarely ask for help.\nA specific offer is easier to accept.",
      "form": "short"
    },
    {
      "id": "comforting.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three things not to say, and why. [3]",
      "modelAnswer": "Don't worry, it's nothing: it isn't nothing to them.\nAt least…: it makes the pain smaller.\nI know exactly how you feel: you don't, quite.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
