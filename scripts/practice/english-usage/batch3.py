"""General English, third batch (rest of Unit 1): practice banks for speak/talk, do/make, bring/take, borrow/lend,
learn/teach, rise/raise, lie/lay (24 questions each). Also builds the speaking-verbs chapter, which holds say/tell/ask
(SAY from batch1.py). Run: python3 scripts/practice/english-usage/batch3.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import W, TAP, FIX, GRID, build
from batch1 import SAY, m, E, A, D, C


def pair(t, mcqs, taps, grids, fixes, shorts):
    """24 items for one lesson: mcqs/taps/fixes are 6 each (2 per level), grids and shorts 3 each (1 per level).
    An mcq may have a 5th item: text read aloud by a Listen button (pronunciation)."""
    lv = [E, E, A, A, D, D]
    out = []
    for i, mc in enumerate(mcqs):
        d = m(t, mc[0], lv[i], mc[1], mc[2], mc[3])
        if len(mc) > 4: d["say"] = mc[4]  # a Listen button reads this aloud
        out.append(d)
    out += [TAP(t, n, lv[i], q, x, why) for i, (n, q, x, why) in enumerate(taps)]
    out += [GRID(t, n, [E, A, D][i], q, cols, rows, why) for i, (n, q, cols, rows, why) in enumerate(grids)]
    out += [FIX(t, n, lv[i], q, [ans], why) for i, (n, q, ans, why) in enumerate(fixes)]
    out += [W(t, n, "short", mk, [E, A, D][i], q, a) for i, (n, mk, q, a) in enumerate(shorts)]
    return out


SPEAK = pair("speak-talk",
  [("lang", "My grandmother ___ four languages.", ("speaks", "Yes. Languages are spoken."), [("talks", "We don't *talk* a language."), ("tells", "No."), ("says", "No.")]),
   ("chat", "We ___ on the phone for an hour last night.", ("talked", "Yes. A two-way chat."), [("told", "Needs a person and a message."), ("said", "Doesn't fit."), ("spoke up", "Means *louder*.")]),
   ("up", "I can't hear you. Could you ___?", ("speak up", "Yes. Louder."), [("talk up", "The phrase is *speak up*."), ("say up", "Not a phrase."), ("tell up", "Not a phrase.")]),
   ("sense", "At last, someone is ___ sense!", ("talking", "Yes. *talk sense*."), [("speaking", "The phrase is *talk sense*."), ("saying", "Doesn't fit."), ("telling", "Doesn't fit.")]),
   ("formal", "Which sounds most formal?", ("May I speak to the principal?", "Yes. *speak to* is more formal."), [("Can I talk to the principal?", "Fine, but more casual."), ("Can I talk the principal?", "Missing *to*."), ("Can I tell the principal?", "Changes the meaning.")]),
   ("small", "Which is correct?", ("We made small talk about the weather.", "Yes."), [("We made small speak about the weather.", "*small talk*."), ("We spoke small talk about the weather.", "*make small talk*."), ("We talked small about the weather.", "Not a phrase.")])],
  [("tap-e1", "Tap the wrong word.", "Can you [talk] Chinese?", "*speak Chinese*."),
   ("tap-e2", "Tap the wrong word.", "Please [talk] up; the room is noisy.", "*speak up*."),
   ("tap-a1", "Tap the wrong word.", "He was [speaking] nonsense all evening.", "*talking nonsense*."),
   ("tap-a2", "Tap the wrong word.", "Don't worry about small [speak] at parties.", "*small talk*."),
   ("tap-d1", "Tap the two wrong words.", "She [talks] German and [speaks] sense.", "*speaks German*; *talks sense*."),
   ("tap-d2", "Tap the wrong word.", "Could I [talk] French with you to practise?", "Languages: *speak French*.")],
  [("sort-e", "speak or talk?", ["speak", "talk"], [("___ English", 0), ("___ nonsense", 1), ("___ up", 0)], "Languages and *speak up*; *talk nonsense*."),
   ("sort-a", "speak or talk?", ["speak", "talk"], [("small ___", 1), ("___ your mind", 0), ("give a ___", 1)], "Fixed phrases."),
   ("sort-d", "Correct or not?", ["Correct", "Wrong"], [("He spoke at the conference.", 0), ("They talk Swahili at home.", 1), ("We talked about it for hours.", 0), ("Speak sense, please!", 1)], "Languages: speak; sense: talk.")],
  [("fix-e1", "Correct the sentence and type it: *Do you talk Italian?*", "Do you speak Italian?", "*speak*."),
   ("fix-e2", "Correct the sentence and type it: *Talk up, I can't hear you.*", "Speak up, I can't hear you.", "*speak up*."),
   ("fix-a1", "Correct the sentence and type it: *You're speaking nonsense.*", "You're talking nonsense.", "*talk nonsense*."),
   ("fix-a2", "Correct the sentence and type it: *She talks French fluently.*", "She speaks French fluently.", "*speaks French*."),
   ("fix-d1", "Correct the sentence and type it: *I find small speak difficult.*", "I find small talk difficult.", "*small talk*."),
   ("fix-d2", "Correct the sentence and type it: *He talks Arabic and speaks sense.*", "He speaks Arabic and talks sense.", "Swap them.")],
  [("short-e", 2, "When must you use *speak* rather than *talk*? Give two examples. [2]", "With languages, e.g. She speaks French.\nIn phrases like speak up, e.g. Please speak up."),
   ("short-a", 2, "What is the difference in feeling between *Can I speak to you?* and *Can I talk to you?* [2]", "Can I speak to you? sounds more formal or serious.\nCan I talk to you? sounds friendlier and more casual."),
   ("short-d", 3, "Give three fixed phrases with *talk* and use one in a sentence. [3]", "Talk sense, talk nonsense, small talk (or talk someone into something).\nThese phrases always use talk, not speak.\nA sentence such as: Stop talking nonsense.")])

DO = pair("do-make",
  [("hw", "Have you ___ your homework?", ("done", "Yes. *do homework*."), [("made", "*make homework* is wrong."), ("did", "Wrong form after *have*."), ("make", "Wrong verb.")]),
   ("cake", "She ___ a cake for the party.", ("made", "Yes. Created something."), [("did", "We *make* cakes."), ("done", "Wrong form."), ("do", "Wrong verb.")]),
   ("decision", "It's time to ___ a decision.", ("make", "Yes. *make a decision*."), [("do", "We *make* decisions."), ("take on", "Doesn't fit."), ("have", "Not the usual phrase.")]),
   ("best", "Don't worry about winning; just ___ your best.", ("do", "Yes. *do your best*."), [("make", "We *do* our best."), ("give", "Not with *your best* here."), ("have", "Doesn't fit.")]),
   ("noise", "Please don't ___ so much noise.", ("make", "Yes. *make a noise*."), [("do", "We *make* noise."), ("give", "Doesn't fit."), ("have", "Doesn't fit.")]),
   ("damage", "Which is correct?", ("The storm did a lot of damage.", "Yes. *do damage*."), [("The storm made a lot of damage.", "We *do* damage."), ("The storm did a lot of noise.", "*make noise*."), ("The storm made its best.", "*do its best*.")])],
  [("tap-e1", "Tap the wrong word.", "I always [make] my homework after dinner.", "*do my homework*."),
   ("tap-e2", "Tap the wrong word.", "Everyone [does] mistakes.", "*makes mistakes*."),
   ("tap-a1", "Tap the wrong word.", "Could you [make] me a favour?", "*do me a favour*."),
   ("tap-a2", "Tap the wrong word.", "We need to [do] a plan.", "*make a plan*."),
   ("tap-d1", "Tap the two wrong words.", "I [made] my best, but I still [did] two mistakes.", "*did my best*; *made two mistakes*."),
   ("tap-d2", "Tap the wrong word.", "He [does] a lot of money from his shop.", "*makes money*.")],
  [("sort-e", "do or make?", ["do", "make"], [("___ the shopping", 0), ("___ tea", 1), ("___ exercise", 0)], "Tasks: do; creating: make."),
   ("sort-a", "do or make?", ["do", "make"], [("___ friends", 1), ("___ the washing-up", 0), ("___ an effort", 1), ("___ well", 0)], "Fixed phrases."),
   ("sort-d", "Correct or not?", ["Correct", "Wrong"], [("She made a phone call.", 0), ("They did a lot of progress.", 1), ("I did the ironing.", 0), ("He made his homework.", 1)], "*make progress*; *do homework*.")],
  [("fix-e1", "Correct the sentence and type it: *I did a mistake.*", "I made a mistake.", "*make a mistake*."),
   ("fix-e2", "Correct the sentence and type it: *She makes her homework every evening.*", "She does her homework every evening.", "*do homework*."),
   ("fix-a1", "Correct the sentence and type it: *Can you make me a favour?*", "Can you do me a favour?", "*do a favour*."),
   ("fix-a2", "Correct the sentence and type it: *We did a decision.*", "We made a decision.", "*make a decision*."),
   ("fix-d1", "Correct the sentence and type it: *He made exercise and did a lot of progress.*", "He did exercise and made a lot of progress.", "*do exercise*; *make progress*."),
   ("fix-d2", "Correct the sentence and type it: *Don't do so much noise while I make my homework.*", "Don't make so much noise while I do my homework.", "*make noise*; *do homework*.")],
  [("short-e", 2, "What is the main difference between *do* and *make*? Give an example of each. [2]", "Make is for creating or producing something, e.g. make a cake.\nDo is for tasks, work and activities, e.g. do homework."),
   ("short-a", 2, "Give two fixed phrases with *make* that don't seem to create anything, and use one in a sentence. [2]", "Make a mistake, make a decision (or make friends, make progress, make an effort).\nA sentence such as: I made a mistake in the test."),
   ("short-d", 3, "Why is *do* used in *do your best* and *do someone a favour*, and how should you learn such phrases? [3]", "These are activities, not things created, so they use do.\nMany do/make phrases are fixed and don't follow a simple rule.\nThe best way is to learn the whole phrase as one unit.")])

BRING = pair("bring-take",
  [("here", "\"___ me your plate,\" said Mum from the kitchen.", ("Bring", "Yes. Towards the speaker."), [("Take", "Away from the speaker."), ("Lend", "Doesn't fit."), ("Borrow", "Doesn't fit.")]),
   ("there", "Don't forget to ___ your lunch to school.", ("take", "Yes. Away from home, where the speaker is."), [("bring", "The speaker isn't at school."), ("lend", "Doesn't fit."), ("borrow", "Doesn't fit.")]),
   ("party", "I'm having a party. Can you ___ some music?", ("bring", "Yes. To where the speaker will be."), [("take", "The party is where the speaker will be."), ("borrow", "Doesn't fit."), ("lend", "Needs a person.")]),
   ("back", "I need to ___ these shoes back to the shop.", ("take", "Yes. Away to the shop."), [("bring", "The speaker isn't at the shop."), ("lend", "Doesn't fit."), ("borrow", "Doesn't fit.")]),
   ("teacher", "A teacher says: \"___ your project to school on Monday.\"", ("Bring", "Yes. School is where the teacher will be."), [("Take", "Not from the teacher's point of view."), ("Lend", "Doesn't fit."), ("Borrow", "Doesn't fit.")]),
   ("waiter", "Which is correct?", ("Could you bring us the bill, please?", "Yes. Towards us."), [("Could you take us the bill, please?", "Towards the speakers: *bring*."), ("Could you borrow us the bill?", "Wrong verb."), ("Could you bring the bill to there?", "Not natural.")])],
  [("tap-e1", "Tap the wrong word.", "[Take] me a glass of water, please. I'm thirsty.", "*Bring me*."),
   ("tap-e2", "Tap the wrong word.", "[Bring] an umbrella when you go out.", "*Take*."),
   ("tap-a1", "Tap the wrong word.", "I'll [bring] the books back to the library tomorrow.", "*take* them back."),
   ("tap-a2", "Tap the wrong word.", "Can you [take] your guitar when you visit me?", "*bring*: to the speaker."),
   ("tap-d1", "Tap the two wrong words.", "[Bring] the dog out, then [take] me the newspaper.", "*Take* the dog out; *bring* me the paper."),
   ("tap-d2", "Tap the wrong word.", "Next time you come here, [take] your sister with you.", "*bring*.")],
  [("sort-e", "The speaker is at home. bring or take?", ["bring", "take"], [("___ me my keys", 0), ("___ the bins out", 1), ("___ your friends over", 0)], "Towards: bring; away: take."),
   ("sort-a", "The speaker is at school. bring or take?", ["bring", "take"], [("___ your books tomorrow", 0), ("___ this note home to your parents", 1), ("___ your homework back on Friday", 0)], "To school: bring; away from school: take."),
   ("sort-d", "Correct or not?", ["Correct", "Wrong"], [("I'll take you to the station.", 0), ("Take me the salt, please.", 1), ("Bring your coat when you leave.", 1), ("She brought me flowers.", 0)], "Direction from the speaker.")],
  [("fix-e1", "Correct the sentence and type it: *Take me my bag, please.*", "Bring me my bag, please.", "*Bring*."),
   ("fix-e2", "Correct the sentence and type it: *Bring a coat when you go to the park.*", "Take a coat when you go to the park.", "*Take*."),
   ("fix-a1", "Correct the sentence and type it: *I'll bring this back to the shop.*", "I'll take this back to the shop.", "*take back*."),
   ("fix-a2", "Correct the sentence and type it: *Can you take some snacks when you come to my house?*", "Can you bring some snacks when you come to my house?", "*bring*."),
   ("fix-d1", "Correct the sentence and type it: *Bring the rubbish out and take me the post.*", "Take the rubbish out and bring me the post.", "Swap them."),
   ("fix-d2", "Correct the sentence and type it: *When you visit us, take your camera.*", "When you visit us, bring your camera.", "*bring*.")],
  [("short-e", 2, "Explain the difference between *bring* and *take*. [2]", "Bring is movement towards the speaker or where the speaker will be.\nTake is movement away from the speaker to somewhere else."),
   ("short-a", 2, "Explain *bring back* and *take back*, with an example of each. [2]", "Bring back means return something here, e.g. Bring my pen back tomorrow.\nTake back means return it to where it came from, e.g. Take the shoes back to the shop."),
   ("short-d", 3, "A teacher says *Bring your books*, but the student says *I'll take my books*. Explain why both are correct. [3]", "Bring and take depend on the speaker's position.\nThe teacher will be at school, so the books come towards her: bring.\nThe student is leaving home, so the books go away from him: take.")])

BORROW = pair("borrow-lend",
  [("can-i", "Can I ___ your eraser?", ("borrow", "Yes. I take it for a while."), [("lend", "*I lend your eraser* means I give it."), ("lent", "Wrong form."), ("borrowed", "Wrong form.")]),
   ("can-you", "Can you ___ me your eraser?", ("lend", "Yes. You give it to me."), [("borrow", "*borrow me* is wrong."), ("lent", "Wrong form."), ("loan", "Not used like this in British English.")]),
   ("past", "She ___ me her bike last week.", ("lent", "Yes. Past of *lend*."), [("lended", "Not a word."), ("borrowed", "*borrowed me* is wrong."), ("lend", "Needs the past.")]),
   ("library", "I ___ three books from the library.", ("borrowed", "Yes. Taken from the library."), [("lent", "The library lends; you borrow."), ("lended", "Not a word."), ("lend", "Wrong verb and tense.")]),
   ("from", "Which is correct?", ("He borrowed some money from his brother.", "Yes."), [("He borrowed his brother some money.", "*borrow from*."), ("He lent some money from his brother.", "*borrow from*."), ("He lended some money to his brother.", "*lent*.")]),
   ("to", "Which is correct?", ("She lent her notes to me.", "Yes."), [("She borrowed her notes to me.", "*lent to*."), ("She lent her notes from me.", "*lent to*."), ("She lended me her notes.", "*lent*.")])],
  [("tap-e1", "Tap the wrong word.", "Could you [borrow] me a pen?", "*lend* me."),
   ("tap-e2", "Tap the wrong word.", "Can I [lend] your phone for a minute?", "*borrow*."),
   ("tap-a1", "Tap the wrong word.", "My friend [lended] me his jacket.", "*lent*."),
   ("tap-a2", "Tap the wrong word.", "I [lent] this book from the library.", "*borrowed*."),
   ("tap-d1", "Tap the two wrong words.", "I [lent] a calculator from Ana because she [borrowed] it to me.", "*borrowed*; *lent*."),
   ("tap-d2", "Tap the wrong word.", "Banks [borrow] money to people who want to buy houses.", "*lend*.")],
  [("sort-e", "borrow or lend?", ["borrow", "lend"], [("Can I ___ your bike?", 0), ("Can you ___ me your bike?", 1), ("___ a book from the library", 0)], "Taking: borrow; giving: lend."),
   ("sort-a", "Which past form?", ["borrowed", "lent"], [("She ___ me her umbrella.", 1), ("I ___ his umbrella.", 0), ("They ___ money from the bank.", 0)], "lend → lent."),
   ("sort-d", "Correct or not?", ["Correct", "Wrong"], [("I'll lend you my notes.", 0), ("Can you borrow me some money?", 1), ("She lended me a pen.", 1), ("I borrowed a ladder from my neighbour.", 0)], "borrow from; lend → lent.")],
  [("fix-e1", "Correct the sentence and type it: *Can you borrow me your ruler?*", "Can you lend me your ruler?", "*lend*."),
   ("fix-e2", "Correct the sentence and type it: *Can I lend your ruler?*", "Can I borrow your ruler?", "*borrow*."),
   ("fix-a1", "Correct the sentence and type it: *He lended me his book.*", "He lent me his book.", "*lent*."),
   ("fix-a2", "Correct the sentence and type it: *I lent a film from my friend.*", "I borrowed a film from my friend.", "*borrowed from*."),
   ("fix-d1", "Correct the sentence and type it: *She borrowed me her car and I lended her my bike.*", "She lent me her car and I lent her my bike.", "*lent*; *lent*."),
   ("fix-d2", "Correct the sentence and type it: *The bank borrowed us the money.*", "The bank lent us the money.", "*lent*.")],
  [("short-e", 2, "Explain the difference between *borrow* and *lend*. [2]", "Borrow means to take something for a while from someone.\nLend means to give something for a while to someone."),
   ("short-a", 2, "Rewrite *Can I borrow your pen?* using *lend*, and explain why the meaning is the same. [2]", "Can you lend me your pen?\nThe pen moves the same way; only the person doing the action changes."),
   ("short-d", 3, "Describe one event (a friend gives you a book for a week) in two sentences, one with *borrow* and one with *lend*, and name the past form of *lend*. [3]", "I borrowed a book from my friend for a week.\nMy friend lent me a book for a week.\nThe past form of lend is lent, not lended.")])

LEARN = pair("learn-teach",
  [("taught", "Mr Ali ___ us history.", ("teaches", "Yes. He gives the knowledge."), [("learns", "*learns us* is wrong."), ("teached", "Not a word."), ("learnt", "Wrong verb.")]),
   ("learn", "I'd love to ___ the piano.", ("learn", "Yes. I get the skill."), [("teach", "I'd be giving the skill."), ("taught", "Wrong form."), ("learnt", "Wrong form after *to*.")]),
   ("past", "Who ___ you to drive?", ("taught", "Yes. Past of *teach*."), [("teached", "Not a word."), ("learnt", "*learnt you* is wrong."), ("teach", "Needs the past.")]),
   ("from", "She learnt Spanish ___ her grandmother.", ("from", "Yes. *learn from*."), [("by", "We learn *from* someone."), ("of", "Not the usual preposition."), ("with", "Changes the meaning.")]),
   ("how", "Which is correct?", ("He taught me how to swim.", "Yes."), [("He learnt me how to swim.", "*taught me*."), ("He teached me how to swim.", "*taught*."), ("He taught to me how to swim.", "No *to* before the person.")]),
   ("learned", "Which is correct in British English?", ("Both *learnt* and *learned* are correct.", "Yes. Both past forms are used."), [("Only *learned* is correct.", "*learnt* is common in British English."), ("Only *learnt* is correct.", "*learned* is also fine."), ("Neither: it's *taught*.", "*taught* is the past of *teach*.")])],
  [("tap-e1", "Tap the wrong word.", "My aunt [learnt] me to cook.", "*taught* me."),
   ("tap-e2", "Tap the wrong word.", "Our coach [teached] us a new game.", "*taught*."),
   ("tap-a1", "Tap the wrong word.", "I want to [learn] my brother to read.", "*teach* my brother."),
   ("tap-a2", "Tap the wrong word.", "I learnt a lot [by] my mistakes.", "*from* my mistakes."),
   ("tap-d1", "Tap the two wrong words.", "She [learned] me French and I [teached] her Hindi.", "*taught*; *taught*."),
   ("tap-d2", "Tap the wrong word.", "Who [learned] you to play chess?", "*taught*.")],
  [("sort-e", "learn or teach?", ["learn", "teach"], [("___ me", 1), ("___ to swim", 0), ("___ from a book", 0)], "Person after it: teach."),
   ("sort-a", "Which past form?", ["learnt", "taught"], [("She ___ me maths.", 1), ("I ___ maths at school.", 0), ("He ___ us to sing.", 1)], "teach → taught."),
   ("sort-d", "Correct or not?", ["Correct", "Wrong"], [("She taught herself to code.", 0), ("My dad learnt me to ride.", 1), ("We learnt from our teacher.", 0), ("He teached English for years.", 1)], "taught; learn from.")],
  [("fix-e1", "Correct the sentence and type it: *She learnt me to knit.*", "She taught me to knit.", "*taught me*."),
   ("fix-e2", "Correct the sentence and type it: *My father teached me to fish.*", "My father taught me to fish.", "*taught*."),
   ("fix-a1", "Correct the sentence and type it: *I'll learn you some words.*", "I'll teach you some words.", "*teach you*."),
   ("fix-a2", "Correct the sentence and type it: *I learnt it by my uncle.*", "I learnt it from my uncle.", "*from*."),
   ("fix-d1", "Correct the sentence and type it: *She learned me the song and I teached it to my sister.*", "She taught me the song and I taught it to my sister.", "*taught*; *taught*."),
   ("fix-d2", "Correct the sentence and type it: *Who learnt you all this?*", "Who taught you all this?", "*taught you*.")],
  [("short-e", 2, "Explain the difference between *learn* and *teach*. [2]", "Learn means to get knowledge or a skill.\nTeach means to give knowledge or a skill to someone."),
   ("short-a", 2, "What are the past forms of *teach* and *learn*? [2]", "Teach becomes taught, never teached.\nLearn becomes learnt or learned; both are used in British English."),
   ("short-d", 3, "Explain why *She learnt me French* is wrong, and give two correct sentences about the same event. [3]", "Learn cannot have a person straight after it, because it means getting knowledge.\nShe taught me French.\nI learnt French from her.")])

RISE = pair("rise-raise",
  [("sun", "The sun ___ in the east.", ("rises", "Yes. By itself."), [("raises", "*raises* needs an object."), ("rose", "Wrong tense for a fact."), ("raise", "Wrong verb.")]),
   ("hand", "___ your hand if you need help.", ("Raise", "Yes. An object: *your hand*."), [("Rise", "*rise* takes no object."), ("Rose", "Wrong."), ("Risen", "Wrong.")]),
   ("prices", "Petrol prices have ___ again.", ("risen", "Yes. By themselves; *have risen*."), [("raised", "Needs an object."), ("rose", "After *have*: *risen*."), ("rised", "Not a word.")]),
   ("money", "The club ___ a lot of money last year.", ("raised", "Yes. An object: *money*."), [("rose", "*rise* takes no object."), ("risen", "Wrong form and verb."), ("rised", "Not a word.")]),
   ("rose", "The river ___ two metres overnight.", ("rose", "Yes. Past of *rise*, no object."), [("raised", "Needs an object."), ("risen", "Needs *had*."), ("rised", "Not a word.")]),
   ("which", "Which is correct?", ("The landlord raised the rent, so our costs rose.", "Yes."), [("The landlord rose the rent, so our costs raised.", "Swapped."), ("The landlord raised the rent, so our costs raised.", "Costs *rose* (no object)."), ("The landlord rised the rent.", "Not a word.")])],
  [("tap-e1", "Tap the wrong word.", "Please [rise] your hand.", "*raise*."),
   ("tap-e2", "Tap the wrong word.", "The temperature [raised] at midday.", "*rose*."),
   ("tap-a1", "Tap the wrong word.", "Food prices have [raised] this year.", "*risen*."),
   ("tap-a2", "Tap the wrong word.", "The students [rose] money for the trip.", "*raised*."),
   ("tap-d1", "Tap the two wrong words.", "When the curtain [raised], the audience [rose] their phones.", "The curtain *rose*; they *raised* their phones."),
   ("tap-d2", "Tap the wrong word.", "Steam [raised] from the cup.", "*rose*.")],
  [("sort-e", "rise or raise?", ["rise", "raise"], [("___ a flag", 1), ("The sun will ___.", 0), ("___ your voice", 1)], "Object: raise."),
   ("sort-a", "Which form fits?", ["rose", "raised", "risen"], [("The balloon ___ into the sky.", 0), ("They have ___ the price.", 1), ("Prices have ___.", 2)], "rise, rose, risen; raise, raised."),
   ("sort-d", "Correct or not?", ["Correct", "Wrong"], [("The moon rose over the hills.", 0), ("Unemployment has raised.", 1), ("They raised three children.", 0), ("He rose his glass.", 1)], "Object: raise.")],
  [("fix-e1", "Correct the sentence and type it: *Rise your hand to answer.*", "Raise your hand to answer.", "*Raise*."),
   ("fix-e2", "Correct the sentence and type it: *The sun raised at six.*", "The sun rose at six.", "*rose*."),
   ("fix-a1", "Correct the sentence and type it: *Prices have raised a lot.*", "Prices have risen a lot.", "*risen*."),
   ("fix-a2", "Correct the sentence and type it: *The council rose taxes.*", "The council raised taxes.", "*raised*."),
   ("fix-d1", "Correct the sentence and type it: *Sales raised after the company rose its prices.*", "Sales rose after the company raised its prices.", "Swap the verbs."),
   ("fix-d2", "Correct the sentence and type it: *The water has raised above the bridge.*", "The water has risen above the bridge.", "*risen*.")],
  [("short-e", 2, "Explain the difference between *rise* and *raise*. [2]", "Rise means to go up by itself and has no object.\nRaise means to lift or increase something, so it has an object."),
   ("short-a", 2, "Give the three forms of *rise* and of *raise*. [2]", "Rise, rose, risen.\nRaise, raised, raised."),
   ("short-d", 3, "Explain how to choose between *has risen* and *has raised* in *The company has ___ salaries* and *Salaries have ___*. [3]", "Look for an object after the verb.\nIn the first sentence salaries is the object, so has raised.\nIn the second there is no object, so have risen.")])

LIE = pair("lie-lay",
  [("down", "I'm tired. I'm going to ___ down.", ("lie", "Yes. No object."), [("lay", "Needs an object."), ("laid", "Wrong form."), ("lied", "Means said something untrue.")]),
   ("table", "Could you ___ the table for dinner?", ("lay", "Yes. An object: *the table*."), [("lie", "No object with *lie*."), ("lied", "Wrong."), ("lain", "Wrong.")]),
   ("past-lie", "Yesterday I ___ in bed until ten.", ("lay", "Yes. Past of *lie*."), [("laid", "Past of *lay* (needs an object)."), ("lied", "Means said something untrue."), ("lain", "Needs *had*.")]),
   ("eggs", "The hen ___ two eggs this morning.", ("laid", "Yes. Past of *lay*, with an object."), [("lay", "Past of *lie* (no object)."), ("lied", "Wrong."), ("lain", "Wrong.")]),
   ("untrue", "He ___ about where he had been.", ("lied", "Yes. Said something untrue."), [("lay", "Past of *lie* (be flat)."), ("laid", "Past of *lay*."), ("lain", "Wrong.")]),
   ("lying", "Which is correct?", ("Your shoes are lying in the hall.", "Yes. No object."), [("Your shoes are laying in the hall.", "*lying*."), ("Your shoes are lieing in the hall.", "Spelt *lying*."), ("Your shoes have laid in the hall.", "No object: *lain*.")])],
  [("tap-e1", "Tap the wrong word.", "I need to [lay] down for a bit.", "*lie* down."),
   ("tap-e2", "Tap the wrong word.", "Please [lie] the plates on the table.", "*lay*."),
   ("tap-a1", "Tap the wrong word.", "Last night I [laid] awake for hours.", "*lay* awake."),
   ("tap-a2", "Tap the wrong word.", "Our chickens [lay] six eggs yesterday.", "Past of *lay*: *laid*."),
   ("tap-d1", "Tap the two wrong words.", "She [laid] on the beach while I [lied] out the towels.", "*lay* on the beach; *laid* out the towels."),
   ("tap-d2", "Tap the wrong word.", "The papers were [laying] all over the floor.", "*lying*.")],
  [("sort-e", "lie or lay (today)?", ["lie", "lay"], [("___ the baby in the cot", 1), ("___ in the sun", 0), ("___ a carpet", 1)], "Object: lay."),
   ("sort-a", "Which past form?", ["lay", "laid", "lied"], [("I ___ on the sofa all day.", 0), ("She ___ her bag on the chair.", 1), ("He ___ to his teacher.", 2)], "lie→lay; lay→laid; lie (untrue)→lied."),
   ("sort-d", "Correct or not?", ["Correct", "Wrong"], [("The dog lay by the fire.", 0), ("I laid down after lunch.", 1), ("She laid the book on the desk.", 0), ("Lie the cups on the tray.", 1)], "Object: lay/laid.")],
  [("fix-e1", "Correct the sentence and type it: *Lay down and rest.*", "Lie down and rest.", "*Lie*."),
   ("fix-e2", "Correct the sentence and type it: *Lie your coat on the bed.*", "Lay your coat on the bed.", "*Lay*."),
   ("fix-a1", "Correct the sentence and type it: *Yesterday I laid on the grass.*", "Yesterday I lay on the grass.", "*lay*."),
   ("fix-a2", "Correct the sentence and type it: *The keys are laying on the table.*", "The keys are lying on the table.", "*lying*."),
   ("fix-d1", "Correct the sentence and type it: *He laid in the hammock while she lay the table.*", "He lay in the hammock while she laid the table.", "*lay*; *laid*."),
   ("fix-d2", "Correct the sentence and type it: *She lay about her age.*", "She lied about her age.", "Untrue: *lied*.")],
  [("short-e", 2, "Explain the difference between *lie* and *lay*. [2]", "Lie means to be in a flat position by yourself, with no object.\nLay means to put something down, so it has an object."),
   ("short-a", 2, "Give the past forms of *lie* (be flat), *lay* and *lie* (say something untrue). [2]", "Lie becomes lay, and lay becomes laid.\nLie meaning say something untrue becomes lied."),
   ("short-d", 3, "Why is *Yesterday I lay in bed* correct, and how is it different from *Yesterday I laid the book down*? [3]", "Lay is the past of lie, meaning to be flat, with no object.\nLaid is the past of lay, meaning to put something down.\nIn the second sentence the book is the object, so laid is used.")])

if __name__ == "__main__":
    build(C, "speaking-verbs", SAY + SPEAK)
    build(C, "everyday-verbs", DO + BRING + BORROW + LEARN)
    build(C, "look-alike-verbs", RISE + LIE)
