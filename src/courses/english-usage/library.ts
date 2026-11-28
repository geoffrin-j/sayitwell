/**
 * The Read and listen library (docs/reading-listening.md): short original articles at three lengths, each read aloud
 * on request and followed by a few questions. Not locked; extra practice, so its answers never enter Review (topic
 * ids start "lib-"; see recordAnswer in storage.ts). Add a few articles with each release. All writing is original,
 * with Indian settings and invented people, places and companies. `npm run check` checks ids, lengths and spelling.
 */
import type { McqQuestion, TapQuestion, TypedQuestion } from "./schema";

export type LibraryLevel = "Easy" | "Medium" | "Longer";

export interface LibraryArticle {
  /** Short id; questions are "lib-<id>.q1" … */
  id: string;
  title: string;
  level: LibraryLevel;
  /** One word for the subject: Travel, Health, Work, Money, News… */
  topic: string;
  /** Paragraphs. */
  paragraphs: string[];
  questions: (McqQuestion | TapQuestion | TypedQuestion)[];
  /** A serial story told in parts: the series id and title, and this part's number (1, 2, 3…). */
  series?: { id: string; title: string; part: number };
}

/** Word ranges by level (checked by npm run check). */
export const LIBRARY_LENGTHS: Record<LibraryLevel, [number, number]> = { Easy: [50, 130], Medium: [100, 200], Longer: [190, 340] };

const mcq = (id: string, n: number, question: string, right: string, wrong: [string, string, string], why: string): McqQuestion => ({
  kind: "mcq",
  id: `lib-${id}.q${n}`,
  question,
  options: [{ text: right, correct: true, feedback: why }, ...wrong.map((text) => ({ text, feedback: why }))],
});
const tap = (id: string, n: number, question: string, text: string, why: string): TapQuestion => ({ kind: "tap", id: `lib-${id}.q${n}`, question, text, explanation: why });
const typed = (id: string, n: number, question: string, answers: string[], why: string): TypedQuestion => ({
  kind: "typed",
  id: `lib-${id}.q${n}`,
  question,
  fields: [{ answers, format: "text" }],
  explanation: why,
});

const A = (
  id: string,
  title: string,
  level: LibraryLevel,
  topic: string,
  paragraphs: string[],
  questions: (id: string) => LibraryArticle["questions"],
): LibraryArticle => ({ id, title, level, topic, paragraphs, questions: questions(id) });

/** One part of a serial story. */
const P = (series: { id: string; title: string }, part: number, title: string, level: LibraryLevel, paragraphs: string[], questions: (id: string) => LibraryArticle["questions"]): LibraryArticle => {
  const id = `${series.id}-${part}`;
  return { id, title, level, topic: "Story", paragraphs, questions: questions(id), series: { ...series, part } };
};

const ASHA = { id: "asha", title: "Asha's first year in the city" };

