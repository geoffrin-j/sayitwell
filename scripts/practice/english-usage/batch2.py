"""General English, second batch (Unit 4): practice banks for their/there/they're, to/too/two + than/then,
affect/effect + accept/except, lose/loose + advice/advise (24 questions each). Also builds the apostrophe-pairs chapter,
which holds its/it's (from batch1.py) as well. Run: python3 scripts/practice/english-usage/batch2.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import W, TAP, FIX, GRID, build
from batch1 import ITS, m, E, A, D, C

# ---------------- their / there / they're ----------------
T = "their-there-theyre"
THEIR = [
    m(T, "their", E, "The children forgot ___ coats.", ("their", "Yes. Belonging."), [("there", "A place."), ("they're", "They are coats? No."), ("theirs", "Not before a noun.")]),
    m(T, "theyre", E, "___ coming at six.", ("They're", "Yes. They are coming."), [("Their", "Belonging."), ("There", "A place."), ("Theyre", "Needs an apostrophe.")]),
    m(T, "there-is", A, "___ is a café on the corner.", ("There", "Yes. *There is*."), [("Their", "Belonging."), ("They're", "They are is? No."), ("Theirs", "Belonging.")]),
    m(T, "place", A, "Put the boxes over ___.", ("there", "Yes. A place."), [("their", "Belonging."), ("they're", "They are? No."), ("theyre", "Not a word.")]),
    m(T, "all", D, "Which sentence is correct?", ("There's no doubt they're proud of their son.", "Yes."), [("Their's no doubt there proud of they're son.", "All three wrong."), ("Theirs no doubt they're proud of there son.", "*Theirs* and *there son* are wrong."), ("There's no doubt their proud of they're son.", "*their proud* and *they're son* are wrong.")]),
    m(T, "theirs", D, "The house on the left is ___.", ("theirs", "Yes. Belonging to them, with no noun after it: *theirs*."), [("their's", "Never an apostrophe."), ("there's", "There is? No."), ("they'res", "Not a word.")]),
    TAP(T, "tap-e1", E, "Tap the wrong word.", "[There] dog barks all night.", "*Their dog*."),
    TAP(T, "tap-e2", E, "Tap the wrong word.", "[Their] are two buses an hour.", "*There are*."),
    TAP(T, "tap-a1", A, "Tap the wrong word.", "I think [their] lost.", "*they're* (they are) lost."),
    TAP(T, "tap-a2", A, "Tap the wrong word.", "We stayed [their] for a week.", "A place: *there*."),
    TAP(T, "tap-d1", D, "Tap the two wrong words.", "[Their] going to sell [there] flat.", "*They're going*; *their flat*."),
    TAP(T, "tap-d2", D, "Tap the wrong word.", "[Theirs] a mistake in this sentence.", "*There's* (there is)."),
    GRID(T, "sort-e", E, "Which word fits?", ["their", "there", "they're"], [("___ happy.", 2), ("___ phones", 0), ("over ___", 1)], "They are / belonging / place."),
    GRID(T, "sort-a", A, "Which word fits?", ["their", "there", "they're"], [("___ were no tickets left.", 1), ("___ not answering.", 2), ("I like ___ garden.", 0), ("Is anyone ___?", 1)], "there were; they're not; their garden; a place."),
    GRID(T, "sort-d", D, "Correct or not?", ["Correct", "Wrong"], [("They're parents are teachers.", 1), ("There's no time left.", 0), ("The choice is theirs.", 0), ("Their was a storm.", 1)], "Apply the three tests."),
    FIX(T, "fix-e1", E, "Correct the sentence and type it: *There cat is black.*", [["Their cat is black."]], "*Their*."),
    FIX(T, "fix-e2", E, "Correct the sentence and type it: *Their late again.*", [["They're late again.", "They are late again."]], "*They're*."),
    FIX(T, "fix-a1", A, "Correct the sentence and type it: *Their is a letter for you.*", [["There is a letter for you.", "There's a letter for you."]], "*There is*."),
    FIX(T, "fix-a2", A, "Correct the sentence and type it: *I left my bag their.*", [["I left my bag there."]], "A place: *there*."),
    FIX(T, "fix-d1", D, "Correct the sentence and type it: *There parents say their not coming.*", [["Their parents say they're not coming.", "Their parents say they are not coming."]], "*Their parents*; *they're not*."),
    FIX(T, "fix-d2", D, "Correct the sentence and type it: *Theirs a gap between they're house and our's.*", [["There's a gap between their house and ours.", "There is a gap between their house and ours."]], "*There's*; *their house*; *ours*."),
    W(T, "short-e", "short", 2, E, "What is the difference between *their* and *they're*? Give an example of each. [2]",
      "Their shows belonging, e.g. their house.\nThey're is short for they are, e.g. They're late."),
    W(T, "short-a", "short", 2, A, "Give a memory trick for *there*, and two ways it is used. [2]",
      "There contains here, which is also a place.\nIt is used for places (over there) and to start there is / there are."),
    W(T, "short-d", "short", 3, D, "Explain why *There's* and *Theirs* are easily confused, and when to use each. [3]",
      "They sound the same but mean different things.\nThere's is short for there is or there has, e.g. There's a problem.\nTheirs means belonging to them, used without a noun, e.g. The house is theirs."),
]

# ---------------- to / too / two; than / then ----------------
T = "to-too-two"
TOO = [
    m(T, "too", E, "Can I come ___?", ("too", "Yes. Also."), [("to", "Direction or before a verb."), ("two", "The number."), ("tow", "To pull.")]),
    m(T, "two", E, "I have ___ sisters.", ("two", "Yes. The number."), [("to", "No."), ("too", "No."), ("tu", "Not a word.")]),
    m(T, "than", A, "This test was harder ___ the last one.", ("than", "Yes. Comparing."), [("then", "Time."), ("that", "Doesn't compare."), ("to", "No.")]),
    m(T, "then", A, "Finish your homework, ___ you can play.", ("then", "Yes. Next."), [("than", "Comparing."), ("too", "No."), ("to", "No.")]),
    m(T, "too-to", D, "It's ___ cold ___ swim.", ("too / to", "Yes. More than enough; to + verb."), [("to / too", "Swapped."), ("too / too", "Second must be *to*."), ("two / to", "*two* is the number.")]),
    m(T, "rather", D, "Which is correct?", ("I'd rather read than watch TV.", "Yes."), [("I'd rather read then watch TV.", "*rather… than*."), ("I'd rather to read than watch TV.", "No *to* after *rather*."), ("I'd rather read too watch TV.", "Wrong word.")]),
    TAP(T, "tap-e1", E, "Tap the wrong word.", "This bag is [to] heavy.", "*too heavy*."),
    TAP(T, "tap-e2", E, "Tap the wrong word.", "We walked [too] the station.", "*to the station*."),
    TAP(T, "tap-a1", A, "Tap the wrong word.", "She is taller [then] me.", "*than*."),
    TAP(T, "tap-a2", A, "Tap the wrong word.", "I ate [two] much at lunch.", "*too much*."),
    TAP(T, "tap-d1", D, "Tap the two wrong words.", "I want [too] go [to].", "*to go*; *too* (also)."),
    TAP(T, "tap-d2", D, "Tap the wrong word.", "If you're tired, [than] you should rest.", "*If… then*."),
    GRID(T, "sort-e", E, "to, too or two?", ["to", "too", "two"], [("___ o'clock", 2), ("me ___", 1), ("go ___ bed", 0)], "number / also / direction."),
    GRID(T, "sort-a", A, "than or then?", ["than", "then"], [("more ___ ten", 0), ("back ___, phones were rare", 1), ("better ___ ever", 0), ("and ___ it rained", 1)], "Comparing / time."),
    GRID(T, "sort-d", D, "Correct or not?", ["Correct", "Wrong"], [("It's too late to call.", 0), ("He's older then me.", 1), ("I need two more chairs.", 0), ("She wants to come to.", 1)], "*come too*; *older than*."),
    FIX(T, "fix-e1", E, "Correct the sentence and type it: *I like pizza to.*", [["I like pizza too."]], "Also: *too*."),
    FIX(T, "fix-e2", E, "Correct the sentence and type it: *We need too more players.*", [["We need two more players."]], "The number: *two*."),
    FIX(T, "fix-a1", A, "Correct the sentence and type it: *My phone is newer then yours.*", [["My phone is newer than yours."]], "*than*."),
    FIX(T, "fix-a2", A, "Correct the sentence and type it: *It's to noisy in here.*", [["It's too noisy in here."]], "*too noisy*."),
    FIX(T, "fix-d1", D, "Correct the sentence and type it: *First we went too the market, than we had lunch.*", [["First we went to the market, then we had lunch."]], "*to the market*; *then*."),
    FIX(T, "fix-d2", D, "Correct the sentence and type it: *There are to many people here, more then last year.*", [["There are too many people here, more than last year."]], "*too many*; *more than*."),
    W(T, "short-e", "short", 2, E, "What are the two meanings of *too*? Give an example of each. [2]",
      "Also, e.g. I'm coming too.\nMore than enough, e.g. It's too hot."),
    W(T, "short-a", "short", 2, A, "When do we use *than* and when *then*? Give an example of each. [2]",
      "Than is used for comparing, e.g. taller than me.\nThen is used for time or what comes next, e.g. we ate, then we left."),
    W(T, "short-d", "short", 3, D, "Give a memory trick for each of *too*, *two* and *than*. [3]",
      "Too has too many o's, meaning more than enough.\nTwo shares its w with twelve, twenty and twin.\nThan and compare both have an a."),
]

# ---------------- affect / effect; accept / except ----------------
T = "affect-effect"
AFFECT = [
    m(T, "effect", E, "The film had a strong ___ on me.", ("effect", "Yes. A noun."), [("affect", "A verb."), ("except", "Apart from."), ("accept", "Receive.")]),
    m(T, "affect", E, "Will the rain ___ the race?", ("affect", "Yes. A verb."), [("effect", "A noun."), ("accept", "Receive."), ("except", "Apart from.")]),
    m(T, "accept", A, "I'm happy to ___ your invitation.", ("accept", "Yes. Receive."), [("except", "Apart from."), ("affect", "Influence."), ("effect", "Result.")]),
    m(T, "except", A, "All the shops were shut ___ the bakery.", ("except", "Yes. Apart from."), [("accept", "Receive."), ("affect", "Influence."), ("effect", "Result.")]),
    m(T, "side", D, "This medicine has no side ___.", ("effects", "Yes. A noun."), [("affects", "Verb form."), ("accepts", "Wrong word."), ("excepts", "Wrong word.")]),
    m(T, "deeply", D, "Which sentence is correct?", ("The news affected her deeply.", "Yes."), [("The news effected her deeply.", "Verb: *affected*."), ("The news had an affect on her.", "Noun: *effect*."), ("The news excepted her deeply.", "Wrong word.")]),
    TAP(T, "tap-e1", E, "Tap the wrong word.", "Smoking can [effect] your lungs.", "*affect*."),
    TAP(T, "tap-e2", E, "Tap the wrong word.", "Everyone [accept] Sam was invited.", "*except*."),
    TAP(T, "tap-a1", A, "Tap the wrong word.", "What was the [affect] of the new law?", "*effect*."),
    TAP(T, "tap-a2", A, "Tap the wrong word.", "Please [except] my apology.", "*accept*."),
    TAP(T, "tap-d1", D, "Tap the two wrong words.", "The cuts will [effect] everyone [accept] the managers.", "*affect*; *except*."),
    TAP(T, "tap-d2", D, "Tap the wrong word.", "The music had a calming [affect] on the baby.", "*effect*."),
    GRID(T, "sort-e", E, "affect or effect?", ["affect", "effect"], [("the ___", 1), ("to ___", 0), ("an ___", 1)], "Noun after *the/an*; verb after *to*."),
    GRID(T, "sort-a", A, "accept or except?", ["accept", "except"], [("I ___ the challenge.", 0), ("every day ___ Monday", 1), ("We don't ___ cash.", 0)], "Receive / apart from."),
    GRID(T, "sort-d", D, "Correct or not?", ["Correct", "Wrong"], [("The drought affected the harvest.", 0), ("It had a huge affect.", 1), ("Everyone excepted the result.", 1), ("All except two passed.", 0)], "Affect = verb; effect = noun."),
    FIX(T, "fix-e1", E, "Correct the sentence and type it: *Noise can effect your sleep.*", [["Noise can affect your sleep."]], "*affect*."),
    FIX(T, "fix-e2", E, "Correct the sentence and type it: *I except your offer.*", [["I accept your offer."]], "*accept*."),
    FIX(T, "fix-a1", A, "Correct the sentence and type it: *The new rule had no affect.*", [["The new rule had no effect."]], "*effect*."),
    FIX(T, "fix-a2", A, "Correct the sentence and type it: *Everybody accept Lee finished the race.*", [["Everybody except Lee finished the race."]], "*except*."),
    FIX(T, "fix-d1", D, "Correct the sentence and type it: *The storm effected every town accept ours.*", [["The storm affected every town except ours."]], "*affected*; *except*."),
    FIX(T, "fix-d2", D, "Correct the sentence and type it: *She excepted that the change would effect her job.*", [["She accepted that the change would affect her job."]], "*accepted*; *affect*."),
    W(T, "short-e", "short", 2, E, "What is the difference between *affect* and *effect*? Give an example of each. [2]",
      "Affect is usually a verb meaning to change or influence, e.g. The rain affected the match.\nEffect is usually a noun meaning a result, e.g. The rain had an effect on the match."),
    W(T, "short-a", "short", 2, A, "What do *accept* and *except* mean? Use each in a sentence. [2]",
      "Accept means to receive or agree to, e.g. I accept your apology.\nExcept means apart from, e.g. Everyone came except Tom."),
    W(T, "short-d", "short", 3, D, "Give a memory trick for affect/effect, and explain how a word like *the* or *an* helps you choose. [3]",
      "Affect is an Action (a verb); Effect is the End result (a noun).\nA, an, the or its before the word show that a noun is needed.\nSo after these words use effect, and after can, will or to use affect."),
]

# ---------------- lose / loose; advice / advise ----------------
T = "lose-loose"
LOSE = [
    m(T, "lose", E, "Don't ___ your passport.", ("lose", "Yes. A verb."), [("loose", "An adjective."), ("lost", "Wrong form after *don't*."), ("loss", "A noun.")]),
    m(T, "loose", E, "My shoelace is ___.", ("loose", "Yes. Not tight."), [("lose", "A verb."), ("lost", "Missing, not untied."), ("loss", "A noun.")]),
    m(T, "advice", A, "Can you give me some ___?", ("advice", "Yes. A noun."), [("advise", "A verb."), ("advices", "No plural."), ("adviced", "Not a word.")]),
    m(T, "advise", A, "I ___ you to book early.", ("advise", "Yes. A verb."), [("advice", "A noun."), ("advices", "Not a word."), ("advize", "Not British spelling.")]),
    m(T, "practise", D, "In British English, which is correct?", ("I practise the violin every day.", "Yes. Verb: *practise*."), [("I practice the violin every day.", "British verb: *practise*."), ("I practise the violin every day at violin practise.", "The noun is *practice*."), ("I practising violin daily.", "Missing *am*.")]),
    m(T, "licence", D, "In British English, which is correct?", ("She has a driving licence.", "Yes. Noun: *licence*."), [("She has a driving license.", "British noun: *licence*."), ("She has a driving lisence.", "Misspelt."), ("She has a driving licens.", "Misspelt.")]),
    TAP(T, "tap-e1", E, "Tap the wrong word.", "Try not to [loose] the game.", "*lose*."),
    TAP(T, "tap-e2", E, "Tap the wrong word.", "This jumper is too [lose].", "*loose*."),
    TAP(T, "tap-a1", A, "Tap the wrong word.", "Thanks for your [advise].", "*advice*."),
    TAP(T, "tap-a2", A, "Tap the wrong word.", "The doctor [adviced] rest.", "*advised*."),
    TAP(T, "tap-d1", D, "Tap the two wrong words.", "If you [loose] weight, your belt will feel [lose].", "*lose*; *loose*."),
    TAP(T, "tap-d2", D, "Tap the wrong word (British spelling).", "Choir [practise] is on Tuesday.", "Noun: *practice*."),
    GRID(T, "sort-e", E, "lose or loose?", ["lose", "loose"], [("a ___ tooth", 1), ("___ your way", 0), ("___ the match", 0)], "Adjective / verb."),
    GRID(T, "sort-a", A, "advice or advise?", ["advice", "advise"], [("a piece of ___", 0), ("I'd ___ against it", 1), ("useful ___", 0)], "Noun / verb."),
    GRID(T, "sort-d", D, "Noun or verb (British spelling)?", ["Noun", "Verb"], [("practice", 0), ("practise", 1), ("licence", 0), ("license", 1)], "Noun with c, verb with s."),
    FIX(T, "fix-e1", E, "Correct the sentence and type it: *I always loose my keys.*", [["I always lose my keys."]], "*lose*."),
    FIX(T, "fix-e2", E, "Correct the sentence and type it: *The dog got lose.*", [["The dog got loose."]], "*loose*."),
    FIX(T, "fix-a1", A, "Correct the sentence and type it: *She gave me good advise.*", [["She gave me good advice."]], "*advice*."),
    FIX(T, "fix-a2", A, "Correct the sentence and type it: *What would you advice?*", [["What would you advise?"]], "*advise*."),
    FIX(T, "fix-d1", D, "Correct the sentence (British spelling) and type it: *I need to practice more before band practise.*", [["I need to practise more before band practice."]], "Verb *practise*; noun *practice*."),
    FIX(T, "fix-d2", D, "Correct the sentence and type it: *If the screw is lose, you might loose the handle.*", [["If the screw is loose, you might lose the handle."]], "*loose*; *lose*."),
    W(T, "short-e", "short", 2, E, "What is the difference between *lose* and *loose*? Give an example of each. [2]",
      "Lose is a verb meaning to fail to keep or not to win, e.g. Don't lose your keys.\nLoose is an adjective meaning not tight, e.g. a loose shirt."),
    W(T, "short-a", "short", 2, A, "Explain the difference between *advice* and *advise*, including how they sound. [2]",
      "Advice is the noun, ending in an s sound, e.g. some advice.\nAdvise is the verb, ending in a z sound, e.g. I advise you to rest."),
    W(T, "short-d", "short", 3, D, "In British English, explain the pattern shared by advice/advise, practice/practise and licence/license. [3]",
      "In each pair, the noun is spelt with a c.\nThe verb is spelt with an s.\nFor example, football practice is the noun, and to practise the piano is the verb."),
]

build(C, "apostrophe-pairs", ITS + THEIR)
build(C, "sound-alikes", TOO + AFFECT + LOSE)
