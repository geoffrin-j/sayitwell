"""General English, first batch: practice banks for say/tell/ask, can/may/might, will/shall/would, have/has and
its/it's (24 questions each: per level 2 MCQ, 2 tap, 1 table, 2 fix, 1 short).
Run: python3 scripts/practice/english-usage/batch1.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from bank import MC, W, TAP, FIX, GRID, build

E, A, D = "easy", "average", "difficult"
C = "english-usage"


def m(topic, name, level, q, right, wrongs):
    return MC(topic, name, level, q, [(right[0], True, right[1])] + [(t, False, f) for t, f in wrongs])


# ---------------- say / tell / ask ----------------
T = "say-tell-ask"
SAY = [
    m(T, "told-me", E, "He ___ me his name.", ("told", "Yes. tell + person."), [("said", "*said me* is wrong."), ("asked", "He's giving, not asking."), ("spoke", "Doesn't fit.")]),
    m(T, "said-hello", E, "She ___ hello to everyone.", ("said", "Yes. say + the words (to + person)."), [("told", "*told hello* is wrong."), ("asked", "Not a question."), ("talked", "Doesn't fit.")]),
    m(T, "asked-for", A, "I ___ the waiter for some water.", ("asked", "Yes. ask (someone) for something."), [("told", "You're requesting, not informing."), ("said", "*said the waiter* is wrong."), ("spoke", "Doesn't fit.")]),
    m(T, "fixed", A, "Which phrase is correct?", ("tell a lie", "Yes. A fixed phrase with *tell*."), [("say a lie", "We *tell* lies."), ("say the truth", "We *tell* the truth."), ("tell sorry", "We *say* sorry.")]),
    m(T, "reported-q", D, "\"Have you eaten?\" → She asked ___", ("if I had eaten.", "Yes. Statement order, *had eaten*."), [("had I eaten.", "Question order."), ("if had I eaten.", "Question order."), ("me have you eaten.", "Not reported.")]),
    m(T, "instructions", D, "Which sentence is correct?", ("The coach told us to warm up.", "Yes. tell + person + to + verb."), [("The coach said us to warm up.", "*said us* is wrong."), ("The coach told to us to warm up.", "No *to* before the person."), ("The coach asked to us warming up.", "Wrong pattern.")]),
    TAP(T, "tap-said", E, "Tap the wrong word.", "My mum [said] me to tidy my room.", "*told me to*."),
    TAP(T, "tap-told", E, "Tap the wrong word.", "He [told] that he was tired.", "No person: *said that*."),
    TAP(T, "tap-to", A, "Tap the extra word.", "She asked [to] him for help.", "*asked him for help*."),
    TAP(T, "tap-order", A, "Tap the two words in the wrong order.", "I asked her where [was] [she] going.", "*where she was going*."),
    TAP(T, "tap-two", D, "Tap the two wrong words.", "He [said] us the news and [told] that it was good.", "*told us…*, *said that…*."),
    TAP(T, "tap-did", D, "Tap the word that shouldn't be there.", "They asked me what time [did] the train leave.", "*what time the train left*."),
    GRID(T, "sort-e", E, "say or tell?", ["say", "tell"], [("___ a story", 1), ("___ goodbye", 0), ("___ the time", 1)], "Fixed phrases."),
    GRID(T, "sort-a", A, "Which verb fits?", ["said", "told", "asked"], [("She ___ me to wait.", 1), ("He ___ nothing.", 0), ("They ___ for directions.", 2)], "tell + person; say + words; ask for."),
    GRID(T, "sort-d", D, "Correct or not?", ["Correct", "Wrong"], [("She said to me that she was ready.", 0), ("He asked me what did I want.", 1), ("I told him the difference.", 0), ("They said us goodbye.", 1)], "say to + person; reported question order."),
    FIX(T, "fix-e1", E, "Correct the sentence and type it: *She said me the answer.*", [["She told me the answer."]], "*told me*."),
    FIX(T, "fix-e2", E, "Correct the sentence and type it: *Can I tell you a question?*", [["Can I ask you a question?", "May I ask you a question?", "Could I ask you a question?"]], "We *ask* questions."),
    FIX(T, "fix-a1", A, "Correct the sentence and type it: *He told that the shop was closed.*", [["He said that the shop was closed.", "He said the shop was closed.", "He told me that the shop was closed.", "He told me the shop was closed.", "He told us that the shop was closed.", "He told us the shop was closed."]], "*said that*, or *told me that*."),
    FIX(T, "fix-a2", A, "Report the question and type it: *\"Are you ready?\" he asked me.* → He asked me …", [["He asked me if I was ready.", "He asked me whether I was ready."]], "*if I was ready*."),
    FIX(T, "fix-d1", D, "Report the question and type it: *\"Where did you buy it?\" she asked.* → She asked …", [["She asked where I had bought it.", "She asked where I bought it.", "She asked me where I had bought it.", "She asked me where I bought it."]], "No *did*; statement order."),
    FIX(T, "fix-d2", D, "Correct the sentence and type it: *The doctor said him to rest and asked to him to come back.*", [["The doctor told him to rest and asked him to come back."]], "*told him to*; *asked him to*."),
    W(T, "short-e", "short", 2, E, "Explain the difference between *say* and *tell*, with an example of each. [2]",
      "Tell is followed by the person spoken to, e.g. She told me the time.\nSay focuses on the words and needs to before a person, e.g. She said hello to me."),
    W(T, "short-a", "short", 2, A, "Why is *He asked where was the station* wrong? Write the correct version. [2]",
      "A reported question uses statement word order, not question order.\nCorrect: He asked where the station was."),
    W(T, "short-d", "short", 3, D, "Give three fixed phrases that use *tell* but no person, and use one in a sentence. [3]",
      "Tell the truth, tell a lie, tell a story (or a joke, the time, the difference).\nThese phrases use tell even without a person after it.\nA sentence such as: Always tell the truth."),
]

# ---------------- can / could / may / might ----------------
T = "can-may-might"
CAN = [
    m(T, "ability", E, "She ___ swim when she was four.", ("could", "Yes. Past ability."), [("can", "Present."), ("may", "Not ability."), ("might", "Not ability.")]),
    m(T, "base", E, "Which is correct?", ("He can play the guitar.", "Yes."), [("He can to play the guitar.", "No *to*."), ("He cans play the guitar.", "No *-s*."), ("He can plays the guitar.", "Base verb.")]),
    m(T, "polite", A, "Which request is most polite and formal?", ("May I leave early today?", "Yes."), [("Can I leave early today?", "Fine, but less formal."), ("I leave early today?", "Not a proper question."), ("Do I can leave early?", "Wrong form.")]),
    m(T, "possible", A, "\"Take an umbrella. It ___ rain.\"", ("might", "Yes. Possibility."), [("can't", "That says it's impossible."), ("must", "Too certain."), ("could to", "No *to*.")]),
    m(T, "future", D, "Next year she ___ vote.", ("will be able to", "Yes. Future ability."), [("will can", "Two modals can't go together."), ("can to", "No *to*."), ("cans", "No *-s*.")]),
    m(T, "impossible", D, "\"You've only just eaten. You ___ be hungry already!\"", ("can't", "Yes. Sure it's impossible."), [("might not", "Too weak."), ("may", "Says it's possible."), ("couldn't to", "No *to*.")]),
    TAP(T, "tap-to", E, "Tap the extra word.", "We can [to] meet tomorrow.", "*can meet*."),
    TAP(T, "tap-s", E, "Tap the wrong word.", "She [cans] speak French.", "*can*."),
    TAP(T, "tap-base", A, "Tap the wrong word.", "It may [snows] tonight.", "*may snow*."),
    TAP(T, "tap-past", A, "Tap the wrong word.", "Yesterday I [can't] open the door.", "*couldn't*."),
    TAP(T, "tap-do", D, "Tap the extra word.", "[Do] you can help me with this?", "*Can you help me?*"),
    TAP(T, "tap-will", D, "Tap the wrong word.", "Soon you will [can] read without glasses.", "*will be able to read*."),
    GRID(T, "sort-e", E, "Ability or permission?", ["Ability", "Permission"], [("I can ride a bike.", 0), ("Can I use your phone?", 1), ("You may sit down.", 1)], "Read the whole sentence."),
    GRID(T, "sort-a", A, "Correct or not?", ["Correct", "Wrong"], [("She might comes later.", 1), ("Could you help me?", 0), ("He mays be right.", 1)], "Base verb, no *-s*."),
    GRID(T, "sort-d", D, "What does each sentence mean?", ["Possible", "Impossible", "Past ability"], [("That can't be true.", 1), ("It could rain.", 0), ("I could read at four.", 2), ("They might be lost.", 0)], "can't = impossible."),
    FIX(T, "fix-e1", E, "Correct the sentence and type it: *I can to cook pasta.*", [["I can cook pasta."]], "No *to*."),
    FIX(T, "fix-e2", E, "Correct the sentence and type it: *She can sings well.*", [["She can sing well."]], "Base verb."),
    FIX(T, "fix-a1", A, "Correct the sentence and type it: *Last week I can't come.*", [["Last week I couldn't come.", "Last week I could not come."]], "Past: *couldn't*."),
    FIX(T, "fix-a2", A, "Correct the sentence and type it: *It might rains later.*", [["It might rain later."]], "Base verb."),
    FIX(T, "fix-d1", D, "Correct the sentence and type it: *Do you can speak Spanish?*", [["Can you speak Spanish?"]], "No *do*."),
    FIX(T, "fix-d2", D, "Correct the sentence and type it: *After the course I will can drive.*", [["After the course I will be able to drive.", "After the course I'll be able to drive."]], "*will be able to*."),
    W(T, "short-e", "short", 2, E, "Give two meanings of *can*, with an example of each. [2]",
      "Ability, e.g. I can swim.\nPermission, e.g. You can go now."),
    W(T, "short-a", "short", 2, A, "Explain the difference between *It might not rain* and *It can't rain*. [2]",
      "It might not rain means rain is possible but not certain.\nIt can't rain means the speaker is sure rain is impossible."),
    W(T, "short-d", "short", 3, D, "State three rules that every modal verb follows, with an example. [3]",
      "The verb after a modal is the base form with no to, e.g. can swim.\nModals never add -s, e.g. she can.\nQuestions and negatives need no do, e.g. Can you…? I can't."),
]

# ---------------- will / shall / would ----------------
T = "will-shall-would"
WILL = [
    m(T, "offer", E, "\"The bins are full.\" \"___ I empty them?\"", ("Shall", "Yes. An offer."), [("Will", "Not an offer."), ("Would", "Doesn't fit."), ("Do", "Doesn't fit.")]),
    m(T, "predict", E, "I think Brazil ___ win the match.", ("will", "Yes. A prediction."), [("shall", "Not a prediction."), ("would", "Not here."), ("wills", "No *-s*.")]),
    m(T, "polite", A, "Which is the most polite request?", ("Would you open the door, please?", "Yes."), [("Open the door.", "An order."), ("Shall you open the door?", "Wrong use of *shall*."), ("You will open the door?", "Not polite.")]),
    m(T, "if", A, "If it ___ tomorrow, we'll cancel.", ("rains", "Yes. Present after *if*."), [("will rain", "No *will* after *if*."), ("would rain", "Doesn't fit."), ("shall rain", "No.")]),
    m(T, "reported", D, "\"I'll call you.\" → She promised she ___ call me.", ("would", "Yes. Reported *will*."), [("will", "Report it with *would*."), ("shall", "No."), ("can", "Changes the meaning.")]),
    m(T, "like", D, "Which is correct?", ("I'd like you to meet my sister.", "Yes."), [("I'd like that you meet my sister.", "*like you to*."), ("I'd like you meet my sister.", "Needs *to*."), ("I'd like you meeting my sister.", "Needs *to meet*.")]),
    TAP(T, "tap-shall", E, "Tap the word that should be *Shall*.", "[Will] we go to the park?", "A suggestion with *we*: *Shall we…?*"),
    TAP(T, "tap-will-if", E, "Tap the extra word.", "If you [will] see Tom, say hello.", "*If you see*."),
    TAP(T, "tap-reported", A, "Tap the wrong word.", "He said he [will] help us yesterday.", "*would*."),
    TAP(T, "tap-like", A, "Tap the wrong word.", "I would like [that] you come.", "*I'd like you to come*."),
    TAP(T, "tap-when", D, "Tap the extra word.", "When the film [will] finish, we'll get dinner.", "*When the film finishes*."),
    TAP(T, "tap-shall-you", D, "Tap the wrong word.", "[Shall] you be at home this evening?", "Asking about someone's plans: *Will you…?*"),
    GRID(T, "sort-e", E, "will or shall?", ["will", "shall"], [("___ I help you?", 1), ("It ___ be sunny.", 0), ("___ we dance?", 1)], "Offers and suggestions with I/we: shall."),
    GRID(T, "sort-a", A, "Which use of *would*?", ["Polite request", "Imagined", "Reported"], [("Would you help me?", 0), ("If I were rich, I would travel.", 1), ("She said she would wait.", 2)], "Three uses."),
    GRID(T, "sort-d", D, "Correct or not?", ["Correct", "Wrong"], [("As soon as I'll arrive, I'll text.", 1), ("Shall I bring anything?", 0), ("He said he will come, but he didn't.", 1), ("I'll do it now.", 0)], "Time clauses; reported will."),
    FIX(T, "fix-e1", E, "Make it an offer and type it: *I carry your bag?*", [["Shall I carry your bag?"]], "*Shall I…?*"),
    FIX(T, "fix-e2", E, "Correct the sentence and type it: *If it will snow, we'll stay inside.*", [["If it snows, we'll stay inside.", "If it snows, we will stay inside."]], "No *will* after *if*."),
    FIX(T, "fix-a1", A, "Correct the sentence and type it: *I would like that you sit here.*", [["I would like you to sit here.", "I'd like you to sit here."]], "*like you to*."),
    FIX(T, "fix-a2", A, "Report it and type it: *\"I will be late,\" he said.* → He said …", [["He said he would be late.", "He said that he would be late."]], "*would*."),
    FIX(T, "fix-d1", D, "Correct the sentence and type it: *Shall you come to my party?*", [["Will you come to my party?"]], "Asking someone's plans: *Will you…?*"),
    FIX(T, "fix-d2", D, "Correct the sentence and type it: *Before you will leave, close the windows.*", [["Before you leave, close the windows."]], "No *will* after *before*."),
    W(T, "short-e", "short", 2, E, "When do we use *Shall I…?* and *Shall we…?* Give an example of each. [2]",
      "Shall I…? makes an offer, e.g. Shall I open the window?\nShall we…? makes a suggestion, e.g. Shall we go?"),
    W(T, "short-a", "short", 2, A, "Why is *If I will see her, I'll tell her* wrong? Write the correct version. [2]",
      "After if, talking about the future, we use the present tense, not will.\nCorrect: If I see her, I'll tell her."),
    W(T, "short-d", "short", 3, D, "Give three different uses of *would*, with an example of each. [3]",
      "Polite requests, e.g. Would you help me?\nImagined situations, e.g. If I won, I would travel.\nReported will, e.g. He said he would come."),
]

# ---------------- have / has ----------------
T = "have-has"
HAVE = [
    m(T, "she", E, "She ___ a lot of homework.", ("has", "Yes."), [("have", "*she* → has."), ("haves", "Not a word."), ("having", "Not complete.")]),
    m(T, "they", E, "My cousins ___ a big dog.", ("have", "Yes. Plural."), [("has", "*cousins* → they."), ("is have", "Wrong."), ("haves", "Not a word.")]),
    m(T, "does", A, "Does he ___ a bike?", ("have", "Yes. After *does*: base form."), [("has", "*does* already shows *he*."), ("having", "Wrong form."), ("had", "Wrong tense.")]),
    m(T, "everyone", A, "Everyone ___ to wear a uniform.", ("has", "Yes. *Everyone* is singular."), [("have", "*Everyone* takes *has*."), ("are", "Wrong verb."), ("haves", "Not a word.")]),
    m(T, "subject", D, "The list of names ___ been lost.", ("has", "Yes. The subject is *the list*."), [("have", "Not *names*: the *list*."), ("are", "Wrong verb."), ("having", "Not complete.")]),
    m(T, "and", D, "Neither the bus nor the train ___ arrived. My brother and I ___ waited an hour.", ("has / have", "Yes. *neither… nor* with singular nouns: has; *X and I*: have."), [("have / has", "The other way round."), ("has / has", "*My brother and I* = we."), ("have / have", "*Neither the bus nor the train* is singular here.")]),
    TAP(T, "tap-she", E, "Tap the wrong word.", "My aunt [have] three cats.", "*has*."),
    TAP(T, "tap-they", E, "Tap the wrong word.", "The students [has] finished.", "*have*."),
    TAP(T, "tap-does", A, "Tap the wrong word.", "Does your phone [has] a camera?", "*have*."),
    TAP(T, "tap-dont", A, "Tap the wrong word.", "It [don't] have a lid.", "*doesn't*."),
    TAP(T, "tap-will", D, "Tap the wrong word.", "By June she will [has] saved enough.", "*will have*."),
    TAP(T, "tap-each", D, "Tap the wrong word.", "Each of the rooms [have] a balcony.", "*Each* is singular: *has*."),
    GRID(T, "sort-e", E, "have or has?", ["have", "has"], [("I ___", 0), ("the cat ___", 1), ("we ___", 0)], "he/she/it → has."),
    GRID(T, "sort-a", A, "have or has?", ["have", "has"], [("Nobody ___ called.", 1), ("Did you ___ fun?", 0), ("The children ___ gone.", 0), ("The news ___ arrived.", 1)], "Nobody, the news: singular."),
    GRID(T, "sort-d", D, "Correct or not?", ["Correct", "Wrong"], [("The box of toys have broken.", 1), ("My parents and I have moved.", 0), ("Does anyone has a pen?", 1), ("Maths has always been my favourite.", 0)], "Find the real subject."),
    FIX(T, "fix-e1", E, "Correct the sentence and type it: *He have a cold.*", [["He has a cold."]], "*has*."),
    FIX(T, "fix-e2", E, "Correct the sentence and type it: *We has a test tomorrow.*", [["We have a test tomorrow."]], "*have*."),
    FIX(T, "fix-a1", A, "Correct the sentence and type it: *Does she has any sisters?*", [["Does she have any sisters?"]], "After *does*: *have*."),
    FIX(T, "fix-a2", A, "Correct the sentence and type it: *Everybody have finished.*", [["Everybody has finished."]], "*Everybody* is singular."),
    FIX(T, "fix-d1", D, "Correct the sentence and type it: *The bag of oranges have split.*", [["The bag of oranges has split."]], "The subject is *the bag*."),
    FIX(T, "fix-d2", D, "Correct the sentence and type it: *He doesn't has the keys, and she don't know where they are.*", [["He doesn't have the keys, and she doesn't know where they are."]], "*doesn't have*; *doesn't know*."),
    W(T, "short-e", "short", 2, E, "When do we use *has* and when *have*? Give an example of each. [2]",
      "Has with he, she, it or one person or thing, e.g. She has a pen.\nHave with I, you, we, they or plurals, e.g. They have pens."),
    W(T, "short-a", "short", 2, A, "Why is *Does she has a car?* wrong? Write the correct version. [2]",
      "After does, the main verb is the base form, because does already shows she.\nCorrect: Does she have a car?"),
    W(T, "short-d", "short", 3, D, "Explain why *The colour of the walls has faded* uses *has*, and give a tip for finding the subject. [3]",
      "The subject is the colour, which is singular.\nThe walls are part of the phrase describing it, not the subject.\nTip: ask who or what has faded, then replace it with he, she, it or they."),
]

# ---------------- its / it's ----------------
T = "its-its"
ITS = [
    m(T, "its", E, "The bird flapped ___ wings.", ("its", "Yes. Belonging."), [("it's", "*it is wings*? No."), ("its'", "Not a word."), ("it is", "Doesn't fit.")]),
    m(T, "it-is", E, "___ cold outside.", ("It's", "Yes. *It is* cold."), [("Its", "Belonging, not *it is*."), ("Its'", "Not a word."), ("It", "Missing the verb.")]),
    m(T, "youre", A, "\"Thank you!\" \"___ welcome.\"", ("You're", "Yes. *You are* welcome."), [("Your", "Belonging."), ("Youre", "Needs an apostrophe."), ("Your'e", "Not a word.")]),
    m(T, "whose", A, "___ keys are these?", ("Whose", "Yes. Asking about owner."), [("Who's", "*Who is keys*? No."), ("Whos", "Not a word."), ("Who", "Missing belonging.")]),
    m(T, "has", D, "___ been a long week.", ("It's", "Yes. *It has* been."), [("Its", "Belonging, not *it has*."), ("Its'", "Not a word."), ("It's'", "Not a word.")]),
    m(T, "yours", D, "Which sentence is correct?", ("The red bag is yours.", "Yes. No apostrophe in *yours*."), [("The red bag is your's.", "*yours* never has an apostrophe."), ("The red bag is you're.", "*you are*? No."), ("The red bag is yours'.", "Not a word.")]),
    TAP(T, "tap-its", E, "Tap the wrong word.", "The dog chased [it's] tail.", "*its tail*."),
    TAP(T, "tap-its2", E, "Tap the wrong word.", "[Its] going to be a great day.", "*It's* (it is)."),
    TAP(T, "tap-your", A, "Tap the wrong word.", "[Your] the best friend I have.", "*You're* (you are)."),
    TAP(T, "tap-whos", A, "Tap the wrong word.", "[Who's] coat is on the floor?", "*Whose coat*."),
    TAP(T, "tap-two", D, "Tap the two wrong words.", "[Its] clear the company has lost [it's] way.", "*It's clear*; *its way*."),
    TAP(T, "tap-hers", D, "Tap the wrong word.", "The blue pen is mine and the black one is [her's].", "*hers*."),
    GRID(T, "sort-e", E, "its or it's?", ["its", "it's"], [("___ raining.", 1), ("The cat licked ___ paw.", 0), ("___ my turn.", 1)], "it is → it's."),
    GRID(T, "sort-a", A, "Which word fits?", ["your", "you're", "whose", "who's"], [("___ late again!", 1), ("Is this ___ bag?", 0), ("___ coming tonight?", 3), ("___ idea was this?", 2)], "Long-form test."),
    GRID(T, "sort-d", D, "Correct or not?", ["Correct", "Wrong"], [("It's been snowing since dawn.", 0), ("The team lost it's best player.", 1), ("Whose turn is it?", 0), ("The prize is your's.", 1)], "Belonging words have no apostrophe."),
    FIX(T, "fix-e1", E, "Correct the sentence and type it: *The house lost it's roof in the storm.*", [["The house lost its roof in the storm."]], "*its*."),
    FIX(T, "fix-e2", E, "Correct the sentence and type it: *Its too hot today.*", [["It's too hot today."]], "*It's*."),
    FIX(T, "fix-a1", A, "Correct the sentence and type it: *Your going to be late.*", [["You're going to be late."]], "*You're*."),
    FIX(T, "fix-a2", A, "Correct the sentence and type it: *Who's phone is ringing?*", [["Whose phone is ringing?"]], "*Whose*."),
    FIX(T, "fix-d1", D, "Correct the sentence and type it: *Its a shame the shop closed it's doors.*", [["It's a shame the shop closed its doors."]], "*It's a shame*; *its doors*."),
    FIX(T, "fix-d2", D, "Correct the sentence and type it: *Whose going to tell them that the money is their's?*", [["Who's going to tell them that the money is theirs?"]], "*Who's*; *theirs*."),
    W(T, "short-e", "short", 2, E, "What is the difference between *its* and *it's*? Give an example of each. [2]",
      "It's is short for it is or it has, e.g. It's raining.\nIts shows belonging, e.g. The dog wagged its tail."),
    W(T, "short-a", "short", 2, A, "Explain a quick test for choosing *your* or *you're*. [2]",
      "Read the sentence with you are in place of the word.\nIf it makes sense use you're; if not, use your."),
    W(T, "short-d", "short", 3, D, "Why does *its* have no apostrophe when *Sara's* does? [3]",
      "Sara's uses an apostrophe to show belonging for a noun.\nIts is a possessive pronoun, like his and hers, which never take an apostrophe.\nIn it's the apostrophe only shows missing letters, from it is or it has."),
]

if __name__ == "__main__":
    # speaking-verbs, ability-permission and have-has are built by later batches (batch3, batch4), which add lessons
    build(C, "future-offers", WILL)
    # apostrophe-pairs (ITS + their/there/they're) is built by batch2.py
