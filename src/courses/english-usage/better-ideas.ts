/**
 * Better ideas (#/ideas, docs/ideas.md): the same task answered three times (basic, good, strong), with notes on what
 * makes each one better, then the learner's own attempt with the ideas checks and a self-rating against RUBRIC
 * (idea-checks.ts). The versions differ in ideas and structure, not grammar: every version is correct English.
 * `npm run check` makes sure each version passes the writing checker, that the strong version passes every ideas
 * check, and that basic < good < strong in checks passed. Levels follow the path (Starting: Units 0–7, Building:
 * 8–18, Professional: 19–26). All original; people, places and figures are invented.
 */
import type { IdeaKind } from "./idea-checks";
import type { DailyLevel } from "./today";

export interface IdeaVersion {
  /** Paragraphs (for a talk: the script, paragraph by paragraph). */
  text: string[];
  /** What this version does, or lacks: a few short points. */
  notes: string[];
}

export interface IdeaTask {
  id: string;
  level: DailyLevel;
  kind: IdeaKind;
  title: string;
  task: string;
  /** Word target for writing tasks. */
  target?: [number, number];
  /** Seconds for talk tasks. */
  seconds?: [number, number];
  /** Work writing (greeting and close checked). */
  work?: boolean;
  basic: IdeaVersion;
  good: IdeaVersion;
  strong: IdeaVersion;
}

