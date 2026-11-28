import type { Topic } from "../../schema";
import { err, ok, usageLesson } from "../../lesson";

// Say It Well, Unit 17 (Say it better: everyday upgrades). Precise words for people's character instead of "nice".

export const peopleWords: Topic = {
  id: "people-words",
  ...usageLesson("people-words", {
    title: "Describing people: better than “nice”",
    summary: "Saying what kind of person someone is, not just that they're nice: kind, helpful, considerate, thoughtful, warm, easygoing, genuine, approachable, generous, reliable, punctual, resourceful; polite ways to describe difficult people (reserved, strict, blunt, stubborn); and words that mean something different outside India (simple, innocent, smart, homely).",
    notes: [
      {
        heading: "Nice how?",
        text: "*My new manager is nice* could mean many things. Say which:\n- She's **approachable**: you can ask her anything.\n- She's **considerate**: she thinks about how others feel.\n- She's **reliable**: she does what she says.\nOne precise word, then an example, is the strongest way to describe someone.",
      },
      {
        heading: "Words for good qualities",
        text: "**Everyday** (safe anywhere):\n- **kind / helpful**: wants to help others\n- **friendly**: easy to talk to, welcoming\n- **honest**: tells the truth\n- **patient**: doesn't get angry when waiting or explaining\n- **hard-working**: works with effort\n**Upgrade** (adds detail):\n- **considerate / thoughtful**: thinks about others' feelings and needs\n- **warm**: friendly in a way that makes you feel welcome\n- **easygoing**: relaxed, not easily upset\n- **genuine**: honest and real, not pretending\n- **approachable**: easy to go to with a question\n- **generous**: happy to give time or money\n- **reliable / punctual**: does what they promise / always on time\n**Advanced** (for writing and reviews):\n- **resourceful**: finds clever ways to solve problems\n- **articulate**: expresses ideas clearly",
      },
      {
        heading: "Describing difficult people politely",
        text: "Choose a fair, gentle word, especially at work:\n- quiet, not rude → **reserved**\n- hard rules → **strict**\n- says things directly, sometimes too directly → **blunt**\n- won't change their mind → **stubborn**\n- changes mood often → **moody**\nSoften with **a bit**: *He can be a bit blunt.*",
      },
      {
        heading: "Words that mean something different outside India",
        tone: "tip",
        text: "- **simple** about a person can sound like *not clever* abroad. Say **down-to-earth** or **modest**.\n- **innocent** means *not guilty*. For someone who trusts easily, say **naive** or **trusting**.\n- **smart** can mean *clever* or *well-dressed*, and listeners may pick the wrong one. Add context: **smartly dressed** or **very bright**.\n- **homely** food is a compliment, but **a homely person** means plain-looking in American English. Say **warm** or **family-loving**.",
      },
      {
        heading: "Does this sound natural?",
        tone: "example",
        text: "- *Ravi is very reliable; he never misses a deadline.* Natural: a word and an example.\n- *My neighbour is benevolent.* A bit much for everyday speech: say **kind** or **generous**.\n- *Our teacher is breathtaking.* Odd: breathtaking is for views.\n- *She's nice.* Fine, but tells us little.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- *He is a very simple person* (meaning modest) → **He's very down-to-earth.**\n- *She is very innocent* (meaning trusting) → **She's very trusting.**\n- *He is very rude* (when he's only quiet) → **He's quite reserved.**\n- *My boss is a punctual* → **My boss is punctual.** (an adjective, no *a*)",
      },
    ],
    sheet: {
      definitions: [
        { term: "considerate", meaning: "Thinks about others' feelings and needs." },
        { term: "approachable", meaning: "Easy to go to with a question." },
        { term: "reliable", meaning: "Does what they promise." },
        { term: "reserved", meaning: "Quiet and private (a fair word, not rude)." },
      ],
      points: ["Say which kind of nice: a word plus an example.", "Be fair about difficult people: reserved, strict, blunt.", "Simple and innocent can be misread outside India."],
      mistakes: ["a very simple person (meaning modest)", "very innocent (meaning trusting)", "rude for someone who's only quiet"],
      tip: "Word + example: She's patient. She explained it three times without a sigh.",
    },
    choose: [
      { name: "manager", question: "Your manager is always happy to answer questions. Best word?", right: ["approachable", "Yes: easy to go to with a question."], wrong: [["punctual", "That means always on time."], ["stubborn", "That means won't change their mind."], ["reserved", "That means quiet and private."]] },
      { name: "simple", question: "For an international colleague, which describes a modest, unshowy person best?", right: ["He's very down-to-earth.", "Yes: clear everywhere."], wrong: [["He's a very simple person.", "Can sound like *not clever* abroad."], ["He's very innocent.", "*Innocent* means not guilty."], ["He's very homely.", "Can mean plain-looking in American English."]] },
      { name: "fair", question: "A new colleague hardly talks in meetings. Which is the fairest description?", right: ["She's quite reserved.", "Yes: fair and polite."], wrong: [["She's rude.", "Quiet isn't rude."], ["She's moody.", "That means changing mood often."], ["She's stubborn.", "That means won't change her mind."]] },
    ],
    speak: {
      prompt: "Listen, then say each line: a precise word, then an example.",
      lines: ["She's very approachable; you can ask her anything.", "Ravi is reliable; he never misses a deadline.", "My father is very down-to-earth.", "He's quite reserved in meetings.", "Thank you for being so patient with me."],
    },
    message: {
      prompt: "A farewell card for a colleague. Tap every sentence where a word **doesn't fit** or could be **misread**. There are 4.",
      segments: [
        ok("Dear Meera,", "Correct.", true),
        ok("Thank you for three wonderful years.", "Correct."),
        err(1, "You were always so innocent with new joiners.", "*Innocent* means not guilty: **You were always so patient with new joiners.**"),
        ok("You never missed a deadline; you're the most reliable person I know.", "Correct: a word and an example."),
        err(2, "Your presentations were breathtaking.", "*Breathtaking* is for views: **Your presentations were clear and engaging.**"),
        err(3, "And you're such a simple person.", "Can sound like *not clever*: **And you're so down-to-earth.**"),
        err(4, "Even when the client was rude, you stayed a punctual.", "Wrong word and *a*: **you stayed calm**."),
        ok("We'll miss you. All the best!", "Correct.", true),
      ],
      ideas: ["innocent → patient", "breathtaking presentations → clear and engaging", "simple person → down-to-earth", "stayed a punctual → stayed calm"],
    },
    fixes: [
      { name: "fix1", question: "Rewrite for an international reader and type it: *My father is a very simple man.* (you mean modest)", answers: ["My father is very down-to-earth.", "My father is a very down-to-earth man.", "My father is very modest.", "My father is a very modest man."], why: "*Down-to-earth* / *modest*." },
      { name: "fix2", question: "Use one word for *always on time* and type the sentence: *Anil is always on time.*", answers: ["Anil is punctual.", "Anil is very punctual.", "Anil is always punctual."], why: "*Punctual*." },
    ],
    teach: {
      prompt: "Teach it: how do you describe a person better than “nice”?",
      model: "Say which kind of nice, then give an example. Kind, helpful and friendly are everyday words. Considerate, approachable, reliable, generous and easygoing add detail, and resourceful or articulate suit writing. For difficult people, choose fair words like reserved, strict or blunt, and soften with a bit. Be careful with simple and innocent: outside India they can mean not clever and not guilty, so say down-to-earth or trusting.",
    },
    exam: {
      sort: { question: "Good quality, or a polite word for a difficult one?", columns: ["good quality", "difficult"], rows: [["considerate", 0], ["stubborn", 1], ["resourceful", 0], ["blunt", 1]], why: "Considerate and resourceful are praise; stubborn and blunt are fair words for difficult traits." },
      tap: { question: "Tap the word an international reader might misread.", text: "Our new principal is very [simple] and kind.", why: "Say *down-to-earth* or *modest*." },
      fix: { question: "Use one word for *thinks about other people's feelings* and type the sentence: *My flatmate thinks about other people's feelings.*", answers: ["My flatmate is considerate.", "My flatmate is very considerate.", "My flatmate is thoughtful.", "My flatmate is very thoughtful."], why: "*Considerate* / *thoughtful*." },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "people-words.p-time",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Anil is always on time. He's:",
      "options": [
        {
          "text": "generous",
          "feedback": "That's about giving."
        },
        {
          "text": "patient",
          "feedback": "That's about not getting angry."
        },
        {
          "text": "punctual",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "reserved",
          "feedback": "That's quiet and private."
        }
      ]
    },
    {
      "id": "people-words.p-help",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Your neighbour often thinks about what others need. She's:",
      "options": [
        {
          "text": "stubborn",
          "feedback": "That's won't change her mind."
        },
        {
          "text": "blunt",
          "feedback": "That's too direct."
        },
        {
          "text": "moody",
          "feedback": "That's changing mood often."
        },
        {
          "text": "considerate",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "people-words.p-modest",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "For an international reader, which describes a modest, unshowy person?",
      "options": [
        {
          "text": "She's very down-to-earth.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "She's very homely.",
          "feedback": "Can mean plain-looking in American English."
        },
        {
          "text": "She's very simple.",
          "feedback": "Can sound like *not clever* abroad."
        },
        {
          "text": "She's very innocent.",
          "feedback": "*Innocent* = not guilty."
        }
      ]
    },
    {
      "id": "people-words.p-quiet",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Fairest word for a colleague who rarely speaks in meetings?",
      "options": [
        {
          "text": "stubborn",
          "feedback": "That's won't change their mind."
        },
        {
          "text": "lazy",
          "feedback": "Unfair: you don't know that."
        },
        {
          "text": "rude",
          "feedback": "Quiet isn't rude."
        },
        {
          "text": "reserved",
          "correct": true,
          "feedback": "Yes: fair and polite."
        }
      ]
    },
    {
      "id": "people-words.p-natural",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "Does this sound natural? *My uncle is benevolent.*",
      "options": [
        {
          "text": "Odd: uncles can't be described.",
          "feedback": "They can: kind, generous."
        },
        {
          "text": "Natural: it's the best everyday word.",
          "feedback": "It's formal and rare in speech."
        },
        {
          "text": "Natural, and better than kind.",
          "feedback": "*Kind* is more natural here."
        },
        {
          "text": "A bit much: *My uncle is kind* or *generous* is more natural.",
          "correct": true,
          "feedback": "Yes: *benevolent* is very formal."
        }
      ]
    },
    {
      "id": "people-words.p-solve",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "She always finds a clever way out when things go wrong. Best word?",
      "options": [
        {
          "text": "resourceful",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "approachable",
          "feedback": "That's easy to ask."
        },
        {
          "text": "reserved",
          "feedback": "That's quiet and private."
        },
        {
          "text": "punctual",
          "feedback": "That's always on time."
        }
      ]
    },
    {
      "id": "people-words.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that doesn't fit a person.",
      "text": "Our coach is [breathtaking] and very patient.",
      "explanation": "Breathtaking is for views.",
      "form": "tap"
    },
    {
      "id": "people-words.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the word that's unfair: he's only quiet.",
      "text": "Rahul doesn't say much; he's quite [rude].",
      "explanation": "*reserved*.",
      "form": "tap"
    },
    {
      "id": "people-words.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the word an international reader might misread.",
      "text": "My grandmother is a very [simple] woman.",
      "explanation": "*down-to-earth* / *modest*.",
      "form": "tap"
    },
    {
      "id": "people-words.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the extra word.",
      "text": "Our driver is [a] punctual.",
      "explanation": "*punctual* is an adjective: no *a*.",
      "form": "tap"
    },
    {
      "id": "people-words.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that means the opposite of what the writer wants.",
      "text": "She's very [stubborn]; she listens and changes her plan easily.",
      "explanation": "Changes easily: *flexible* / *open-minded*.",
      "form": "tap"
    },
    {
      "id": "people-words.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the word that's wrong here: she trusts everyone.",
      "text": "My sister is so [innocent]; she believes every message she gets.",
      "explanation": "*trusting* / *naive*.",
      "form": "tap"
    },
    {
      "id": "people-words.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Good quality or difficult?",
      "columns": [
        "good quality",
        "difficult"
      ],
      "rows": [
        {
          "label": "generous",
          "answer": [
            0
          ]
        },
        {
          "label": "moody",
          "answer": [
            1
          ]
        },
        {
          "label": "reliable",
          "answer": [
            0
          ]
        }
      ],
      "explanation": "Moody = changes mood often.",
      "form": "table"
    },
    {
      "id": "people-words.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which word fits?",
      "columns": [
        "punctual",
        "approachable",
        "generous"
      ],
      "rows": [
        {
          "label": "always on time",
          "answer": [
            0
          ]
        },
        {
          "label": "easy to ask questions",
          "answer": [
            1
          ]
        },
        {
          "label": "happy to give",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Matching meanings.",
      "form": "table"
    },
    {
      "id": "people-words.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Clear everywhere, or could be misread abroad?",
      "columns": [
        "clear",
        "could be misread"
      ],
      "rows": [
        {
          "label": "down-to-earth",
          "answer": [
            0
          ]
        },
        {
          "label": "very simple",
          "answer": [
            1
          ]
        },
        {
          "label": "trusting",
          "answer": [
            0
          ]
        },
        {
          "label": "very innocent",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Simple and innocent change meaning outside India.",
      "form": "table"
    },
    {
      "id": "people-words.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Use one word for *always on time* and type the sentence: *Our teacher is always on time.*",
      "fields": [
        {
          "answers": [
            "Our teacher is punctual.",
            "Our teacher is very punctual.",
            "Our teacher is always punctual."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Punctual*.",
      "form": "fix"
    },
    {
      "id": "people-words.p-fix-e2",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Use one word for *happy to give time and money* and type the sentence: *My aunt is happy to give time and money.*",
      "fields": [
        {
          "answers": [
            "My aunt is generous.",
            "My aunt is very generous.",
            "My aunt is really generous."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Generous*.",
      "form": "fix"
    },
    {
      "id": "people-words.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Correct the sentence and type it: *My manager is a approachable.*",
      "fields": [
        {
          "answers": [
            "My manager is approachable.",
            "My manager is very approachable."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "No *a* before an adjective alone.",
      "form": "fix"
    },
    {
      "id": "people-words.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Rewrite for an international reader and type it: *He is a very simple person.* (you mean modest)",
      "fields": [
        {
          "answers": [
            "He is very down-to-earth.",
            "He's very down-to-earth.",
            "He is a very down-to-earth person.",
            "He's a very down-to-earth person.",
            "He is very modest.",
            "He's very modest.",
            "He is a very modest person.",
            "He's a very modest person."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Down-to-earth* / *modest*.",
      "form": "fix"
    },
    {
      "id": "people-words.p-fix-d1",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Make it fair and polite and type it: *Our new boss is rude.* (she's only quiet)",
      "fields": [
        {
          "answers": [
            "Our new boss is reserved.",
            "Our new boss is quite reserved.",
            "Our new boss is a bit reserved."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Reserved*.",
      "form": "fix"
    },
    {
      "id": "people-words.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Rewrite and type it: *She is very innocent.* (you mean she trusts everyone)",
      "fields": [
        {
          "answers": [
            "She is very trusting.",
            "She's very trusting.",
            "She is very naive.",
            "She's very naive."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "*Trusting* / *naive*.",
      "form": "fix"
    },
    {
      "id": "people-words.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give two precise words for a good colleague and say what each means. [2]",
      "modelAnswer": "Reliable means does what they promise.\nApproachable means easy to go to with a question (or punctual, considerate).",
      "form": "short"
    },
    {
      "id": "people-words.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "Why might *He's a very simple person* be misread outside India? [2]",
      "modelAnswer": "Outside India, simple about a person can sound like not clever.\nSay down-to-earth or modest instead.",
      "form": "short"
    },
    {
      "id": "people-words.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "Describe someone you know with one precise word and an example, and say why this is better than *nice*. [3]",
      "modelAnswer": "A precise word, e.g. My friend is very patient.\nAn example: she explained the form to me three times without getting annoyed.\nNice only says you like them; the word and example show what they are like.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
