/**
 * English at home (owner's request, 2026-11-18): for a family that decides to use English at home. Twelve everyday
 * scenes (morning to bedtime, meals, chores, homework, screens, illness, guests, festivals, disagreements, plans and
 * money), each with short phrases to listen to and say, the common slips, a "say it today" challenge and the lesson
 * that teaches more; plus a "How to start" guide. Never locked: family members are at different levels. English time,
 * not English only: the guide asks families to keep their home language too. Content, not UI (components/AtHome.tsx).
 */

export interface HomeScene {
  id: string;
  title: string;
  /** When it happens, in one line. */
  when: string;
  /** Phrases, in small groups (who says them, or what they're for). */
  groups: { heading: string; lines: string[] }[];
  /** Common slips: [what people often say, a better way]. */
  slips: [string, string][];
  /** One thing to try today. */
  challenge: string;
  /** A lesson that teaches more. */
  lesson?: string;
}

export const HOME_START: { heading: string; text: string }[] = [
  {
    heading: "Start small",
    text: "Choose one time a day for English: breakfast, dinner, or the drive to school. Fifteen minutes every day beats a whole Sunday once a month. Add a second time when the first feels easy.",
  },
  {
    heading: "Everyone at their own level",
    text: "Short sentences are fine: *More rice, please?* is real English. If you don't know a word, say it in your own language, then look up the English together and use it next time.",
  },
  {
    heading: "No laughing, no correcting every word",
    text: "Mistakes are part of learning. Never laugh at anyone's English, and don't stop people mid-sentence to correct them. Just repeat the right version naturally: *I goed to school.* → *Oh, you went to school early today?*",
  },
  {
    heading: "Let the children teach you",
    text: "Children often pick up English faster than adults. Let them teach you a word or a phrase sometimes. It makes them proud, and it helps everyone.",
  },
  {
    heading: "Keep your home language too",
    text: "English time, not English only. Keep talking, singing and telling stories in your own language as well. Children who keep both languages lose nothing, and they stay close to grandparents and relatives.",
  },
  {
    heading: "Make it visible",
    text: "Put a phrase of the week on the fridge. Label a few things for young children: *door, window, cupboard*. Choose one scene from this page each week, listen to the phrases together, try the challenge, and tick *We tried this*.",
  },
  {
    heading: "Include older relatives gently",
    text: "Grandparents may not want to join, and that's fine. Never make anyone feel left out: switch to the home language when they're part of the conversation.",
  },
];

