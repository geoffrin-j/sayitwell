import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 25 (Giving a talk). Welcome address, introducing a speaker, handing over, vote of thanks.

export const formalOccasions: Topic = {
  id: "formal-occasions",
  ...usageLesson("formal-occasions", {
    title: "Welcome address, introductions and vote of thanks",
    summary: "The short formal speeches common at Indian colleges, offices and functions: a welcome address (On behalf of…, it's my privilege to welcome…); introducing a chief guest or speaker briefly (name, role, one achievement, why they're here); handing over to a teammate in a group seminar (I'll now hand over to Rahul, who will talk about…); a vote of thanks (guest, head of the institution, organisers, audience) without long lists of respected and esteemed; keeping each under two minutes; and giving a vote of thanks to the speaking coach.",
    workshop: "Read a model welcome, then give a vote of thanks.",
    notes: [
      {
        heading: "Short and warm",
        text: "Formal speeches at Indian functions are often far too long: a long list of *respected*, *esteemed* and *honourable* guests, then the same praise repeated. A good one is **warm, specific and under two minutes**. People remember the speaker who kept it short.",
      },
      {
        heading: "Welcome address",
        text: "1. **Greet, once:** *Respected Principal, our chief guest Dr Mary Thomas, teachers and dear friends, good morning.*\n2. **Welcome:** *On behalf of the Commerce Department, it's my privilege to welcome you all to our annual seminar.*\n3. **Why we're here:** one sentence on the event.\n4. **Welcome the guest specially:** *A special welcome to Dr Mary Thomas, who has travelled from Thrissur to be with us.*\n5. **Hand over:** *I now invite… to…*",
      },
      {
        heading: "Introducing a speaker or handing over",
        text: "- **A guest:** name, role, **one** achievement, why they're here. *Dr Mary Thomas is a professor of economics at… Her book on small savings groups won the… prize. Today she'll talk about… Please welcome Dr Thomas.*\n- **A teammate (group seminar):** *That's the problem. I'll now hand over to Rahul, who will talk about the solutions.* / Rahul: *Thank you, Anu.*",
      },
      {
        heading: "Vote of thanks",
        text: "Thank in this order, with **one specific thing** for each:\n1. the **chief guest**: *for a talk that made savings sound exciting*\n2. the **head** of the institution\n3. the **organisers** and helpers: *the student volunteers who set up the hall*\n4. the **audience**\nEnd: *Thank you all, and have a good afternoon.*",
      },
      {
        heading: "Phrases to drop",
        tone: "mistake",
        text: "- *I am at a loss of words…* / *Words are not enough…* (then many words)\n- *I would like to thank one and all* without saying for what\n- *Last but not the least* (if you use it: **last but not least**)\n- Ten *respected* and *esteemed* in a row",
      },
    ],
    sheet: {
      definitions: [
        { term: "On behalf of…, it's my privilege to welcome…", meaning: "Welcome address." },
        { term: "I'll now hand over to…, who will talk about…", meaning: "Handing over." },
        { term: "vote of thanks", meaning: "Guest, head, organisers, audience: one specific thing each." },
      ],
      points: ["Greet once; keep it under two minutes.", "One specific thing for each person you thank.", "Introduce a guest: name, role, one achievement, why here."],
      mistakes: ["long lists of respected and esteemed", "thank one and all for nothing specific", "last but not the least"],
      tip: "Write each thank-you as: name + for + one specific thing.",
    },
    read: {
      label: "Model welcome address",
      title: "Annual Commerce Seminar",
      intro: "Read this welcome address. It takes about one minute.",
      text: "Respected Principal, our chief guest Dr Mary Thomas, teachers and dear friends, good morning.\n\nOn behalf of the Commerce Department, it's my privilege to welcome you all to our annual seminar. This year's theme is Small Savings, Big Futures, and over the next two hours we'll hear from students, teachers and our guest about how ordinary families can build savings.\n\nA special welcome to Dr Mary Thomas, who has travelled from Thrissur to be with us. Dr Thomas has spent twenty years working with women's savings groups across Kerala, and we're very lucky to hear from her today.\n\nI now invite our Principal to light the lamp and formally open the seminar.",
    },
    choose: [
      { name: "greet", question: "How many times should you list the guests in the greeting?", right: ["once, briefly", "Yes."], wrong: [["at the start of every paragraph", "Once is enough."], ["never", "Greet them once."], ["three times for respect", "Once is enough."]] },
      { name: "intro", question: "What should a speaker introduction include?", right: ["name, role, one achievement, why they're here", "Yes."], wrong: [["their full life story", "Too long."], ["only their name", "Too little."], ["a list of every award", "Choose one."]] },
      { name: "thanks", question: "Which thank-you is best?", right: ["We thank Dr Thomas for a talk that made savings sound exciting.", "Yes: specific."], wrong: [["We thank one and all.", "Thanks for what?"], ["Words are not enough to thank…", "Then says many words."], ["Last but not the least, thanks.", "*last but not least*, and specific."]] },
    ],
    speak: {
      prompt: "Listen and say each line. Calm and warm, not too fast.",
      lines: ["On behalf of the Commerce Department, it's my privilege to welcome you all.", "A special welcome to our chief guest, Dr Mary Thomas.", "I'll now hand over to Rahul, who will talk about the solutions.", "We thank Dr Thomas for a talk that made savings sound exciting.", "Thank you all, and have a good afternoon."],
    },
    talk: {
      task: "Give a **vote of thanks** (40–75 seconds) at the end of the Commerce seminar. Thank the chief guest Dr Mary Thomas, the Principal, the student volunteers and the audience, with **one specific thing** for each. Keep the greeting to one line.",
      seconds: [40, 75],
      cues: [
        { label: "Greet (once)", hint: "Respected Principal, Dr Thomas, teachers and friends" },
        { label: "Guest", hint: "for… (one specific thing from her talk)" },
        { label: "Principal", hint: "for… (support, the hall)" },
        { label: "Volunteers", hint: "for… (setting up, the tea)" },
        { label: "Audience", hint: "for… (good questions); *Thank you all*" },
      ],
      parts: [
        { label: "The guest", pattern: /\b(?:Dr|Doctor) (?:Mary )?Thomas\b/i, missing: "Thank the chief guest by name: Dr Mary Thomas." },
        { label: "Specific thanks", pattern: /\bfor\b/i, missing: "Say what you're thanking each person for: *for…*" },
        { label: "Volunteers", pattern: /\bvolunteers?\b/i, missing: "Don't forget the student volunteers." },
      ],
      checklist: ["I greeted the guests once.", "I thanked in order: guest, head, organisers, audience.", "Each thank-you had one specific thing.", "I didn't say *one and all* or *last but not the least*.", "It was under two minutes."],
      model: ["Respected Principal, Dr Mary Thomas, teachers and friends.", "On behalf of the Commerce Department, I'd like to thank Dr Thomas for a talk that made savings sound exciting, and for the story of the Kottayam savings group, which I think we'll all remember.", "We thank our Principal for supporting this seminar and for giving us the main hall.", "A big thank you to our student volunteers, who set up the hall at seven this morning and kept the tea coming.", "And finally, thank you all for being here and for such good questions. Have a good afternoon."],
    },
    teach: {
      prompt: "Teach it: how do you give a welcome address or a vote of thanks?",
      model: "Keep it warm, specific and under two minutes. Greet the guests once, briefly. For a welcome, say On behalf of… it's my privilege to welcome you, say what the event is for, and welcome the chief guest specially with their name, role and one achievement. For a vote of thanks, thank the guest, the head, the organisers and the audience in that order, each for one specific thing. Drop long lists of respected and esteemed, one and all, and last but not the least.",
    },
    exam: {
      sort: { question: "Welcome address or vote of thanks?", columns: ["welcome address", "vote of thanks"], rows: [["it's my privilege to welcome you", 0], ["we thank our volunteers for…", 1], ["I now invite our Principal to light the lamp.", 0], ["Thank you all, and have a good afternoon.", 1]], why: "Start and end of a function." },
      tap: { question: "Tap the phrase to correct.", text: "And [last but not the least], we thank the audience.", why: "*last but not least*." },
      fix: { question: "Complete the hand-over and type it: *I'll now hand ___ to Rahul, who will talk about costs.*", answers: ["I'll now hand over to Rahul, who will talk about costs."], why: "*hand over to*.", format: "sentence" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "formal-occasions.p-long",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "What's the most common problem with formal speeches at functions?",
      "options": [
        {
          "text": "They're too long, with long lists of respected guests.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "They're too short.",
          "feedback": "Usually the opposite."
        },
        {
          "text": "They're too funny.",
          "feedback": "No."
        },
        {
          "text": "They have no greeting.",
          "feedback": "No."
        }
      ]
    },
    {
      "id": "formal-occasions.p-behalf",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which line opens a welcome address?",
      "options": [
        {
          "text": "I'll now hand over to Rahul.",
          "feedback": "Handing over."
        },
        {
          "text": "On behalf of the department, it's my privilege to welcome you all.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Thank you all, and have a good afternoon.",
          "feedback": "An ending."
        },
        {
          "text": "Last but not least…",
          "feedback": "Thanks."
        }
      ]
    },
    {
      "id": "formal-occasions.p-order",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Usual order for a vote of thanks?",
      "options": [
        {
          "text": "audience, guest, head",
          "feedback": "Guest first."
        },
        {
          "text": "anyone in any order",
          "feedback": "There's a usual order."
        },
        {
          "text": "only the guest",
          "feedback": "Thank everyone."
        },
        {
          "text": "guest, head of the institution, organisers, audience",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "formal-occasions.p-handover",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which line hands over in a group seminar?",
      "options": [
        {
          "text": "Now Rahul will do.",
          "feedback": "Unclear."
        },
        {
          "text": "I'll now hand over to Rahul, who will talk about the solutions.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "Rahul, come.",
          "feedback": "Abrupt."
        },
        {
          "text": "Bye, Rahul next.",
          "feedback": "Not natural."
        }
      ]
    },
    {
      "id": "formal-occasions.p-specific",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "What makes a thank-you good?",
      "options": [
        {
          "text": "one specific thing you're thanking them for",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "saying words are not enough",
          "feedback": "A cliché."
        },
        {
          "text": "thanking one and all",
          "feedback": "Thanks for what?"
        },
        {
          "text": "many adjectives like esteemed",
          "feedback": "Be specific."
        }
      ]
    },
    {
      "id": "formal-occasions.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "How long should a welcome or vote of thanks be?",
      "options": [
        {
          "text": "one word",
          "feedback": "Too short."
        },
        {
          "text": "as long as the main talk",
          "feedback": "No."
        },
        {
          "text": "under two minutes",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "ten minutes",
          "feedback": "Far too long."
        }
      ]
    },
    {
      "id": "formal-occasions.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the welcome phrase.",
      "text": "[It's my privilege to welcome] our chief guest.",
      "explanation": "Welcome.",
      "form": "tap"
    },
    {
      "id": "formal-occasions.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the handing-over phrase.",
      "text": "That's the problem. [I'll now hand over to] Sana, who will cover the costs.",
      "explanation": "Handing over.",
      "form": "tap"
    },
    {
      "id": "formal-occasions.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the specific thank-you.",
      "text": "We thank the volunteers [for setting up the hall at seven].",
      "explanation": "Specific.",
      "form": "tap"
    },
    {
      "id": "formal-occasions.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the vague thank-you.",
      "text": "We thank Dr Thomas for her talk. [We thank one and all.]",
      "explanation": "Thanks for what?",
      "form": "tap"
    },
    {
      "id": "formal-occasions.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the phrase to correct.",
      "text": "And [last but not the least], our audience.",
      "explanation": "*last but not least*.",
      "form": "tap"
    },
    {
      "id": "formal-occasions.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the cliché.",
      "text": "[Words are not enough to express our gratitude], so I'll say a few.",
      "explanation": "Just thank them specifically.",
      "form": "tap"
    },
    {
      "id": "formal-occasions.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Welcome or thanks?",
      "columns": [
        "welcome",
        "thanks"
      ],
      "rows": [
        {
          "label": "it's my privilege to welcome…",
          "answer": [
            0
          ]
        },
        {
          "label": "we thank…",
          "answer": [
            1
          ]
        },
        {
          "label": "a special welcome to…",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Start and end.",
      "form": "table"
    },
    {
      "id": "formal-occasions.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Vote of thanks order",
      "columns": [
        "first",
        "second",
        "third"
      ],
      "rows": [
        {
          "label": "the chief guest",
          "answer": [
            0
          ]
        },
        {
          "label": "the Principal",
          "answer": [
            1
          ]
        },
        {
          "label": "the organisers",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Usual order.",
      "form": "table"
    },
    {
      "id": "formal-occasions.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Keep or drop?",
      "columns": [
        "keep",
        "drop"
      ],
      "rows": [
        {
          "label": "one line of greeting",
          "answer": [
            0
          ]
        },
        {
          "label": "ten esteemed and respected",
          "answer": [
            1
          ]
        },
        {
          "label": "one achievement of the guest",
          "answer": [
            0
          ]
        },
        {
          "label": "I am at a loss of words",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Short and warm.",
      "form": "table"
    },
    {
      "id": "formal-occasions.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Complete and type it: *On ___ of the department, welcome.*",
      "fields": [
        {
          "answers": [
            "behalf"
          ],
          "format": "text"
        }
      ],
      "explanation": "*On behalf of*.",
      "form": "fix"
    },
    {
      "id": "formal-occasions.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "A special welcome to our chief guest."
      ],
      "explanation": "Welcome.",
      "form": "fix"
    },
    {
      "id": "formal-occasions.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct it and type it: *Last but not the least, we thank the audience.*",
      "fields": [
        {
          "answers": [
            "Last but not least, we thank the audience.",
            "Finally, we thank the audience.",
            "And finally, we thank the audience."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*last but not least*.",
      "form": "fix"
    },
    {
      "id": "formal-occasions.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it specific and type it: *We thank the volunteers.* (they arranged the chairs)",
      "fields": [
        {
          "answers": [
            "We thank the volunteers for arranging the chairs.",
            "We thank the volunteers, who arranged the chairs.",
            "We thank the volunteers for setting out the chairs.",
            "We thank the volunteers for arranging the chairs this morning."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*for* + one specific thing.",
      "form": "fix"
    },
    {
      "id": "formal-occasions.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'll now hand over to Rahul, who will talk about costs."
      ],
      "explanation": "Handing over.",
      "form": "fix"
    },
    {
      "id": "formal-occasions.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Write a short introduction of a guest and type it: Dr Rekha Pillai, a cardiologist at Riverside Hospital (start with *Dr Rekha Pillai is*).",
      "fields": [
        {
          "answers": [
            "Dr Rekha Pillai is a cardiologist at Riverside Hospital.",
            "Dr Rekha Pillai is a heart specialist at Riverside Hospital."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Name and role.",
      "form": "fix"
    },
    {
      "id": "formal-occasions.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "What should a speaker introduction include? [2]",
      "modelAnswer": "The guest's name and role.\nOne achievement, and why they are here today.",
      "form": "short"
    },
    {
      "id": "formal-occasions.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "In what order do you give a vote of thanks? [2]",
      "modelAnswer": "The chief guest first, then the head of the institution.\nThen the organisers and helpers, and finally the audience.",
      "form": "short"
    },
    {
      "id": "formal-occasions.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give three phrases to drop from a formal speech, and why. [3]",
      "modelAnswer": "Long lists of respected and esteemed guests.\nThank one and all, which doesn't say what for.\nWords are not enough, which is followed by many words.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
