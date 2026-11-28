"""Say It Well, thirty-seventh batch (Unit 26, Learning on your own): 26.1 Tools for learning alone (learner's
dictionary, word notebook, the right level) and 26.2 Practice and habits for life (free speaking practice, goals and
progress). 24 questions per lesson; two of the six "fix" questions are put-the-words-in-order.
Run: python3 scripts/practice/english-usage/batch37.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

DICT = with_orders("learner-dictionary",
  [("practice", "What does a learner's dictionary give you that a translation app often doesn't?", ("examples, patterns and labels that show how to use the word", "Yes."), [("the word in your own language", "That's what an app gives."), ("only the spelling", "Much more than that."), ("a picture of the word", "Not the point.")]),
   ("countable", "In a dictionary, **C** next to a noun means:", ("countable: it has a plural", "Yes."), [("common", "No."), ("correct", "No."), ("casual", "That's a label like *informal*.")]),
   ("meanings", "A word has five meanings in the dictionary. What should you do?", ("read them and choose the one that fits your sentence", "Yes."), [("use the first one", "It may not fit."), ("use the longest one", "No."), ("give up", "Read them all.")]),
   ("label", "A word is labelled *informal*. Where can you use it?", ("with friends and in casual messages", "Yes."), [("in a formal job application", "Too casual."), ("only in exams", "No."), ("nowhere", "It's fine in the right place.")]),
   ("pattern", "The dictionary says *interested in something*. Which is right?", ("I'm interested in photography.", "Yes."), [("I'm interested on photography.", "*in*."), ("I'm interested for photography.", "*in*."), ("I'm interested photography.", "Needs *in*.")]),
   ("lookup", "When is a word most worth looking up?", ("when it blocks the meaning or you want to use it", "Yes."), [("every time you see a new word", "Guess first."), ("only if it's long", "Length doesn't matter."), ("never", "Sometimes you must.")])],
  [("tap-e1", "Tap the word that has no plural.", "Could you give me some [advices] about the interview?", "*advice* is uncountable."),
   ("tap-e2", "Tap the part of the entry that shows the stress.", "economy [/ɪˈkɒnəmi/] noun: the system of money and trade", "The mark ˈ comes before the strong syllable."),
   ("tap-a1", "Tap the mistake a dictionary pattern would fix.", "My manager [suggested me to call] the client.", "*suggested that I call* / *suggested calling*."),
   ("tap-a2", "Tap the label that tells you about formality.", "gonna [informal]: going to", "Labels show where a word fits."),
   ("tap-d1", "Tap the word that should have no plural.", "We bought new [equipments] for the office.", "*equipment* is uncountable."),
   ("tap-d2", "Tap the wrong preposition.", "She is good [in] explaining things.", "*good at*.")],
  [("sort-e", "Countable or uncountable?", ["countable", "uncountable"], [("table", 0), ("information", 1), ("idea", 0)], "Uncountable nouns have no plural."),
   ("sort-a", "Which part of an entry tells you this?", ["stress mark", "label", "pattern"], [("say it e-CON-o-my", 0), ("don't use it in a formal letter", 1), ("say *suggest doing*", 2)], "Parts of an entry."),
   ("sort-d", "Countable or uncountable?", ["countable", "uncountable"], [("suggestion", 0), ("furniture", 1), ("luggage", 1), ("bag", 0)], "Furniture and luggage have no plural.")],
  [("fix-e1", "Correct it and type it: *Thanks for the informations.*", ["Thanks for the information."], "Uncountable."),
   X,
   ("fix-a1", "Correct it and type it: *He suggested me to rest.*", ["He suggested that I rest.", "He suggested that I should rest.", "He suggested I rest.", "He suggested resting."], "*suggest that…* / *suggest doing*."),
   ("fix-a2", "Correct it and type it: *I am interested on learning Excel.*", ["I am interested in learning Excel.", "I'm interested in learning Excel."], "*interested in*."),
   X,
   ("fix-d2", "Correct both nouns and type it: *We need more furnitures and equipments.*", ["We need more furniture and equipment."], "Both are uncountable.")],
  [("short-e", 2, "Name four things a learner's dictionary entry can tell you. [2]", "Stress, word class and meaning.\nPatterns, countable or uncountable, labels and examples."),
   ("short-a", 2, "Why read past the first meaning in a dictionary? [2]", "Many words have several meanings.\nYou need the one that fits your sentence."),
   ("short-d", 3, "When should you look a word up, and when should you just guess? [3]", "Guess from the sentence first, so you keep reading.\nLook it up when it blocks the meaning or you've met it twice.\nAlso look it up when you want to use it yourself.")],
  [(1, "ord-e2", O, ["Check the example sentences in the dictionary."], "Examples show use."),
   (4, "ord-d1", O, ["Choose the meaning that fits your sentence."], "Several meanings.")])

NOTE = with_orders("word-notebook",
  [("how-many", "How many new words a week does the lesson suggest keeping?", ("five to ten", "Yes."), [("fifty", "Too many to review."), ("one a month", "Too few."), ("every new word", "Too many.")]),
   ("goes-with", "Why write the words a new word goes with?", ("so you use it naturally, like *meet a deadline*", "Yes."), [("to make the notebook longer", "No."), ("because the meaning isn't important", "Both matter."), ("for spelling practice", "Not the main reason.")]),
   ("own", "Why write a sentence of your own?", ("it makes the word yours and shows you can use it", "Yes."), [("it's faster than copying", "Not the reason."), ("the dictionary has no examples", "It does."), ("teachers like it", "It's for you.")]),
   ("cover", "How do you review a notebook word?", ("cover the meaning, say what it means and say a sentence aloud", "Yes."), [("read the page quickly", "Too passive."), ("copy it out ten times", "Not the best way."), ("only look at the translation", "Say a sentence.")]),
   ("use", "Within how long should you use a new word?", ("a week", "Yes."), [("a year", "It will fade."), ("never: just keep it", "Use it."), ("only in an exam", "Use it in real life.")]),
   ("collocation", "Which is a natural pairing?", ("heavy rain", "Yes."), [("strong rain", "*heavy rain*."), ("big rain", "*heavy rain*."), ("hard rain", "Less natural.")])],
  [("tap-e1", "Tap the part of the entry that is your own sentence.", "deadline: meet / miss a deadline. [I met the deadline for my project.]", "Your own sentence."),
   ("tap-e2", "Tap the wrong verb.", "We [completed] the deadline on time.", "*met the deadline*."),
   ("tap-a1", "Tap the unhelpful habit.", "I keep useful words, I review after three days, and [I copy fifty new words every day].", "Too many to learn."),
   ("tap-a2", "Tap the wrong word in the pairing.", "There was [strong] rain all night.", "*heavy rain*."),
   ("tap-d1", "Tap the missing step that makes a word stay.", "I wrote it down, reviewed it, and [used it in an email].", "Using it."),
   ("tap-d2", "Tap the wrong verb.", "Can you [do] a decision by Friday?", "*make a decision*.")],
  [("sort-e", "Keep it in your notebook or not?", ["keep", "skip"], [("a word you need at work", 0), ("a rare word from an old poem", 1), ("a word you've met twice this week", 0)], "Useful and common words."),
   ("sort-a", "Which review day?", ["first review", "second review", "third review"], [("after 1 day", 0), ("after 3 days", 1), ("after 7 days", 2)], "1, 3, 7."),
   ("sort-d", "Natural pairing or mismatch?", ["natural", "mismatch"], [("meet a deadline", 0), ("complete a deadline", 1), ("heavy traffic", 0), ("big traffic", 1)], "Pairings.")],
  [("fix-e1", "Correct it and type it: *I completed the deadline.*", ["I met the deadline."], "*meet a deadline*."),
   X,
   ("fix-a1", "Correct it and type it: *There was a strong rain yesterday.*", ["There was heavy rain yesterday."], "*heavy rain*."),
   ("fix-a2", "Correct it and type it: *My scooter is not much reliable.*", ["My scooter is not very reliable.", "My scooter isn't very reliable."], "*not very*."),
   X,
   ("fix-d2", "Correct it and type it: *Please do a decision about the leave by Friday.*", ["Please make a decision about the leave by Friday."], "*make a decision*.")],
  [("short-e", 2, "What four things should a notebook entry have? [2]", "The word with its stress and the sentence where you met it.\nThe words it goes with and a sentence of your own."),
   ("short-a", 2, "Describe the 1, 3, 7 review. [2]", "Review a new word after one day, three days and seven days.\nCover the meaning, say it and say a sentence aloud."),
   ("short-d", 3, "Why is a list of fifty translated words less useful than ten good entries? [3]", "Fifty words are too many to review, so most fade.\nA translation doesn't show the pairings or how to use the word.\nTen entries with sentences, reviewed and used, become active words.")],
  [(1, "ord-e2", O, ["Write a sentence of your own."], "Make it yours."),
   (4, "ord-d1", O, ["Use each new word within a week."], "Use it or lose it.")])

LEVEL = with_orders("right-level",
  [("easy", "You know almost every word in the first hundred. This text is:", ("easy reading: read it fast for pleasure", "Yes."), [("too hard", "No."), ("only for careful study", "It's easy."), ("useless", "Easy reading builds fluency.")]),
   ("study", "Four unknown words in the first hundred. This text is:", ("good for study, with a dictionary", "Yes: 3–5."), [("too hard for now", "More than 5 is too hard."), ("easy reading", "0–2 is easy."), ("not worth reading", "It's good for study.")]),
   ("graded", "What is a graded reader?", ("a book rewritten in simpler English for a level", "Yes."), [("a book with marks", "No."), ("a textbook of grammar", "No."), ("a book for teachers", "No.")]),
   ("topic", "Why start real news with topics you already know?", ("knowing the topic makes hard English easier", "Yes."), [("they have no new words", "They do."), ("they're always short", "Not always."), ("the news is free", "Not the reason.")]),
   ("step", "When should you move up a step on the ladder?", ("when the hundred-word test says easy most of the time", "Yes."), [("after one day", "Too soon."), ("never", "Keep climbing."), ("when you feel bored once", "Use the test.")]),
   ("podcast", "Learner podcasts often have the words online. Best use?", ("listen first, then read the words", "Yes."), [("read first and never listen", "Listen too."), ("only read the words", "It's for listening."), ("skip the words entirely", "They help.")])],
  [("tap-e1", "Tap the subtitle choice that helps English most.", "I watch films with [English subtitles], then again without.", "English subtitles."),
   ("tap-e2", "Tap the text that's too hard for now.", "Text A: 1 unknown word. Text B: 4 unknown words. [Text C: 11 unknown words].", "More than 5."),
   ("tap-a1", "Tap the habit that slows reading.", "I read every evening, but [I stop to look up every word].", "Guess first."),
   ("tap-a2", "Tap the first step on the ladder.", "Ladder: [this site's library], learner news, real news, books.", "Start with learner texts."),
   ("tap-d1", "Tap the wrong choice for listening practice.", "I listen on the bus, I speak along, and [I always use subtitles in my own language].", "English subtitles."),
   ("tap-d2", "Tap the uncountable noun used wrongly.", "She gave me some useful [advices] about podcasts.", "*advice*.")],
  [("sort-e", "Easy reading, study or too hard?", ["easy reading", "study", "too hard"], [("0 unknown words", 0), ("5 unknown words", 1), ("12 unknown words", 2)], "0–2, 3–5, more than 5."),
   ("sort-a", "Easy reading or careful study?", ["easy reading", "careful study"], [("a fun story, no dictionary", 0), ("a short text, read slowly with notes", 1), ("lots of pages, fast", 0)], "Both kinds matter."),
   ("sort-d", "Order on the ladder", ["first", "second", "third", "fourth"], [("this site's library", 0), ("learner news", 1), ("real news on known topics", 2), ("long articles on anything", 3)], "Climb step by step.")],
  [("fix-e1", "Type the number: a hundred-word test with more than ___ unknown words is too hard.", ["5", "five"], "More than five."),
   X,
   ("fix-a1", "Correct it and type it: *He gave me an useful advice about reading.*", ["He gave me some useful advice about reading.", "He gave me useful advice about reading.", "He gave me a useful piece of advice about reading."], "*advice* is uncountable."),
   ("fix-a2", "Correct it and type it: *I read news about cricket since I know the topic well.* (use *because*)", ["I read news about cricket because I know the topic well."], "*because* for the reason."),
   X,
   ("fix-d2", "Correct it and type it: *Reading many easy book help me read faster.*", ["Reading many easy books helps me read faster."], "*books*, *helps*.")],
  [("short-e", 2, "Explain the hundred-word test. [2]", "Count the unknown words in the first hundred.\nUp to two is easy, three to five is study, more than five is too hard."),
   ("short-a", 2, "Why do you need both easy reading and careful study? [2]", "Easy reading builds speed and meets words again and again.\nCareful study teaches new words and grammar in detail."),
   ("short-d", 3, "Describe a ladder from learner English to real English. [3]", "Start with this site's library and learner news or graded readers.\nThen read real news on topics you already know.\nMove up when most texts feel easy.")],
  [(1, "ord-e2", O, ["Read a lot of easy texts for pleasure."], "Easy reading."),
   (4, "ord-d1", O, ["Watch it again without subtitles."], "Then without.")])

PARTNERS = with_orders("practice-partners",
  [("narrate", "Which is good practice when you're alone?", ("telling your day aloud for a minute before you sleep", "Yes."), [("waiting for a partner", "Start alone."), ("reading silently", "Speak aloud."), ("only writing lists", "Speak.")]),
   ("record", "How often does the lesson suggest recording yourself?", ("once a week", "Yes."), [("once a year", "Too rare."), ("never", "You'll hear progress."), ("every hour", "Too much.")]),
   ("partner", "A good study partner plan is:", ("fifteen minutes, twice a week, English only", "Yes."), [("three hours once a month", "Short and regular is better."), ("whenever you feel like it", "Make it regular."), ("half English, half your language", "English only.")]),
   ("when-correct", "When should study partners correct each other?", ("kindly, at the end", "Yes."), [("in the middle of every sentence", "It breaks the flow."), ("never", "You can help."), ("only by laughing", "Never.")]),
   ("club", "No English club at your college. What can you do?", ("start one with three friends", "Yes."), [("give up speaking", "No."), ("pay for an expensive course", "Free options exist."), ("wait a year", "Start now.")]),
   ("under18", "You're 16 and want to join an online language exchange. What first?", ("ask a parent or guardian", "Yes."), [("just sign up", "Ask first."), ("use a fake age", "Never."), ("share your number to save time", "Never.")])],
  [("tap-e1", "Tap the unsafe step.", "I practise with my cousin and [I posted my phone number in a public group].", "Keep it private."),
   ("tap-e2", "Tap the habit that doesn't help speaking.", "I narrate my day, [I only read silently], and I record myself.", "Speak aloud."),
   ("tap-a1", "Tap the unkind correction.", "Partner: *I discussed about it.* You: [Wrong! Stop!]", "Kindly, at the end."),
   ("tap-a2", "Tap the mistake.", "We [discussed about] the plan for the club.", "*discussed the plan*."),
   ("tap-d1", "Tap the unsafe meeting place.", "We met at the library, at a café, and [at his flat that I didn't know].", "Public places only."),
   ("tap-d2", "Tap the wrong word.", "Me and my friend [practises] English on Fridays.", "*practise*.")],
  [("sort-e", "Safe or unsafe?", ["safe", "unsafe"], [("a college English club", 0), ("sending money to a stranger", 1), ("a call with a classmate", 0)], "Money and details stay private."),
   ("sort-a", "Practice alone or with others?", ["alone", "with others"], [("narrating your day", 0), ("a study partner call", 1), ("an English club", 1), ("recording yourself", 0)], "Both work."),
   ("sort-d", "Kind correction or unkind?", ["kind", "unkind"], [("*I think it's just \"discussed\".*", 0), ("*That's totally wrong.*", 1), ("*You said X; maybe Y?*", 0), ("laughing", 1)], "Correct kindly.")],
  [("fix-e1", "Type how many days a week the study partner plan uses.", ["2", "two"], "Twice a week."),
   X,
   ("fix-a1", "Correct it and type it: *Me and my friend practises English two times in a week.*", ["My friend and I practise English twice a week.", "My friend and I practise English two times a week."], "*My friend and I practise… twice a week*."),
   ("fix-a2", "Correct it and type it: *We discussed about the club rules.*", ["We discussed the club rules."], "No *about*."),
   X,
   ("fix-d2", "Correct it and type it: *Yesterday I narrate my day to my sister.*", ["Yesterday I narrated my day to my sister.", "Yesterday, I narrated my day to my sister."], "Past tense.")],
  [("short-e", 2, "Give two ways to practise speaking alone. [2]", "Describe what you're doing, or tell your day aloud for a minute.\nRecord yourself once a week and listen back."),
   ("short-a", 2, "How should study partners correct each other? [2]", "Kindly, and at the end, not in the middle.\nFor example: You said discussed about; I think it's just discussed."),
   ("short-d", 3, "Give three safety rules for practising with people you don't know. [3]", "Never share your address, money, bank details or private photos.\nMeet only in public places and tell a family member.\nIf you're under 18, ask a parent or guardian first.")],
  [(1, "ord-e2", O, ["Tell your day aloud before you sleep."], "Practise alone."),
   (4, "ord-d1", O, ["Never share your address with strangers."], "Safety.")])

GOALS = with_orders("weekly-goals",
  [("clear", "Which is a clear weekly goal?", ("Read two library articles on Monday and Thursday.", "Yes."), [("Read more.", "How much? When?"), ("Be better at reading.", "A wish."), ("Love English.", "Not a goal.")]),
   ("check", "How do you know a goal is clear?", ("at the end of the week you can say yes or no", "Yes."), [("it sounds nice", "No."), ("it's very long", "No."), ("someone else set it", "No.")]),
   ("time", "Which works better?", ("twenty minutes every day", "Yes."), [("three hours once a month", "Too rare."), ("only before exams", "Too late."), ("whenever you remember", "Make it a habit.")]),
   ("miss", "The habit rule in the lesson is:", ("never miss two days in a row", "Yes."), [("never miss a day, or give up", "Too strict."), ("miss as many as you like", "No."), ("study only at weekends", "Not the rule.")]),
   ("progress", "Best way to hear your speaking progress?", ("record the same kind of talk each month and compare", "Yes."), [("ask a stranger online", "Not reliable."), ("count your words", "Not enough."), ("guess", "Record and compare.")]),
   ("three", "After this course, keep three things going every week:", ("input, output and feedback", "Yes."), [("grammar, grammar and grammar", "Too narrow."), ("only reading", "Speak and write too."), ("exams, exams and exams", "No.")])],
  [("tap-e1", "Tap the vague part.", "My goal this week is to [improve my English].", "What, how much, when?"),
   ("tap-e2", "Tap the clear goal.", "Goals: be fluent; get better; [speak for one minute every evening].", "What, how much, when."),
   ("tap-a1", "Tap the habit that breaks the rule.", "I missed Monday, then [I missed Tuesday too], and stopped.", "Never miss two days."),
   ("tap-a2", "Tap the part that gives feedback.", "Input: reading. Output: the Today plan. Feedback: [the writing checker].", "Feedback."),
   ("tap-d1", "Tap what to change when you feel stuck.", "I've plateaued, so I'll [try harder texts and a new topic].", "Change your input."),
   ("tap-d2", "Tap the wrong verb form.", "Every evening, she [practice] speaking for ten minutes.", "*practises*.")],
  [("sort-e", "Clear goal or vague wish?", ["clear goal", "vague wish"], [("Write one email in English on Saturday.", 0), ("Be more confident.", 1), ("Speak for a minute every day.", 0)], "What, how much, when."),
   ("sort-a", "Input, output or feedback?", ["input", "output", "feedback"], [("listening to a podcast", 0), ("writing a diary", 1), ("using the writing checker", 2)], "Three parts."),
   ("sort-d", "Input, output or feedback?", ["input", "output", "feedback"], [("reading learner news", 0), ("a call with a study partner", 1), ("a teacher's comments", 2), ("recording a talk", 1)], "Three parts.")],
  [("fix-e1", "Type the minutes a day suggested in the lesson.", ["20", "twenty"], "Twenty minutes a day."),
   X,
   ("fix-a1", "Make it a clear goal and type it: *I will read more.* (use *three articles* and *this week*)", ["I will read three articles this week.", "I'll read three articles this week.", "This week, I will read three articles.", "This week, I'll read three articles."], "What, how much, when."),
   ("fix-a2", "Correct it and type it: *Every evening, she practice speaking.*", ["Every evening, she practises speaking."], "*she practises*."),
   X,
   ("fix-d2", "Correct it and type it: *Since two weeks I am recording myself every Sunday.*", ["For two weeks I have been recording myself every Sunday.", "For two weeks, I have been recording myself every Sunday.", "For two weeks, I've been recording myself every Sunday.", "I have been recording myself every Sunday for two weeks.", "I've been recording myself every Sunday for two weeks."], "*for two weeks* + present perfect.")],
  [("short-e", 2, "What makes a weekly goal clear? Give an example. [2]", "It says what, how much and when.\nFor example: read two articles on Monday and Thursday."),
   ("short-a", 2, "Give two habit rules from the lesson. [2]", "Study at the same time and place, about twenty minutes a day.\nNever miss two days in a row."),
   ("short-d", 3, "Describe input, output and feedback, with an example of each. [3]", "Input is reading and listening, such as learner news.\nOutput is speaking and writing, such as the Today plan.\nFeedback comes from the checker, the coach, a partner or a teacher.")],
  [(1, "ord-e2", O, ["Never miss two days in a row."], "The habit rule."),
   (4, "ord-d1", O, ["Record the same kind of talk each month."], "See progress.")])

TEXT = {"word-notebook.p-fix-e1", "right-level.p-fix-e1", "practice-partners.p-fix-e1", "weekly-goals.p-fix-e1"}
TEXT.discard("word-notebook.p-fix-e1")
for q in DICT + NOTE + LEVEL + PARTNERS + GOALS:  # one-word answers: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "own-tools", DICT + NOTE + LEVEL)
    build(C, "own-habits", PARTNERS + GOALS)
