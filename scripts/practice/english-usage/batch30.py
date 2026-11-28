"""Say It Well, thirtieth batch (Unit 20, Giving a talk): 20.1 Before the talk (shaping a talk, writing for
speaking, slides and cue cards). 24 questions per lesson; two of the six "fix" questions are put-the-words-in-order.
Run: python3 scripts/practice/english-usage/batch30.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

SHAPE = with_orders("shaping-talk",
  [("back", "Why does a talk need a simpler shape than writing?", ("Listeners can't go back and re-read.", "Yes."), [("Talks are less important.", "No."), ("Listeners are less clever.", "No."), ("Talks have no rules.", "No.")]),
   ("first", "What should you write first when planning a talk?", ("your main message in one sentence", "Yes."), [("the slides", "Later."), ("the thank-you line", "Later."), ("a long introduction", "No.")]),
   ("shape", "Which shape is easiest to follow?", ("opening, three points, summary", "Yes."), [("ten points, no summary", "Too many."), ("summary only", "Needs points."), ("points in any order", "Give a plan.")]),
   ("narrow", "How do you narrow a broad topic like *Mobile phones*?", ("Ask a question: How can students use phones for learning?", "Yes."), [("Add more topics.", "Wider, not narrower."), ("Make the title longer.", "No."), ("Talk about everything.", "Too broad.")]),
   ("five", "About how many words is a 5-minute talk?", ("600–650", "Yes."), [("100", "Too few."), ("2,000", "Too many."), ("300", "About 2½ minutes.")]),
   ("leave", "Your 3-minute talk plan has six points. What should you do?", ("Keep the three strongest and leave out the rest.", "Yes."), [("Speak faster.", "Listeners get lost."), ("Keep all six briefly.", "Too many to remember."), ("Skip the summary.", "Keep the summary.")])],
  [("tap-e1", "Tap the main message.", "Topic: buses. [Free bus passes would get more girls to college.] Three points follow.", "A message, not a topic."),
   ("tap-e2", "Tap the plan.", "Today I'm talking about sleep. [I'll cover why it matters, how much we need, and three tips.]", "The plan."),
   ("tap-a1", "Tap the summary signal.", "[So, to sum up], sleep earlier, switch off screens, and keep a routine.", "The summary."),
   ("tap-a2", "Tap the point that doesn't support the message.", "Message: cycling is good for the city. Points: less traffic; cleaner air; [my favourite film].", "Off the message."),
   ("tap-d1", "Tap the topic that is still too broad.", "Title options: [Health] / Ten minutes of walking after lunch / Why we should drink more water", "Too broad."),
   ("tap-d2", "Tap the word that tells listeners a point is starting.", "Thanks for coming. [First], let's look at the numbers.", "A signpost.")],
  [("sort-e", "Topic or message?", ["topic", "message"], [("Exams", 0), ("Open-book exams test understanding better.", 1), ("Traffic", 0)], "A message makes a point."),
   ("sort-a", "Which part of the talk?", ["opening", "point", "summary"], [("Today I'd like to talk about…", 0), ("First, the cost.", 1), ("To sum up, …", 2)], "The shape."),
   ("sort-d", "Talk length and words (about 120–130 a minute)", ["about 120", "about 375", "about 625"], [("1 minute", 0), ("3 minutes", 1), ("5 minutes", 2)], "Words a minute.")],
  [("fix-e1", "Type the number of main points that suits a short talk.", ["3", "three"], "Three."),
   X,
   ("fix-a1", "Make the topic into a message and type it (use *should*): *Rainwater.*", ["Every home should collect rainwater.", "Every house should collect rainwater.", "We should all collect rainwater.", "Every home should harvest rainwater.", "Schools should collect rainwater.", "Homes should collect rainwater.", "We should collect rainwater."], "A message makes a point."),
   ("fix-a2", "Complete the plan sentence and type it: *I'll ___ three things.*", ["I'll cover three things.", "I'll talk about three things.", "I'll discuss three things.", "I'll look at three things."], "*I'll cover three things.*"),
   X,
   ("fix-d2", "Write a summary opener and type it: *So, to ___ up, …* (one word)", ["sum"], "*to sum up*.")],
  [("short-e", 2, "What is the main message of a talk, and why write it first? [2]", "The whole talk said in one sentence.\nIt keeps every point focused, and listeners remember it."),
   ("short-a", 2, "Why do talks usually have three main points? [2]", "Three points are easy to follow and to remember.\nTwo can feel thin, and five is too many."),
   ("short-d", 3, "Plan a 1-minute talk on *Saving electricity at home*: a message and three points. [3]", "Message: small habits can cut our power bill a lot.\nPoints: switch off at the wall and use LED bulbs.\nAlso set the AC at 24 degrees, then sum up.")],
  [(1, "ord-e2", O, ["Today I'd like to talk about sleep."], "The opening."),
   (4, "ord-d1", O, ["So, to sum up, sleep matters more than we think."], "The summary.")])

SPEAK = with_orders("writing-for-speaking",
  [("why", "Why is a report paragraph hard to listen to?", ("long sentences, long words and many facts at once", "Yes."), [("It's too short.", "No."), ("It has no facts.", "It has too many."), ("It uses you and we.", "Reports rarely do.")]),
   ("contract", "Which sounds natural in a talk?", ("We'll look at three ideas.", "Yes: a contraction."), [("We shall be looking at three ideas herein.", "Too formal."), ("Three ideas will be looked at by us.", "Passive and stiff."), ("It is proposed that three ideas be examined.", "Written style.")]),
   ("plainstart", "Plain word for *commence*?", ("start", "Yes."), [("initiate", "Also formal."), ("commencing", "Same word."), ("finish", "Opposite.")]),
   ("plainabout", "Plain word for *approximately*?", ("about", "Yes."), [("exactly", "Different meaning."), ("approx", "Written short form."), ("nearly exactly", "No.")]),
   ("question", "Which is a question to the audience?", ("How many of you came by bus today?", "Yes."), [("Buses are used by many.", "A statement."), ("I came by bus.", "A statement."), ("The bus is late.", "A statement.")]),
   ("memorise", "Why not learn a website paragraph by heart?", ("It isn't your words, it sounds flat, and you can lose your place.", "Yes."), [("It's too easy.", "No."), ("Websites are always wrong.", "No."), ("It makes the talk too short.", "No.")])],
  [("tap-e1", "Tap the long word to make plainer.", "We will [commence] at ten.", "*start*."),
   ("tap-e2", "Tap the contraction.", "[It's] easier than you think.", "*It's* = it is."),
   ("tap-a1", "Tap the question to the audience.", "Water is precious. [Have you ever counted your buckets?] Most of us haven't.", "A question."),
   ("tap-a2", "Tap the written phrase that should be plainer.", "We save water [in order to] lower the bill.", "*to*."),
   ("tap-d1", "Tap the sentence that is still written English.", "Metro use is up. [The utilisation rate has demonstrated a significant upward trajectory.] That's good news.", "Say *More people use it.*"),
   ("tap-d2", "Tap the formal phrase to replace with *we*.", "[Residents are advised to] switch off lights when leaving.", "*We can all…*")],
  [("sort-e", "Written or spoken style?", ["written", "spoken"], [("We'll start at ten.", 1), ("Commencement is at 10:00 hours.", 0), ("It's simple.", 1)], "Spoken style."),
   ("sort-a", "Long word → plain word", ["use", "help", "about"], [("utilise", 0), ("facilitate", 1), ("approximately", 2), ("assist", 1)], "Plain words."),
   ("sort-d", "Good habit or bad habit for a talk?", ["good", "bad"], [("say the source in your own words", 0), ("read a website paragraph aloud", 1), ("ask the audience a question", 0), ("learn someone else's text by heart", 1)], "Your own words.")],
  [("fix-e1", "Type the contraction of *we will*.", ["we'll", "We'll", "we’ll", "We’ll"], "*we'll*."),
   X,
   ("fix-a1", "Make it plainer and type it: *We need to utilise the hall.*", ["We need to use the hall."], "*use*."),
   ("fix-a2", "Make it plainer and type it: *It costs approximately ₹500.*", ["It costs about ₹500.", "It costs around ₹500."], "*about*."),
   X,
   ("fix-d2", "Split it into two spoken sentences and type them: *Since the metro started in 2017, use of public transport has risen by about 40%.*", ["The metro started in 2017. Since then, public transport use has gone up by about 40%.", "Since the metro started in 2017, more people use public transport. About 40% more.", "The metro started in 2017. Since then, about 40% more people use public transport.", "The metro started in 2017. Now about 40% more people use public transport.", "The metro started in 2017. Since then, public transport use has risen by about 40%."], "One idea each.")],
  [("short-e", 2, "Give two ways to make written English easier to say. [2]", "Split long sentences so each has one idea.\nUse contractions and plain words like use and about."),
   ("short-a", 2, "How should you use a paragraph from a website in a talk? [2]", "Read it, close it, then say what it means in your own words.\nKeep only names and numbers exact, and give the source."),
   ("short-d", 3, "Why do questions to the audience help a talk? Give one. [3]", "They make listeners think and keep them involved.\nThey break up a run of facts.\nFor example: How many of you came by bus today?")],
  [(1, "ord-e2", O, ["Have you ever checked your taps at night?"], "A question to the audience."),
   (4, "ord-d1", O, ["That's more water than you'd think."], "Spoken style.")])

SLIDES = with_orders("slides-cues",
  [("what", "What should a slide show?", ("what's easier seen than heard: a number, a chart, a few key words", "Yes."), [("your whole script", "No."), ("paragraphs from a website", "No."), ("as much text as possible", "No.")]),
   ("one", "How many ideas per slide?", ("one", "Yes."), [("as many as fit", "No."), ("five", "Too many."), ("none", "One.")]),
   ("bullets", "How many bullets on a slide?", ("three or four short ones", "Yes."), [("twelve", "Too many."), ("a paragraph instead", "No."), ("one very long one", "No.")]),
   ("source", "Where do you name the source of a number?", ("at the bottom of the slide, and say it aloud", "Yes."), [("nowhere", "Say where facts come from."), ("in the title only", "Bottom of the slide."), ("only if asked", "Always.")]),
   ("last", "What should the last slide show during questions?", ("your main message", "Yes."), [("only Thank you", "A wasted slide."), ("a blank screen", "No."), ("all the slides again", "No.")]),
   ("stress", "On a cue card, what do CAPITALS mean?", ("the word to stress", "Yes."), [("shout the whole line", "Only that word."), ("skip the word", "No."), ("read it slowly", "Stress it.")])],
  [("tap-e1", "Tap the weak slide title.", "Titles: [Information] / Leaks waste 15% of our water / Three ways to save", "Says nothing."),
   ("tap-e2", "Tap the pause mark.", "We waste a LOT [/] fifteen per cent is leaks", "/ = pause."),
   ("tap-a1", "Tap the bullet that breaks the pattern.", "Switch off fans / Use LED bulbs / [The AC should be at 24]", "*Set the AC to 24*."),
   ("tap-a2", "Tap what shouldn't be on a slide.", "Title: Cut your bill. [A 120-word paragraph from a website.] One chart.", "No paragraphs."),
   ("tap-d1", "Tap the stressed word on the cue card.", "Leaks waste [FIFTEEN] per cent", "Capitals = stress."),
   ("tap-d2", "Tap the full sentence that should be key words on a cue card.", "OPEN: water / [Today I would like to begin by telling you all about water.] / FACT: 15%", "Key words only.")],
  [("sort-e", "Good slide or poor slide?", ["good", "poor"], [("one big number", 0), ("a full paragraph", 1), ("a title that makes the point", 0)], "Less is clearer."),
   ("sort-a", "Cue card or slide?", ["cue card", "slide"], [("key words for you to say", 0), ("a chart for the audience", 1), ("/ marks for pauses", 0), ("the source of a number", 1)], "Different jobs."),
   ("sort-d", "Parallel bullet (starts with a verb) or not?", ["parallel", "breaks the pattern"], [("Check the taps", 0), ("Leaks", 1), ("Fix the pipes", 0), ("It is good to fit aerators", 1)], "Same pattern.")],
  [("fix-e1", "Type the mark used on a cue card for a pause.", ["/"], "A slash."),
   X,
   ("fix-a1", "Make the title state the point and type it: *Electricity* (LED bulbs use 80% less power)", ["LED bulbs use 80% less power", "LED bulbs use 80% less power.", "LED bulbs use 80% less electricity", "LED bulbs use 80% less electricity."], "A point title."),
   ("fix-a2", "Make the bullet parallel and type it: *Check taps / Fix leaks / Aerators*", ["Fit aerators", "Fit aerators.", "Install aerators", "Install aerators.", "Use aerators", "Use aerators.", "Add aerators", "Add aerators."], "Verb first."),
   X,
   ("fix-d2", "Write a source line for a 2024 survey by the city council and type it (start with *Source:*).", ["Source: City Council survey, 2024", "Source: City Council Survey, 2024", "Source: city council survey, 2024", "Source: City Council, 2024", "Source: City Council survey 2024", "Source: The City Council survey, 2024"], "Name and year.")],
  [("short-e", 2, "Give two rules for a good slide. [2]", "Put one idea on each slide, with a title that makes the point.\nUse three or four short bullets, not paragraphs."),
   ("short-a", 2, "What goes on a cue card, and why not full sentences? [2]", "Key words, with slashes for pauses and capitals for stress.\nFull sentences make you read instead of talking to people."),
   ("short-d", 3, "Why shouldn't you read your slides aloud? [3]", "The audience can read the slide faster than you can say it.\nYou turn your back on them and lose eye contact.\nYour job is to explain what the slide means.")],
  [(1, "ord-e2", O, ["Leaks waste a lot of our water."], "A point title as a sentence."),
   (4, "ord-d1", O, ["Look up from your notes and talk to people."], "Cue-card advice.")])

TEXT = {"shaping-talk.p-fix-e1", "shaping-talk.p-fix-d2", "writing-for-speaking.p-fix-e1", "slides-cues.p-fix-e1", "slides-cues.p-fix-a1", "slides-cues.p-fix-a2", "slides-cues.p-fix-d2"}
for q in SHAPE + SPEAK + SLIDES:  # answers that aren't full sentences: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "talk-prep", SHAPE + SPEAK + SLIDES)
