import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 24 (Say it better: precise words). Reporting verbs instead of "said", with the pattern each one takes.

export const saidWords: Topic = {
  id: "said-words",
  ...usageLesson("said-words", {
    title: "Better than “said”: mentioned, suggested, admitted",
    summary: "Reporting verbs that say how something was said: mentioned, explained, added, pointed out, suggested, recommended, admitted, denied, insisted, complained, agreed, promised, warned, reminded, claimed, replied, confirmed; the pattern each one takes (suggested going, never suggested me to go; explained it to me, never explained me; mentioned it, never mentioned about it; replied to me); and what each verb hints (claimed = you're not sure it's true).",
    notes: [
      {
        heading: "Why not always “said”?",
        text: "*Said* is never wrong, but a sharper verb tells the listener **how** it was said:\n- *Priya said the report is late.* → Priya **admitted** the report is late. (it was her fault)\n- *Ravi said we should take the train.* → Ravi **suggested** taking the train. (an idea)\n- *The doctor said to rest.* → The doctor **advised** me to rest. (advice)\nUse them in minutes, emails and when you tell someone what happened. (For say, tell and ask, see Unit 5.)",
      },
      {
        heading: "The verbs and what they add",
        text: "**Everyday:**\n- **mentioned**: said briefly\n- **explained**: made it clear\n- **added**: said one more thing\n- **replied**: answered\n- **agreed**: said yes, or said the same\n- **promised**: said they would surely do it\n**Upgrade:**\n- **pointed out**: drew attention to a fact\n- **suggested** / **recommended**: offered an idea\n- **admitted**: agreed something bad was true\n- **denied**: said it wasn't true\n- **insisted**: said firmly, against resistance\n- **complained**: said they were unhappy\n- **warned**: told of a danger\n- **reminded**: helped someone remember\n- **confirmed**: said it was definitely true\n**Advanced:**\n- **claimed**: said it was true (you're not sure it is)\n- **argued**: gave reasons for a view",
      },
      {
        heading: "The pattern each verb takes",
        tone: "tip",
        text: "This is where most mistakes happen:\n- **suggest** + -ing, or **that** + person: *She suggested going.* / *She suggested that we go.* Never *suggested me to go*.\n- **explain** it **to** someone: *He explained the rules to me.* Never *explained me*.\n- **mention** it (no *about*): *She mentioned the meeting.* Never *mentioned about*.\n- **reply to** someone: *Please reply to me.* Never *reply me*.\n- **admit** / **deny** + -ing or **that**: *He admitted taking it.* / *He denied that he took it.*\n- **insist on** + -ing, or **that**: *She insisted on paying.*\n- **warn**, **remind**, **advise** + person + **to**: *I reminded him to call.*\n- **promise to**; **agree to** do, **agree with** someone",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *The manager pointed out that sales had fallen.* Natural.\n- *My friend insisted on paying for lunch.* Natural.\n- *Amma claimed dinner was ready.* Odd: claimed suggests you don't believe her. Just **said**.\n- *He admitted that he loves biryani.* Odd: admitted means it's a fault or secret. **said** / **told me**.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *She suggested me to apply* → **She suggested that I apply.** / **She suggested applying.**\n- *Can you explain me the process?* → **Can you explain the process to me?**\n- *He mentioned about the delay* → **He mentioned the delay.**\n- *Please reply me soon* → **Please reply to me soon.** / **Please reply soon.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "pointed out", meaning: "Drew attention to a fact." },
        { term: "admitted / denied", meaning: "Agreed something bad was true / said it wasn't true." },
        { term: "insisted", meaning: "Said firmly, against resistance." },
        { term: "claimed", meaning: "Said it was true; you're not sure it is." },
      ],
      points: ["suggest + -ing / that…", "explain it to me; mention it; reply to me.", "remind / warn / advise + person + to."],
      mistakes: ["suggested me to", "explain me", "mentioned about", "reply me"],
      tip: "Ask: how did they say it? Briefly, firmly, sorry, as an idea? That's your verb.",
    },
    choose: [
      { name: "suggest", question: "Which is correct?", right: ["She suggested taking an auto.", "Yes: *suggest* + -ing."], wrong: [["She suggested me to take an auto.", "Never *suggest me to*."], ["She suggested to take an auto.", "*suggest* + -ing or *that*."], ["She suggested for taking an auto.", "No *for*."]] },
      { name: "explain", question: "Which is correct?", right: ["Could you explain the form to me?", "Yes: explain it *to* someone."], wrong: [["Could you explain me the form?", "Never *explain me*."], ["Could you explain to me about the form?", "No *about*."], ["Could you explain the form me?", "Needs *to*."]] },
      { name: "admit", question: "Rahul says sorry: it was his mistake. Best verb?", right: ["Rahul admitted that he had made a mistake.", "Yes: agreeing something bad is true."], wrong: [["Rahul claimed that he had made a mistake.", "*Claimed* suggests you doubt it."], ["Rahul insisted that he had made a mistake.", "*Insisted* is against resistance."], ["Rahul denied that he had made a mistake.", "That's the opposite."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. These are useful when you report a meeting or a call.",
      lines: ["She suggested taking the train.", "He pointed out that the price had gone up.", "The manager confirmed the date.", "Could you explain the process to me?", "I'll remind him to call you."],
    },
    message: {
      prompt: "Minutes of a team meeting. Tap every sentence with a **mistake in the verb pattern**. There are 4.",
      segments: [
        ok("Present: Anu, Ravi, Meera, Joseph.", "Correct.", true),
        err(1, "Anu mentioned about the delay in the Kochi order.", "**Anu mentioned the delay…** (no *about*)"),
        ok("Ravi pointed out that the supplier had changed.", "Correct."),
        err(2, "Meera suggested us to call the supplier today.", "**Meera suggested that we call the supplier today.** / **suggested calling**"),
        err(3, "Joseph explained us the new invoice format.", "**Joseph explained the new invoice format to us.**"),
        ok("Everyone agreed to send the report by Friday.", "Correct."),
        err(4, "Anu will reply the client tomorrow.", "**Anu will reply to the client tomorrow.**", true),
      ],
      ideas: ["mentioned about → mentioned", "suggested us to call → suggested that we call / suggested calling", "explained us the format → explained the format to us", "reply the client → reply to the client"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *My friend suggested me to learn typing.*", answers: ["My friend suggested that I learn typing.", "My friend suggested that I should learn typing.", "My friend suggested learning typing.", "My friend suggested I learn typing.", "My friend suggested I should learn typing."], why: "*suggested that I…* / *suggested learning*." },
      { name: "fix2", question: "Correct the sentence and type it: *She mentioned about the holiday.*", answers: ["She mentioned the holiday."], why: "No *about* after *mention*." },
    ],
    teach: {
      prompt: "Teach it: why use a verb other than “said”, and which patterns must you get right?",
      model: "Said is never wrong, but a sharper verb tells the listener how something was said: mentioned (briefly), pointed out (drew attention to a fact), suggested (an idea), admitted (agreed something bad was true), insisted (firmly), claimed (you're not sure it's true). Each verb has its own pattern. Suggest takes -ing or that: she suggested going, never suggested me to go. Explain it to me, never explain me. Mention it, never mention about it. Reply to me, never reply me. Remind, warn and advise take a person and to.",
    },
    exam: {
      sort: { question: "Correct or wrong?", columns: ["Correct", "Wrong"], rows: [["He suggested leaving early.", 0], ["He suggested me to leave early.", 1], ["She explained it to me.", 0], ["She explained me it.", 1]], why: "suggest + -ing; explain it to me." },
      tap: { question: "Tap the extra word.", text: "The teacher mentioned [about] the test on Monday.", why: "*mentioned the test*." },
      fix: { question: "Correct the sentence and type it: *Please reply me by Friday.*", answers: ["Please reply to me by Friday.", "Please reply by Friday."], why: "*reply to* someone." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "said-words.p-mention",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "He mentioned on the meeting.",
          "feedback": "No *on*."
        },
        {
          "text": "He mentioned the meeting.",
          "correct": true,
          "feedback": "Yes: no *about*."
        },
        {
          "text": "He mentioned about the meeting.",
          "feedback": "No *about* after *mention*."
        },
        {
          "text": "He mentioned to the meeting.",
          "feedback": "Not correct here."
        }
      ]
    },
    {
      "id": "said-words.p-reply",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Please reply my email.",
          "feedback": "Needs *to*."
        },
        {
          "text": "Please reply to my email.",
          "correct": true,
          "feedback": "Yes: *reply to*."
        },
        {
          "text": "Please reply on my email.",
          "feedback": "*reply to*."
        },
        {
          "text": "Please reply for my email.",
          "feedback": "*reply to*."
        }
      ]
    },
    {
      "id": "said-words.p-remind",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "Remind me for buy milk.",
          "feedback": "remind + person + *to*."
        },
        {
          "text": "Remind to me buy milk.",
          "feedback": "Wrong order."
        },
        {
          "text": "Remind me buying milk.",
          "feedback": "remind + person + *to*."
        },
        {
          "text": "Remind me to buy milk.",
          "correct": true,
          "feedback": "Yes: remind + person + to."
        }
      ]
    },
    {
      "id": "said-words.p-pointed",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "In a meeting, Joseph drew attention to a fact: the price had gone up. Best verb?",
      "options": [
        {
          "text": "promised",
          "feedback": "That means said he'd surely do it."
        },
        {
          "text": "denied",
          "feedback": "That means said it wasn't true."
        },
        {
          "text": "pointed out",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "complained",
          "feedback": "That means said he was unhappy."
        }
      ]
    },
    {
      "id": "said-words.p-claimed",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which verb suggests you don't fully believe the speaker?",
      "options": [
        {
          "text": "explained",
          "feedback": "That means made it clear."
        },
        {
          "text": "added",
          "feedback": "That means said one more thing."
        },
        {
          "text": "confirmed",
          "feedback": "That means said it was definite."
        },
        {
          "text": "claimed",
          "correct": true,
          "feedback": "Yes: *He claimed he was ill.*"
        }
      ]
    },
    {
      "id": "said-words.p-insist",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "She insisted me to pay for dinner.",
          "feedback": "Not correct."
        },
        {
          "text": "She insisted for paying dinner.",
          "feedback": "*insist on*."
        },
        {
          "text": "She insisted to pay for dinner.",
          "feedback": "*insist on* + -ing."
        },
        {
          "text": "She insisted on paying for dinner.",
          "correct": true,
          "feedback": "Yes: *insist on* + -ing."
        }
      ]
    },
    {
      "id": "said-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the extra word.",
      "text": "Ravi mentioned [about] his new job.",
      "explanation": "*mentioned his new job*.",
      "form": "tap"
    },
    {
      "id": "said-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the place where a word is missing.",
      "text": "I'll reply [you] tonight.",
      "explanation": "*reply to you*.",
      "form": "tap"
    },
    {
      "id": "said-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "The doctor suggested [me] to walk every day.",
      "explanation": "*suggested that I walk* / *suggested walking*.",
      "form": "tap"
    },
    {
      "id": "said-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "Could you explain [me] how this works?",
      "explanation": "*explain to me how…*",
      "form": "tap"
    },
    {
      "id": "said-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that doesn't fit: Amma just told you dinner is ready.",
      "text": "Amma [claimed] that dinner was ready.",
      "explanation": "Just *said* / *told me*: claimed suggests doubt.",
      "form": "tap"
    },
    {
      "id": "said-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the verb that doesn't fit: he said sorry for breaking it.",
      "text": "He [denied] that he had broken the vase and said sorry.",
      "explanation": "*admitted*.",
      "form": "tap"
    },
    {
      "id": "said-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "She mentioned it.",
          "answer": [
            0
          ]
        },
        {
          "label": "She mentioned about it.",
          "answer": [
            1
          ]
        },
        {
          "label": "Reply to me.",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "mention it; reply to.",
      "form": "table"
    },
    {
      "id": "said-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which verb fits?",
      "columns": [
        "admitted",
        "denied",
        "promised"
      ],
      "rows": [
        {
          "label": "said it was his fault",
          "answer": [
            0
          ]
        },
        {
          "label": "said it wasn't true",
          "answer": [
            1
          ]
        },
        {
          "label": "said he would surely do it",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Matching meanings.",
      "form": "table"
    },
    {
      "id": "said-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Correct or wrong?",
      "columns": [
        "Correct",
        "Wrong"
      ],
      "rows": [
        {
          "label": "He suggested leaving.",
          "answer": [
            0
          ]
        },
        {
          "label": "He suggested me to leave.",
          "answer": [
            1
          ]
        },
        {
          "label": "She insisted on helping.",
          "answer": [
            0
          ]
        },
        {
          "label": "She explained me it.",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "suggest + -ing; insist on; explain it to me.",
      "form": "table"
    },
    {
      "id": "said-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *Please reply me today.*",
      "fields": [
        {
          "answers": [
            "Please reply to me today.",
            "Please reply today."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*reply to*.",
      "form": "fix"
    },
    {
      "id": "said-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *He mentioned about the problem.*",
      "fields": [
        {
          "answers": [
            "He mentioned the problem."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *about*.",
      "form": "fix"
    },
    {
      "id": "said-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Can you explain me the rules?*",
      "fields": [
        {
          "answers": [
            "Can you explain the rules to me?",
            "Could you explain the rules to me?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*explain the rules to me*.",
      "form": "fix"
    },
    {
      "id": "said-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *She suggested me to rest.*",
      "fields": [
        {
          "answers": [
            "She suggested that I rest.",
            "She suggested that I should rest.",
            "She suggested I rest.",
            "She suggested I should rest.",
            "She suggested resting.",
            "She advised me to rest."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*suggested that I rest* / *advised me to rest*.",
      "form": "fix"
    },
    {
      "id": "said-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *My father insisted to drive me.*",
      "fields": [
        {
          "answers": [
            "My father insisted on driving me.",
            "My father insisted that he drive me.",
            "My father insisted that he would drive me."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*insist on* + -ing.",
      "form": "fix"
    },
    {
      "id": "said-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Report it with a sharper verb and type it: *Meena said, \"Don't forget to lock the door.\"* (Meena … me …)",
      "fields": [
        {
          "answers": [
            "Meena reminded me to lock the door.",
            "Meena told me to lock the door.",
            "Meena told me not to forget to lock the door."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*remind* + person + *to*.",
      "form": "fix"
    },
    {
      "id": "said-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Why is *She mentioned about the trip* wrong? Correct it. [2]",
      "modelAnswer": "Mention takes its object directly, with no about.\nSay: She mentioned the trip.",
      "form": "short"
    },
    {
      "id": "said-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "What is the difference between *admitted* and *claimed*? [2]",
      "modelAnswer": "Admitted means agreed that something bad was true, like a mistake.\nClaimed means said it was true, but you're not sure it is.",
      "form": "short"
    },
    {
      "id": "said-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Give the correct pattern for *suggest* and *explain*, with an example and a common wrong form of each. [3]",
      "modelAnswer": "Suggest takes -ing or that: She suggested taking the bus.\nNever suggested me to take the bus.\nExplain it to someone: He explained the plan to me, never explained me the plan.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
