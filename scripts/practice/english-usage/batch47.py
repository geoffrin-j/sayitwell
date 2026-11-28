"""Say It Well, forty-seventh batch (Unit 33, Formal: bridging and explaining; Phase D step 6): 33.1 Explaining
English to your family (a doctor's instructions, an official letter, helping with a form) and 33.2 Speaking for others
(speaking for a relative, explaining your world). Communication only: never medical, legal or money advice.
24 questions per lesson; two of the six "fix" questions are put-the-words-in-order.
Run: python3 scripts/practice/english-usage/batch47.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

DOC = with_orders("doctor-explained",
  [("four", "Which four things should you listen for at the doctor's?", ("the problem, what to take or do, how often and how long, what to watch for", "Yes."), [("the doctor's name, age, college, fees", "Not the key things."), ("only the medicine name", "Not enough."), ("only the next date", "Not enough.")]),
   ("ask", "You don't understand a word the doctor used. What do you do?", ("ask: *What does that mean, in simple words?*", "Yes."), [("nod and guess later", "Never."), ("look it up next week", "Ask now."), ("ignore it", "It may matter.")]),
   ("simple", "Which is the simplest way to explain *finish the antibiotic course*?", ("Take all these tablets until the strip is empty, even if you feel better.", "Yes."), [("Complete the antibiotic course.", "Still the hard words."), ("Take some tablets.", "Incomplete."), ("Stop when you feel better.", "Wrong.")]),
   ("add", "While explaining, what must you never do?", ("add your own advice", "Yes."), [("use simple words", "That's good."), ("keep numbers exact", "That's good."), ("check understanding", "That's good.")]),
   ("check", "How do you check your relative understood?", ("Ask them to say it back in their own words.", "Yes."), [("Ask *Did you understand?*", "They may just say yes."), ("Say it louder.", "No."), ("Assume they did.", "Check.")]),
   ("unsure", "You're not sure what the doctor said about a dose. Best move?", ("Let me ask the doctor again.", "Yes."), [("guess", "Never."), ("give half", "Never."), ("ask a neighbour", "Ask the doctor.")])],
  [("tap-e1", "Tap what the helper should never say.", "One tablet twice a day. [I think you can stop after two days.]", "Never add advice."),
   ("tap-e2", "Tap the check.", "Morning and night, after food. [Can you tell me in your own words?]", "Checking."),
   ("tap-a1", "Tap the missing detail's place.", "Take one tablet twice a day [(how long?)].", "For five days."),
   ("tap-a2", "Tap the question to the doctor.", "[Sorry, what does nebuliser mean, in simple words?]", "Asking."),
   ("tap-d1", "Tap the warning sign.", "Drink water and rest. [If the fever goes above 102, come back at once.]", "What to watch for."),
   ("tap-d2", "Tap the hard words to simplify.", "You must [complete the course] of antibiotics.", "*take them all until the strip is empty*.")],
  [("sort-e", "Which of the four things?", ["what to take", "how long", "what to watch for"], [("one tablet after food", 0), ("for five days", 1), ("if breathing is hard", 2)], "The four things."),
   ("sort-a", "Good bridging or not?", ["good", "not good"], [("asking the doctor about a word", 0), ("nodding without understanding", 1), ("writing the four things down", 0)], "Habits."),
   ("sort-d", "Good bridging or not?", ["good", "not good"], [("keeping times exact", 0), ("leaving out *after food*", 1), ("asking your relative to say it back", 0), ("adding *It's nothing serious*", 1)], "Faithful and complete.")],
  [("fix-e1", "Type the missing word: *Can you tell me in your ___ words?*", ["own"], "*own*."),
   X,
   ("fix-a1", "Simplify and type it: *Complete the course of antibiotics.* (start *Take all*)", ["Take all the tablets until the strip is empty.", "Take all the tablets, even if you feel better.", "Take all these tablets until they're finished."], "Simple."),
   ("fix-a2", "Make it a question to the doctor and type it: *I don't know nebuliser.* (start *Sorry, what does*)", ["Sorry, what does nebuliser mean?", "Sorry, what does nebuliser mean, in simple words?"], "Ask."),
   X,
   ("fix-d2", "Check back with the doctor and type it: (one tablet twice a day for five days; start *So that's*)", ["So that's one tablet twice a day for five days?", "So that's one tablet twice a day for five days. Is that right?", "So that's one tablet twice a day, for five days?"], "Check.")],
  [("short-e", 2, "What four things should you listen for at a doctor's appointment? [2]", "The problem, and what to take or do.\nHow often and how long, and what to watch out for."),
   ("short-a", 2, "Why ask your relative to say the instructions back? [2]", "People often say yes to be polite.\nSaying it back shows whether they really understood."),
   ("short-d", 3, "What must you never do when explaining a doctor's words? [3]", "Never add your own advice or opinion.\nNever guess, change or round numbers and times.\nNever leave out a warning: ask the doctor again if unsure.")],
  [(1, "ord-e2", O, ["Could you say that more slowly, please?"], "Asking the doctor."),
   (4, "ord-d1", O, ["Let me ask the doctor again."], "When unsure.")])

LETTER = with_orders("letter-explained",
  [("four", "Which four things should you find first in an official letter?", ("who it's from, what they want, by when, what happens if not", "Yes."), [("the font, logo, colour, paper", "No."), ("only the date", "Not enough."), ("only the signature", "No.")]),
   ("padding", "*We wish to inform you that…* is usually:", ("padding you can cut", "Yes."), [("the most important part", "No."), ("a deadline", "No."), ("a threat", "No.")]),
   ("numbers", "How should you explain amounts and dates?", ("exactly, as in the letter", "Yes."), [("rounded", "Never."), ("roughly", "Never."), ("leave them out", "Never.")]),
   ("unsure", "You don't know what *life certificate* means. What do you do?", ("say so, and ask the office", "Yes."), [("guess", "Never."), ("say it's nothing", "Never."), ("skip it", "It matters.")]),
   ("plain", "Plain version of *failing which, the pension is liable to be suspended*?", ("If you don't, your pension may stop.", "Yes."), [("Your pension will stop.", "Too strong."), ("It doesn't matter.", "Wrong."), ("Failing which, liable.", "Still formal.")]),
   ("note", "Why write a short note for your relative?", ("so they can remember the key details", "Yes."), [("to show off", "No."), ("it's a rule", "No."), ("to replace the letter", "Keep the letter too.")])],
  [("tap-e1", "Tap the padding.", "[We wish to inform you that] your bill is due on 15 March.", "Cut it."),
   ("tap-e2", "Tap the deadline.", "Please submit the certificate [on or before 30 November].", "The deadline."),
   ("tap-a1", "Tap the rounded number.", "Appa, you need to pay [about a thousand rupees]. (The letter says ₹1,240.)", "Keep it exact."),
   ("tap-a2", "Tap the dangerous advice.", "It's from the treasury. [I think it's nothing, just ignore it.]", "Never."),
   ("tap-d1", "Tap the consequence.", "Submit it by 30 November. [If not, your pension may stop from January.]", "What happens if not."),
   ("tap-d2", "Tap the honest uncertainty.", "[I'm not sure what this word means. Let's call the office.]", "Honest.")],
  [("sort-e", "Keep or cut?", ["keep", "cut"], [("by 30 November", 0), ("We wish to inform you that", 1), ("₹1,240", 0)], "Keep what matters."),
   ("sort-a", "Formal or plain?", ["formal", "plain"], [("You are hereby requested to submit…", 0), ("You need to send…", 1), ("failing which", 0)], "Plain words."),
   ("sort-d", "Good explaining or not?", ["good", "not good"], [("keeping the reference number exact", 0), ("saying *sometime in December*", 1), ("saying what you're not sure about", 0), ("*It's nothing, ignore it*", 1)], "Faithful.")],
  [("fix-e1", "Type the word for words that add no information.", ["padding"], "*padding*."),
   X,
   ("fix-a1", "Say it plainly and type it: *You are hereby requested to submit the form.* (start *You need to*)", ["You need to send the form.", "You need to submit the form.", "You need to hand in the form."], "Plain."),
   ("fix-a2", "Say it plainly and type it: *Failing which, the pension is liable to be suspended.* (start *If you don't*)", ["If you don't, the pension may stop.", "If you don't, your pension may stop.", "If you don't do it, your pension may stop."], "Plain."),
   X,
   ("fix-d2", "Be honest and type it: *(you don't know a word)* (start *I'm not sure*)", ["I'm not sure what this word means. Let's call the office.", "I'm not sure what this means. Let's ask the office.", "I'm not sure what this word means."], "Honest.")],
  [("short-e", 2, "What are the four things to find in an official letter? [2]", "Who it's from, and what they want.\nBy when, and what happens if you don't."),
   ("short-a", 2, "Why must numbers and dates stay exact? [2]", "People act on them: pay, send or go by that date.\nA rounded number or date can cause real problems."),
   ("short-d", 3, "Explain plainly: failing which, the payment is liable to be suspended from January. [3]", "If you don't do it in time, there's a problem.\nThe payments may stop from January.\nThey start again once it's done.")],
  [(1, "ord-e2", O, ["You need to send it by 30 November."], "Plain."),
   (4, "ord-d1", O, ["If you don't, your pension may stop."], "The consequence.")])

FORMS = with_orders("forms-for-family",
  [("question", "How do you help with a box labelled *Occupation*?", ("Ask: *What work do you do, or did you do?*", "Yes."), [("write anything", "Ask."), ("leave it", "Ask."), ("write your own job", "No.")]),
   ("guess", "You're not sure of your uncle's date of birth. What do you do?", ("ask him, or check his ID", "Yes."), [("guess", "Never."), ("write today's date", "No."), ("leave it", "Ask.")]),
   ("copy", "How should you copy his Aadhaar number?", ("digit by digit from the card, then check again", "Yes."), [("from memory", "Risky."), ("roughly", "Never."), ("ask a neighbour", "Use the card.")]),
   ("declaration", "What does the declaration usually say?", ("that the information is true", "Yes."), [("that the form is optional", "No."), ("the office hours", "No."), ("your opinion", "No.")]),
   ("sign", "Who signs the form?", ("your relative, or their thumb impression where allowed", "Yes."), [("you, in their name", "Never."), ("the neighbour", "No."), ("nobody", "It must be signed.")]),
   ("copy2", "Before handing it in, you should:", ("read it back and keep a copy", "Yes."), [("hand it in quickly", "Check first."), ("throw away the documents", "No."), ("change answers", "No.")])],
  [("tap-e1", "Tap the wrong step.", "I asked each question and [signed it for him to save time].", "Never sign for someone."),
   ("tap-e2", "Tap the simple question for *Nominee*.", "[If something happens to you, who should get this money?]", "Nominee."),
   ("tap-a1", "Tap the guess.", "Date of birth: [around 1958, I think].", "Ask or check the ID."),
   ("tap-a2", "Tap the check.", "[Name: Thomas Mathew. Date of birth: 14 March 1958.] Is that right?", "Reading back."),
   ("tap-d1", "Tap the explanation before signing.", "[This part says everything on the form is true.] Now you can sign.", "Explaining."),
   ("tap-d2", "Tap the copy step.", "Handed in, and [I took a photo of it first].", "Keep a copy.")],
  [("sort-e", "Right or wrong way to help?", ["right", "wrong"], [("asking each question", 0), ("guessing", 1), ("copying from the ID", 0)], "Their answers."),
   ("sort-a", "Match the box to the question.", ["Occupation", "Marital status", "Nominee"], [("What work do you do?", 0), ("Are you married?", 1), ("Who should get the money?", 2)], "Simple questions."),
   ("sort-d", "Right or wrong way to help?", ["right", "wrong"], [("explaining the declaration", 0), ("signing for them", 1), ("keeping a copy", 0), ("answering without asking", 1)], "Fair help.")],
  [("fix-e1", "Type the word for the part that says the information is true.", ["declaration"], "*declaration*."),
   X,
   ("fix-a1", "Turn the box into a question and type it: *Marital status* (start *Are you*)", ["Are you married?"], "Simple."),
   ("fix-a2", "Turn the box into a question and type it: *Correspondence address* (start *Where should*)", ["Where should letters be sent?", "Where should letters be sent to?", "Where should they send letters?"], "Simple."),
   X,
   ("fix-d2", "Turn the box into a question and type it: *Nominee* (start *If something happens*)", ["If something happens to you, who should get this money?", "If something happens to you, who should get the money?"], "Simple.")],
  [("short-e", 2, "How do you help a relative with a box like *Occupation*? [2]", "Turn it into a simple question.\nWhat work do you do, or did you do?"),
   ("short-a", 2, "Why must you never answer or sign for a relative? [2]", "It's their form and their information.\nA signature says it's true, so they must sign it themselves."),
   ("short-d", 3, "What should you do before handing a form in? [3]", "Explain the declaration before they sign.\nRead the whole form back to them.\nKeep a copy and the acknowledgement.")],
  [(1, "ord-e2", O, ["What work do you do?"], "Occupation."),
   (4, "ord-d1", O, ["Read the form back before you hand it in."], "Checking.")])

FOR = with_orders("speaking-for",
  [("role", "Best start at the doctor's with your mother?", ("I'm her son. She understands a little English, so I'll explain for her.", "Yes."), [("She knows nothing, talk to me.", "Disrespectful."), ("Myself her son.", "Not natural."), ("answer every question yourself", "Let her answer.")]),
   ("says", "Natural way to pass on her words?", ("She says it hurts at night.", "Yes."), [("She is telling that it hurts.", "Not natural."), ("Pain is there for her.", "Not natural."), ("She's fine.", "Changes it.")]),
   ("ask", "The doctor asks a question you think you can answer. What do you do?", ("ask your relative, then pass on the answer", "Yes."), [("answer without asking", "Ask."), ("say *I don't know*", "Ask."), ("change the subject", "No.")]),
   ("decide", "Who decides whether to have the operation?", ("your relative, after you explain", "Yes."), [("you", "Not your decision."), ("the neighbour", "No."), ("nobody", "They decide.")]),
   ("time", "You need a moment to explain something to your father. Say:", ("Could you give us a minute? I'll explain to him.", "Yes."), [("Wait!", "Rude."), ("Stop talking.", "Rude."), ("say nothing and leave", "Ask.")]),
   ("behalf", "*On behalf of* means:", ("for someone, in their place", "Yes."), [("behind someone", "No."), ("against someone", "No."), ("about someone", "Not exactly.")])],
  [("tap-e1", "Tap the unnatural phrase.", "Doctor, [she is telling that] the pain started on Monday.", "*She says…*"),
   ("tap-e2", "Tap the role.", "[I'm his daughter. I'll explain for him.]", "Your role."),
   ("tap-a1", "Tap the opinion added.", "He says his knee hurts. [He always exaggerates.]", "Don't add opinions."),
   ("tap-a2", "Tap the question passed on.", "[He'd like to ask: can he still walk every morning?]", "His question."),
   ("tap-d1", "Tap the request for time.", "[Could you give us a minute?] I'll explain to her.", "Taking time."),
   ("tap-d2", "Tap the check before leaving.", "[So, just to check: the test is Thursday at 9?]", "Checking.")],
  [("sort-e", "Faithful or not?", ["faithful", "not faithful"], [("She says it hurts at night.", 0), ("She's fine, really.", 1), ("He's asking about walking.", 0)], "Faithful."),
   ("sort-a", "Good or not?", ["good", "not good"], [("letting them answer", 0), ("deciding for them", 1), ("saying who you are", 0)], "Respect."),
   ("sort-d", "Good or not?", ["good", "not good"], [("passing on everything they said", 0), ("leaving out small details", 1), ("checking the key details before leaving", 0), ("*She is telling that…*", 1)], "Faithful and clear.")],
  [("fix-e1", "Type the missing word: *I'm speaking on ___ of my mother.*", ["behalf"], "*behalf*."),
   X,
   ("fix-a1", "Make it natural and type it: *She is telling that the pain started on Monday.* (start *She says*)", ["She says the pain started on Monday.", "She says that the pain started on Monday."], "*She says*."),
   ("fix-a2", "Pass on his question and type it: (can he still drive? start *He'd like to ask*)", ["He'd like to ask: can he still drive?", "He'd like to ask if he can still drive.", "He'd like to ask whether he can still drive."], "His question."),
   X,
   ("fix-d2", "Ask for time and type it: *Wait, I explain.* (start *Could you give us*)", ["Could you give us a minute? I'll explain to her.", "Could you give us a minute? I'll explain to him.", "Could you give us a minute, please?"], "Polite.")],
  [("short-e", 2, "How should you start when speaking for a relative? [2]", "Say who you are: I'm her son.\nSay you'll explain for them, so they're still included."),
   ("short-a", 2, "Why ask your relative instead of answering for them? [2]", "You might be wrong or out of date.\nIt's their health or business, and their answer."),
   ("short-d", 3, "What does passing on someone's words faithfully mean? [3]", "Saying what they said, with She says or He's asking.\nNot shortening, softening or leaving things out.\nNot adding your own opinion.")],
  [(1, "ord-e2", O, ["She says it hurts at night."], "Faithful."),
   (4, "ord-d1", O, ["He'd like to ask if he can still drive."], "His question.")])

WORLD = with_orders("explaining-your-world",
  [("first", "Best first sentence about Onam to a visitor?", ("Onam is Kerala's harvest festival, in August or September.", "Yes."), [("It's our culture, you won't understand.", "Closes the door."), ("Long ago, thousands of years…", "Too long to start."), ("It's Onam.", "Explains nothing.")]),
   ("compare", "Why use a comparison?", ("It builds a bridge to something they know.", "Yes."), [("To show off.", "No."), ("It's a rule.", "No."), ("To confuse them.", "No.")]),
   ("different", "After a comparison, you should also:", ("say how it's different", "Yes."), [("say it's exactly the same", "Rarely true."), ("stop talking", "Add the difference."), ("apologise", "No.")]),
   ("word", "Best way to use a local word?", ("explain it the first time: *a sadya, a vegetarian feast*", "Yes."), [("use it without explaining", "They won't know."), ("never use it", "Explaining is fine."), ("spell it aloud only", "Explain it.")]),
   ("length", "How long should a first explanation be?", ("short: one sentence, a comparison, a detail", "Yes."), [("a ten-minute history", "Too long."), ("one word", "Too short."), ("as long as possible", "No.")]),
   ("invite", "Good way to end?", ("Have you got anything like that where you're from?", "Yes."), [("That's all you need to know.", "Closes it."), ("Any doubts?", "*questions*."), ("You won't get it anyway.", "Rude.")])],
  [("tap-e1", "Tap the line that closes the conversation.", "Onam? [It's our culture, you won't understand.]", "Explain simply."),
   ("tap-e2", "Tap the comparison.", "Onam is a harvest festival. [It's a bit like Thanksgiving.]", "A bridge."),
   ("tap-a1", "Tap the unexplained local word.", "Tomorrow there's a [hartal], so I'll work from home.", "*a general strike*."),
   ("tap-a2", "Tap the difference.", "It's a bit like Thanksgiving, [except the meal is vegetarian].", "How it's different."),
   ("tap-d1", "Tap the explained local word.", "We'll have [a sadya, a big feast on a banana leaf].", "Explained."),
   ("tap-d2", "Tap the invitation.", "[Have you got a festival like that where you're from?]", "Inviting.")],
  [("sort-e", "Helpful or unhelpful?", ["helpful", "unhelpful"], [("It's a bit like Thanksgiving.", 0), ("You won't understand.", 1), ("Onam is a harvest festival.", 0)], "Bridging."),
   ("sort-a", "Explained or unexplained?", ["explained", "unexplained"], [("a sadya, a vegetarian feast", 0), ("a bandh tomorrow", 1), ("puttu, a steamed rice cake", 0)], "Local words."),
   ("sort-d", "Good habit or not?", ["good", "not good"], [("one sentence, then details if asked", 0), ("a long history lesson", 1), ("saying how it's different", 0), ("apologising for your culture", 1)], "Habits.")],
  [("fix-e1", "Type the two missing words: *It's a ___ ___ Thanksgiving.*", ["bit like"], "*a bit like*."),
   X,
   ("fix-a1", "Explain the word and type it: *We'll have a sadya.* (add *a big vegetarian feast*)", ["We'll have a sadya, a big vegetarian feast.", "We'll have a sadya, which is a big vegetarian feast."], "Explained."),
   ("fix-a2", "Make it welcoming and type it: *You won't understand.* (start *It's a bit like*)", ["It's a bit like Thanksgiving.", "It's a bit like a harvest festival."], "A bridge."),
   X,
   ("fix-d2", "Explain the word and type it: *There's a hartal tomorrow.* (add *a general strike*)", ["There's a hartal tomorrow, a general strike.", "There's a hartal, a general strike, tomorrow.", "There's a hartal tomorrow, which is a general strike."], "Explained.")],
  [("short-e", 2, "What should the first sentence of an explanation do? [2]", "Say what it is, simply.\nFor example: Onam is Kerala's harvest festival."),
   ("short-a", 2, "Why compare with something the listener knows? [2]", "It builds a bridge to what they already understand.\nThen you can say how yours is different."),
   ("short-d", 3, "Give three tips for explaining your culture to a visitor. [3]", "One sentence, one comparison, one or two details.\nExplain local words the first time.\nKeep it short and invite questions.")],
  [(1, "ord-e2", O, ["It's a bit like Thanksgiving."], "A comparison."),
   (4, "ord-d1", O, ["Have you got anything like that where you're from?"], "Inviting.")])

TEXT = {"doctor-explained.p-fix-e1", "letter-explained.p-fix-e1", "forms-for-family.p-fix-e1", "speaking-for.p-fix-e1",
        "explaining-your-world.p-fix-e1"}
for q in DOC + LETTER + FORMS + FOR + WORLD:  # one-word answers: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "formal-bridging", DOC + LETTER + FORMS)
    build(C, "formal-speakfor", FOR + WORLD)
