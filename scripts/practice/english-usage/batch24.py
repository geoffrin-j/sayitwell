"""Say It Well, twenty-fourth batch: the first reading and listening lessons (21.1 Notices and signs,
22.1 Announcements). Reading items use short notices of their own; listening MCQs carry a 5th item, a short
announcement read aloud by a Listen button. One-word typed answers ignore capitals and full stops.
Run: python3 scripts/practice/english-usage/batch24.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch3 import pair

NOTICES = pair("notices-signs",
  [("order", "*The lift is out of order.* means:", ("The lift isn't working.", "Yes."), [("The lift is being cleaned.", "No."), ("The lift goes up only.", "No."), ("Use the lift in order.", "No.")]),
   ("wef", "*New timings w.e.f. 1 December.* means:", ("The new timings start on 1 December.", "Yes: with effect from."), [("The new timings end on 1 December.", "Opposite."), ("The new timings were on 1 December only.", "No."), ("Write to us before 1 December.", "No.")]),
   ("further", "*The canteen will be closed until further notice.* When will it reopen?", ("We don't know yet; they'll tell us.", "Yes."), [("Tomorrow.", "No date is given."), ("In a week.", "No date is given."), ("Never.", "Not said.")]),
   ("action", "*Due to painting work, the main staircase is closed. Please use the staircase near Gate 2.* What should you do?", ("use the staircase near Gate 2", "Yes: the action."), [("paint the staircase", "No."), ("wait at Gate 2", "No."), ("use the main staircase", "It's closed.")]),
   ("prohibited", "*Smoking is strictly prohibited on the premises.* means:", ("Smoking isn't allowed anywhere here.", "Yes."), [("Smoking is allowed in some places.", "No."), ("Smoking is discouraged but allowed.", "No: strictly prohibited."), ("Only staff may smoke.", "No.")]),
   ("who", "*From: Principal, Green Valley College. All students must carry ID cards from Monday.* Who is the notice from?", ("the principal", "Yes."), [("the students", "They're who it's for."), ("the security guard", "Not mentioned."), ("Monday", "That's when.")])],
  [("tap-e1", "Tap the words that tell you what to do.", "The ATM is out of cash. [Please use the ATM] at the main road.", "The action."),
   ("tap-e2", "Tap the date the change starts.", "Office hours will change w.e.f. [1 March].", "*w.e.f.* = starting from."),
   ("tap-a1", "Tap the time the office opens.", "The office is open from [10 am] to 5 pm, Monday to Saturday.", "*from 10 am*."),
   ("tap-a2", "Tap the word that means not working.", "The water cooler on the first floor is [out of order].", "Not working."),
   ("tap-d1", "Tap what residents must bring.", "For the new parking stickers, please bring your [vehicle papers] to the office by Friday.", "The action: bring vehicle papers."),
   ("tap-d2", "Tap the place to go instead.", "Gate 1 is closed for repairs. Visitors should use [Gate 3] until further notice.", "The alternative.")],
  [("sort-e", "What does it mean?", ["not allowed", "not working"], [("strictly prohibited", 0), ("out of order", 1), ("no entry", 0)], "Notice words."),
   ("sort-a", "Which of the four questions does it answer?", ["who", "when", "what to do"], [("From: The Manager", 0), ("w.e.f. 1 June", 1), ("Please use the side gate.", 2), ("Saturday, 9 am to 6 pm", 1)], "Who, what, when, what to do."),
   ("sort-d", "What does it mean?", ["for now, no end date", "starting from", "please"], [("until further notice", 0), ("with effect from", 1), ("kindly", 2)], "Notice words.")],
  [("fix-e1", "*The bank will be closed on 15 August.* Type the date.", ["15 August", "15th August", "August 15"], "The date."),
   ("fix-e2", "*Library hours: 9 am to 8 pm.* What time does it close? Type the time.", ["8 pm", "8pm", "8 p.m.", "8"], "*to 8 pm*."),
   ("fix-a1", "*Contact the warden on extension 214.* Type the extension number.", ["214"], "*214*."),
   ("fix-a2", "Type the plain English for *out of order*.", ["not working", "broken"], "Not working."),
   ("fix-d1", "*Fees must be paid by 10 July. A late fee of ₹200 applies after that.* What is the late fee? Type the amount.", ["₹200", "200", "Rs 200", "200 rupees"], "*₹200*."),
   ("fix-d2", "Type the plain English for *with effect from*.", ["starting from", "from", "starting on", "beginning from"], "Starting from.")],
  [("short-e", 2, "What four things should you look for in a notice? [2]", "Who it's from, and what is happening.\nWhen it happens, and what you must do."),
   ("short-a", 2, "What do *until further notice* and *strictly prohibited* mean? [2]", "Until further notice means for now, with no end date yet.\nStrictly prohibited means not allowed at all."),
   ("short-d", 3, "Write a short notice: the gym is closed on Sunday for cleaning, so members should use the pool instead. [3]", "Who: From the Club Manager.\nWhat and when: The gym will be closed on Sunday for cleaning.\nAction: Members are requested to use the pool instead.")])

A = "Listen to the announcement."
ANNOUNCE = pair("announcements",
  [("plat", f"{A} Which platform?", ("platform 3", "Yes."), [("platform 13", "Listen again: three."), ("platform 8", "No."), ("platform 30", "No.")], "The train to Chennai will leave from platform three."),
   ("gate", f"{A} Which gate?", ("gate 12", "Yes."), [("gate 2", "Twelve."), ("gate 20", "Twelve, not twenty."), ("gate 21", "No.")], "Flight six E four five six to Mumbai is now boarding at gate twelve."),
   ("late", f"{A} How late is the train?", ("45 minutes", "Yes."), [("15 minutes", "Forty-five."), ("4 minutes", "No."), ("on time", "It's late.")], "The Malabar Express is running late by forty-five minutes."),
   ("cancel", f"{A} What has happened to the train?", ("It's cancelled.", "Yes."), [("It's late.", "Listen again."), ("It's changed platform.", "No."), ("It's arrived.", "No.")], "We regret to inform passengers that the eight fifteen train to Ernakulam has been cancelled."),
   ("time", f"{A} What is the new time?", ("9:30 pm", "Yes: rescheduled to nine thirty."), [("9:13 pm", "Thirty."), ("7:30 pm", "Nine."), ("3:30 pm", "Nine.")], "The flight to Delhi has been rescheduled to nine thirty pm."),
   ("final", f"{A} What does it mean for you if you're on this flight?", ("Go to the gate now: it's the last chance.", "Yes: final call."), [("The flight is cancelled.", "No."), ("Wait for another announcement.", "No: go now."), ("The flight has left.", "Not yet.")], "This is the final call for flight A I five zero two to Dubai. Please proceed to gate seven immediately.")],
  [("tap-e1", "Tap the platform number.", "The train will depart from platform [six].", "Six."),
   ("tap-e2", "Tap how late the train is.", "The train is running late by [twenty minutes].", "Twenty minutes."),
   ("tap-a1", "Tap the new platform.", "This train will now leave from [platform one], not platform three.", "The change."),
   ("tap-a2", "Tap the words that mean sorry.", "The flight is delayed. [We regret the inconvenience].", "A polite sorry."),
   ("tap-d1", "Tap the new departure time.", "Flight 6E 203 has been rescheduled to [10:45 pm].", "The new time."),
   ("tap-d2", "Tap what passengers must do.", "Passengers are requested to [keep their tickets ready] for checking.", "The action.")],
  [("sort-e", "Delay or cancellation?", ["delay", "cancellation"], [("running late by 10 minutes", 0), ("has been cancelled", 1), ("expected 30 minutes late", 0)], "Late or not running at all."),
   ("sort-a", "Which of the four things?", ["which train", "where", "when"], [("the Coastal Express", 0), ("platform four", 1), ("six forty pm", 2), ("gate nine", 1)], "Which, where, when."),
   ("sort-d", "What does the phrase tell you?", ["a new time", "last chance", "please"], [("has been rescheduled to", 0), ("final call", 1), ("passengers are requested to", 2)], "Announcement phrases.")],
  [("fix-e1", "Type the plain English for *final call*.", ["last chance", "last chance to board", "last call"], "Last chance to board."),
   ("fix-e2", "*The train is running late by fifteen minutes.* How late? Type the number of minutes.", ["15", "fifteen", "15 minutes", "fifteen minutes"], "15."),
   ("fix-a1", "*Flight 6E 482 is now boarding at gate twelve.* Type the gate number.", ["12", "twelve"], "12."),
   ("fix-a2", "Type the plain English for *rescheduled*.", ["given a new time", "moved to a new time", "changed time", "new time"], "A new time."),
   ("fix-d1", "*The 7:20 to Kochi will now leave from platform five, not platform two.* Type the new platform number.", ["5", "five"], "5."),
   ("fix-d2", "*The Coastal Express to Kollam is running late by thirty minutes and is now expected at six forty.* Type where the train is going.", ["Kollam"], "Kollam.")],
  [("short-e", 2, "What four things should you listen for in an announcement? [2]", "Which train or flight, and where (platform or gate).\nWhen (the time or how late), and any change."),
   ("short-a", 2, "What do *running late by* and *rescheduled to* mean? [2]", "Running late by means it will be that much late.\nRescheduled to means it has a new time."),
   ("short-d", 3, "Why do numbers make announcements hard, and how can you prepare? [3]", "Train numbers, times and platforms all come quickly, close together.\nDecide which number you're waiting for before it starts.\nThen listen only for that, and listen to the repeat.")])

for q in NOTICES + ANNOUNCE:  # short typed answers: capitals and full stops don't matter
    if q["kind"] == "typed":
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    pass  # practical-texts is built by batch25 (with bills, forms, timetables)
    pass  # everyday-listening is built by batch26 (with phone messages, conversations)
