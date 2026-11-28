import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 29 (Casual: messages and social media). Posts, comments and replies.

export const postsComments: Topic = {
  id: "posts-comments",
  ...usageLesson("posts-comments", {
    title: "Posts and comments: congratulating, sympathising, disagreeing",
    summary: "Writing posts and comments that people are glad to read: a short post with a hook and one clear point (Finally finished my first 10 km run!), comments that are specific (Congratulations, Anu! All those early mornings paid off), sympathy in public (So sorry for your loss. Thinking of you and your family), disagreeing in public without a fight (I see it a bit differently: …), replying to a rude comment (or not replying), when to move to private messages, and slips like Congrats dear, Nice pic, RIP alone, and arguing in capitals.",
    workshop: "Choose comments that fit, fix the slips, then write a post and a reply.",
    notes: [
      {
        heading: "A short post",
        text: "- **A hook or the main news first**: *Finally finished my first 10 km run!*\n- **One or two details**: *It took me 68 minutes, and I nearly gave up at 7 km.*\n- **A thank-you or a question** (optional): *Thanks to everyone at the Sunday running group!*\nShort beats long: most people read only the first two lines.",
      },
      {
        heading: "Comments that mean something",
        text: "Specific is warmer than general:\n- *Nice pic* → **What a beautiful view! Is that Munnar?**\n- *Congrats dear* → **Congratulations, Anu! All those early mornings paid off.**\n- *Super* → **This is so useful, thanks for sharing.**",
      },
      {
        heading: "Sympathy in public",
        text: "Keep it short and sincere:\n- **So sorry for your loss. Thinking of you and your family.**\n- **I'm so sorry to hear this. Sending you strength.**\n*RIP* alone can feel cold. Then, if you know them well, **send a private message** too.",
      },
      {
        heading: "Disagreeing in public, and rude comments",
        text: "- Disagree with the idea, politely: **I see it a bit differently: in our area, the new bus timings have actually helped.**\n- Give a reason or a fact, not an insult.\n- A rude comment? You don't have to reply. If you do, **one calm reply**, then stop: *I'm happy to discuss it, but let's keep it respectful.*\n- Long or personal? **Let's continue this in a message.**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *Congrats dear* (to someone you don't know well) → **Congratulations, Anu!**\n- *Nice pic* on everything → a specific comment\n- *RIP* alone → **So sorry for your loss.**\n- *YOU ARE WRONG* → **I see it a bit differently.**\n- Ten replies in an argument → one calm reply, or none",
      },
    ],
    sheet: {
      definitions: [{ term: "comment", meaning: "A reply written under someone's post." }],
      points: ["Post: main news first, one or two details.", "Comments: specific, not just *Nice pic*.", "Disagree with the idea; one calm reply; take long talks private."],
      mistakes: ["Congrats dear", "RIP alone", "arguing in capitals"],
      tip: "Would you say it to their face, with others listening?",
    },
    choose: [
      { name: "congrats", question: "A former classmate posts that she passed her nursing exam. Best comment?", right: ["Congratulations, Divya! All that hard work paid off.", "Yes: specific and warm."], wrong: [["Congrats dear", "Too familiar for many people."], ["Nice", "Too short."], ["When is the party?", "Not the point."]] },
      { name: "loss", question: "A colleague posts that his father has died. Best public comment?", right: ["So sorry for your loss, Arun. Thinking of you and your family.", "Yes."], wrong: [["RIP", "Can feel cold alone."], ["Everything happens for a reason.", "Not helpful."], ["Call me for details.", "Not appropriate."]] },
      { name: "disagree", question: "Someone posts that the new bus timings are terrible. You disagree. Best comment?", right: ["I see it a bit differently: the 7:40 bus has made my mornings much easier.", "Yes: polite, with a reason."], wrong: [["YOU ARE WRONG", "Shouting."], ["Only fools complain.", "An insult."], ["Stupid post.", "Rude."]] },
    ],
    write: {
      task: "Write a short post (30–60 words) sharing some good news: you **finished a computer course** (or something you really did). Then, under it, imagine a friend comments *Wow, how long did it take?* Write your **reply** to the comment. Separate the post and the reply with a blank line.",
      target: [30, 80],
      frame: [
        { label: "Main news", hint: "*Finally finished…!*" },
        { label: "One or two details", hint: "*It took me… The hardest part was…*" },
        { label: "Thanks", hint: "*Thanks to…*" },
        { label: "Reply to the comment", hint: "*Thanks, Ravi! About three months, …*" },
      ],
      parts: [
        { label: "A detail", pattern: /\b(?:took|weeks?|months?|hours?|hardest|best part)\b/i, missing: "Add a detail: how long it took, or the hardest part." },
        { label: "Thanks", pattern: /\bthank/i, missing: "Thank someone in the post or the reply." },
      ],
      checklist: ["The main news in the first line.", "One or two details.", "A thank-you.", "A friendly reply that answers the question.", "No capitals or !!!"],
      model: ["Finally finished my basic computer course! It took me four months of evening classes, and the spreadsheet part nearly broke me. Thanks to my sister for all the help with homework.", "Thanks, Ravi! About four months, two evenings a week. If you're thinking of doing it, I can send you the details."],
    },
    teach: {
      prompt: "Teach it: how do you write good posts and comments?",
      model: "In a post, put the main news first and add one or two details, because most people read only the first two lines. Make comments specific: What a beautiful view, is that Munnar? is warmer than Nice pic. For sympathy, write So sorry for your loss, not just RIP, and message privately if you know them well. Disagree with the idea politely and give a reason; reply calmly once to a rude comment, or not at all, and move long discussions to private messages.",
    },
    exam: {
      sort: { question: "Specific or general?", columns: ["specific", "general"], rows: [["What a beautiful view! Is that Munnar?", 0], ["Nice pic", 1], ["Congratulations, Anu! All those early mornings paid off.", 0], ["Super", 1]], why: "Specific is warmer." },
      tap: { question: "Tap the comment that could feel cold.", text: "Arun's post about his father: [RIP]", why: "*So sorry for your loss.*" },
      fix: { question: "Make it polite and type it: *YOU ARE WRONG.* (start *I see it*)", answers: ["I see it a bit differently.", "I see it differently.", "I see it a little differently."], why: "Disagree with the idea politely." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "posts-comments.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What goes first in a post?",
      "options": [
        {
          "text": "the main news",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your address",
          "feedback": "Never."
        },
        {
          "text": "hashtags",
          "feedback": "Not first."
        },
        {
          "text": "a long introduction",
          "feedback": "People read only the first lines."
        }
      ]
    },
    {
      "id": "posts-comments.p-specific",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which comment is warmest?",
      "options": [
        {
          "text": "Super",
          "feedback": "General."
        },
        {
          "text": "What a beautiful view! Is that Munnar?",
          "correct": true,
          "feedback": "Yes: specific."
        },
        {
          "text": "Ok",
          "feedback": "Flat."
        },
        {
          "text": "Nice pic",
          "feedback": "General."
        }
      ]
    },
    {
      "id": "posts-comments.p-loss",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Best public comment on news of a death?",
      "options": [
        {
          "text": "Everything happens for a reason.",
          "feedback": "Not helpful."
        },
        {
          "text": "RIP",
          "feedback": "Can feel cold alone."
        },
        {
          "text": "Sad.",
          "feedback": "Too short."
        },
        {
          "text": "So sorry for your loss. Thinking of you and your family.",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "posts-comments.p-disagree",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Polite way to disagree in a comment?",
      "options": [
        {
          "text": "Only fools think this.",
          "feedback": "Insult."
        },
        {
          "text": "YOU ARE WRONG",
          "feedback": "Shouting."
        },
        {
          "text": "I see it a bit differently: …",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Stupid post.",
          "feedback": "Rude."
        }
      ]
    },
    {
      "id": "posts-comments.p-rude",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Someone writes a rude comment on your post. Best option?",
      "options": [
        {
          "text": "post their phone number",
          "feedback": "Never."
        },
        {
          "text": "insult them back",
          "feedback": "No."
        },
        {
          "text": "ignore it, or reply calmly once",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "reply ten times",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "posts-comments.p-private",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A comment thread is getting long and personal. What can you say?",
      "options": [
        {
          "text": "I'll never speak to you.",
          "feedback": "Too much."
        },
        {
          "text": "Everyone read this!",
          "feedback": "No."
        },
        {
          "text": "Let's continue this in a message.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "nothing, keep going publicly",
          "feedback": "Take it private."
        }
      ]
    },
    {
      "id": "posts-comments.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the general comment.",
      "text": "Anu's post about her first 10 km run: [Nice pic]",
      "explanation": "*Congratulations! How long did it take?*",
      "form": "tap"
    },
    {
      "id": "posts-comments.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the comment that could feel cold.",
      "text": "Arun's post about his father: [RIP]",
      "explanation": "*So sorry for your loss.*",
      "form": "tap"
    },
    {
      "id": "posts-comments.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the shouting.",
      "text": "[YOU ARE WRONG] about the bus timings.",
      "explanation": "*I see it a bit differently.*",
      "form": "tap"
    },
    {
      "id": "posts-comments.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the main news.",
      "text": "[Finally passed my driving test!] Third time lucky. Thanks, Appa, for the practice.",
      "explanation": "Main news first.",
      "form": "tap"
    },
    {
      "id": "posts-comments.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the reason in this polite disagreement.",
      "text": "I see it differently: [the 7:40 bus has made my mornings easier].",
      "explanation": "A reason.",
      "form": "tap"
    },
    {
      "id": "posts-comments.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the line that takes it private.",
      "text": "I'm happy to talk about it. [Let's continue this in a message.]",
      "explanation": "Going private.",
      "form": "tap"
    },
    {
      "id": "posts-comments.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Specific or general?",
      "columns": [
        "specific",
        "general"
      ],
      "rows": [
        {
          "label": "Congratulations, Divya! All that work paid off.",
          "answer": [
            0
          ]
        },
        {
          "label": "Congrats dear",
          "answer": [
            1
          ]
        },
        {
          "label": "This is so useful, thanks for sharing.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Specific is warmer.",
      "form": "table"
    },
    {
      "id": "posts-comments.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Polite or rude disagreement?",
      "columns": [
        "polite",
        "rude"
      ],
      "rows": [
        {
          "label": "I see it a bit differently.",
          "answer": [
            0
          ]
        },
        {
          "label": "Stupid post.",
          "answer": [
            1
          ]
        },
        {
          "label": "I'm not sure I agree, because…",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Disagree with the idea.",
      "form": "table"
    },
    {
      "id": "posts-comments.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "one calm reply to a rude comment",
          "answer": [
            0
          ]
        },
        {
          "label": "ten replies in an argument",
          "answer": [
            1
          ]
        },
        {
          "label": "a private message to a grieving friend",
          "answer": [
            0
          ]
        },
        {
          "label": "arguing in capitals",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Online habits.",
      "form": "table"
    },
    {
      "id": "posts-comments.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Make it polite and type it: *YOU ARE WRONG.* (start *I see it*)",
      "fields": [
        {
          "answers": [
            "I see it a bit differently.",
            "I see it differently.",
            "I see it a little differently."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "posts-comments.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Finally finished my first 10 km run!"
      ],
      "explanation": "Main news first.",
      "form": "fix"
    },
    {
      "id": "posts-comments.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it warmer and type it: *RIP* (start *So sorry*)",
      "fields": [
        {
          "answers": [
            "So sorry for your loss.",
            "So sorry for your loss. Thinking of you.",
            "So sorry for your loss. Thinking of you and your family."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Warmer.",
      "form": "fix"
    },
    {
      "id": "posts-comments.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it specific and type it: *Congrats dear* (to Anu, who finished a course; start *Congratulations, Anu!*)",
      "fields": [
        {
          "answers": [
            "Congratulations, Anu! Well done on finishing the course.",
            "Congratulations, Anu! All that hard work paid off.",
            "Congratulations, Anu! Well done!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Specific.",
      "form": "fix"
    },
    {
      "id": "posts-comments.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "So sorry for your loss, Arun."
      ],
      "explanation": "Sympathy.",
      "form": "fix"
    },
    {
      "id": "posts-comments.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Type the line that takes a long discussion private (start *Let's continue*).",
      "fields": [
        {
          "answers": [
            "Let's continue this in a message.",
            "Let's continue this in a private message.",
            "Let's continue this by message."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Going private.",
      "form": "fix"
    },
    {
      "id": "posts-comments.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What makes a good short post? [2]",
      "modelAnswer": "The main news in the first line.\nOne or two details, and maybe a thank-you.",
      "form": "short"
    },
    {
      "id": "posts-comments.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why is a specific comment better than Nice pic? [2]",
      "modelAnswer": "It shows you really looked or read.\nIt feels warmer and starts a conversation.",
      "form": "short"
    },
    {
      "id": "posts-comments.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "How should you disagree in public, and handle a rude comment? [3]",
      "modelAnswer": "Disagree with the idea politely, with a reason.\nReply calmly once to a rude comment, or not at all.\nMove long or personal discussions to private messages.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
