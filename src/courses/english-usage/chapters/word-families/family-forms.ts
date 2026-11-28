import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 17 (Say it better: everyday upgrades). Word families: decide, decision, decisive, decisively.

export const familyForms: Topic = {
  id: "family-forms",
  ...usageLesson("family-forms", {
    title: "Word families: decide, decision, decisive",
    summary: "One word, four jobs: the verb (decide), the noun (decision), the describing word (decisive) and the -ly word (decisively); the endings that show the job (-tion, -ment, -ness, -ance for things; -ful, -able, -ive, -al for describing; -ly for how); choosing the right form for its place in the sentence; and slips like I took a decide, He is very success, I'm confidence, Thanks for your explain and She spoke clear.",
    notes: [
      {
        heading: "One word, four jobs",
        text: "Many English words come in a family. Each member does a different job in a sentence:\n- **decide** (verb, an action): *We need to **decide** today.*\n- **decision** (noun, a thing): *It was a hard **decision**.*\n- **decisive** (describing a person or thing): *She's very **decisive**.*\n- **decisively** (how something is done): *He acted **decisively**.*",
      },
      {
        heading: "Endings tell you the job",
        text: "**Things (nouns):** -tion / -sion (decision, information), -ment (improvement), -ness (kindness), -ance / -ence (performance, confidence), -ity (ability)\n**Describing words:** -ful (successful), -able (comfortable), -ive (creative), -al (personal), -ent (confident)\n**How (adverbs):** -ly (clearly, quickly, carefully)",
      },
      {
        heading: "Families you'll use every day",
        text: "- succeed · **success** · **successful** · successfully\n- explain · **explanation** · —\n- improve · **improvement** · —\n- — · **confidence** · **confident** · confidently\n- comfort · comfort · **comfortable** · comfortably\n- create · **creation** · **creative** · creatively\n- clear · clarity · **clear** · **clearly**",
      },
      {
        heading: "Pick the form that fits the place",
        tone: "tip",
        text: "Ask what the gap needs:\n- after **a / the / your**: a thing → *your **explanation***\n- after **very / is / feel**: a describing word → *very **successful***, *I feel **confident***\n- after a verb, saying **how**: an -ly word → *speak **clearly***\n- after **to / will / can**: an action → *we need to **improve***",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *I took a decide.* → **I made a decision.**\n- *He is very success.* → **He is very successful.**\n- *I'm confidence about the interview.* → **I'm confident about the interview.**\n- *Thanks for your explain.* → **Thanks for your explanation.**\n- *She spoke very clear.* → **She spoke very clearly.**",
      },
    ],
    sheet: {
      definitions: [
        { term: "decide / decision", meaning: "Action / thing." },
        { term: "decisive / decisively", meaning: "Describing / how." },
        { term: "-tion, -ment, -ness, -ance", meaning: "Usually things (nouns)." },
        { term: "-ful, -able, -ive / -ly", meaning: "Describing / how." },
      ],
      points: ["After a / the / your: a thing.", "After very / is / feel: a describing word.", "After a verb, saying how: -ly."],
      mistakes: ["took a decide", "very success", "I'm confidence", "your explain", "spoke clear"],
      tip: "When you learn a new word, learn its family too.",
    },
    choose: [
      { name: "decision", question: "*It was a difficult ___.*", right: ["decision", "Yes: after *a difficult*, a thing."], wrong: [["decide", "That's the action."], ["decisive", "That's a describing word."], ["decisively", "That's how."]] },
      { name: "successful", question: "Which is correct?", right: ["Her business is very successful.", "Yes: after *very*, a describing word."], wrong: [["Her business is very success.", "*successful*."], ["Her business is very succeed.", "*successful*."], ["Her business is very successfully.", "*-ly* describes how something is done."]] },
      { name: "clearly", question: "*Please speak ___ so everyone can hear.*", right: ["clearly", "Yes: how you speak."], wrong: [["clear", "After a verb, saying how: *clearly*."], ["clarity", "That's a thing."], ["clearness", "Not natural here."]] },
    ],
    speak: {
      prompt: "Listen, then say each line. Notice which family member each sentence uses.",
      lines: ["We need to decide today.", "It was a hard decision.", "She's very successful.", "I feel confident about the interview.", "Please speak clearly."],
    },
    orders: [
      { name: "ord1", question: "Put the words in order.", answers: ["Thank you for your explanation."], why: "After *your*: a thing (*explanation*)." },
      { name: "ord2", question: "Put the words in order.", answers: ["She answered the questions confidently."], why: "How she answered: *confidently*." },
    ],
    message: {
      prompt: "Feedback after an interview. Tap every sentence with the **wrong family member**. There are 4.",
      segments: [
        ok("Dear Ms Varghese,", "Correct.", true),
        err(1, "Thank you for your clear explain of the role.", "**…your clear explanation of the role.**"),
        err(2, "I felt very confidence during the interview.", "**I felt very confident…**"),
        ok("I'm sure I can contribute to the team.", "Correct."),
        err(3, "In my last job, I made a big improve to our process.", "**…a big improvement…**"),
        err(4, "I look forward to hearing your decide.", "**…hearing your decision.**"),
        ok("Kind regards, Anu", "Correct.", true),
      ],
      ideas: ["explain → explanation", "confidence → confident", "improve → improvement", "decide → decision"],
    },
    fixes: [
      { name: "fix1", question: "Correct the sentence and type it: *He is very success in his job.*", answers: ["He is very successful in his job.", "He's very successful in his job."], why: "After *very*: *successful*." },
      { name: "fix2", question: "Correct the sentence and type it: *I took a decide to move to Pune.*", answers: ["I made a decision to move to Pune.", "I took a decision to move to Pune.", "I decided to move to Pune."], why: "*made a decision* / *decided*." },
    ],
    teach: {
      prompt: "Teach it: what is a word family, and how do you choose the right member?",
      model: "Many words come in a family where each member does a different job: decide is the action, decision is the thing, decisive describes, and decisively says how. Endings help: -tion, -ment, -ness and -ance usually mean a thing; -ful, -able and -ive describe; -ly says how. Choose by the place in the sentence: after a or your use a thing (your explanation), after very or feel use a describing word (very successful, I feel confident), and after a verb saying how use -ly (speak clearly).",
    },
    exam: {
      sort: { question: "Thing or describing word?", columns: ["thing (noun)", "describing word"], rows: [["success", 0], ["successful", 1], ["confidence", 0], ["confident", 1]], why: "success and confidence are things; successful and confident describe." },
      tap: { question: "Tap the wrong word.", text: "Thanks for your [explain] of the rules.", why: "*explanation*." },
      fix: { question: "Correct the sentence and type it: *Please drive careful.*", answers: ["Please drive carefully."], why: "How you drive: *carefully*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "family-forms.p-decide",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*We need to ___ by Friday.*",
      "options": [
        {
          "text": "decisively",
          "feedback": "How."
        },
        {
          "text": "decisive",
          "feedback": "A describing word."
        },
        {
          "text": "decision",
          "feedback": "A thing."
        },
        {
          "text": "decide",
          "correct": true,
          "feedback": "Yes: after *to*, the action."
        }
      ]
    },
    {
      "id": "family-forms.p-success",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "*Her new shop is a big ___.*",
      "options": [
        {
          "text": "successful",
          "feedback": "A describing word."
        },
        {
          "text": "success",
          "correct": true,
          "feedback": "Yes: after *a big*, a thing."
        },
        {
          "text": "succeed",
          "feedback": "An action."
        },
        {
          "text": "successfully",
          "feedback": "How."
        }
      ]
    },
    {
      "id": "family-forms.p-confident",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Which is correct?",
      "options": [
        {
          "text": "I feel confide about the exam.",
          "feedback": "*confident*."
        },
        {
          "text": "I feel confidently about the exam.",
          "feedback": "*confident*."
        },
        {
          "text": "I feel confidence about the exam.",
          "feedback": "*confident*."
        },
        {
          "text": "I feel confident about the exam.",
          "correct": true,
          "feedback": "Yes: after *feel*, a describing word."
        }
      ]
    },
    {
      "id": "family-forms.p-explanation",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "*Thank you for your clear ___.*",
      "options": [
        {
          "text": "explaining clear",
          "feedback": "Not natural."
        },
        {
          "text": "explain",
          "feedback": "An action."
        },
        {
          "text": "explained",
          "feedback": "Not after *your clear*."
        },
        {
          "text": "explanation",
          "correct": true,
          "feedback": "Yes: after *your clear*, a thing."
        }
      ]
    },
    {
      "id": "family-forms.p-carefully",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "*Please drive ___.*",
      "options": [
        {
          "text": "carefulness",
          "feedback": "A thing."
        },
        {
          "text": "careful",
          "feedback": "After a verb, saying how: *carefully*."
        },
        {
          "text": "care",
          "feedback": "A thing."
        },
        {
          "text": "carefully",
          "correct": true,
          "feedback": "Yes: how you drive."
        }
      ]
    },
    {
      "id": "family-forms.p-comfortable",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Which is correct?",
      "options": [
        {
          "text": "This chair is very comfortable.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "This chair is very comfortably.",
          "feedback": "*comfortable*."
        },
        {
          "text": "This chair is very comfort.",
          "feedback": "*comfortable*."
        },
        {
          "text": "This chair is very comforting able.",
          "feedback": "Not a word."
        }
      ]
    },
    {
      "id": "family-forms.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "He is very [success] in business.",
      "explanation": "*successful*.",
      "form": "tap"
    },
    {
      "id": "family-forms.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the wrong word.",
      "text": "Thanks for your [explain].",
      "explanation": "*explanation*.",
      "form": "tap"
    },
    {
      "id": "family-forms.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "I made a big [improve] in my English.",
      "explanation": "*improvement*.",
      "form": "tap"
    },
    {
      "id": "family-forms.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the wrong word.",
      "text": "She spoke very [clear] at the meeting.",
      "explanation": "*clearly*.",
      "form": "tap"
    },
    {
      "id": "family-forms.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "I am [confidence] that we will win.",
      "explanation": "*confident*.",
      "form": "tap"
    },
    {
      "id": "family-forms.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the wrong word.",
      "text": "We need to [decision] quickly.",
      "explanation": "*decide*.",
      "form": "tap"
    },
    {
      "id": "family-forms.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Action or thing?",
      "columns": [
        "action (verb)",
        "thing (noun)"
      ],
      "rows": [
        {
          "label": "decide",
          "answer": [
            0
          ]
        },
        {
          "label": "decision",
          "answer": [
            1
          ]
        },
        {
          "label": "improve",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "decide, improve are actions; decision is a thing.",
      "form": "table"
    },
    {
      "id": "family-forms.p-sort-a",
      "kind": "grid",
      "marks": 4,
      "level": "average",
      "question": "Describing word or how?",
      "columns": [
        "describing",
        "how (-ly)"
      ],
      "rows": [
        {
          "label": "careful",
          "answer": [
            0
          ]
        },
        {
          "label": "carefully",
          "answer": [
            1
          ]
        },
        {
          "label": "clear",
          "answer": [
            0
          ]
        },
        {
          "label": "clearly",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "-ly says how.",
      "form": "table"
    },
    {
      "id": "family-forms.p-sort-d",
      "kind": "grid",
      "marks": 3,
      "level": "difficult",
      "question": "Which form fits?",
      "columns": [
        "success",
        "successful",
        "successfully"
      ],
      "rows": [
        {
          "label": "It was a big ___.",
          "answer": [
            0
          ]
        },
        {
          "label": "She is very ___.",
          "answer": [
            1
          ]
        },
        {
          "label": "He ___ finished the race.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Thing, describing, how.",
      "form": "table"
    },
    {
      "id": "family-forms.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Correct the sentence and type it: *She is very creative person.*",
      "fields": [
        {
          "answers": [
            "She is a very creative person.",
            "She's a very creative person.",
            "She is very creative."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*a very creative person*.",
      "form": "fix"
    },
    {
      "id": "family-forms.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "It was a good decision."
      ],
      "explanation": "After *a good*: a thing.",
      "form": "fix"
    },
    {
      "id": "family-forms.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *Thank you for your explain.*",
      "fields": [
        {
          "answers": [
            "Thank you for your explanation."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*explanation*.",
      "form": "fix"
    },
    {
      "id": "family-forms.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *I'm confidence about the test.*",
      "fields": [
        {
          "answers": [
            "I'm confident about the test.",
            "I am confident about the test."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*confident*.",
      "form": "fix"
    },
    {
      "id": "family-forms.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "He explained the plan very clearly."
      ],
      "explanation": "How he explained: *clearly*.",
      "form": "fix"
    },
    {
      "id": "family-forms.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Correct the sentence and type it: *We made a lot of improve this year.*",
      "fields": [
        {
          "answers": [
            "We made a lot of improvements this year.",
            "We made a lot of improvement this year.",
            "We improved a lot this year."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*improvement(s)*.",
      "form": "fix"
    },
    {
      "id": "family-forms.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the four family members of *decide*. [2]",
      "modelAnswer": "Decide is the action and decision is the thing.\nDecisive describes, and decisively says how.",
      "form": "short"
    },
    {
      "id": "family-forms.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How do you know which form to use after *very*? Give an example. [2]",
      "modelAnswer": "After very, you need a describing word, not a thing or an action.\nFor example: very successful, not very success.",
      "form": "short"
    },
    {
      "id": "family-forms.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Correct three: *very success*, *your explain*, *spoke clear*. [3]",
      "modelAnswer": "Very success becomes very successful.\nYour explain becomes your explanation.\nSpoke clear becomes spoke clearly.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
