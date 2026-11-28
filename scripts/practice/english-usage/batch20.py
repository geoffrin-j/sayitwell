"""Say It Well, twentieth batch: 8.3 Translation traps (speech, time phrases) and 15.6 Word families and
opposites. 24 questions per lesson; two of the six "fix" questions are put-the-words-in-order.
Run: python3 scripts/practice/english-usage/batch20.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

SPEECH = with_orders("speech-traps",
  [("joke", "Which is natural?", ("She cracked a joke to break the silence.", "Yes."), [("She cut a joke to break the silence.", "*crack a joke*."), ("She broke a joke to cut the silence.", "Not natural."), ("She made cut a joke.", "Not natural.")]),
   ("call", "Which is natural?", ("I'll give the plumber a call.", "Yes."), [("I'll put a call to the plumber.", "*call* / *give someone a call*."), ("I'll do a call to plumber.", "Not natural."), ("I'll call to the plumber.", "*call the plumber*.")]),
   ("on", "Which is natural?", ("Could you switch on the geyser?", "Yes."), [("Could you on the geyser?", "*switch on*."), ("Could you open the geyser?", "*switch on*."), ("Could you start on the geyser?", "Not natural.")]),
   ("suggest", "Most natural suggestion?", ("Why don't you ask your manager?", "Yes."), [("Do one thing, ask your manager.", "Translated."), ("One thing, you ask manager.", "Not natural."), ("You do one thing asking.", "Not natural.")]),
   ("phone", "Answering a work call. Best?", ("Hello, this is Ravi. How can I help?", "Yes."), [("Tell me.", "Can sound abrupt."), ("Yes, tell.", "Abrupt."), ("Speak.", "Rude.")]),
   ("whatdo", "The train is cancelled and there's nothing you can do. Natural reaction?", ("Oh well, there's nothing we can do.", "Yes."), [("What to do?", "Translated."), ("What to do, what to do.", "Translated."), ("Nothing to do only.", "Not natural.")])],
  [("tap-e1", "Tap the translated word.", "He always [cuts] jokes in meetings.", "*cracks*."),
   ("tap-e2", "Tap the translated word.", "Please [off] the AC before you leave.", "*switch off*."),
   ("tap-a1", "Tap the translated word.", "I'll [put] a call to the office.", "*I'll call the office.*"),
   ("tap-a2", "Tap the translated phrase.", "[Do one thing], send me the photos.", "*Could you send me the photos?*"),
   ("tap-d1", "Tap the abrupt phone reply.", "(phone rings) [Tell me.]", "*Hello?* / *Hi, how can I help?*"),
   ("tap-d2", "Tap the translated words.", "The match is cancelled. [What to do]?", "*Oh well, there's nothing we can do.*")],
  [("sort-e", "Natural or translated?", ["natural", "translated"], [("crack a joke", 0), ("cut a joke", 1), ("switch on", 0)], "Learn the English phrase."),
   ("sort-a", "Natural or translated?", ["natural", "translated"], [("give someone a call", 0), ("put a call", 1), ("Why don't you…?", 0), ("Do one thing…", 1)], "Learn the English phrase."),
   ("sort-d", "Which fits?", ["Hi, how can I help?", "Why don't you…?", "Oh well."], [("answering a work call", 0), ("making a suggestion", 1), ("accepting bad luck", 2)], "Natural phrases.")],
  [("fix-e1", "Correct the sentence and type it: *Please on the light.*", ["Please switch on the light.", "Please turn on the light.", "Please switch the light on.", "Please turn the light on."], "*switch on*."),
   X,
   ("fix-a1", "Correct the sentence and type it: *I put a call to the hospital.*", ["I called the hospital.", "I made a call to the hospital.", "I phoned the hospital.", "I rang the hospital."], "*called*."),
   ("fix-a2", "Correct the sentence and type it: *He cut a joke about my hair.*", ["He cracked a joke about my hair.", "He made a joke about my hair.", "He told a joke about my hair."], "*crack a joke*."),
   X,
   ("fix-d2", "Make it natural and type it: *Do one thing, take the metro.*", ["Why don't you take the metro?", "You could take the metro.", "Take the metro.", "How about taking the metro?", "Why not take the metro?"], "*Why don't you…?*")],
  [("short-e", 2, "What is a translation trap? Give an example. [2]", "A phrase translated word by word that English speakers don't use.\nFor example, cut a joke instead of crack a joke."),
   ("short-a", 2, "How can you answer the phone at work instead of *Tell me*? [2]", "Tell me can sound abrupt to many listeners.\nSay Hello, this is Ravi, or Hi, how can I help?"),
   ("short-d", 3, "Correct three translated phrases: *cut a joke*, *put a call*, *on the fan*. [3]", "Cut a joke becomes crack a joke.\nPut a call becomes make a call or call.\nOn the fan becomes switch on the fan.")],
  [(1, "ord-e2", O, ["Could you switch off the fan?"], "*switch off*."),
   (4, "ord-d1", O, ["Why don't you call him tomorrow?"], "*Why don't you…?* instead of *Do one thing*.")])

TIME = with_orders("time-traps",
  [("morning", "Which is natural?", ("I had breakfast late this morning.", "Yes."), [("I had breakfast late today morning.", "*this morning*."), ("I had breakfast late morning today.", "Not natural."), ("I had breakfast late in today morning.", "Not natural.")]),
   ("night", "Which is natural?", ("We had a power cut last night.", "Yes."), [("We had a power cut yesterday night.", "*last night*."), ("We had a power cut night yesterday.", "Not natural."), ("We had a power cut in yesterday's night.", "Not natural.")]),
   ("tonight", "Which is natural?", ("Let's watch the match tonight.", "Yes."), [("Let's watch the match today night.", "*tonight*."), ("Let's watch the match this night.", "*tonight*."), ("Let's watch the match night today.", "Not natural.")]),
   ("before", "Which is natural?", ("I visited her the week before last.", "Yes."), [("I visited her last to last week.", "*the week before last*."), ("I visited her before last to week.", "Not natural."), ("I visited her two last weeks.", "Not natural.")]),
   ("back", "Stepping out of a meeting for a moment. Best?", ("Excuse me, I'll be back in a minute.", "Yes."), [("Excuse me, I'll go and come.", "Translated."), ("Excuse me, going and coming.", "Not natural."), ("Excuse me, I'll come after going.", "Not natural.")]),
   ("room", "A crowded bus seat. Most natural request?", ("Could you move up a bit, please?", "Yes."), [("Kindly adjust.", "Translated."), ("Adjust, adjust.", "Not natural."), ("Give me adjust.", "Not natural.")])],
  [("tap-e1", "Tap the translated word.", "I saw your message [today] morning.", "*this morning*."),
   ("tap-e2", "Tap the translated word.", "[Yesterday] night the dog barked for hours.", "*Last night*."),
   ("tap-a1", "Tap the translated word.", "We're going out [today] night.", "*tonight*."),
   ("tap-a2", "Tap the translated words.", "Wait here, I'll [go and come].", "*be back in a minute*."),
   ("tap-d1", "Tap the translated words.", "I met him [last to last] week.", "*the week before last*."),
   ("tap-d2", "Tap the translated word.", "Excuse me, [kindly] adjust a little.", "*Could you move up a bit, please?*")],
  [("sort-e", "Natural or translated?", ["natural", "translated"], [("this morning", 0), ("today morning", 1), ("tonight", 0)], "this morning, tonight."),
   ("sort-a", "Natural or translated?", ["natural", "translated"], [("last night", 0), ("yesterday night", 1), ("yesterday evening", 0), ("today night", 1)], "yesterday evening is fine; yesterday night isn't."),
   ("sort-d", "Which phrase fits?", ["the week before last", "the Monday after next", "the day before yesterday"], [("two weeks ago", 0), ("Monday in two weeks", 1), ("two days ago", 2)], "Natural time phrases.")],
  [("fix-e1", "Correct the sentence and type it: *I'll call you today evening.*", ["I'll call you this evening.", "I will call you this evening."], "*this evening*."),
   X,
   ("fix-a1", "Correct the sentence and type it: *It rained heavily yesterday night.*", ["It rained heavily last night."], "*last night*."),
   ("fix-a2", "Correct the sentence and type it: *Day before yesterday I met Ravi.*", ["The day before yesterday I met Ravi.", "The day before yesterday, I met Ravi.", "I met Ravi the day before yesterday."], "Needs *the*."),
   X,
   ("fix-d2", "Make it natural and type it: *Kindly adjust.* (on a crowded bench)", ["Could you move up a bit, please?", "Could you move up a bit?", "Could you make some room, please?", "Could you make some room?", "Could you shift a little, please?"], "*Could you move up a bit, please?*")],
  [("short-e", 2, "What do you say instead of *today morning* and *today night*? [2]", "Instead of today morning, say this morning.\nInstead of today night, say tonight."),
   ("short-a", 2, "Why is *yesterday night* odd, when *yesterday evening* is fine? [2]", "English uses last night for the night before today.\nYesterday morning, afternoon and evening are fine; only yesterday night changes."),
   ("short-d", 3, "Correct three: *last to last week*, *I'll go and come*, *Kindly adjust*. [3]", "Last to last week becomes the week before last.\nI'll go and come becomes I'll be back in a minute.\nKindly adjust becomes Could you move up a bit, please?")],
  [(1, "ord-e2", O, ["I'll see you tonight."], "*tonight*, not *today night*."),
   (4, "ord-d1", O, ["We moved here the week before last."], "*the week before last*.")])

FORMS = with_orders("family-forms",
  [("decide", "*We need to ___ by Friday.*", ("decide", "Yes: after *to*, the action."), [("decision", "A thing."), ("decisive", "A describing word."), ("decisively", "How.")]),
   ("success", "*Her new shop is a big ___.*", ("success", "Yes: after *a big*, a thing."), [("successful", "A describing word."), ("succeed", "An action."), ("successfully", "How.")]),
   ("confident", "Which is correct?", ("I feel confident about the exam.", "Yes: after *feel*, a describing word."), [("I feel confidence about the exam.", "*confident*."), ("I feel confidently about the exam.", "*confident*."), ("I feel confide about the exam.", "*confident*.")]),
   ("explanation", "*Thank you for your clear ___.*", ("explanation", "Yes: after *your clear*, a thing."), [("explain", "An action."), ("explaining clear", "Not natural."), ("explained", "Not after *your clear*.")]),
   ("carefully", "*Please drive ___.*", ("carefully", "Yes: how you drive."), [("careful", "After a verb, saying how: *carefully*."), ("care", "A thing."), ("carefulness", "A thing.")]),
   ("comfortable", "Which is correct?", ("This chair is very comfortable.", "Yes."), [("This chair is very comfort.", "*comfortable*."), ("This chair is very comfortably.", "*comfortable*."), ("This chair is very comforting able.", "Not a word.")])],
  [("tap-e1", "Tap the wrong word.", "He is very [success] in business.", "*successful*."),
   ("tap-e2", "Tap the wrong word.", "Thanks for your [explain].", "*explanation*."),
   ("tap-a1", "Tap the wrong word.", "I made a big [improve] in my English.", "*improvement*."),
   ("tap-a2", "Tap the wrong word.", "She spoke very [clear] at the meeting.", "*clearly*."),
   ("tap-d1", "Tap the wrong word.", "I am [confidence] that we will win.", "*confident*."),
   ("tap-d2", "Tap the wrong word.", "We need to [decision] quickly.", "*decide*.")],
  [("sort-e", "Action or thing?", ["action (verb)", "thing (noun)"], [("decide", 0), ("decision", 1), ("improve", 0)], "decide, improve are actions; decision is a thing."),
   ("sort-a", "Describing word or how?", ["describing", "how (-ly)"], [("careful", 0), ("carefully", 1), ("clear", 0), ("clearly", 1)], "-ly says how."),
   ("sort-d", "Which form fits?", ["success", "successful", "successfully"], [("It was a big ___.", 0), ("She is very ___.", 1), ("He ___ finished the race.", 2)], "Thing, describing, how.")],
  [("fix-e1", "Correct the sentence and type it: *She is very creative person.*", ["She is a very creative person.", "She's a very creative person.", "She is very creative."], "*a very creative person*."),
   X,
   ("fix-a1", "Correct the sentence and type it: *Thank you for your explain.*", ["Thank you for your explanation."], "*explanation*."),
   ("fix-a2", "Correct the sentence and type it: *I'm confidence about the test.*", ["I'm confident about the test.", "I am confident about the test."], "*confident*."),
   X,
   ("fix-d2", "Correct the sentence and type it: *We made a lot of improve this year.*", ["We made a lot of improvements this year.", "We made a lot of improvement this year.", "We improved a lot this year."], "*improvement(s)*.")],
  [("short-e", 2, "Give the four family members of *decide*. [2]", "Decide is the action and decision is the thing.\nDecisive describes, and decisively says how."),
   ("short-a", 2, "How do you know which form to use after *very*? Give an example. [2]", "After very, you need a describing word, not a thing or an action.\nFor example: very successful, not very success."),
   ("short-d", 3, "Correct three: *very success*, *your explain*, *spoke clear*. [3]", "Very success becomes very successful.\nYour explain becomes your explanation.\nSpoke clear becomes spoke clearly.")],
  [(1, "ord-e2", O, ["It was a good decision."], "After *a good*: a thing."),
   (4, "ord-d1", O, ["He explained the plan very clearly."], "How he explained: *clearly*.")])

OPPOS = with_orders("opposite-words",
  [("unhappy", "The opposite of *happy*:", ("unhappy", "Yes."), [("dishappy", "*unhappy*."), ("inhappy", "*unhappy*."), ("imhappy", "*unhappy*.")]),
   ("illegal", "The opposite of *legal*:", ("illegal", "Yes: *il-* before *l*."), [("unlegal", "*illegal*."), ("inlegal", "*illegal*."), ("dislegal", "*illegal*.")]),
   ("irregular", "The opposite of *regular*:", ("irregular", "Yes: *ir-* before *r*."), [("unregular", "*irregular*."), ("inregular", "*irregular*."), ("disregular", "*irregular*.")]),
   ("impatient", "Which is correct?", ("Don't be impatient; the doctor is coming.", "Yes."), [("Don't be inpatient; the doctor is coming.", "*im-* before *p*."), ("Don't be unpatient; the doctor is coming.", "*impatient*."), ("Don't be dispatient; the doctor is coming.", "*impatient*.")]),
   ("unlike", "*___ my sister, I hate shopping.* (I'm different from her)", ("Unlike", "Yes: *unlike* = different from."), [("Dislike", "That means not like."), ("Not like", "Not natural here."), ("Inlike", "Not a word.")]),
   ("misunderstand", "*Sorry, I think you ___ me.* (understood me wrongly)", ("misunderstood", "Yes: *mis-* = wrongly."), [("disunderstood", "*misunderstood*."), ("ununderstood", "Not a word."), ("non-understood", "Not a word.")])],
  [("tap-e1", "Tap the wrong word.", "It's [unpossible] to finish today.", "*impossible*."),
   ("tap-e2", "Tap the wrong word.", "He was [unhonest] with us.", "*dishonest*."),
   ("tap-a1", "Tap the wrong word.", "Parking on the footpath is [unlegal].", "*illegal*."),
   ("tap-a2", "Tap the wrong words.", "I [am not agree] with this rule.", "*disagree* / *don't agree*."),
   ("tap-d1", "Tap the wrong word.", "Leaving the gas on was very [unresponsible].", "*irresponsible*."),
   ("tap-d2", "Tap the wrong word: the shop assistant wouldn't help.", "The shop assistant was [helpless] and rude.", "*unhelpful*.")],
  [("sort-e", "un- or dis-?", ["un-", "dis-"], [("___happy", 0), ("___honest", 1), ("___fair", 0)], "unhappy, unfair; dishonest."),
   ("sort-a", "im-, il- or ir-?", ["im-", "il-", "ir-"], [("___possible", 0), ("___legal", 1), ("___regular", 2), ("___mature", 0)], "im- before p, m; il- before l; ir- before r."),
   ("sort-d", "Which word fits?", ["dislike", "unlike", "misunderstand"], [("not like", 0), ("different from", 1), ("understand wrongly", 2)], "Careful pairs.")],
  [("fix-e1", "Correct the sentence and type it: *That's unpossible.*", ["That's impossible.", "That is impossible."], "*impossible*."),
   X,
   ("fix-a1", "Correct the sentence and type it: *He is very unhonest.*", ["He is very dishonest.", "He's very dishonest."], "*dishonest*."),
   ("fix-a2", "Correct the sentence and type it: *I am not agree with the price.*", ["I disagree with the price.", "I don't agree with the price.", "I do not agree with the price."], "*disagree*."),
   X,
   ("fix-d2", "Correct the sentence and type it: *Some of these verbs are unregular.*", ["Some of these verbs are irregular."], "*irregular*.")],
  [("short-e", 2, "Give the opposites of *possible* and *honest*. [2]", "The opposite of possible is impossible.\nThe opposite of honest is dishonest."),
   ("short-a", 2, "When does *in-* change to *im-*, *il-* or *ir-*? Give one example. [2]", "Im- before p and m, il- before l, and ir- before r.\nFor example: possible becomes impossible."),
   ("short-d", 3, "Explain the difference between *dislike* and *unlike*, and correct *I am not agree*. [3]", "Dislike means not like: I dislike noise.\nUnlike means different from: Unlike my brother, I love maths.\nI am not agree becomes I disagree or I don't agree.")],
  [(1, "ord-e2", O, ["That answer is incorrect."], "*in-* + *correct*."),
   (4, "ord-d1", O, ["I'm sorry, I misunderstood the question."], "*mis-* = wrongly.")])

if __name__ == "__main__":
    build(C, "translation-traps", SPEECH + TIME)
    build(C, "word-families", FORMS + OPPOS)
