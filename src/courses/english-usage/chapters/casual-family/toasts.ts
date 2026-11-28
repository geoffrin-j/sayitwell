import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 31 (Casual: family and friends). A short toast or speech at a family function.

export const toasts: Topic = {
  id: "toasts",
  ...usageLesson("toasts", {
    title: "A short toast at a family function",
    summary: "Saying a few warm words at a birthday, an anniversary, an engagement or a retirement party: getting attention politely (Could I say a few words?), who you are to the person, one short story or quality (not five), a little humour that doesn't embarrass anyone, the wish, and inviting everyone to join (Please raise your glasses / Let's all wish them…); keeping it under two minutes; and slips like a long list of thanks, inside jokes no one else understands, and stories that embarrass the person.",
    workshop: "Choose the best toast lines, then give a one-minute toast with the coach.",
    notes: [
      {
        heading: "The shape of a toast",
        text: "1. **Attention**: *Could I say a few words, please?*\n2. **Who you are**: *For those who don't know me, I'm Meera, Anu's cousin.*\n3. **One story or quality**: *When we were kids, Anu was the one who…*\n4. **The wish**: *Anu, may this year bring you…*\n5. **Everyone joins**: *Please raise your glasses to Anu!* / *Let's all wish Anu a very happy birthday!*",
      },
      {
        heading: "One story, not five",
        text: "A toast is not a biography. **One** short story that shows who the person is works best:\n- *When my uncle retired from the post office, he knew every family on his route by name. People still stop him in the market to say thank you.*\nKeep it **under two minutes**.",
      },
      {
        heading: "Humour that's kind",
        text: "A little gentle humour is lovely: *Thirty years of marriage, and Appa still can't find his spectacles on his own head.*\nAvoid: embarrassing stories, old relationships, money, weight, and inside jokes only two people understand. Everyone should be able to laugh, especially the person.",
      },
      {
        heading: "Raise your glasses (or not)",
        text: "At many Indian functions there are no glasses to raise. End with:\n- **Let's all wish Anu a very happy birthday!**\n- **Please join me in congratulating Ravi and Neha!**\n- **A big round of applause for Appa!**",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Starting with a long list of thanks to everyone present\n- Five stories instead of one\n- Inside jokes, or embarrassing stories\n- Reading from a phone without looking up\n- Going on for ten minutes",
      },
    ],
    sheet: {
      definitions: [{ term: "toast", meaning: "A few warm words in honour of someone, at a celebration." }],
      points: ["Attention, who you are, one story, the wish, everyone joins.", "Under two minutes.", "Gentle humour that everyone can enjoy."],
      mistakes: ["long lists of thanks", "inside jokes", "embarrassing stories"],
      tip: "One story that shows who they are.",
    },
    choose: [
      { name: "start", question: "Best way to start a toast at your cousin's birthday dinner?", right: ["Could I say a few words, please? I'm Meera, Anu's cousin.", "Yes."], wrong: [["First I would like to thank each and every one present here…", "A long list loses people."], ["Silence! I am speaking.", "Rude."], ["start talking while everyone eats", "Get attention first."]] },
      { name: "story", question: "How many stories should a short toast have?", right: ["one", "Yes."], wrong: [["five", "Too many."], ["none, just a list of facts", "A story is warmer."], ["as many as you remember", "Keep it short."]] },
      { name: "end", question: "Best ending at a function without drinks?", right: ["Let's all wish Anu a very happy birthday!", "Yes."], wrong: [["That's all, thank you, sorry.", "Flat."], ["Okay, eat now.", "Flat."], ["Any doubts?", "No."]] },
    ],
    talk: {
      task: "Give a **one-minute toast** at your **uncle's retirement party** (invent the details). Get attention, say who you are, tell one short story, give your wish, and invite everyone to join.",
      seconds: [40, 90],
      cues: [
        { label: "Attention", hint: "*Could I say a few words, please?*" },
        { label: "Who you are", hint: "*I'm Ravi, his nephew.*" },
        { label: "One story", hint: "*When I was…, he…*" },
        { label: "The wish", hint: "*Uncle, may your retirement bring…*" },
        { label: "Everyone joins", hint: "*Let's all…*" },
      ],
      parts: [
        { label: "Getting attention", pattern: /\b(?:a few words|may I have your attention|could I say)\b/i, missing: "Start by getting attention: *Could I say a few words, please?*" },
        { label: "Everyone joins", pattern: /\b(?:let's all|please join me|raise your glasses|round of applause)\b/i, missing: "End by inviting everyone: *Let's all wish him…*" },
      ],
      checklist: ["I got attention politely.", "I said who I am.", "One short story.", "A warm wish.", "I invited everyone to join; under two minutes."],
      model: ["Could I say a few words, please? For those who don't know me, I'm Ravi, Thomas uncle's nephew.", "When I was twelve, I failed my maths exam and was too scared to go home. Uncle found me at the bus stop, bought me a cup of tea, and spent every Sunday that summer teaching me fractions.", "That's who he is: patient, kind, and always there when someone needs him. The post office won't be the same without him.", "Uncle, may your retirement bring you long mornings, good books, and many more cups of tea.", "Let's all wish him a very happy retirement!"],
    },
    teach: {
      prompt: "Teach it: how do you give a short toast at a family function?",
      model: "Get attention politely with Could I say a few words, please?, then say who you are to the person. Tell one short story that shows who they are, not five, and keep any humour kind, so everyone can laugh, especially the person. Give your wish, and invite everyone to join: Let's all wish Anu a very happy birthday. Keep it under two minutes, and look up at people instead of reading from your phone.",
    },
    exam: {
      sort: { question: "Good toast habit or not?", columns: ["good", "not good"], rows: [["one short story", 0], ["a long list of thanks", 1], ["gentle humour everyone enjoys", 0], ["an embarrassing story", 1]], why: "Short, warm and kind." },
      tap: { question: "Tap the part to cut.", text: "Could I say a few words? [First I thank each and every one, the chief guest, the uncles, the aunties…]", why: "Get to the person." },
      fix: { question: "Type the word for a few warm words in honour of someone.", answers: ["toast"], why: "*toast*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "toasts.p-start",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Best way to start a toast?",
      "options": [
        {
          "text": "First I thank each and every one…",
          "feedback": "A long list loses people."
        },
        {
          "text": "Could I say a few words, please?",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Silence, everyone!",
          "feedback": "Rude."
        },
        {
          "text": "start while people talk",
          "feedback": "Get attention."
        }
      ]
    },
    {
      "id": "toasts.p-who",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Why say who you are?",
      "options": [
        {
          "text": "It's a rule.",
          "feedback": "No."
        },
        {
          "text": "Some guests may not know you.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It isn't needed.",
          "feedback": "Often it is."
        },
        {
          "text": "To show off.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "toasts.p-stories",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "How many stories in a short toast?",
      "options": [
        {
          "text": "ten",
          "feedback": "Far too many."
        },
        {
          "text": "five",
          "feedback": "Too many."
        },
        {
          "text": "one",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "none",
          "feedback": "One story is warm."
        }
      ]
    },
    {
      "id": "toasts.p-humour",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which humour is right for a toast?",
      "options": [
        {
          "text": "an embarrassing story",
          "feedback": "No."
        },
        {
          "text": "jokes about weight",
          "feedback": "Never."
        },
        {
          "text": "gentle humour everyone can enjoy",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "inside jokes for two people",
          "feedback": "Others feel left out."
        }
      ]
    },
    {
      "id": "toasts.p-length",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How long should a family toast be?",
      "options": [
        {
          "text": "ten seconds",
          "feedback": "Too short to say much."
        },
        {
          "text": "half an hour",
          "feedback": "Far too long."
        },
        {
          "text": "under two minutes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ten minutes",
          "feedback": "Too long."
        }
      ]
    },
    {
      "id": "toasts.p-end",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Best ending without drinks?",
      "options": [
        {
          "text": "That's all, sorry.",
          "feedback": "Flat."
        },
        {
          "text": "Okay, eat.",
          "feedback": "Flat."
        },
        {
          "text": "Let's all wish Anu a very happy birthday!",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Any doubts?",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "toasts.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the polite opening.",
      "text": "[Could I say a few words, please?] I'm Meera, Anu's cousin.",
      "explanation": "Attention.",
      "form": "tap"
    },
    {
      "id": "toasts.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the part to cut.",
      "text": "[First I thank each and every one present here today…] Anu, happy birthday!",
      "explanation": "Get to the person.",
      "form": "tap"
    },
    {
      "id": "toasts.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the story.",
      "text": "I'm his nephew. [When I failed maths, he taught me every Sunday that summer.]",
      "explanation": "One story.",
      "form": "tap"
    },
    {
      "id": "toasts.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the unkind joke.",
      "text": "Happy anniversary! [Remember when he was so fat he broke the chair?]",
      "explanation": "Avoid.",
      "form": "tap"
    },
    {
      "id": "toasts.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wish.",
      "text": "[Uncle, may your retirement bring you long mornings and good books.]",
      "explanation": "The wish.",
      "form": "tap"
    },
    {
      "id": "toasts.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the ending that invites everyone.",
      "text": "[Let's all wish him a very happy retirement!]",
      "explanation": "Everyone joins.",
      "form": "tap"
    },
    {
      "id": "toasts.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good toast habit or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "one short story",
          "answer": [
            0
          ]
        },
        {
          "label": "a long list of thanks",
          "answer": [
            1
          ]
        },
        {
          "label": "under two minutes",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "toasts.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of a toast?",
      "columns": [
        "attention",
        "story",
        "ending"
      ],
      "rows": [
        {
          "label": "Could I say a few words?",
          "answer": [
            0
          ]
        },
        {
          "label": "When we were kids, she…",
          "answer": [
            1
          ]
        },
        {
          "label": "Let's all wish her…",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Parts.",
      "form": "table"
    },
    {
      "id": "toasts.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Kind humour or avoid?",
      "columns": [
        "kind",
        "avoid"
      ],
      "rows": [
        {
          "label": "Appa still can't find his spectacles on his own head.",
          "answer": [
            0
          ]
        },
        {
          "label": "a story about an old relationship",
          "answer": [
            1
          ]
        },
        {
          "label": "a joke everyone understands",
          "answer": [
            0
          ]
        },
        {
          "label": "an inside joke for two people",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Humour.",
      "form": "table"
    },
    {
      "id": "toasts.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a few warm words in honour of someone.",
      "fields": [
        {
          "answers": [
            "toast"
          ],
          "format": "text"
        }
      ],
      "explanation": "*toast*.",
      "form": "fix"
    },
    {
      "id": "toasts.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "Could I say a few words, please?"
      ],
      "explanation": "Attention.",
      "form": "fix"
    },
    {
      "id": "toasts.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it a polite start and type it: *Silence! I am speaking.* (start *Could I*)",
      "fields": [
        {
          "answers": [
            "Could I say a few words, please?",
            "Could I say a few words?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Polite.",
      "form": "fix"
    },
    {
      "id": "toasts.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it an ending that invites everyone and type it: *That's all.* (start *Let's all*)",
      "fields": [
        {
          "answers": [
            "Let's all wish Anu a very happy birthday!",
            "Let's all wish Anu a happy birthday!",
            "Let's all wish him a very happy retirement!"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Everyone joins.",
      "form": "fix"
    },
    {
      "id": "toasts.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "Let's all wish her a very happy birthday!"
      ],
      "explanation": "Ending.",
      "form": "fix"
    },
    {
      "id": "toasts.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Introduce yourself and type it: *I am cousin.* (you're Meera, Anu's cousin; start *I'm Meera*)",
      "fields": [
        {
          "answers": [
            "I'm Meera, Anu's cousin.",
            "I'm Meera, and I'm Anu's cousin."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Who you are.",
      "form": "fix"
    },
    {
      "id": "toasts.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What are the parts of a short toast? [2]",
      "modelAnswer": "Get attention, say who you are, and tell one story.\nGive your wish, then invite everyone to join.",
      "form": "short"
    },
    {
      "id": "toasts.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What kind of humour suits a toast? [2]",
      "modelAnswer": "Gentle humour everyone can enjoy, including the person.\nNo embarrassing stories or inside jokes.",
      "form": "short"
    },
    {
      "id": "toasts.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three mistakes to avoid in a toast. [3]",
      "modelAnswer": "Starting with a long list of thanks.\nTelling five stories, or embarrassing ones.\nGoing on for ten minutes, or reading without looking up.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