export const IDEA_TASKS: IdeaTask[] = [
  {
    id: "i-city-village",
    level: "Starting",
    kind: "opinion",
    title: "City or village?",
    task: "Where would you rather live: in a city or in a village? Write a short paragraph or two.",
    target: [60, 110],
    basic: {
      text: ["Village life is nice. The city is busy and noisy. There are many shops in the city. The village is quiet and green. People are friendly there. I like both of them."],
      notes: ["Facts about both places, but no view: the reader can't tell which you prefer.", "No reasons, examples or ending: the sentences could come in any order."],
    },
    good: {
      text: ["I think the village is a better place to live. The main reason is the peace. There is less traffic and the air is clean. Another reason is the people, because neighbours know and help each other. For example, when my grandmother was ill, the whole street brought food."],
      notes: ["A clear view in the first sentence.", "Two reasons, each signposted: *The main reason… Another reason…*", "A real example makes the second reason believable."],
    },
    strong: {
      text: [
        "I think the village is a better place to live, even if the city has more jobs.",
        "The main reason is the peace. In my village near Pala, there is little traffic and the air is clean. Another reason is the people, because neighbours help each other. When my grandmother was ill last year, twelve families brought her food.",
        "Of course, the city has better hospitals and colleges. However, buses now reach most villages in an hour. On balance, I would choose the village.",
      ],
      notes: ["Specific details: a place (Pala), a number (twelve families).", "It answers the other side (hospitals and colleges) instead of ignoring it.", "It ends by repeating the view: *On balance…*", "Three short paragraphs: view, reasons, the other side and the ending."],
    },
  },
  {
    id: "i-wedding",
    level: "Starting",
    kind: "story",
    title: "A day you remember",
    task: "Tell the story of a family event you remember: a wedding, a festival or a trip.",
    target: [60, 120],
    basic: {
      text: ["I went to a wedding. It was a big wedding. There was a lot of food. I met many people. It was a good day."],
      notes: ["We don't know when, where or whose wedding.", "Nothing happens: there's no moment that makes it a story.", "*It was a good day* tells us; it doesn't show us."],
    },
    good: {
      text: ["Last May, I went to my cousin's wedding in Thrissur. First, we had breakfast at the hall. Then the bride arrived, and everyone cheered. After that, there was a big lunch with twenty dishes. I was very happy."],
      notes: ["When and where in the first sentence.", "Events in order with *First*, *Then*, *After that*.", "Still no surprise or problem: it's a list of events, not yet a story."],
    },
    strong: {
      text: [
        "Last May, I went to my cousin's wedding in Thrissur. First, we had breakfast at the hall, and then everyone waited for the bride.",
        "Suddenly, the lights went out. The fans stopped, and two hundred guests sat in the heat. I was worried that the day was ruined. Then my uncle started singing an old film song, and soon the whole hall was singing with him.",
        "The power came back twenty minutes later, but nobody cared. Since then, whenever there's a power cut at home, someone in my family starts that song.",
      ],
      notes: ["A turning point: *Suddenly, the lights went out.*", "A feeling (*I was worried*) and a reaction (the song).", "An ending that connects to today: *Since then…*"],
    },
  },
  {
    id: "i-leave-early",
    level: "Starting",
    kind: "request",
    work: true,
    title: "Asking to leave early",
    task: "Write a short message to your manager, Mr Joseph, asking to leave work early this Friday.",
    target: [30, 80],
    basic: {
      text: ["Sir, I want to go early. Thank you."],
      notes: ["What day? What time? Why? The manager has to write back and ask.", "It sounds like an announcement, not a request."],
    },
    good: {
      text: ["Hi Mr Joseph,", "Could I leave work early on Friday? My son has a school concert at 4 pm.", "Thanks,\nAnu"],
      notes: ["A polite question in the first line: *Could I…?*", "A day and a time.", "But the manager still wonders: what about your work?"],
    },
    strong: {
      text: [
        "Hi Mr Joseph,",
        "Could I leave work at 3 pm this Friday? My son has a school concert at 4 pm, and I'd like to be there because it's his first time on stage.",
        "I'll finish the stock report by Thursday evening, and I'll be reachable on my phone after 3.",
        "Thanks,\nAnu",
      ],
      notes: ["The exact time to leave.", "The reason, briefly.", "It answers the manager's worry before he asks: the report will be done, and you can be reached."],
    },
  },
  {
    id: "i-part-time",
    level: "Building",
    kind: "opinion",
    title: "Part-time jobs for students",
    task: "Should college students have a part-time job? Give your opinion.",
    target: [100, 170],
    basic: {
      text: ["Part-time jobs are good for students. Students can earn money. They can also learn many things. But they also have to study. So it depends on the student."],
      notes: ["*It depends* isn't a view: say what it depends on, or choose.", "*Learn many things*: which things? General statements don't persuade."],
    },
    good: {
      text: ["I think college students should have a part-time job. The main reason is money: fees and books are expensive, and a small salary helps the family. Another reason is experience, because a job teaches you to be on time and to talk to customers. For example, my friend Riya works in a bakery on Saturdays, and she is much more confident now."],
      notes: ["A clear view, two reasons and a real example.", "But it ignores the obvious worry (study time), and it stops without a conclusion."],
    },
    strong: {
      text: [
        "I think college students should have a part-time job, as long as it is no more than ten hours a week.",
        "The main reason is money. Fees, books and bus passes are expensive, and even 4,000 rupees a month helps a family. Another reason is experience, because a job teaches skills that classes don't: being on time, working in a team and talking to customers. For example, my friend Riya works in a bakery in Kakkanad on Saturdays, and she is far more confident than she was a year ago.",
        "Some people argue that a job takes time away from study. That is true if the hours are long. However, a few hours a week leaves plenty of time for classes and revision.",
        "On balance, a small part-time job makes students more independent and more employable.",
      ],
      notes: ["The view has a sensible limit (*no more than ten hours a week*).", "Figures and places make it real.", "It answers the other side, then concludes.", "One idea per paragraph."],
    },
  },
  {
    id: "i-night-bus",
    level: "Building",
    kind: "story",
    title: "A journey that went wrong",
    task: "Tell the story of a journey when something went wrong.",
    target: [110, 180],
    basic: {
      text: ["I went to Bengaluru by bus. The bus was late. It was a long journey. I reached in the morning. It was OK."],
      notes: ["What went wrong? *Late* is all we hear.", "No feelings, no turning point, no ending worth remembering."],
    },
    good: {
      text: ["Last December, I took the night bus from Kochi to Bengaluru. First, the bus left an hour late. Then, at about midnight, it stopped on the highway. The driver said the engine was broken. We waited for three hours. Finally, another bus came and took us to Bengaluru."],
      notes: ["Clear time, place and order.", "But we don't know why the journey mattered, or how you felt: the problem has no weight."],
    },
    strong: {
      text: [
        "Last December, I took the night bus from Kochi to Bengaluru for a job interview at 10 am the next day.",
        "The bus left an hour late, but I wasn't worried. Then, at about midnight, it stopped on a dark highway near Hosur. The engine was broken. I felt sick with worry: if I missed the interview, I would lose my chance.",
        "While we waited, I asked the driver for the bus company's number and called them. After two hours, they sent another bus, and I reached the city at 8 am. I changed my shirt at a petrol station and went straight to the office.",
        "In the end, I got the job. Looking back, I learnt that a calm phone call works better than panic.",
      ],
      notes: ["The first sentence sets up what's at stake: the interview.", "Feelings and actions, not just events.", "An ending and a lesson: *Looking back, I learnt…*"],
    },
  },
  {
    id: "i-broadband",
    level: "Building",
    kind: "request",
    work: true,
    title: "A complaint that gets action",
    task: "Your broadband connection keeps failing. Write an email of complaint to the internet company.",
    target: [80, 140],
    basic: {
      text: ["Hello,\nMy internet is not working properly. It is very bad. Check it soon.", "Thank you."],
      notes: ["No account number, no dates, no details: the company can't act on it.", "*Check it soon* sounds like an order, and it doesn't say what to check or by when."],
    },
    good: {
      text: ["Dear Sir or Madam,", "I'm writing to complain about my broadband connection. It has stopped working many times since 3 November. Could you please send an engineer?", "Thank you,\nRahul Menon"],
      notes: ["The purpose in the first line, a date and a clear, polite request.", "Still no account number, no reason it matters and no deadline, so it may wait in a queue."],
    },
    strong: {
      text: [
        "Dear Sir or Madam,",
        "I'm writing to complain about my broadband connection (account No. 55120847). Since 3 November, it has stopped working at least once a day, usually for two or three hours. This is a serious problem because I work from home.",
        "I have restarted the router many times, and your helpline raised a ticket on 6 November, but nobody has visited.",
        "Could you please send an engineer by Friday? If the problem continues, I'd like a refund for the days without service. I'm available on 98470 21356 between 9 am and 6 pm.",
        "Thank you,\nRahul Menon",
      ],
      notes: ["Every detail the company needs: account, dates, how often, what you've tried.", "A deadline and what you'll want if it isn't met.", "Firm but polite: no shouting, no threats."],
    },
  },
  {
    id: "i-canteen",
    level: "Professional",
    kind: "report",
    title: "A short survey report",
    task: "Your manager asked you to find out what staff think of the office canteen. Write a short report.",
    target: [130, 210],
    basic: {
      text: ["Many staff do not like the canteen. The food is not good and it is expensive. Some people like it. The canteen should improve."],
      notes: ["*Many* and *some*: how many? A report needs figures.", "*Should improve*: improve what, and how?"],
    },
    good: {
      text: ["This report looks at what staff think of the canteen. We asked 60 staff members last week. Most of them are unhappy with the food and the prices. Only 15 said they were satisfied. The canteen should offer more choice."],
      notes: ["The purpose first, and real numbers.", "But no causes: *why* are people unhappy? And the recommendation is vague."],
    },
    strong: {
      text: [
        "This report looks at what staff think of the canteen, as requested by the HR manager. In the week of 9 November, we asked 60 of our 85 staff members five short questions.",
        "The main finding is that most staff are unhappy. Only 15 of the 60 (25 per cent) said they were satisfied. The biggest complaint was the price: a lunch costs 120 rupees, compared with about 80 rupees at nearby restaurants. Many people also said the menu is the same every week, mainly because the canteen has one cook for the whole building.",
        "As a result, about half of the staff now eat outside, which means longer lunch breaks.",
        "I recommend two changes: a cheaper lunch plate at 80 rupees, and a menu that changes each week. The canteen should try these for a month, and we should then ask staff again.",
      ],
      notes: ["Who asked, when, and how many people answered.", "Findings with figures and a comparison.", "Causes and effects (*mainly because*, *As a result*).", "A recommendation that is specific and can be tested."],
    },
  },
  {
    id: "i-three-habits",
    level: "Professional",
    kind: "talk",
    title: "A talk to new staff",
    task: "Give a talk of one to two minutes to new staff: three habits that help you do well at work.",
    seconds: [60, 120],
    basic: {
      text: ["Hello. Work is important. You should come on time. You should be polite. You should also work hard. That is all."],
      notes: ["Advice everyone has heard before, with nothing to make it stick.", "No map, no example, no real ending."],
    },
    good: {
      text: ["Good morning, everyone. Today I'll talk about three habits that help at work. First, be on time. Second, write things down. Third, ask questions when you're not sure. Thank you."],
      notes: ["A clear opening, a map (*three habits*) and signposts.", "But each point is one line: no example or reason to remember it by."],
    },
    strong: {
      text: [
        "Good morning, everyone, and welcome to the team. My first job was in a bank in Thrissur, and in my first month I made almost every mistake possible. So today I'd like to share three habits that would have saved me a lot of trouble.",
        "First, be on time, and if you can't be, say so early. A two-line message at 8:30 is much better than an excuse at 10.",
        "Second, write things down. In your first weeks, you'll hear dozens of names, passwords and steps. For example, I once forgot a client's name twice in the same meeting. Since then, I've kept a small notebook in my pocket.",
        "My last point is the most important: ask questions. Nobody expects you to know everything. A question takes one minute; a mistake can take a week to fix.",
        "To sum up: be on time, write it down, and ask. Do these three things, and your first month will go much better than mine did. Thank you, and good luck.",
      ],
      notes: ["A personal opening that earns attention.", "Each habit has a reason or a story.", "A closing that sums up in one line, then thanks the audience."],
    },
  },
  {
    id: "i-market-road",
    level: "Professional",
    kind: "opinion",
    title: "An opinion piece for local news",
    task: "Should your town close Market Road to cars on Sundays? Write a short opinion piece for a local news website.",
    target: [150, 230],
    basic: {
      text: ["Closing Market Road on Sundays is a good idea. Cars make a lot of noise and smoke. People can walk freely. Shops will get more customers. It will be nice for everyone."],
      notes: ["Claims without evidence: *Shops will get more customers*. How do we know?", "Ignores the people who will object, so they won't be persuaded."],
    },
    good: {
      text: ["I believe the town should close Market Road to cars on Sundays. The main reason is safety, because the street is too narrow for both cars and crowds. Another reason is business: people who walk stop and shop more. For example, when the road was closed for the Onam market last year, shopkeepers said sales went up."],
      notes: ["A clear view, two reasons and an example.", "But no answer to traders' worries, and no ending: readers aren't told what should happen next."],
    },
    strong: {
      text: [
        "Every Sunday, thousands of shoppers squeeze between cars on Market Road. I believe the town should close it to cars from 8 am to 8 pm on Sundays.",
        "The main reason is safety. The road is barely six metres wide in places, and there are no proper footpaths. Another reason is business, because people on foot stop, look and buy. For example, when the road was closed for the Onam market last year, several shopkeepers told this website that their sales rose by a third.",
        "Some traders worry that customers who come by car will go to the malls instead. That is a fair worry. However, the town could run free shuttle buses from the bus stand car park, as many towns do during festivals.",
        "On balance, a car-free Sunday would make Market Road safer, busier and more pleasant. The council should try it for three months and then ask traders and shoppers what they think.",
      ],
      notes: ["An opening picture (*thousands of shoppers squeeze between cars*) before the view.", "Evidence for each reason.", "It takes the traders' worry seriously and offers a solution.", "It ends with a clear, testable proposal: the style of a good opinion column."],
    },
  },
];
