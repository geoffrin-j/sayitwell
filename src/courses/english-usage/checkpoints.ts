/**
 * Stage checkpoints (docs/vision.md, next steps 4). Stages stay behind the scenes: learners see "Checkpoint 2:
 * everyday English", never a stage number. A checkpoint opens when every lesson from `fromUnit` to `toUnit` is
 * finished, and has three parts: a timed mixed test from those lessons' practice banks, a speaking task (coach) and a
 * writing task (checker), then a "what you can do now" list the learner ticks. It never blocks the path.
 * Content, not UI. Every model must pass the checker and the coach (npm run check).
 */

export interface Checkpoint {
  n: number;
  title: string;
  /** Path checkpoints: units covered, inclusive (course order). Route checkpoints leave these out. */
  fromUnit?: number;
  toUnit?: number;
  /** Phase D route checkpoints: every chapter in this route (it grows as the route grows). */
  route?: "casual" | "formal";
  intro: string;
  talk: { task: string; cues: { label: string; hint: string }[]; seconds: [number, number]; checklist: string[]; model: string[] };
  write: { task: string; target: [number, number]; work?: boolean; checklist: string[]; model: string[] };
  /** Things the learner can now do, to tick honestly. */
  canDo: string[];
}

export const CHECKPOINTS: Checkpoint[] = [
  {
    n: 1,
    title: "First steps",
    fromUnit: 0,
    toUnit: 1,
    intro: "You've built your first sentences and learnt phrases for every day. Let's see what you can do now.",
    talk: {
      task: "Introduce yourself: your name, where you live, your family, and what you do every day.",
      cues: [
        { label: "Name", hint: "*I'm…*" },
        { label: "Home", hint: "*I live in…*" },
        { label: "Family", hint: "*I live with…*" },
        { label: "Every day", hint: "*Every morning, I…*" },
      ],
      seconds: [20, 60],
      checklist: ["I said my name with *I'm*, not *Myself*.", "I said where I live and who I live with.", "I said one thing I do every day."],
      model: ["Hello, I'm Sana.", "I live in Kozhikode with my parents and my younger brother.", "Every morning, I take the bus to my college.", "In the evening, I help my mother in the kitchen."],
    },
    write: {
      task: "Write a short message to a new friend: say hello, who you are, and ask one question.",
      target: [20, 60],
      checklist: ["Each sentence starts with a capital letter and ends with a full stop or question mark.", "I asked one question.", "I wrote *I*, not *i*."],
      model: ["Hi Meera, I'm Sana. I'm a student at the college near the bus stand. I live with my family in Kozhikode. What do you study?"],
    },
    canDo: ["I can introduce myself and my family.", "I can say what I do every day.", "I can ask someone to repeat or explain.", "I can ask for things in a shop and pay."],
  },
  {
    n: 2,
    title: "Everyday English",
    fromUnit: 2,
    toUnit: 7,
    intro: "You've learnt numbers, the small words that hold English together, confusing verbs and modals, and clearer sounds.",
    talk: {
      task: "Tell someone your plans for next week: what you're going to do, what you must do, and what you might do.",
      cues: [
        { label: "Going to", hint: "*On Monday, I'm going to…*" },
        { label: "Must / have to", hint: "*I have to…*" },
        { label: "Might", hint: "*I might…*" },
        { label: "Time and date", hint: "*at 10 am on the 14th*" },
      ],
      seconds: [30, 75],
      checklist: ["I used *going to* for plans.", "I used *have to* or *must* for something I need to do.", "I said a time or a date clearly."],
      model: ["Next week is busy.", "On Monday, I'm going to start a computer course at nine in the morning.", "On Wednesday, I have to pay the electricity bill before the fifteenth.", "If I have time on Saturday, I might visit my cousin in Thrissur."],
    },
    write: {
      task: "Write a short message to a colleague asking to change a meeting time. Give the new day and time.",
      target: [25, 70],
      checklist: ["I asked politely (*Could we…?*).", "I gave the day and the time clearly.", "I said why in one short sentence."],
      model: ["Hi Arjun, could we move our meeting to Thursday at 3 pm? I have to go to the bank on Wednesday afternoon. Please let me know if that works for you."],
    },
    canDo: ["I can say prices, dates and phone numbers clearly.", "I can talk about plans and things I have to do.", "I can ask politely and offer help.", "I can use a, an and the, and in, on and at, most of the time."],
  },
  {
    n: 3,
    title: "Using English live",
    fromUnit: 8,
    toUnit: 12,
    intro: "You've learnt to join ideas, tell stories, use tenses in real life, read practical texts and follow spoken English.",
    talk: {
      task: "Tell a short true story about a day something went wrong, and how it ended.",
      cues: [
        { label: "When and where", hint: "*Last year, I was…*" },
        { label: "What happened", hint: "*Suddenly…* / *Then…*" },
        { label: "What you did", hint: "*So I…*" },
        { label: "The end", hint: "*In the end…*" },
      ],
      seconds: [45, 90],
      checklist: ["I told it in order (first, then, in the end).", "I used past tenses (*went*, *was*, *had*).", "I joined ideas with *because*, *so* or *but*.", "I kept going for about a minute."],
      model: ["Last month, I was on my way to an interview in Kochi.", "Suddenly, the bus stopped because a tree had fallen on the road.", "I didn't want to be late, so I called the office and explained.", "Then I walked to the next junction and took an auto.", "In the end, I arrived only ten minutes late, and they still interviewed me."],
    },
    write: {
      task: "Write a short paragraph: which is better for a family, a small town or a big city? Give two reasons.",
      target: [50, 100],
      checklist: ["My first sentence gives my opinion.", "I gave two reasons with *because* or *also*.", "My last sentence rounds it off."],
      model: ["I think a small town is better for a family. Life is quieter, and children can play outside safely because there is less traffic. Also, neighbours know each other and help when someone is ill. A city has more jobs, but for a family, a small town feels like home."],
    },
    canDo: ["I can tell a story in the right order.", "I can give my opinion with reasons.", "I can read notices, bills and timetables.", "I can follow announcements and phone messages."],
  },
  {
    n: 4,
    title: "Correct and natural",
    fromUnit: 13,
    toUnit: 18,
    intro: "You've fixed the mistakes that stand out, learnt punctuation, found better words than nice and good, and worked on clear speech.",
    talk: {
      task: "Describe a place you love to someone who has never been there. Use strong, exact words, not *nice* or *good*.",
      cues: [
        { label: "Where", hint: "*One place I love is…*" },
        { label: "What you see", hint: "exact words: *peaceful, crowded, lush*" },
        { label: "What you do there", hint: "*I usually…*" },
        { label: "Why", hint: "*What I love most is…*" },
      ],
      seconds: [45, 90],
      checklist: ["I didn't use *nice* or *good* more than once.", "I avoided my usual habit errors.", "I spoke clearly, with pauses between ideas."],
      model: ["One place I love is the beach at Kappad, near Kozhikode.", "In the early morning, it's peaceful: the sand is cool, and only a few fishermen are out.", "I usually walk along the shore for half an hour and watch the boats come in.", "What I love most is the silence before the town wakes up."],
    },
    write: {
      task: "Write a short message to a shop about a mistake in your bill. Be polite and clear, and say what you want.",
      target: [40, 90],
      checklist: ["No habit errors (*discuss about*, *revert back*, *do the needful*).", "Correct punctuation: capitals, full stops, commas.", "I said exactly what was wrong and what I want."],
      model: ["Hello, I bought a pressure cooker at your shop on Saturday, bill number 2291. I was charged ₹2,450, but the price on the shelf was ₹2,150. Could you please refund the difference of ₹300? I can bring the bill to the shop this week. Thank you."],
    },
    canDo: ["I can avoid the most common Indian-English slips.", "I can punctuate sentences correctly.", "I can choose exact words instead of nice, good and bad.", "I can speak with clearer sounds and stress."],
  },
  {
    n: 5,
    title: "Professional English",
    fromUnit: 19,
    toUnit: 26,
    intro: "You've learnt English for work, tone, linking an argument, idioms, writing for real life, precise words, giving a talk and how to keep learning on your own. This is the last checkpoint on the path.",
    talk: {
      task: "Give a two-minute talk: one change your college or workplace should make. Opening, three points, closing.",
      cues: [
        { label: "Open", hint: "*Good morning, everyone. Today I'd like to talk about…*" },
        { label: "Point 1", hint: "the problem, with a number or example" },
        { label: "Point 2", hint: "the change" },
        { label: "Point 3", hint: "who benefits" },
        { label: "Close", hint: "*To wrap up… Thank you for listening.*" },
      ],
      seconds: [90, 150],
      checklist: ["I had a clear opening and closing.", "I signposted each point.", "I used a number or an example.", "My speed was comfortable, with pauses instead of fillers."],
      model: ["Good morning, everyone. Today I'd like to talk about one change our office should make: a shared calendar for meeting rooms.", "Let's start with the problem. Last month, at least six meetings started late because two teams had booked the same room.", "That brings me to the change. A free shared calendar would show every booking, so nobody books a room that's already taken.", "My last point is who benefits. Everyone does, but especially clients, who notice when we start late.", "To wrap up: one simple calendar, fewer clashes, and meetings that start on time. Thank you for listening."],
    },
    write: {
      task: "Write a short email to your manager recommending the change from your talk. Raise the problem, recommend the fix, and ask for a decision.",
      target: [70, 130],
      work: true,
      checklist: ["The subject and first line make the point clear.", "I raised the problem and gave evidence.", "I recommended a fix and asked for a decision by a date.", "The tone is polite and professional."],
      model: ["Hi Priya,", "I'd like to raise a small issue with meeting rooms. Last month, at least six meetings started late because two teams had booked the same room.", "I'd recommend a free shared calendar for room bookings, so everyone can see what's taken. I can set it up in a day and show the team how it works.", "Could we reach a decision by Friday?", "Thanks,\nArun"],
    },
    canDo: ["I can write clear work emails, a CV and a short report.", "I can give a prepared talk and answer questions.", "I can take part in a meeting or group discussion: agree, disagree and sum up.", "I can choose the right tone for the person I'm writing to.", "I'm ready to keep learning on my own from real English: news, books, talks and people."],
  },
  {
    n: 6,
    title: "Casual English",
    route: "casual",
    intro: "You've learnt the casual English of friends, family and chats: keeping a conversation going, telling a story, jokes, saying sorry, comforting someone, group chats, voice notes, tone online, staying safe, and the big family moments: wishes, condolences and toasts. Show what you can do.",
    talk: {
      task: "Tell a friend, in about a minute, about a time something went wrong and how it turned out. Start with a hook, let someone speak in the story, and end with how you felt.",
      cues: [
        { label: "Hook", hint: "*You'll never guess what happened…*" },
        { label: "Scene", hint: "when, where, who: briefly" },
        { label: "Someone speaks", hint: "*So she says, \"…\"*" },
        { label: "The best bit", hint: "*But then…*: slow down" },
        { label: "End", hint: "how it turned out, how you felt" },
      ],
      seconds: [45, 90],
      checklist: ["My first line was a hook.", "Only the scene the story needed.", "Someone spoke in the story.", "I ended quickly with how I felt."],
      model: ["You'll never guess what happened at my cousin's wedding last month.", "I was in charge of the rings, and I kept them in my shirt pocket all morning.", "Just before the ceremony, the priest turned to me and said, \"The rings, please.\" I checked my pocket, and it was empty.", "My heart stopped. Everyone was looking at me.", "But then my little nephew walked up, smiling, and opened his hand. He'd taken them to keep them safe!", "Everyone laughed, and I was so relieved I nearly sat down on the floor."],
    },
    write: {
      task: "Your friend Neha has just told you she didn't get the job she wanted. Write her a message: comfort her, offer something specific, and suggest meeting this week.",
      target: [40, 90],
      checklist: ["I named how she might feel, kindly.", "No *Don't worry* or *At least…*", "A specific offer.", "A warm, clear suggestion to meet."],
      model: ["Hi Neha,", "I'm so sorry about the job. I know how much you wanted it, and how hard you prepared.", "Can I take you out for coffee on Thursday after work? My treat, and we can talk, or not talk, whatever you feel like.", "Thinking of you,\nMeera"],
    },
    canDo: ["I can keep a friendly conversation going with follow-up questions.", "I can tell a story aloud so people want to hear the end.", "I can say sorry properly and comfort someone who's having a hard time.", "I can write clear, warm messages and voice notes, and keep the right tone online.", "I can spot a scam or a false forward and reply kindly.", "I can write a personal wish or condolence, and give a short toast at a family function.", "I can be a good guest and host, reply to invitations, give advice kindly and tell a story from my life."],
  },
  {
    n: 7,
    title: "Formal English",
    route: "formal",
    intro: "You've learnt the formal English of banks, offices, service companies, official letters, renting, doctors, the police and insurance, and of work beyond the basics: chairing meetings, video calls, follow-ups, pitching, negotiating and feedback, and of school and community life: parent–teacher meetings, letters to a school, residents' meetings and appeals, bridging: explaining English to your family and speaking for others, and moving and travelling: airports, immigration, emergencies and settling in abroad, and leading people: delegating, hard conversations, hiring, conflict and proposals, and public voice: interviewing, news writing, checking facts, letters, reviews and presenting. Show what you can do.",
    talk: {
      task: "Phone your electricity company: your power has been off since yesterday evening. Explain the problem in three parts, give your consumer number, and ask for a complaint number and a time.",
      cues: [
        { label: "What's wrong", hint: "*There's no power at my house…*" },
        { label: "Since when", hint: "*since 7 pm yesterday*" },
        { label: "What you've tried", hint: "*I've checked the fuse…*" },
        { label: "Your number", hint: "*My consumer number is…*" },
        { label: "Number and time", hint: "*Could I have a complaint number? When will…?*" },
      ],
      seconds: [40, 80],
      checklist: ["What's wrong, since when, what I've tried.", "My consumer number, clearly.", "I asked for a complaint number and a time.", "Calm and polite."],
      model: ["Good morning. There's no power at my house, and it has been off since seven o'clock yesterday evening.", "My consumer number is one, one, four, five, zero, two, three.", "I've checked the fuse and the switch board, and my neighbours have power, so it seems to be only our connection.", "We have an elderly parent at home, so it's quite urgent.", "Could I have a complaint number, please? And when can we expect a lineman to come?"],
    },
    write: {
      task: "Write a short email to your landlord, Mr Varghese. The kitchen tap has been leaking since 3 October and water is collecting under the sink. You reported it by phone on 5 October. Ask for a plumber this week, and mention the photo you've attached.",
      target: [60, 120],
      work: true,
      checklist: ["What's broken, since when, and the effect.", "That I reported it before, with the date.", "A clear, polite request with a time.", "The photo mentioned; calm and firm."],
      model: ["Dear Mr Varghese,", "I'm writing about the kitchen tap in flat 3B, which has been leaking since 3 October. Water is now collecting under the sink, and the cupboard floor has started to swell.", "I reported this by phone on 5 October, but it hasn't been repaired yet.", "Could you please arrange for a plumber to come this week? I'm at home after 5 pm on weekdays and all day on Saturday. I've attached a photo of the leak.", "Thank you for your help.", "Best regards,\nSuresh Pillai"],
    },
    canDo: ["I can sort out a bank or service problem by phone and get a reference number.", "I can understand an official letter or notice: what, by when, and what happens if I don't.", "I can write a clear follow-up, request or complaint, calmly and firmly.", "I can describe a health problem precisely and check what a doctor told me.", "I can report a loss to the police and start an insurance claim.", "I can chair a short meeting, pitch an idea and negotiate politely.", "I can talk to my child's teacher, write to a school, and speak up at a community meeting.", "I can explain what a doctor, a letter or a form says to a family member, simply and faithfully.", "I can handle an airport, an immigration desk, an emergency call and my first weeks living and working abroad.", "I can delegate, hold a hard conversation, interview a candidate and write a one-page proposal.", "I can interview someone, write a short news report, check facts before I publish, and present to a camera.", "I can handle a viva, a recruiter's call and the emails after an interview, serve customers well, train a colleague and update my manager."],
  },
];

/** The path checkpoint that ends at this unit, if any. */
export const checkpointAfter = (unit: number) => CHECKPOINTS.find((c) => !c.route && c.toUnit === unit);

/** The checkpoint for a Phase D route. */
export const routeCheckpoint = (route: string) => CHECKPOINTS.find((c) => c.route === route);

/** What a checkpoint covers, for sentences like "every lesson in …". */
export const checkpointScope = (c: Checkpoint) =>
  c.route ? `the ${c.route === "casual" ? "Casual" : "Formal"} route` : `Units ${c.fromUnit}–${c.toUnit}`;

/** The last checkpoint on the path (Units 0–26). */
export const lastPathCheckpoint = () => Math.max(...CHECKPOINTS.filter((c) => !c.route).map((c) => c.n));
