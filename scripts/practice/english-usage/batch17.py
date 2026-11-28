"""Say It Well, seventeenth batch (Unit 16, Everyday words and phrases): 16.1 Phrases for every day
(everyday chunks, when you don't understand) and 16.2 Home and family. 24 questions per lesson; two of the six
"fix" questions are put-the-words-in-order. Run: python3 scripts/practice/english-usage/batch17.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build, ORDER
from batch1 import C, E, A, D
from batch3 import pair


def with_orders(t, mcqs, taps, grids, fixes, shorts, orders):
    """pair() with fixes[i] replaced by put-in-order questions: orders = [(slot, name, question, answers, why)]."""
    out = pair(t, mcqs, taps, grids, fixes, shorts)
    lv = [E, E, A, A, D, D]
    for slot, name, q, answers, why in orders:
        old = f"{t}.p-{fixes[slot][0]}"
        i = next(k for k, x in enumerate(out) if x["id"] == old)
        out[i] = ORDER(t, name, lv[slot], q, answers, why)
    return out


O = "Put the words in order."

CHUNKS = with_orders("everyday-chunks",
  [("going", "*How's it going?* means:", ("How are you?", "Yes: a friendly greeting."), [("Where are you going?", "No: it's a greeting."), ("Is it working?", "No."), ("Are you leaving?", "No.")]),
   ("evening", "You meet your manager at 6:30 pm. What do you say?", ("Good evening.", "Yes."), [("Good night.", "*Good night* is for leaving."), ("Good morning.", "Before noon."), ("Good noon.", "Not used.")]),
   ("sorry", "Someone says *Sorry I'm late.* Kind reply?", ("No problem.", "Yes."), [("Mention not.", "Old-fashioned, and for *thanks*."), ("Same to you.", "For wishes."), ("Ok, sorry.", "Not natural.")]),
   ("way", "Your friend asks *Where are you?* You've just left home. Best reply?", ("I'm on my way.", "Yes: I'm coming now."), [("I'm on the my way.", "No *the*."), ("I'm on way.", "Needs *my*."), ("I'm in my way.", "*on my way*.")]),
   ("see", "Your colleague who you met last week says hello. Best reply?", ("Hi! Nice to see you.", "Yes: not the first meeting."), [("Hi! Nice to meet you.", "Only for the first time."), ("Hi! Nice to meet you first time.", "Not natural."), ("Hi! Meeting nice.", "Not natural.")]),
   ("night", "When is *Good night* right?", ("When you leave at night or go to bed.", "Yes."), [("When you arrive at a party at 8 pm.", "Say *Good evening*."), ("When you start a phone call at 9 pm.", "Say *Good evening* / *Hi*."), ("In the afternoon.", "No.")])],
  [("tap-e1", "Tap the wrong word: you're arriving.", "Good [night], everyone!", "*Good evening*."),
   ("tap-e2", "Tap the extra word.", "I'm on [the] my way.", "*I'm on my way*."),
   ("tap-a1", "Tap the old-fashioned reply.", "Thanks a lot! — [Mention not].", "*No problem* / *You're welcome*."),
   ("tap-a2", "Tap the word that doesn't fit: you know her already.", "Hi Priya, nice to [meet] you again!", "*see*."),
   ("tap-d1", "Tap the reply that doesn't fit.", "How's it going? — [Going].", "*Not bad, thanks. And you?*"),
   ("tap-d2", "Tap the wrong word.", "Have a good day! — [Mention] not.", "*Thanks, you too!*")],
  [("sort-e", "Meeting or leaving?", ["meeting", "leaving"], [("Hello!", 0), ("See you later!", 1), ("Good night!", 1)], "See you later and Good night are for leaving."),
   ("sort-a", "Which reply fits?", ["No problem.", "Not bad, thanks."], [("Thank you!", 0), ("How's it going?", 1), ("Sorry I'm late.", 0)], "No problem after thanks or sorry."),
   ("sort-d", "Natural or not?", ["natural", "not natural"], [("Nice to see you again.", 0), ("Nice to meet you again.", 1), ("Good evening!", 0), ("Good night! (arriving)", 1)], "Meet = first time; good night = leaving.")],
  [("fix-e1", "Correct the sentence and type it: *I'm on the my way.*", ["I'm on my way."], "*on my way*."),
   ("fix-e2", "Correct the sentence and type it: *Good night, Sir!* (you've just arrived at 7 pm)", ["Good evening, Sir!", "Good evening, Sir."], "*Good evening*."),
   ("fix-a1", "x", "x", "x"),
   ("fix-a2", "Reply to *Sorry, I'm late!* and type it.", ["No problem.", "No problem!", "That's all right.", "That's OK.", "Don't worry."], "*No problem*."),
   ("fix-d1", "x", "x", "x"),
   ("fix-d2", "Reply to *How's it going?* and ask back. Type it.", ["Not bad, thanks. And you?", "Good, thanks. And you?", "Fine, thanks. And you?", "Not bad, thanks. How about you?", "Good, thanks. How about you?", "Fine, thanks. How about you?"], "Reply, then ask back.")],
  [("short-e", 2, "Give two phrases for meeting someone and one for leaving. [2]", "Meeting: Hello, How's it going?, Good evening.\nLeaving: See you later or Good night."),
   ("short-a", 2, "When do you say *Good evening* and when *Good night*? [2]", "Good evening is for meeting someone after about 5 pm.\nGood night is for leaving at night or going to bed."),
   ("short-d", 3, "Write a four-line chat: a greeting, a reply that asks back, a thank-you and a reply to it. [3]", "A greeting and a reply that asks back: A: Hi! How's it going? B: Not bad, thanks. And you?\nA thank-you: A: Good. Thanks for the lift yesterday!\nA reply to the thanks: B: No problem, any time.")],
  [(2, "ord-a1", O, ["See you later."], "*See you later* = goodbye for today."),
   (4, "ord-d1", O, ["How's it going?"], "A friendly *How are you?*")])

NOTUND = with_orders("not-understand",
  [("again", "You didn't hear the cashier. Best phrase?", ("Sorry, could you say that again?", "Yes."), [("What?", "Sounds rude on its own."), ("Again.", "Sounds like an order."), ("Can you repeat once more again?", "Too many words.")]),
   ("catch", "*Sorry, I didn't catch that* means:", ("I didn't hear it clearly.", "Yes."), [("I didn't catch the ball.", "Not here."), ("I don't agree.", "No."), ("I'm leaving.", "No.")]),
   ("spell", "Which is correct?", ("How do you spell your name?", "Yes."), [("How to spell your name?", "Needs *do you*."), ("How you spell your name?", "Needs *do*."), ("How spell your name?", "Needs *do you*.")]),
   ("mean", "You don't know the word *receipt*. Best question?", ("What does \"receipt\" mean?", "Yes."), [("What means receipt?", "*What does … mean?*"), ("Receipt meaning what?", "Not natural."), ("What is receipt means?", "Not correct.")]),
   ("slow", "Most polite?", ("Could you speak more slowly, please?", "Yes."), [("Tell slowly.", "*speak more slowly*."), ("Slow down your talking.", "Sounds rude."), ("Speak slowly-slowly.", "Not natural.")]),
   ("understood", "Which is correct?", ("Sorry, I didn't understand.", "Yes."), [("Sorry, I didn't understood.", "After *didn't*: *understand*."), ("Sorry, I not understand.", "Needs *didn't* / *don't*."), ("Sorry, I am not understood.", "Not correct.")])],
  [("tap-e1", "Tap the extra words.", "Could you say that again [once more]?", "*again* is enough."),
   ("tap-e2", "Tap the wrong word.", "Sorry, I didn't [understood].", "*understand*."),
   ("tap-a1", "Tap the word to change.", "Please [tell] slowly; I'm new here.", "*speak more slowly*."),
   ("tap-a2", "Tap the missing-word mistake.", "How [to] spell your surname?", "*How do you spell…?*"),
   ("tap-d1", "Tap the rude word.", "[What]? I didn't hear you.", "*Sorry?* / *Pardon?*"),
   ("tap-d2", "Tap the wrong word.", "What [means] \"deposit\"?", "*What does \"deposit\" mean?*")],
  [("sort-e", "Polite or not?", ["polite", "not polite"], [("Pardon?", 0), ("Repeat.", 1), ("Sorry, could you say that again?", 0)], "Pardon and Sorry, could you… are polite."),
   ("sort-a", "Which phrase fits?", ["How do you spell that?", "What does that mean?"], [("You can't write her email.", 0), ("You don't know a word.", 1), ("You need the name of a street.", 0)], "Spelling vs meaning."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("I didn't understand.", 0), ("I didn't understood.", 1), ("How do you spell it?", 0), ("How to spell it?", 1)], "didn't + base verb; How do you…?")],
  [("fix-e1", "Correct the sentence and type it: *I didn't understood the question.*", ["I didn't understand the question.", "I did not understand the question."], "*understand*."),
   ("fix-e2", "x", "x", "x"),
   ("fix-a1", "Correct the sentence and type it: *Can you repeat once more?*", ["Could you say that again?", "Could you say that again, please?", "Can you say that again?", "Could you repeat that, please?", "Could you repeat that?", "Can you repeat that, please?"], "*again* means one more time."),
   ("fix-a2", "Correct the question and type it: *What means \"refund\"?*", ["What does \"refund\" mean?", "What does refund mean?"], "*What does … mean?*"),
   ("fix-d1", "x", "x", "x"),
   ("fix-d2", "Make it polite and type it: *Tell slowly.*", ["Could you speak more slowly, please?", "Could you speak more slowly?", "Please could you speak more slowly?", "Could you please speak more slowly?"], "*Could you speak more slowly?*")],
  [("short-e", 2, "Give two phrases to use when you don't understand someone. [2]", "Sorry, could you say that again?\nCould you speak more slowly, please? (or Sorry, I didn't catch that.)"),
   ("short-a", 2, "Why is it better to ask than to stay silent when you don't understand? [2]", "If you stay silent, the other person thinks you understood.\nAsking is polite and normal, and fixes the problem straight away."),
   ("short-d", 3, "Correct these three: *repeat once more*, *How to spell?*, *I didn't understood.* [3]", "Could you say that again? (again already means one more time)\nHow do you spell that?\nI didn't understand.")],
  [(1, "ord-e2", O, ["Could you speak more slowly?"], "*Could you…?* is polite."),
   (4, "ord-d1", O, ["What does this word mean?"], "*What does … mean?*")])

HOME = with_orders("home-words",
  [("light", "It's getting dark. What do you say?", ("Could you switch on the light?", "Yes."), [("Could you open the light?", "Lights are *switched on*."), ("Could you start the light?", "Not natural."), ("Could you light on?", "Not natural.")]),
   ("tv", "Before you go to bed, you ___ the TV.", ("switch off", "Yes."), [("close", "*switch off*."), ("shut down open", "Not natural."), ("put off", "That means postpone.")]),
   ("window", "It's hot and stuffy. Which is correct?", ("Please open the window.", "Yes: windows are opened."), [("Please switch on the window.", "Windows are *opened*."), ("Please start the window.", "Not natural."), ("Please turn on the window.", "Windows are *opened*.")]),
   ("dishes", "After lunch, who will wash the plates? Natural question:", ("Who's doing the dishes?", "Yes."), [("Who's washing the vessels?", "Indian English."), ("Who's making the dishes?", "*make* = cook."), ("Who's cleaning the dishes up off?", "Not natural.")]),
   ("bath", "Which is correct?", ("I usually have a bath at night.", "Yes."), [("I usually take bath at night.", "Needs *a*."), ("I usually do bath at night.", "Not natural."), ("I usually make a bath at night.", "Not natural.")]),
   ("make", "Which pair is right?", ("make the bed", "Yes."), [("do the bed", "*make the bed*."), ("make the dishes", "*do the dishes*."), ("do tea", "*make tea*.")])],
  [("tap-e1", "Tap the wrong word.", "Please [open] the fan, it's hot.", "*switch on*."),
   ("tap-e2", "Tap the wrong word.", "Don't forget to [close] the light.", "*switch off*."),
   ("tap-a1", "Tap the missing-word mistake.", "I'll take [bath] after dinner.", "*a bath*."),
   ("tap-a2", "Tap the word to change.", "Amma is washing the [vessels].", "*doing the dishes* / *washing the pots*."),
   ("tap-d1", "Tap the wrong word.", "Who will [make] the washing today?", "*do the washing*."),
   ("tap-d2", "Tap the wrong word.", "[Open] the AC; the room is very warm.", "*Switch on* / *Turn on*.")],
  [("sort-e", "switch on or open?", ["switch on", "open"], [("the light", 0), ("the door", 1), ("the fan", 0)], "Machines and lights: switch on."),
   ("sort-a", "make or do?", ["make", "do"], [("___ tea", 0), ("___ the dishes", 1), ("___ the bed", 0), ("___ the shopping", 1)], "make tea, the bed; do the dishes, the shopping."),
   ("sort-d", "Natural or translated word by word?", ["natural", "translated"], [("switch off the TV", 0), ("close the TV", 1), ("do the dishes", 0), ("wash the vessels", 1)], "Learn the English phrase as one piece.")],
  [("fix-e1", "Correct the sentence and type it: *Please close the fan.*", ["Please switch off the fan.", "Please turn off the fan.", "Please switch the fan off.", "Please turn the fan off."], "*switch off*."),
   ("fix-e2", "x", "x", "x"),
   ("fix-a1", "Correct the sentence and type it: *I will take bath now.*", ["I will take a bath now.", "I'll take a bath now.", "I will have a bath now.", "I'll have a bath now.", "I'll take a shower now.", "I will take a shower now."], "*a bath*."),
   ("fix-a2", "Correct the sentence and type it: *Who will make the dishes?*", ["Who will do the dishes?"], "*do the dishes*."),
   ("fix-d1", "x", "x", "x"),
   ("fix-d2", "Correct the sentence and type it: *Open the light and close the window.*", ["Switch on the light and close the window.", "Turn on the light and close the window.", "Switch the light on and close the window.", "Turn the light on and close the window."], "Lights: *switch on*; windows: *close*.")],
  [("short-e", 2, "Give two phrases for things you do at home in the morning. [2]", "I make tea (or I switch on the fan).\nI take a shower (or I tidy the room)."),
   ("short-a", 2, "Why is *open the fan* wrong in English? What's correct? [2]", "In English, machines and lights are switched on, not opened.\nSay switch on the fan; doors and windows are opened."),
   ("short-d", 3, "Describe your evening at home in three sentences using phrases from the lesson. [3]", "I cook dinner (or make tea) when I get home.\nAfter dinner I do the dishes.\nBefore I sleep, I switch off the lights.")],
  [(1, "ord-e2", O, ["Could you switch on the fan?"], "Fans are *switched on*."),
   (4, "ord-d1", O, ["I take a shower every morning.", "Every morning I take a shower."], "*take a shower*.")])

FAMILY = with_orders("family-words",
  [("inlaws", "Your wife's parents are your:", ("in-laws", "Yes."), [("cousins", "Your uncle's or aunt's children."), ("neighbours", "People next door."), ("colleagues", "People you work with.")]),
   ("cousin", "Your aunt's daughter is your:", ("cousin", "Yes."), [("cousin sister", "Just *cousin*."), ("niece", "Your brother's or sister's daughter."), ("aunt", "Your parent's sister.")]),
   ("many", "Which is natural?", ("There are six of us in my family.", "Yes."), [("My family members are six.", "Say *There are six of us*."), ("We are six members.", "Not natural."), ("My family is six peoples.", "Not correct.")]),
   ("hometown", "Which is natural?", ("My home town is Kottayam.", "Yes."), [("My native place is Kottayam.", "Indian English."), ("My native is Kottayam.", "Not natural."), ("My place native is Kottayam.", "Not natural.")]),
   ("niece", "Your brother's daughter is your:", ("niece", "Yes."), [("nephew", "That's a son."), ("cousin", "Your uncle's or aunt's child."), ("in-law", "Family by marriage.")]),
   ("children", "Which is correct?", ("They have three children.", "Yes."), [("They have three childrens.", "*children* is already plural."), ("They have three child.", "Plural: *children*."), ("They have three childs.", "Plural: *children*.")])],
  [("tap-e1", "Tap the word to remove.", "Anju is my cousin [sister].", "*my cousin*."),
   ("tap-e2", "Tap the wrong word.", "We have two [childrens].", "*children*."),
   ("tap-a1", "Tap the words to change.", "My [native place] is Alappuzha.", "*home town*."),
   ("tap-a2", "Tap the word that doesn't fit: she works with you.", "Rekha is my [neighbour] at the office.", "*colleague*."),
   ("tap-d1", "Tap the wrong word: he's your sister's son.", "My [cousin] Adi is six years old; he's my sister's son.", "*nephew*."),
   ("tap-d2", "Tap the word to change.", "My family [members] are four.", "*There are four of us in my family*.")],
  [("sort-e", "Family or not?", ["family", "not family"], [("aunt", 0), ("colleague", 1), ("cousin", 0)], "Colleagues aren't family."),
   ("sort-a", "Natural or Indian English?", ["natural", "Indian English"], [("my cousin", 0), ("my cousin brother", 1), ("my home town", 0), ("my native place", 1)], "Use the natural form with international listeners."),
   ("sort-d", "Which word fits?", ["niece", "nephew", "in-laws"], [("my sister's daughter", 0), ("my brother's son", 1), ("my husband's parents", 2)], "Family words.")],
  [("fix-e1", "Correct the sentence and type it: *He is my cousin brother.*", ["He is my cousin.", "He's my cousin."], "*my cousin*."),
   ("fix-e2", "x", "x", "x"),
   ("fix-a1", "Correct the sentence and type it: *My family members are five.*", ["There are five of us in my family.", "We're a family of five.", "We are a family of five.", "There are five of us."], "*There are five of us*."),
   ("fix-a2", "Correct the sentence and type it: *I have two childrens.*", ["I have two children."], "*children*."),
   ("fix-d1", "x", "x", "x"),
   ("fix-d2", "Correct the sentence and type it: *My native place is Kannur and my cousin sister lives there.*", ["My home town is Kannur and my cousin lives there.", "My home town is Kannur, and my cousin lives there."], "*home town*; *cousin*.")],
  [("short-e", 2, "What do *in-laws* and *colleague* mean? [2]", "In-laws are your husband's or wife's parents (and family).\nA colleague is a person you work with."),
   ("short-a", 2, "How do you say how many people are in your family? Give an example. [2]", "Say There are … of us in my family.\nFor example: There are four of us in my family."),
   ("short-d", 3, "Describe your family in three sentences using words from the lesson. [3]", "There are five of us in my family.\nI have an elder sister and a younger brother.\nMy cousin lives near us (or our neighbours are friendly).")],
  [(1, "ord-e2", O, ["My sister lives with her in-laws."], "*in-laws* = her husband's parents."),
   (4, "ord-d1", O, ["There are four of us in my family."], "Say how many: *There are four of us*.")])

if __name__ == "__main__":
    build(C, "chunks", CHUNKS + NOTUND)
    build(C, "home-family", HOME + FAMILY)
