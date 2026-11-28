"""Say It Well, thirty-third batch (Unit 20, Giving a talk): 20.4 Ending and questions (closing a talk,
answering questions, when things go wrong). 24 questions per lesson; two of the six "fix" questions are
put-the-words-in-order. Run: python3 scripts/practice/english-usage/batch33.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

CLOSE = with_orders("talk-closing",
  [("steps", "What are the four steps of a closing?", ("signal, sum up, the one thing, thank and invite questions", "Yes."), [("apologise, rush, leave", "No."), ("add new points, then stop", "No new points."), ("thank everyone by name", "Too long.")]),
   ("signal", "Which phrase signals the end?", ("Let me finish by…", "Yes."), [("Let's start with…", "A beginning."), ("For example, …", "An example."), ("Moving on to…", "Moving on.")]),
   ("thatsall", "Why avoid *That's all*?", ("It sounds like you've run out, not finished.", "Yes."), [("It's rude.", "Not rude, just weak."), ("It's too long.", "No."), ("It's American.", "No.")]),
   ("patience", "Why avoid *Thank you for your patience* at the end of a talk?", ("It suggests the talk was hard to sit through.", "Yes."), [("It's too short.", "No."), ("Patience is a rude word.", "No."), ("It's only for letters.", "No.")]),
   ("action", "Which is a call to action?", ("Tonight, check your taps for leaks.", "Yes."), [("Water is important.", "A statement."), ("I talked about water.", "A summary."), ("Thank you.", "The thank-you.")]),
   ("voice", "How should you say your last sentence?", ("slowly, with your voice falling at the end", "Yes."), [("fast, to finish quickly", "Slow down."), ("with a rising, questioning tone", "Sounds unsure."), ("very quietly", "Keep it clear.")])],
  [("tap-e1", "Tap the end signal.", "[To wrap up], here are the three points again.", "The signal."),
   ("tap-e2", "Tap the thank-you.", "So, start small. [Thank you for listening.]", "The thank-you."),
   ("tap-a1", "Tap the one thing to remember.", "To sum up: plan, save, check. [If you remember one thing, let it be this: start today.]", "The key message."),
   ("tap-a2", "Tap the weak ending.", "So those were my three points. [That's all.]", "*Thank you for listening.*"),
   ("tap-d1", "Tap what doesn't belong in a closing.", "To sum up: sleep, water, exercise. [Oh, and one more thing about vitamins…] Thank you.", "No new points."),
   ("tap-d2", "Tap the phrase that may confuse an international audience.", "Thank you for listening. [Any doubts?]", "*Any questions?*")],
  [("sort-e", "Which step?", ["signal", "thank and invite"], [("To wrap up, …", 0), ("Thank you for listening.", 1), ("So, to sum up, …", 0)], "Closing steps."),
   ("sort-a", "Which step?", ["sum up", "one thing", "thank and invite"], [("Plan, save, check.", 0), ("If you remember one thing, …", 1), ("I'm happy to take any questions.", 2)], "Closing steps."),
   ("sort-d", "Good or avoid?", ["good", "avoid"], [("Thank you for your time.", 0), ("Thank you for your patience.", 1), ("Any questions?", 0), ("Sorry for wasting your time.", 1)], "Confident endings.")],
  [("fix-e1", "Complete and type it: *Thank you for ___.*", ["Thank you for listening.", "Thank you for your time."], "*Thank you for listening.*"),
   X,
   ("fix-a1", "Make it better and type it: *Any doubts?*", ["Any questions?", "Do you have any questions?", "I'm happy to take any questions.", "Are there any questions?"], "*Any questions?*"),
   ("fix-a2", "Complete and type it: *If you remember one ___ from today, let it be this.*", ["If you remember one thing from today, let it be this."], "*one thing*."),
   X,
   ("fix-d2", "Write a call to action for a talk on sleep and type it (start with *Tonight,*).", ["Tonight, put your phone away an hour before bed.", "Tonight, go to bed half an hour earlier.", "Tonight, switch off your phone before bed.", "Tonight, try to sleep before eleven.", "Tonight, go to bed earlier.", "Tonight, put your phone in another room."], "Something to do.")],
  [("short-e", 2, "What are the four steps for closing a talk? [2]", "Signal the end and sum up the main points.\nGive the one thing to remember, then thank and invite questions."),
   ("short-a", 2, "Why avoid That's all and Thank you for your patience? [2]", "That's all sounds like you ran out of things to say.\nThank you for your patience suggests the talk was hard to sit through."),
   ("short-d", 3, "Why shouldn't you add a new point at the end? Where should it go? [3]", "The ending should sum up, not add.\nA new point confuses people and feels unfinished.\nKeep it for the questions instead.")],
  [(1, "ord-e2", O, ["Thank you for listening to my talk."], "The thank-you."),
   (4, "ord-d1", O, ["I'm happy to take any questions now."], "Inviting questions.")])

QA = with_orders("answering-questions",
  [("shape", "What's a good shape for an answer?", ("check, short answer, reason or example, check back", "Yes."), [("a second talk", "Keep it short."), ("apologise, then guess", "Don't guess."), ("answer a different question", "Check first.")]),
   ("check", "Which line checks you understood?", ("So you're asking whether the course is free?", "Yes."), [("Good question, next.", "Rude."), ("Yes, yes.", "Unclear."), ("Why are you asking?", "Defensive.")]),
   ("time", "You need a moment to think. What do you say?", ("That's a good question. Let me think for a second.", "Yes."), [("Wait, wait, wait.", "Abrupt."), ("I don't want to answer.", "Rude."), ("Silence for a minute without a word.", "Say something first.")]),
   ("invent", "You don't know the exact figure. What should you do?", ("Say you don't have it and offer to send it.", "Yes."), [("Make up a likely figure.", "Never invent."), ("Change the subject.", "Rude."), ("Say it's secret.", "No.")]),
   ("outside", "The question is outside your topic. Best reply?", ("That's a bit beyond what I looked at, but it's an interesting point.", "Yes."), [("That's not my problem.", "Rude."), ("Wrong question.", "Rude."), ("Pretend to know.", "Be honest.")]),
   ("ask", "You're in the audience. Which is a good question?", ("Thank you. Is the monthly pass available for students?", "Yes: short and polite."), [("A five-minute speech with no question", "Ask one question."), ("Why is your talk so bad?", "Rude."), ("Three questions at once", "One at a time.")])],
  [("tap-e1", "Tap the request for a repeat.", "[Sorry, could you say that again?] The fan was very loud.", "Asking for a repeat."),
   ("tap-e2", "Tap the check-back.", "Yes, it's free on Sundays. [Does that answer your question?]", "Checking back."),
   ("tap-a1", "Tap the phrase that buys time.", "[That's a good question. Let me think for a second.] Yes, I think it would work.", "Buying time."),
   ("tap-a2", "Tap the honest answer.", "How many schools joined? [I don't have that figure with me, but I can email it to you.]", "Honest."),
   ("tap-d1", "Tap the rude reply.", "Q: Is it safe for children? A: [Obviously, I already said that.]", "*Yes, it is. As I mentioned, …*"),
   ("tap-d2", "Tap the check.", "[Just to check: are you asking about the cost or the time?] The cost. OK, it's ₹40.", "Checking.")],
  [("sort-e", "What does it do?", ["asks for a repeat", "checks back"], [("Sorry, I didn't catch that.", 0), ("Does that answer your question?", 1), ("Could you say that again?", 0)], "Question time."),
   ("sort-a", "What does it do?", ["checks", "buys time", "admits not knowing"], [("So you're asking whether…?", 0), ("Let me think for a second.", 1), ("I'm not sure, but I'll find out.", 2)], "Question-time phrases."),
   ("sort-d", "Good reply or poor reply?", ["good", "poor"], [("I'm not sure, but I'll find out.", 0), ("A made-up number", 1), ("Yes, because the pass is cheaper.", 0), ("Wrong question, next.", 1)], "Honest and helpful.")],
  [("fix-e1", "Complete and type it: *Sorry, could you say that ___?*", ["Sorry, could you say that again?"], "*again*."),
   X,
   ("fix-a1", "Make it honest and polite and type it: *I don't know. Next question.* (start with *I'm not sure, but*)", ["I'm not sure, but I'll find out and let you know.", "I'm not sure, but I'll find out.", "I'm not sure, but I can find out for you.", "I'm not sure, but I'll check and get back to you."], "Offer to find out."),
   ("fix-a2", "Check the question and type it (start with *So you're asking whether*): the questioner wants to know if the course is free.", ["So you're asking whether the course is free?"], "Checking."),
   X,
   ("fix-d2", "Write a short, polite audience question and type it: you want to know if the bus runs on Sundays (start with *Thank you for the talk.*).", ["Thank you for the talk. Does the bus run on Sundays?", "Thank you for the talk. Does the bus also run on Sundays?", "Thank you for the talk. I have a question: does the bus run on Sundays?", "Thank you for the talk. Is there a bus on Sundays?", "Thank you for the talk. Does the bus run on Sunday?"], "Short and polite.")],
  [("short-e", 2, "What should you do if you didn't hear a question? [2]", "Ask politely: Sorry, could you say that again?\nDon't guess and answer the wrong question."),
   ("short-a", 2, "What's a good shape for answering a question? [2]", "Check the question, then give a short answer first.\nAdd a reason or example, then check back."),
   ("short-d", 3, "Why is I don't know better than inventing an answer? What should you add? [3]", "An invented answer can be wrong and lose people's trust.\nSaying it calmly sounds honest and professional.\nAdd that you'll find out and let them know.")],
  [(1, "ord-e2", O, ["Does that answer your question?"], "Checking back."),
   (4, "ord-d1", O, ["That's a good question. Let me think."], "Buying time.")])

WRONG = with_orders("when-wrong",
  [("notice", "What does the audience remember most when something goes wrong?", ("how calmly you recovered", "Yes."), [("the exact mistake", "They forget it quickly."), ("your slides", "No."), ("the time", "No.")]),
   ("lost", "You've lost your place. What do you say?", ("Let me just check my notes.", "Yes."), [("I forgot everything.", "Gives up."), ("Sorry, sorry, sorry.", "Too many sorries."), ("Nothing, and leave.", "No.")]),
   ("word", "You've forgotten a word (*thermos*). What do you do?", ("Describe it: the bottle that keeps tea hot.", "Yes."), [("Stop the talk.", "No."), ("Say it in another language without explaining.", "Describe it."), ("Make up a word.", "Describe it.")]),
   ("time", "You're running out of time. Best line?", ("I'll skip ahead to the main point.", "Yes."), [("Speak twice as fast.", "Slow down."), ("Ignore the time limit.", "Respect it."), ("Stop without finishing.", "Give the main point.")]),
   ("blank", "Your mind goes blank. What helps bring back the next point?", ("repeating your last point in a sentence", "Yes."), [("apologising many times", "No."), ("laughing", "No."), ("starting again from the beginning", "Not needed.")]),
   ("sorry", "How many times should you say sorry for a slip?", ("once, then carry on", "Yes."), [("every sentence", "No."), ("never, even for a wrong number", "One short sorry is fine."), ("five times", "No.")])],
  [("tap-e1", "Tap the correction.", "The fee is ₹500. [Sorry, I mean ₹50.]", "A correction."),
   ("tap-e2", "Tap the recovery phrase.", "And the third point is… [let me just check my notes].", "Recovering."),
   ("tap-a1", "Tap the phrase for a technical problem.", "[While that loads, let me tell you a quick story.]", "Keep going."),
   ("tap-a2", "Tap the phrase for running out of time.", "[In the interest of time], I'll go straight to the results.", "Short of time."),
   ("tap-d1", "Tap the part that makes things worse.", "Sorry, I mean Tuesday. [Sorry, sorry, I'm very bad at this.] The meeting is on Tuesday.", "One sorry is enough."),
   ("tap-d2", "Tap the phrase that helps find your way back.", "Hmm… [So, as I was saying, leaks waste water.] And that brings me to…", "Repeating the last point.")],
  [("sort-e", "Which problem?", ["lost place", "wrong number"], [("Let me just check my notes.", 0), ("Sorry, I mean fifty.", 1), ("So, as I was saying…", 0)], "Rescue phrases."),
   ("sort-a", "Which problem?", ["forgot a word", "projector failed", "no time"], [("It's the thing you use to…", 0), ("I'll describe the chart instead.", 1), ("I'll skip ahead.", 2)], "Rescue phrases."),
   ("sort-d", "Helps or makes it worse?", ["helps", "makes it worse"], [("a three-second pause", 0), ("racing to catch up", 1), ("looking at your cue card", 0), ("saying I forgot everything", 1)], "Calm recovery.")],
  [("fix-e1", "Type the missing word: *Let me put that another ___.*", ["way"], "*another way*."),
   X,
   ("fix-a1", "Correct yourself and type it: you said *fifteen* but meant *fifty* (start with *Sorry, I mean*).", ["Sorry, I mean fifty, not fifteen.", "Sorry, I mean fifty.", "Sorry, I mean 50, not 15.", "Sorry, I mean 50."], "*Sorry, I mean…*"),
   ("fix-a2", "Describe the missing word and type it: you forgot *umbrella* (start with *It's the thing you use*).", ["It's the thing you use when it rains.", "It's the thing you use in the rain.", "It's the thing you use to keep dry in the rain.", "It's the thing you use to stay dry when it rains."], "Describe it."),
   X,
   ("fix-d2", "Make it calm and type it: *Sorry, sorry, the slide is gone, I can't do this.* (start with *While*)", ["While that's being fixed, let me describe the chart.", "While that loads, let me describe the chart.", "While that's fixed, I'll describe the chart.", "While that loads, I'll describe it instead.", "While that's being fixed, I'll describe it instead."], "Keep going.")],
  [("short-e", 2, "Give two rescue phrases and when to use them. [2]", "Let me just check my notes, when you lose your place.\nSorry, I mean…, when you say the wrong word or number."),
   ("short-a", 2, "What should you do if the projector fails? [2]", "Stay calm and keep talking.\nSay While that loads, and describe the slide instead."),
   ("short-d", 3, "Your mind goes blank in a talk. Give three steps. [3]", "Stop and breathe; a short pause is fine.\nLook at your cue card for the next key word.\nRepeat your last point to bring back the next one.")],
  [(1, "ord-e2", O, ["Let me just check my notes."], "Recovering."),
   (4, "ord-d1", O, ["I'll skip ahead to the main point."], "Short of time.")])

TEXT = {"when-wrong.p-fix-e1"}
for q in CLOSE + QA + WRONG:  # one-word answers: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "talk-ending", CLOSE + QA + WRONG)
