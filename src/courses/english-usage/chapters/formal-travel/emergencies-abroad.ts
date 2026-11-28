import type { Topic } from "../../schema";
import { usageLesson } from "../../lesson";

// Say It Well, Unit 34 (Formal: moving and travelling). Emergencies abroad.
// Communication only: never medical or legal advice.

export const emergenciesAbroad: Topic = {
  id: "emergencies-abroad",
  ...usageLesson("emergencies-abroad", {
    title: "Emergencies abroad: calling for help",
    summary: "What to say when something goes badly wrong away from home: knowing the emergency number (112 in India and much of Europe, 999 in the UK, 911 in the US and Canada), the order of an emergency call (which service; where you are, as exactly as possible; what happened; how many people and how they are; your phone number), answering the operator's questions and following instructions, describing a location with landmarks, a lost passport (report it to the police and contact your country's embassy or consulate), and slips like panicking and shouting, giving the address last, and hanging up before the operator says so.",
    workshop: "Put an emergency call in order, then make one with the coach.",
    notes: [
      {
        heading: "Know the number",
        text: "- **112**: India and much of Europe\n- **999**: the UK (112 works too)\n- **911**: the US and Canada\nSave the local number in your phone **the day you arrive**.",
      },
      {
        heading: "The order of the call",
        text: "The operator asks: **Which service do you need? Police, fire or ambulance?**\n1. **Service**: *Ambulance, please.*\n2. **Where**: *I'm at 24 King Street, outside the post office.*\n3. **What happened**: *An old man has fallen and isn't moving.*\n4. **Who and how**: *One person. He's breathing, but he isn't answering.*\n5. **Your number**: *My number is…*\nThen **listen and follow instructions**. **Don't hang up** until they tell you.",
      },
      {
        heading: "Where you are",
        text: "Location is the most important thing. If you don't know the address:\n- **landmarks**: *opposite the big supermarket, near the bus station*\n- **road names** from signs\n- the **map app** on your phone\n- **I'm on the motorway heading north, just after junction 12.**",
      },
      {
        heading: "Lost passport, and other help",
        text: "- Lost or stolen passport: **report it to the police** and get a report, then **contact your country's embassy or consulate**: *I've lost my passport. What do I need to do?*\n- Not an emergency? Use the non-emergency police number or ask at your hotel.",
      },
      {
        heading: "Common mistakes",
        tone: "mistake",
        text: "- Shouting a long story → **calm, short, in order**\n- Giving the location last, or not at all\n- Hanging up too early\n- Not knowing the local number\n- *Come fast, accident!* → **Ambulance, please. A cyclist has been hit by a car at…**",
      },
    ],
    sheet: {
      definitions: [
        { term: "operator", meaning: "The person who answers an emergency call." },
        { term: "landmark", meaning: "A place that's easy to recognise: a big shop, a station." },
        { term: "embassy / consulate", meaning: "Your country's office abroad that helps its citizens." },
      ],
      points: ["112 / 999 / 911: save the local number.", "Service, where, what, who and how, your number.", "Follow instructions; don't hang up first."],
      mistakes: ["shouting a long story", "location last", "hanging up early"],
      tip: "Location first: they can't help if they can't find you.",
    },
    choose: [
      { name: "number", question: "You're in the UK. Which number do you call in an emergency?", right: ["999 (112 also works)", "Yes."], wrong: [["911", "That's the US and Canada."], ["100", "Not in the UK."], ["any number", "Know it."]] },
      { name: "order", question: "What does the operator need early, apart from the service?", right: ["where you are", "Yes: location."], wrong: [["your life story", "No."], ["your opinion of the driver", "No."], ["your passport number", "Not first."]] },
      { name: "passport", question: "Your passport is stolen in another country. What do you do?", right: ["report it to the police, then contact your country's embassy or consulate", "Yes."], wrong: [["buy a new one at the airport", "No."], ["do nothing until you fly", "No."], ["ask a stranger to lend you theirs", "Never."]] },
    ],
    talk: {
      task: "You see a **cyclist knocked down by a car** on **King Street**, outside the **post office**. He's awake but can't move his leg. Listen to the operator and give the information in order.",
      seconds: [20, 60],
      ask: [
        "Operator: Emergency, which service do you need?",
        "Operator: What's the exact location, and what's happened?",
      ],
      cues: [
        { label: "Service", hint: "*Ambulance, please.*" },
        { label: "Where", hint: "*King Street, outside the post office*" },
        { label: "What happened", hint: "*A cyclist has been hit by a car.*" },
        { label: "How he is", hint: "*He's awake, but…*" },
        { label: "Your number", hint: "*My number is…*" },
      ],
      parts: [
        { label: "The service", pattern: /\bambulance\b/i, missing: "Say which service: *Ambulance, please.*" },
        { label: "Where", pattern: /\bKing Street\b/i, missing: "Give the location: King Street." },
        { label: "A landmark", pattern: /\bpost office\b/i, missing: "Add the landmark: outside the post office." },
        { label: "How he is", pattern: /\b(?:awake|conscious|breathing|can't move|cannot move)\b/i, missing: "Say how he is: awake, can't move his leg." },
      ],
      checklist: ["The service first.", "The location, with a landmark.", "What happened, and how he is.", "My number.", "Calm and short."],
      model: ["Ambulance, please.", "I'm on King Street, outside the post office.", "A cyclist has been hit by a car. He's awake and breathing, but he can't move his leg, and it's bleeding a little.", "My number is 07700 900123. I'll stay with him."],
    },
    teach: {
      prompt: "Teach it: how do you make an emergency call abroad?",
      model: "Know the local number: 112 in India and much of Europe, 999 in the UK and 911 in the US and Canada, and save it when you arrive. Say which service you need, then where you are as exactly as possible, using landmarks if you don't know the address. Say what happened, how many people and how they are, and give your number. Stay calm, follow instructions and don't hang up until they tell you. For a lost passport, report it to the police and contact your embassy or consulate.",
    },
    exam: {
      sort: { question: "Which number?", columns: ["112", "999", "911"], rows: [["India", 0], ["the UK", 1], ["the US", 2], ["Canada", 2]], why: "Know the local number." },
      tap: { question: "Tap what should come early.", text: "Ambulance, please. A man fell, he's old, it was raining, [we're outside the station on Mill Road].", why: "Location early." },
      fix: { question: "Type the word for a place that's easy to recognise, used to describe a location.", answers: ["landmark"], why: "*landmark*.", format: "text" },
    },
  }),
  // practice-bank:start
  practice: [
    {
      "id": "emergencies-abroad.p-uk",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Emergency number in the UK?",
      "options": [
        {
          "text": "999 (112 also works)",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "100",
          "feedback": "No."
        },
        {
          "text": "108",
          "feedback": "Not in the UK."
        },
        {
          "text": "911",
          "feedback": "US and Canada."
        }
      ]
    },
    {
      "id": "emergencies-abroad.p-us",
      "kind": "mcq",
      "marks": 1,
      "level": "easy",
      "question": "Emergency number in the US and Canada?",
      "options": [
        {
          "text": "000",
          "feedback": "Not the US."
        },
        {
          "text": "112",
          "feedback": "Not the main one there."
        },
        {
          "text": "999",
          "feedback": "UK."
        },
        {
          "text": "911",
          "correct": true,
          "feedback": "Yes."
        }
      ]
    },
    {
      "id": "emergencies-abroad.p-first",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "What does the operator ask first?",
      "options": [
        {
          "text": "your opinion",
          "feedback": "No."
        },
        {
          "text": "your nationality",
          "feedback": "No."
        },
        {
          "text": "which service you need",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "your name only",
          "feedback": "Not first."
        }
      ]
    },
    {
      "id": "emergencies-abroad.p-location",
      "kind": "mcq",
      "marks": 1,
      "level": "average",
      "question": "Why is location so important?",
      "options": [
        {
          "text": "For their records.",
          "feedback": "Not mainly."
        },
        {
          "text": "To fill time.",
          "feedback": "No."
        },
        {
          "text": "They can't help if they can't find you.",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "It isn't.",
          "feedback": "It is."
        }
      ]
    },
    {
      "id": "emergencies-abroad.p-hangup",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "When should you hang up?",
      "options": [
        {
          "text": "immediately",
          "feedback": "No."
        },
        {
          "text": "when the operator tells you",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "after one minute",
          "feedback": "Wait for them."
        },
        {
          "text": "as soon as you've said where",
          "feedback": "Wait."
        }
      ]
    },
    {
      "id": "emergencies-abroad.p-passport",
      "kind": "mcq",
      "marks": 1,
      "level": "difficult",
      "question": "A lost passport abroad: report it to…",
      "options": [
        {
          "text": "the airline only",
          "feedback": "No."
        },
        {
          "text": "the police, then your embassy or consulate",
          "correct": true,
          "feedback": "Yes."
        },
        {
          "text": "the hotel only",
          "feedback": "Not enough."
        },
        {
          "text": "nobody",
          "feedback": "Report it."
        }
      ]
    },
    {
      "id": "emergencies-abroad.p-tap-e1",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the service.",
      "text": "[Ambulance, please.] A man has fallen.",
      "explanation": "Service first.",
      "form": "tap"
    },
    {
      "id": "emergencies-abroad.p-tap-e2",
      "kind": "tap",
      "marks": 1,
      "level": "easy",
      "question": "Tap the landmark.",
      "text": "I'm on King Street, [outside the post office].",
      "explanation": "A landmark.",
      "form": "tap"
    },
    {
      "id": "emergencies-abroad.p-tap-a1",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap how the person is.",
      "text": "A cyclist was hit. [He's awake but can't move his leg.]",
      "explanation": "Condition.",
      "form": "tap"
    },
    {
      "id": "emergencies-abroad.p-tap-a2",
      "kind": "tap",
      "marks": 1,
      "level": "average",
      "question": "Tap the panicked message.",
      "text": "[Come fast, accident!] Please!",
      "explanation": "Calm and specific.",
      "form": "tap"
    },
    {
      "id": "emergencies-abroad.p-tap-d1",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap where the location should have come earlier.",
      "text": "A man fell, it was raining, he's old, [we're outside the station on Mill Road].",
      "explanation": "Location early.",
      "form": "tap"
    },
    {
      "id": "emergencies-abroad.p-tap-d2",
      "kind": "tap",
      "marks": 1,
      "level": "difficult",
      "question": "Tap the embassy step.",
      "text": "I reported it to the police, and [then I contacted the Indian consulate].",
      "explanation": "Embassy or consulate.",
      "form": "tap"
    },
    {
      "id": "emergencies-abroad.p-sort-e",
      "kind": "grid",
      "marks": 3,
      "level": "easy",
      "question": "Which number?",
      "columns": [
        "112",
        "999",
        "911"
      ],
      "rows": [
        {
          "label": "India",
          "answer": [
            0
          ]
        },
        {
          "label": "the UK",
          "answer": [
            1
          ]
        },
        {
          "label": "the US",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Know the number.",
      "form": "table"
    },
    {
      "id": "emergencies-abroad.p-sort-a",
      "kind": "grid",
      "marks": 3,
      "level": "average",
      "question": "Which part of the call?",
      "columns": [
        "service",
        "location",
        "what happened"
      ],
      "rows": [
        {
          "label": "Ambulance, please.",
          "answer": [
            0
          ]
        },
        {
          "label": "King Street, outside the post office.",
          "answer": [
            1
          ]
        },
        {
          "label": "A cyclist was hit by a car.",
          "answer": [
            2
          ]
        }
      ],
      "explanation": "Order.",
      "form": "table"
    },
    {
      "id": "emergencies-abroad.p-sort-d",
      "kind": "grid",
      "marks": 4,
      "level": "difficult",
      "question": "Good or not?",
      "columns": [
        "good",
        "not good"
      ],
      "rows": [
        {
          "label": "staying calm and short",
          "answer": [
            0
          ]
        },
        {
          "label": "hanging up early",
          "answer": [
            1
          ]
        },
        {
          "label": "using landmarks",
          "answer": [
            0
          ]
        },
        {
          "label": "shouting a long story",
          "answer": [
            1
          ]
        }
      ],
      "explanation": "Habits.",
      "form": "table"
    },
    {
      "id": "emergencies-abroad.p-fix-e1",
      "kind": "typed",
      "marks": 1,
      "level": "easy",
      "question": "Type the word for a place that's easy to recognise.",
      "fields": [
        {
          "answers": [
            "landmark"
          ],
          "format": "text"
        }
      ],
      "explanation": "*landmark*.",
      "form": "fix"
    },
    {
      "id": "emergencies-abroad.p-ord-e2",
      "kind": "order",
      "marks": 1,
      "level": "easy",
      "question": "Put the words in order.",
      "answers": [
        "I need an ambulance, please."
      ],
      "explanation": "Service first.",
      "form": "fix"
    },
    {
      "id": "emergencies-abroad.p-fix-a1",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Make it calm and clear and type it: *Come fast, accident!* (ambulance; start *Ambulance, please*)",
      "fields": [
        {
          "answers": [
            "Ambulance, please. There's been an accident.",
            "Ambulance, please. There's been an accident on King Street.",
            "Ambulance, please."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Calm.",
      "form": "fix"
    },
    {
      "id": "emergencies-abroad.p-fix-a2",
      "kind": "typed",
      "marks": 1,
      "level": "average",
      "question": "Give a location with a landmark and type it: (King Street, outside the post office; start *I'm on*)",
      "fields": [
        {
          "answers": [
            "I'm on King Street, outside the post office."
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Location.",
      "form": "fix"
    },
    {
      "id": "emergencies-abroad.p-ord-d1",
      "kind": "order",
      "marks": 1,
      "level": "difficult",
      "question": "Put the words in order.",
      "answers": [
        "I'm outside the post office on King Street."
      ],
      "explanation": "Location.",
      "form": "fix"
    },
    {
      "id": "emergencies-abroad.p-fix-d2",
      "kind": "typed",
      "marks": 1,
      "level": "difficult",
      "question": "Report a lost passport and type it: (start *I've lost my passport*)",
      "fields": [
        {
          "answers": [
            "I've lost my passport. What do I need to do?",
            "I've lost my passport.",
            "I've lost my passport. Can you help me?"
          ],
          "format": "sentence"
        }
      ],
      "explanation": "Reporting.",
      "form": "fix"
    },
    {
      "id": "emergencies-abroad.p-short-e",
      "kind": "written",
      "marks": 2,
      "level": "easy",
      "question": "Give the emergency numbers for India, the UK and the US. [2]",
      "modelAnswer": "India and much of Europe: 112.\nThe UK: 999; the US and Canada: 911.",
      "form": "short"
    },
    {
      "id": "emergencies-abroad.p-short-a",
      "kind": "written",
      "marks": 2,
      "level": "average",
      "question": "How can you describe a location if you don't know the address? [2]",
      "modelAnswer": "Use landmarks, like a big shop or the station.\nRead road signs or use the map app on your phone.",
      "form": "short"
    },
    {
      "id": "emergencies-abroad.p-short-d",
      "kind": "written",
      "marks": 3,
      "level": "difficult",
      "question": "What's the order of information in an emergency call? [3]",
      "modelAnswer": "The service, then where you are.\nWhat happened, and how many people and how they are.\nYour phone number; then follow instructions and don't hang up.",
      "form": "short"
    },
  ],
  // practice-bank:end
};