export const library: LibraryArticle[] = [
  A("night-bus", "The night bus to Bengaluru", "Easy", "Travel", [
    "Ravi works in Bengaluru, but his family lives in Kozhikode. Every month, he takes the night bus home.",
    "The bus leaves at nine at night and reaches Kozhikode at six in the morning. Ravi likes the night bus because he can sleep and save a day.",
    "He always books a lower seat near the front. At the back, the road feels bumpier. He carries water, a jacket and his phone charger.",
  ], (id) => [
    mcq(id, 1, "Why does Ravi like the night bus?", "He can sleep and save a day.", ["It's the cheapest bus.", "It's faster than a plane.", "His friends take it."], "*he can sleep and save a day*."),
    mcq(id, 2, "Where does Ravi sit?", "on a lower seat near the front", ["at the back", "on an upper seat", "anywhere"], "*a lower seat near the front*."),
    tap(id, 3, "Tap the time the bus reaches Kozhikode.", "It reaches Kozhikode at [six in the morning].", "The arrival time."),
    typed(id, 4, "Where does Ravi's family live? Type the city.", ["Kozhikode"], "*Kozhikode*."),
  ]),
  A("library-card", "Anu gets a library card", "Easy", "Daily life", [
    "Last week, Anu joined the new public library near her house. She filled in a short form and showed her college ID.",
    "Students don't pay, so her card was free. She can borrow three books at a time for two weeks.",
    "On her first visit, Anu borrowed a cookery book, a novel and a book about saving money. She plans to go every Saturday morning.",
  ], (id) => [
    mcq(id, 1, "How much did Anu pay for her card?", "nothing", ["₹100", "₹50 a month", "₹20"], "Students don't pay: *free*."),
    mcq(id, 2, "How many books can she borrow at a time?", "three", ["two", "five", "as many as she likes"], "*three books at a time*."),
    tap(id, 3, "Tap how long she can keep the books.", "She can borrow three books at a time for [two weeks].", "The time."),
    typed(id, 4, "Which day will Anu go to the library? Type it.", ["Saturday", "Saturdays", "Saturday morning"], "*every Saturday morning*."),
  ]),
  A("monsoon-city", "When the monsoon comes to the city", "Easy", "Weather", [
    "In June, the monsoon reaches Kochi. The sky turns dark and heavy rain falls almost every afternoon.",
    "Some roads fill with water, so buses are slow and people leave home early. Shops sell umbrellas and raincoats near every bus stop.",
    "Many people love the cool weather after the hot summer. Children play in the rain, and tea shops are busy all evening.",
  ], (id) => [
    mcq(id, 1, "When does the monsoon reach Kochi?", "in June", ["in April", "in December", "in March"], "*In June*."),
    mcq(id, 2, "Why do people leave home early?", "Buses are slow because roads fill with water.", ["Shops open early.", "It's too hot.", "Schools start early."], "Flooded roads slow the buses."),
    tap(id, 3, "Tap what shops sell near bus stops.", "Shops sell [umbrellas and raincoats] near every bus stop.", "What they sell."),
    typed(id, 4, "Which shops are busy all evening? Type the kind of shop.", ["tea shops", "tea shop", "tea"], "*tea shops*."),
  ]),
  A("learning-swim", "Why more adults are learning to swim", "Medium", "Health", [
    "After the floods of recent years, more adults in Kerala are signing up for swimming lessons. At one public pool in Thrissur, the evening adult class has doubled in size.",
    "Many learners say they never had the chance as children. \"I grew up near a river, but nobody taught me,\" says Sheela, a 42-year-old bank clerk. \"When the water came into our street, I felt helpless.\"",
    "Coaches say adults learn more slowly than children, mostly because they are afraid of the water. Classes start in the shallow end, with breathing practice and floating before any real swimming.",
    "Most learners can swim a short distance after about fifteen classes. The pool charges ₹1,200 for a month of lessons, three evenings a week. For many, it's less about sport and more about feeling safe.",
  ], (id) => [
    mcq(id, 1, "What is the main idea?", "More adults are learning to swim, mainly to feel safe.", ["Swimming pools are expensive.", "Children learn faster than adults.", "Thrissur has many rivers."], "The first and last paragraphs give it."),
    mcq(id, 2, "Why do adults learn more slowly, according to coaches?", "They are afraid of the water.", ["They are too busy.", "The pools are crowded.", "The classes are short."], "*mostly because they are afraid of the water*."),
    tap(id, 3, "Tap the sentence that is Sheela's feeling, not a fact.", "When the water came into our street, [I felt helpless].", "A feeling."),
    typed(id, 4, "How many classes do most learners need to swim a short distance? Type the number.", ["15", "fifteen", "about 15"], "*about fifteen classes*."),
  ]),
  A("tea-online", "The tea shop that went online", "Medium", "Work", [
    "For twenty years, Joseph ran a small tea shop near the Ernakulam bus stand. Then, during a long lockdown, his customers stopped coming.",
    "His daughter Meera, a college student, had an idea: sell the shop's famous spiced tea powder online. She took photos with her phone, set up a simple page and started a WhatsApp group for orders.",
    "At first they sold ten packets a week. Within a year, they were sending three hundred packets a month to customers across India. Joseph now spends his mornings mixing spices and his afternoons packing orders.",
    "The shop is open again, but half of the family's income now comes from online sales. \"I never thought my tea would travel to Delhi,\" Joseph laughs.",
  ], (id) => [
    mcq(id, 1, "Whose idea was it to sell online?", "Meera, Joseph's daughter", ["Joseph", "a customer", "a bank"], "*His daughter Meera… had an idea*."),
    mcq(id, 2, "How much of the family's income now comes from online sales?", "half", ["all of it", "a quarter", "none"], "*half of the family's income*."),
    tap(id, 3, "Tap how many packets they now send a month.", "They were sending [three hundred] packets a month.", "A number."),
    typed(id, 4, "What does Joseph sell online? Type the product (three words).", ["spiced tea powder", "tea powder"], "*spiced tea powder*."),
  ]),
  A("nurse-day", "A day in the life of a night-shift nurse", "Medium", "Work", [
    "Priya is a nurse at a district hospital in Kollam. This month she works night shifts, from eight in the evening to eight in the morning.",
    "Her shift starts with a handover: the day nurse tells her about each patient, their medicines and any worries. Priya writes everything down before the day nurse leaves.",
    "The busiest time is around midnight, when she gives medicines and checks blood pressure. In the early hours, she answers calls from patients who can't sleep or are in pain.",
    "At eight, she does her own handover, then takes the bus home. \"Nights are hard,\" she says, \"but patients often need someone most when the ward is quiet.\"",
  ], (id) => [
    mcq(id, 1, "What happens at the start of Priya's shift?", "a handover from the day nurse", ["a staff meeting", "lunch", "cleaning the ward"], "*Her shift starts with a handover*."),
    mcq(id, 2, "When is the busiest time?", "around midnight", ["at eight in the evening", "at dawn", "at noon"], "*around midnight*."),
    tap(id, 3, "Tap what Priya does so she doesn't forget anything.", "Priya [writes everything down] before the day nurse leaves.", "Her habit."),
    typed(id, 4, "In which city is the hospital? Type it.", ["Kollam"], "*Kollam*."),
  ]),
  A("school-start", "Should schools start later?", "Longer", "Opinion", [
    "In many Indian cities, schoolchildren wake up before six to catch a bus at seven. Some doctors now argue that this is too early, especially for teenagers, and that schools should start at nine instead.",
    "Their main reason is sleep. Research in several countries has found that teenagers' body clocks shift later during puberty, so they naturally fall asleep and wake up later than younger children or adults. Students who sleep more, these doctors say, concentrate better and are less likely to feel low.",
    "Not everyone agrees. Many parents leave for work early and need their children to leave home at the same time. Schools that share buses or buildings between morning and afternoon groups say a later start would be difficult to organise. Some teachers also worry that later classes would simply mean later bedtimes, with no extra sleep.",
    "A few private schools have tried a compromise: a later start for older students only, with the first hour used for sport or reading. Early reports suggest fewer late arrivals, but there is not yet enough evidence to say whether marks have improved.",
    "For now, the debate continues. What most people do agree on is that teenagers need eight to ten hours of sleep, and that phones in the bedroom at night make the problem worse, whatever time school starts.",
  ], (id) => [
    mcq(id, 1, "What is the main reason doctors give for a later start?", "Teenagers need more sleep because their body clocks shift later.", ["Buses are too crowded.", "Teachers are tired.", "Marks have improved everywhere."], "Paragraph 2."),
    mcq(id, 2, "Which is an argument AGAINST a later start?", "Parents need children to leave home when they leave for work.", ["Teenagers concentrate better after more sleep.", "Body clocks shift during puberty.", "Students feel less low."], "Paragraph 3 gives the other side."),
    tap(id, 3, "Tap the phrase that shows there isn't enough proof yet.", "Early reports suggest fewer late arrivals, but [there is not yet enough evidence] to say whether marks have improved.", "A careful, honest claim."),
    typed(id, 4, "How many hours of sleep do teenagers need, according to the article? Type the range.", ["8 to 10", "8-10", "eight to ten", "8–10", "8 to 10 hours"], "*eight to ten hours*."),
  ]),
  A("village-library", "The village library that came back", "Longer", "Community", [
    "For thirty years, the reading room in Kuttanad village was a dusty building with a broken fan and a few old newspapers. Few people visited, and in 2019 the panchayat thought about closing it.",
    "Then a group of retired teachers stepped in. They asked families to donate books they no longer needed, repaired the shelves themselves and painted the walls with the help of local students. Within six months, the room had more than two thousand books.",
    "The biggest change was who started coming. Women who had left school early joined an evening reading circle, where they read short stories aloud and discussed them. Children came after school for help with homework. Older men still came for the newspapers, but now they stayed to talk.",
    "The library now runs a free English conversation class on Sunday mornings, taught by volunteers. \"Many people here understand English but are shy to speak,\" says Lalitha, one of the volunteers. \"We just let them practise without fear of mistakes.\"",
    "The library has no paid staff and survives on small donations. Its volunteers say the hardest part is not money but time: everyone has other work. Still, the room that nearly closed is now open six days a week, and on Sunday mornings it is usually full.",
  ], (id) => [
    mcq(id, 1, "Who brought the library back?", "a group of retired teachers", ["the panchayat", "a company", "the students alone"], "*a group of retired teachers stepped in*."),
    mcq(id, 2, "What does the library offer on Sunday mornings?", "a free English conversation class", ["a book sale", "a newspaper club", "a homework class"], "*a free English conversation class on Sunday mornings*."),
    tap(id, 3, "Tap what the volunteers say is the hardest part.", "Its volunteers say the hardest part is not money but [time].", "Their biggest problem."),
    typed(id, 4, "How many days a week is the library open now? Type the number.", ["6", "six"], "*six days a week*."),
  ]),
  A("fake-message", "How a fake message spread, and how it was stopped", "Longer", "News", [
    "On a Tuesday morning last year, a message began spreading in WhatsApp groups across a small town in central Kerala. It claimed that the town's water supply had been poisoned and that nobody should drink tap water for three days.",
    "The message had no name, no date and no source, but it used capital letters and urged people to forward it to every group. Within two hours, shops had run out of bottled water and some parents had kept their children home from school.",
    "A local journalist, Arun, saw the message and decided to check it before reporting anything. He called the water authority, which said it had received no complaints and that the morning's tests were normal. He also visited the treatment plant and spoke to two engineers, who showed him the day's test results.",
    "By noon, Arun had published a short report quoting the water authority by name, explaining what had been checked and when. The town's police and the water authority shared the report on their official pages. Local shopkeepers began forwarding it to the same groups that had spread the false message.",
    "The panic faded by the evening. Arun later said the most important thing he did was not to write quickly but to check first: \"A false story spreads in minutes. A true one has to be checked, and that takes a little longer.\"",
  ], (id) => [
    mcq(id, 1, "What were the red flags in the original message?", "no name, no date, no source, capitals, and a call to forward it", ["it came from the water authority", "it had a link to a news site", "it was written by a journalist"], "Paragraph 2."),
    mcq(id, 2, "What did Arun do before reporting?", "He checked with the water authority and visited the treatment plant.", ["He forwarded the message.", "He wrote the story at once.", "He asked his friends what they thought."], "Paragraph 3: check first."),
    tap(id, 3, "Tap what Arun said was the most important thing he did.", "The most important thing he did was not to write quickly but [to check first].", "His lesson."),
    typed(id, 4, "By what time had Arun published his report? Type it.", ["noon", "12 pm", "midday", "12"], "*By noon*."),
  ]),
  // Serial story: Asha's first year in the city (6 parts; Easy, then Medium as her English grows).
  P(ASHA, 1, "Asha's first year, part 1: The interview", "Easy", [
    "Asha is twenty-one. She grew up in a village near Palakkad and studied in a Malayalam-medium school. She reads English well, but speaking it makes her nervous.",
    "One Monday, she takes the early bus to Kochi for a job interview at a big pharmacy. In the waiting room, she practises one sentence again and again: \"I'm Asha, and I'm a trained pharmacy assistant.\"",
    "The manager, Mr Thomas, asks his questions in English. Asha answers slowly, with short sentences. When she doesn't understand, she says, \"Sorry, could you say that again?\" At the end, Mr Thomas smiles and says, \"Can you start next week?\"",
  ], (id) => [
    mcq(id, 1, "Why is Asha nervous?", "Speaking English makes her nervous.", ["She can't read English.", "She has never been on a bus.", "She doesn't like pharmacies."], "*speaking it makes her nervous*."),
    mcq(id, 2, "What does Asha do when she doesn't understand a question?", "She asks him to say it again.", ["She stays silent.", "She answers in Malayalam.", "She leaves."], "*Sorry, could you say that again?*"),
    tap(id, 3, "Tap the sentence Asha practises.", "She practises one sentence again and again: [\"I'm Asha, and I'm a trained pharmacy assistant.\"]", "Her practice line."),
  ]),
  P(ASHA, 2, "Asha's first year, part 2: The first week", "Easy", [
    "Asha starts work on Monday. She shares a small room with two other girls near the metro station. Every morning she takes the metro, which is clean and cool.",
    "At the pharmacy, many customers speak English, Hindi or Tamil. On her first day, a man asks for \"something for a sore throat\". Asha doesn't know the phrase, so she asks her colleague, Rekha. Rekha shows her the lozenges and explains.",
    "That night, Asha starts a small notebook. On each page she writes one new English phrase, what it means and an example. By Friday, she has twelve new phrases.",
  ], (id) => [
    mcq(id, 1, "How does Asha travel to work?", "by metro", ["by bus", "on foot", "by scooter"], "*she takes the metro*."),
    mcq(id, 2, "What does Asha do with new phrases?", "She writes them in a notebook with a meaning and an example.", ["She forgets them.", "She asks the customer to leave.", "She looks them up online only."], "Her phrase notebook."),
    typed(id, 3, "How many new phrases does she have by Friday? Type the number.", ["12", "twelve"], "*twelve new phrases*."),
  ]),
  P(ASHA, 3, "Asha's first year, part 3: A difficult customer", "Easy", [
    "In her second month, a woman comes to the counter, angry. Her medicine was not ready, and she had come back twice. She speaks fast, in English, and Asha's heart starts to race.",
    "Asha remembers what Rekha told her: listen first, then say sorry, then say what you will do. So she waits until the woman finishes. Then she says, \"I'm sorry about that. I'll check it now, and it'll be ready in ten minutes.\"",
    "The woman is still unhappy, but she sits down. Ten minutes later, Asha brings the medicine. The woman says, \"Thank you. You were very calm.\" Asha writes a new phrase in her notebook: *keep calm*.",
  ], (id) => [
    mcq(id, 1, "Why is the customer angry?", "Her medicine wasn't ready, and she had come back twice.", ["The price went up.", "Asha was rude.", "The shop was closed."], "Paragraph 1."),
    mcq(id, 2, "What three steps does Asha follow?", "listen, say sorry, say what she will do", ["argue, call the manager, leave", "say nothing, smile, wait", "give a discount, say sorry, leave"], "Rekha's advice."),
    tap(id, 3, "Tap what the customer says about Asha.", "\"Thank you. [You were very calm.]\"", "Praise."),
  ]),
  P(ASHA, 4, "Asha's first year, part 4: The training", "Medium", [
    "In her sixth month, the pharmacy sends five staff members to a two-day training in Ernakulam. At the end, each person must give a three-minute talk to the group. Asha's topic is \"How to explain a prescription to a customer.\"",
    "For a week, she prepares every evening. She writes her talk in short sentences, then makes a cue card with only key words. She practises in front of the mirror, then records herself on her phone. The first recording is too fast, so she marks pauses on her card.",
    "On the day, her hands shake as she stands up. But she remembers to look at three parts of the room, and she starts with a question: \"How many of you have ever been confused by a prescription?\" Several hands go up, and people smile. After that, it gets easier.",
    "When she finishes, the trainer says her talk was the clearest of the day. On the bus home, Asha realises that she hasn't thought about her mistakes once.",
  ], (id) => [
    mcq(id, 1, "How does Asha prepare her talk?", "short sentences, a cue card, practice in the mirror, a recording", ["She learns a website article by heart.", "She reads her notes on the day.", "She doesn't prepare."], "Paragraph 2."),
    mcq(id, 2, "Why does she mark pauses on her cue card?", "Her first recording was too fast.", ["The trainer told her to.", "Her card was too long.", "She forgot a word."], "*The first recording is too fast*."),
    tap(id, 3, "Tap how Asha starts her talk.", "She starts with a question: [\"How many of you have ever been confused by a prescription?\"]", "A hook."),
    typed(id, 4, "How long is each talk? Type the number of minutes.", ["3", "three", "three minutes", "3 minutes"], "*a three-minute talk*."),
  ]),
  P(ASHA, 5, "Asha's first year, part 5: The email", "Medium", [
    "In her ninth month, Mr Thomas asks Asha to write to a supplier. A box of medicines has arrived with three packets missing, and the shop needs them by Friday.",
    "A year ago, Asha would have started with \"Respected Sir, I beg to state…\" Now she knows better. She writes a clear subject line: \"Order 4512: three packets missing.\" She gives the order number and the date, says exactly what is missing, and asks for the packets by Friday.",
    "Before she sends it, she reads it aloud slowly, the way Rekha taught her. She finds one mistake: she has typed Thursday instead of Friday. She fixes it and presses Send.",
    "The supplier replies within an hour: the packets will arrive the next morning. Mr Thomas forwards the reply to the whole team with one line: \"Well done, Asha. This is how to write to a supplier.\"",
  ], (id) => [
    mcq(id, 1, "What is wrong with the delivery?", "Three packets are missing.", ["The box is late.", "The price is wrong.", "The medicines are broken."], "*three packets missing*."),
    mcq(id, 2, "What does Asha do before sending the email?", "She reads it aloud and finds a mistake.", ["She asks the supplier to check it.", "She sends it twice.", "She deletes the order number."], "Paragraph 3."),
    tap(id, 3, "Tap the old-fashioned opening Asha no longer uses.", "A year ago, Asha would have started with [\"Respected Sir, I beg to state…\"]", "Old forms."),
  ]),
  P(ASHA, 6, "Asha's first year, part 6: One year later", "Medium", [
    "On the first anniversary of her job, Asha's phrase notebook is full: two hundred and sixty phrases, one for almost every working day.",
    "A new assistant, Bindu, joins the pharmacy. She is from a village near Kannur and is nervous about speaking English. On Bindu's first day, a customer asks for \"something for a sore throat\", and Bindu looks at Asha in panic.",
    "Asha smiles. She shows Bindu the lozenges, then gives her a small new notebook. \"Write one phrase a day,\" she says. \"And when you don't understand, just say, 'Sorry, could you say that again?' Nobody minds.\"",
    "That evening, Asha calls her mother in Palakkad. Her mother asks if city life is hard. \"It was,\" says Asha. \"Now it's just life.\"",
  ], (id) => [
    mcq(id, 1, "How many phrases are in Asha's notebook after a year?", "two hundred and sixty", ["twelve", "one hundred", "five hundred"], "*two hundred and sixty phrases*."),
    mcq(id, 2, "What advice does Asha give Bindu?", "Write one phrase a day, and ask when you don't understand.", ["Never speak English.", "Learn a dictionary by heart.", "Only speak to the manager."], "Paragraph 3."),
    tap(id, 3, "Tap what Asha gives Bindu.", "She shows Bindu the lozenges, then gives her [a small new notebook].", "Her gift."),
  ]),
  // More articles (2026-11-16).
  A("phone-pay", "Paying by phone at the fish market", "Easy", "Money", [
    "At the fish market in Vypin, almost every seller now has a small card with a QR code. Customers scan it with their phone and pay in seconds.",
    "Shobha has sold fish there for fifteen years. \"Before, I worried about change and torn notes,\" she says. \"Now most people pay by phone, and the money goes straight to my bank.\"",
    "Not everyone uses it. Some older customers still prefer cash, so Shobha keeps a small bag of coins. She also checks every payment message before the customer leaves.",
  ], (id) => [
    mcq(id, 1, "How do most customers pay Shobha now?", "by phone, with a QR code", ["only in cash", "by cheque", "with a card machine"], "*Customers scan it with their phone*."),
    mcq(id, 2, "Why does Shobha still keep coins?", "Some older customers prefer cash.", ["Phones don't work at the market.", "The bank asked her to.", "Coins are lucky."], "Paragraph 3."),
    tap(id, 3, "Tap what Shobha checks before the customer leaves.", "She also checks [every payment message] before the customer leaves.", "Her habit."),
  ]),
  A("new-bus", "A new bus for night-shift workers", "Easy", "Travel", [
    "From next month, a new bus will run from the industrial area to the city centre every night at eleven and at one.",
    "Many workers in the area finish late and have to pay for an auto or wait for a friend. \"An auto costs me ₹150 every night,\" says Rajeev, who works in a printing company. \"The bus will cost ₹20.\"",
    "The bus will stop at the railway station and the main market. If enough people use it in the first three months, the transport office says it may add a third trip at three in the morning.",
  ], (id) => [
    mcq(id, 1, "Who is the new bus for?", "people who finish work late at night", ["schoolchildren", "tourists", "people going to the airport"], "Paragraph 2."),
    mcq(id, 2, "What might happen after three months?", "A third trip may be added if enough people use it.", ["The bus will stop running.", "The fare will go up.", "The route will change."], "Paragraph 3."),
    typed(id, 3, "How much will the bus cost Rajeev? Type the amount.", ["₹20", "20", "20 rupees", "Rs 20"], "*The bus will cost ₹20*."),
  ]),
  A("video-repairs", "Learning repairs from free videos", "Medium", "Daily life", [
    "When his ceiling fan started making a noise, Anil, a forty-year-old clerk in Kottayam, did something he had never done before: he searched for a repair video online.",
    "The video was in English, and Anil found the speaker fast. So he slowed it down, turned on the subtitles and watched it three times. Then he switched off the power at the main switch, opened the fan cover and tightened two loose screws. The noise stopped.",
    "Since then, Anil has fixed a dripping tap, a loose door handle and his son's bicycle chain. He keeps a list of new English words from the videos, such as *loose*, *tighten* and *washer*.",
    "He has one rule: \"If it involves gas or the main electric board, I call an expert.\" For everything else, he says, the videos have saved him money and taught him more English than he expected.",
  ], (id) => [
    mcq(id, 1, "How did Anil follow the fast English video?", "He slowed it down, used subtitles and watched it three times.", ["He asked his son to translate.", "He turned the sound off.", "He gave up and called someone."], "Paragraph 2."),
    mcq(id, 2, "What is Anil's rule?", "Call an expert for gas or the main electric board.", ["Never watch videos in English.", "Fix everything himself.", "Only repair fans."], "Paragraph 4."),
    tap(id, 3, "Tap what Anil did first, for safety.", "Then he [switched off the power at the main switch], opened the fan cover…", "Safety first."),
    typed(id, 4, "Name one new word Anil learnt from the videos. Type it.", ["loose", "tighten", "washer"], "*loose*, *tighten* or *washer*."),
  ]),
  A("call-centre-day", "First day at a call centre", "Medium", "Work", [
    "Nikhil, twenty-three, started his first job at a customer support centre in Technopark last week. For the first three days, he didn't answer a single call; he listened.",
    "Sitting next to an experienced colleague, Divya, he heard how she greeted customers, checked their details and stayed calm when they shouted. He noted the phrases she used most: \"Let me check that for you\", \"I understand\" and \"Is there anything else I can help with?\"",
    "On day four, he took his first call. A customer couldn't log in to his account. Nikhil's voice shook at first, but he followed the steps on his screen, and after five minutes the problem was solved. The customer said, \"Thanks, that was quick.\"",
    "Nikhil says the hardest part is understanding different accents on a phone line. His trick: when he doesn't catch something, he repeats what he heard and asks, \"Is that right?\"",
  ], (id) => [
    mcq(id, 1, "What did Nikhil do for the first three days?", "He listened to an experienced colleague.", ["He answered calls alone.", "He read the manual at home.", "He had a written exam."], "Paragraph 1–2."),
    mcq(id, 2, "What does Nikhil find hardest?", "understanding different accents on the phone", ["using the computer", "waking up early", "the long breaks"], "Paragraph 4."),
    tap(id, 3, "Tap Nikhil's trick for checking what he heard.", "He repeats what he heard and asks, [\"Is that right?\"]", "Checking."),
    typed(id, 4, "How long did it take to solve the first customer's problem? Type the number of minutes.", ["5", "five", "five minutes", "5 minutes"], "*after five minutes*."),
  ]),
  A("town-trees", "Why one town is planting trees on every street", "Longer", "Environment", [
    "Three years ago, the summer heat in a small town in Thrissur district became so bad that some shopkeepers closed at noon. The town's main road had been widened, and almost every old tree along it had been cut down.",
    "A group of residents, led by a retired forest officer named Gopinath, decided to act. They asked the municipality for permission to plant trees along every main street, and offered to look after them for the first three years, when young trees need the most water and protection.",
    "The plan was simple but slow. Volunteers chose local trees that give shade and need little water, such as neem and Indian almond. Schoolchildren adopted a tree each and watered it twice a week during the dry months. Shopkeepers agreed to keep a bucket of water ready for the trees outside their shops.",
    "Not everything worked. In the first year, about a quarter of the young trees died, some from the heat and some because they were damaged by vehicles. The group replaced them and put bamboo guards around the new ones.",
    "Today, more than eight hundred trees line the town's streets. The oldest are now taller than the shop signs. Residents say the main road feels cooler in the afternoon, although nobody has measured the difference yet. Gopinath is careful not to claim too much: \"We know it feels better. In ten years, when the trees are big, we will know how much better.\"",
  ], (id) => [
    mcq(id, 1, "Why did the residents start planting trees?", "The summer heat had become very bad after the old trees were cut down.", ["The municipality ordered them to.", "A company paid them.", "They wanted to sell the wood."], "Paragraph 1."),
    mcq(id, 2, "What went wrong in the first year?", "About a quarter of the young trees died.", ["The schoolchildren stopped helping.", "The shopkeepers refused to help.", "The trees grew too fast."], "Paragraph 4."),
    tap(id, 3, "Tap the phrase that shows the cooling hasn't been proved.", "Residents say the main road feels cooler in the afternoon, although [nobody has measured the difference yet].", "An honest limit."),
    typed(id, 4, "How many trees line the streets today? Type the number.", ["800", "eight hundred", "more than 800", "more than eight hundred"], "*more than eight hundred trees*."),
  ]),
  A("old-phones", "What happens to your old phone?", "Longer", "Technology", [
    "Most families in India now have at least one old mobile phone lying in a drawer. When phones stop working or become too slow, few people know what to do with them, so they keep them, sell them for a small amount or throw them away with household waste.",
    "Throwing a phone away with other rubbish is the worst choice. Phones contain small amounts of metals that can harm soil and water when they are burnt or left in a dump, and their batteries can catch fire if they are crushed.",
    "There are better options. Many phone companies and large shops now run take-back schemes: you bring in an old phone, and it is sent to an authorised recycler. Some offer a small discount on a new phone. Authorised recyclers take out the useful metals and dispose of the harmful parts safely.",
    "A phone that still works can often be passed on. A second-hand phone can be very useful to a student, an older relative or a worker who only needs calls and messages. Before giving or selling it, experts advise backing up your photos and contacts, logging out of every account and doing a full factory reset, so that your personal information doesn't go with it.",
    "The simplest advice is to check the drawer. If a phone can be used, pass it on safely. If it can't, take it to a proper collection point rather than the dustbin.",
  ], (id) => [
    mcq(id, 1, "Why is throwing a phone away with household waste a bad idea?", "Its metals can harm soil and water, and the battery can catch fire.", ["It's against every shop's rules.", "Phones are too heavy.", "It's a waste of money."], "Paragraph 2."),
    mcq(id, 2, "What should you do before passing on a working phone?", "back up, log out of every account and do a factory reset", ["remove the screen", "charge it to 100%", "nothing"], "Paragraph 4."),
    tap(id, 3, "Tap who takes out the useful metals.", "[Authorised recyclers] take out the useful metals and dispose of the harmful parts safely.", "The recyclers."),
    typed(id, 4, "What kind of reset should you do before giving a phone away? Type two words.", ["factory reset", "a factory reset", "full factory reset"], "*a full factory reset*."),
  ]),
];

export const findArticle = (id: string) => library.find((a) => a.id === id);