export const HOME_SCENES: HomeScene[] = [
  {
    id: "morning",
    title: "Getting up and out",
    when: "Weekday mornings, from waking up to leaving the house.",
    groups: [
      { heading: "Waking up", lines: ["Good morning! Time to get up.", "Did you sleep well?", "Five more minutes, please!", "Come on, you'll be late."] },
      { heading: "Getting ready", lines: ["Have you brushed your teeth?", "Your uniform is on the bed.", "Have you packed your bag?", "Don't forget your water bottle."] },
      { heading: "Leaving", lines: ["Hurry up, the bus will be here in five minutes!", "Have you got everything?", "Have a good day!", "See you this evening."] },
    ],
    slips: [
      ["Wake up fast!", "Time to get up, please."],
      ["Did you take your bag?", "Have you got your bag?"],
      ["Come soon in the evening.", "Come straight home after school."],
    ],
    challenge: "Say *Good morning! Did you sleep well?* to everyone at home tomorrow, and wait for an answer in English.",
    lesson: "how-often",
  },
  {
    id: "meals",
    title: "Mealtimes",
    when: "Breakfast, lunch and dinner at the table.",
    groups: [
      { heading: "Asking and offering", lines: ["Dinner's ready!", "Could you pass the rice, please?", "Would you like some more curry?", "Is there any water left?"] },
      { heading: "Answering", lines: ["Yes, please. Just a little.", "No, thank you. I'm full.", "This is delicious!", "It's a bit too spicy for me."] },
      { heading: "Talking at the table", lines: ["What did everyone do today?", "Who wants the last appam?", "Can I leave the table, please?", "Thank you for the lovely meal."] },
    ],
    slips: [
      ["Give the rice.", "Could you pass the rice, please?"],
      ["I am full stomach.", "I'm full, thank you."],
      ["Too much tasty!", "This is really tasty!"],
    ],
    challenge: "At one meal today, everyone asks for one thing with *Could you pass…, please?*",
    lesson: "likes-wants",
  },
  {
    id: "cooking",
    title: "Cooking together",
    when: "In the kitchen, making a meal or a snack together.",
    groups: [
      { heading: "Kitchen words", lines: ["Could you wash the vegetables?", "Chop the onions into small pieces.", "Fry them until they're golden.", "Now boil the water and add the rice."] },
      { heading: "Checking and tasting", lines: ["Is it ready yet?", "Taste it. Does it need more salt?", "Careful, the pan is hot!", "Turn the gas down a little."] },
      { heading: "Clearing up", lines: ["Let's clean up together.", "Put the leftovers in the fridge.", "Could you wipe the counter?"] },
    ],
    slips: [
      ["Cut the onion small small.", "Chop the onion into small pieces."],
      ["On the gas.", "Turn on the gas."],
      ["Put little salt.", "Add a little salt."],
    ],
    challenge: "Cook one simple dish together and say every step in English: *First, we… Then we…*",
    lesson: "home-words",
  },
  {
    id: "chores",
    title: "Chores and the house",
    when: "Sharing the housework, and things that need fixing.",
    groups: [
      { heading: "Sharing the work", lines: ["Whose turn is it to wash up?", "Could you hang the clothes out to dry?", "Please make your bed.", "Can you help me fold the clothes?"] },
      { heading: "Around the house", lines: ["The tap in the bathroom is leaking.", "The light in the kitchen isn't working.", "Can you switch off the fan when you leave?", "Let's tidy the living room before the guests come."] },
      { heading: "Thanks", lines: ["Thanks for your help!", "The room looks great now.", "Good job: you did that without being asked."] },
    ],
    slips: [
      ["Off the fan.", "Switch off the fan, please."],
      ["Who will do vessels?", "Whose turn is it to wash up?"],
      ["The tap is going water.", "The tap is leaking."],
    ],
    challenge: "Make a chore chart in English for the week, with each person's name and job.",
    lesson: "home-words",
  },
  {
    id: "school-day",
    title: "After school and homework",
    when: "When children come home, and homework time.",
    groups: [
      { heading: "How was your day?", lines: ["How was school today?", "What was the best part of your day?", "Did anything funny happen?", "Who did you sit with at lunch?"] },
      { heading: "Homework", lines: ["Do you have any homework today?", "What does the question want you to do?", "Can you show me where it says that?", "Let's look it up together."] },
      { heading: "Encouraging", lines: ["You worked really hard on that.", "That's much better than last week.", "It's okay to find it difficult.", "Take a short break, then try again."] },
    ],
    slips: [
      ["What happened in school?", "How was school today?"],
      ["Why you got less marks?", "Which question was the hardest?"],
      ["Do homework fast.", "Let's start your homework now."],
    ],
    challenge: "Ask *What was the best part of your day?* at dinner, and let everyone answer, adults too.",
    lesson: "helping-children",
  },
  {
    id: "screens",
    title: "Screen time and phones",
    when: "Phones, TV, games, and agreeing limits.",
    groups: [
      { heading: "Asking and agreeing", lines: ["Can I watch one more episode?", "You can play for half an hour after your homework.", "Time's up. Please put the phone down.", "Let's agree a rule: no phones at the table."] },
      { heading: "Talking about it", lines: ["What are you watching?", "Can you show me how this game works?", "Don't share our address or photos online.", "Tell me if anything online upsets you."] },
    ],
    slips: [
      ["Give the phone.", "Could I have the phone back, please?"],
      ["Only one more, ok ok.", "Okay, one more, and then we stop."],
      ["Too much mobile is bad.", "Let's take a break from the phone."],
    ],
    challenge: "Agree one screen rule as a family, in English, and write it on a piece of paper by the TV.",
    lesson: "safe-sharing",
  },
  {
    id: "bedtime",
    title: "Bedtime",
    when: "The end of the day, getting ready for sleep.",
    groups: [
      { heading: "Getting ready", lines: ["It's nearly bedtime.", "Time to brush your teeth and change.", "Let's put the toys away.", "Have you set your alarm?"] },
      { heading: "A story and goodnight", lines: ["Which book shall we read tonight?", "What do you think happens next?", "Goodnight. Sleep well.", "See you in the morning."] },
    ],
    slips: [
      ["Go and sleep.", "Time for bed now."],
      ["Off the light.", "I'll switch off the light."],
      ["Sleep early, tomorrow is school.", "Let's sleep early: it's school tomorrow."],
    ],
    challenge: "Read one short story in English at bedtime, and ask one question about it.",
    lesson: "helping-children",
  },
  {
    id: "not-well",
    title: "Someone isn't well",
    when: "A cold, a fever or a stomach ache at home.",
    groups: [
      { heading: "Asking", lines: ["You look tired. Are you okay?", "Where does it hurt?", "Do you have a temperature?", "When did it start?"] },
      { heading: "Saying how you feel", lines: ["I've got a headache.", "My stomach hurts.", "I feel a bit better now.", "I think I've caught a cold."] },
      { heading: "Looking after them", lines: ["Lie down and rest.", "Drink some warm water.", "I'll call the doctor if it gets worse.", "Shall I make you some kanji?"] },
    ],
    slips: [
      ["I am having fever.", "I've got a fever."],
      ["Take rest.", "Get some rest."],
      ["My head is paining.", "I've got a headache."],
    ],
    challenge: "Next time someone at home feels unwell, ask *Where does it hurt?* and *When did it start?* in English.",
    lesson: "health-words",
  },
  {
    id: "visitors",
    title: "Guests and relatives",
    when: "Visitors at home, and calls with relatives.",
    groups: [
      { heading: "Welcoming", lines: ["Come in! It's so good to see you.", "Please sit down. Make yourself at home.", "Can I get you some tea or coffee?", "How was the journey?"] },
      { heading: "On the phone with relatives", lines: ["Hello, Aunty! How are you?", "We're all well, thanks.", "When are you coming to visit?", "Say hello to everyone for me."] },
      { heading: "Saying goodbye", lines: ["Thank you for coming.", "Have a safe journey home.", "Message us when you get home."] },
    ],
    slips: [
      ["Sit, sit!", "Please sit down."],
      ["What will you take?", "Can I get you something to drink?"],
      ["Inform when you reach.", "Message us when you get home."],
    ],
    challenge: "Greet the next visitor or relative who calls with two English lines: a welcome and a question.",
    lesson: "guest-host",
  },
  {
    id: "festivals",
    title: "Festivals and celebrations",
    when: "Birthdays, festivals and family occasions at home.",
    groups: [
      { heading: "Wishes", lines: ["Happy birthday! Have a wonderful day.", "Happy Onam to you all!", "Congratulations on your new job!", "Wishing you a very happy anniversary."] },
      { heading: "Getting ready", lines: ["Let's decorate the house together.", "Who's going to make the payasam?", "Could you help me with the flower carpet?", "What time are the guests arriving?"] },
      { heading: "Talking about it", lines: ["What was your favourite part of today?", "When I was little, we used to make a flower carpet every year.", "Let's take a family photo."] },
    ],
    slips: [
      ["Many many happy returns of the day.", "Happy birthday! Have a great day."],
      ["Wish you happy Onam.", "Happy Onam!"],
      ["Congrats for your job.", "Congratulations on your new job!"],
    ],
    challenge: "At the next birthday or festival, everyone says one wish in English, with the person's name.",
    lesson: "wishes-messages",
  },
  {
    id: "disagree",
    title: "Disagreements and making up",
    when: "Arguments between children, or calm talks between adults.",
    groups: [
      { heading: "Between children", lines: ["It's my turn now!", "Can we share it?", "Let's take turns: five minutes each.", "Say sorry to your brother, please."] },
      { heading: "Between adults, calmly", lines: ["Can we talk about this later, when we're both calm?", "I feel worried when we don't plan the money.", "I see your point, but I think we should wait a month.", "What can we agree on?"] },
      { heading: "Making up", lines: ["I'm sorry I shouted.", "That wasn't fair of me.", "Thanks for saying that.", "Let's start again."] },
    ],
    slips: [
      ["You always do like this!", "I feel upset when this happens."],
      ["Sorry, but you started.", "I'm sorry I shouted."],
      ["Don't fight, keep quiet.", "Let's take turns, please."],
    ],
    challenge: "Next time there's a small argument, try *Let's take turns* or *I'm sorry I…* in English.",
    lesson: "sorry-making-up",
  },
  {
    id: "weekend",
    title: "Plans, shopping and money",
    when: "Weekend plans, shopping lists and the family budget.",
    groups: [
      { heading: "Plans", lines: ["What shall we do this weekend?", "How about going to the beach on Sunday?", "Let's leave at four, before it gets crowded.", "Is everyone free on Saturday evening?"] },
      { heading: "Shopping", lines: ["What do we need from the shop?", "Let's make a list: milk, eggs, rice and soap.", "We've run out of sugar.", "Can you pick up some bread on the way home?"] },
      { heading: "Money", lines: ["How much did we spend this month?", "Let's save a little for the trip.", "We can't afford that right now, but maybe next month.", "Is it worth the price?"] },
    ],
    slips: [
      ["Sugar is over.", "We've run out of sugar."],
      ["Purchase the vegetables.", "Could you buy the vegetables?"],
      ["Too costly, no.", "That's too expensive for us right now."],
    ],
    challenge: "Make this week's shopping list in English, together, and read it out before you go.",
    lesson: "plan-words",
  },
];

/** This week's scene for the Today plan: rotates by week number. */
export function sceneOfTheWeek(date = new Date()): HomeScene {
  const week = Math.floor(date.getTime() / (7 * 24 * 3600 * 1000));
  return HOME_SCENES[week % HOME_SCENES.length];
}
