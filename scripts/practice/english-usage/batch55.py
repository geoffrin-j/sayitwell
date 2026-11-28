"""Say It Well, fifty-fifth batch: Unit 44 Work pack: office and IT (the IT helpdesk, explaining tech, bug
reports, invites and reminders, stand-ups and estimates). 24 questions per lesson; two of the six "fix" questions are
put-the-words-in-order.
Run: python3 scripts/practice/english-usage/batch55.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

HELP = with_orders("it-helpdesk",
  [("parts", "A good IT problem report includes:", ("what, since when, what you tried, and the impact", "Yes."), [("only *not working*", "Too vague."), ("your password", "Never."), ("a complaint about IT", "Facts.")]),
   ("exact", "Best way to describe an error?", ("Give the exact error message, or a screenshot.", "Yes."), [("Say *some error*.", "Vague."), ("Describe the colour of the screen.", "Not enough."), ("Say nothing.", "Tell them.")]),
   ("impact", "Why say the impact?", ("It shows how urgent the problem is.", "Yes."), [("To complain.", "No."), ("It's a rule.", "Not the reason."), ("To fill space.", "No.")]),
   ("ask", "A good helpdesk question:", ("Has anything changed, like an update or a new password?", "Yes."), [("Why did you break it?", "Blaming."), ("Are you sure?", "Not helpful."), ("Can you buy a new laptop?", "No.")]),
   ("ticket", "A *ticket* at a helpdesk is:", ("a numbered record of a support request", "Yes."), [("a train ticket", "No."), ("a fine", "No."), ("a password", "No.")]),
   ("password", "A caller says they're from IT and asks for your password. You:", ("refuse and call the helpdesk yourself", "Yes."), [("tell them", "Never."), ("give half", "Never."), ("email it", "Never.")])],
  [("tap-e1", "Tap the vague part.", "Hi, [my system is not working].", "Which system? What happens?"),
   ("tap-e2", "Tap the exact error.", "When I save, I get an error that says [\"Access denied\"].", "Exact."),
   ("tap-a1", "Tap what you've tried.", "Since this morning, Outlook won't open. [I've restarted twice.]", "What you tried."),
   ("tap-a2", "Tap the impact.", "The printer is offline, [so I can't print today's delivery notes].", "Impact."),
   ("tap-d1", "Tap the phrase to change.", "[PFB the screenshot] of the error.", "*I've attached a screenshot.*"),
   ("tap-d2", "Tap the helpdesk question about others.", "[Is anyone else affected?] And when did it start?", "Others.")],
  [("sort-e", "Clear or not clear?", ["clear", "not clear"], [("I get an error that says \"Access denied\".", 0), ("System is not working.", 1), ("I've attached a screenshot.", 0)], "Exact."),
   ("sort-a", "Which part of the report?", ["what", "tried", "impact"], [("I can't open the shared drive.", 0), ("I've restarted twice.", 1), ("I can't send invoices today.", 2)], "Parts."),
   ("sort-d", "Safe or not safe?", ["safe", "not safe"], [("reporting a strange email to IT", 0), ("sharing your password with a caller", 1), ("calling the helpdesk yourself", 0), ("clicking an urgent link to *verify*", 1)], "Security.")],
  [("fix-e1", "Type the missing word: *I've raised a ___ with IT.* (a numbered request)", ["ticket"], "*ticket*."),
   X,
   ("fix-a1", "Make it natural and type it: *I am facing issue with the printer.* (start *I have a problem*)", ["I have a problem with the printer.", "I have a problem with the printer today."], "Natural."),
   ("fix-a2", "Make it natural and type it: *PFB the screenshot.* (start *I've attached*)", ["I've attached a screenshot.", "I've attached a screenshot of the error.", "I've attached the screenshot."], "Natural."),
   X,
   ("fix-d2", "Refuse safely and type it: (someone asks for your password; start *I don't share*)", ["I don't share my password. I'll call the helpdesk myself.", "I don't share my password.", "I don't share my password with anyone."], "Safe.")],
  [("short-e", 2, "What should you include when you report an IT problem? [2]", "What's wrong, since when, and the exact error.\nWhat you've tried, and the impact on your work."),
   ("short-a", 2, "Why give the exact error message? [2]", "It tells IT exactly what went wrong.\nThey can find the cause faster than from *not working*."),
   ("short-d", 3, "What questions should a helpdesk agent ask? [3]", "When did it start, and does it happen every time?\nHas anything changed, like an update or a password?\nIs anyone else affected by the same problem?")],
  [(1, "ord-e2", O, ["I've attached a screenshot."], "Natural."),
   (4, "ord-d1", O, ["Has anything changed recently?"], "Question.")])

TECH = with_orders("explaining-tech",
  [("start", "When explaining tech, start with:", ("what it means for them", "Yes."), [("how it works inside", "Later, if at all."), ("the technical name", "Jargon."), ("the history of computers", "No.")]),
   ("jargon", "*Jargon* is:", ("special words only experts understand", "Yes."), [("a type of software", "No."), ("a mistake", "No."), ("slang", "Not quite.")]),
   ("compare", "Best comparison for two-factor authentication?", ("It's a bit like a bank's OTP.", "Yes."), [("It's like TOTP-based MFA.", "Jargon."), ("It's like nothing else.", "No help."), ("It's like a password.", "Not quite.")]),
   ("check", "Best way to check they can do it?", ("Can you try it now while I'm here?", "Yes."), [("Did you understand?", "They'll say yes."), ("Okay?", "Checks nothing."), ("It's easy, no?", "Unkind.")]),
   ("simple", "Why avoid *It's very simple*?", ("If they find it hard, it makes them feel slow.", "Yes."), [("It's too long.", "No."), ("It's American.", "No."), ("It's rude to experts.", "Not the reason.")]),
   ("cloud", "Plain English for *the cloud*:", ("files kept online, on the company's servers", "Yes."), [("the weather", "No."), ("a virus", "No."), ("a printer", "No.")])],
  [("tap-e1", "Tap the jargon.", "To fix it, [clear the cache] and log in again.", "*Delete the saved copies of web pages.*"),
   ("tap-e2", "Tap the comparison.", "A VPN is [like a private tunnel] from your laptop to the office.", "Comparison."),
   ("tap-a1", "Tap the line that makes people feel slow.", "[It's very simple, anyone can do it.] Click here.", "*It takes about five minutes.*"),
   ("tap-a2", "Tap what it means for them.", "[From Monday, you'll also type a code from your phone.]", "For them."),
   ("tap-d1", "Tap the impatient phrase.", "[As I told you already], click Settings.", "*No problem, let's go through it again.*"),
   ("tap-d2", "Tap the check.", "First, install the app. [Can you try it now while I'm here?]", "Check.")],
  [("sort-e", "Clear or not clear?", ["clear", "not clear"], [("It's a bit like a bank's OTP.", 0), ("We're implementing MFA on the tenant.", 1), ("It takes about five minutes.", 0)], "Plain."),
   ("sort-a", "Jargon or plain?", ["jargon", "plain"], [("update the firmware", 0), ("update the printer's own software", 1), ("clear the cache", 0)], "Words."),
   ("sort-d", "Good or not?", ["good", "not good"], [("letting them try while you watch", 0), ("speaking faster when they look lost", 1), ("explaining a term the first time", 0), ("Did you understand?", 1)], "Habits.")],
  [("fix-e1", "Type the word: special words only experts understand.", ["jargon"], "*jargon*."),
   X,
   ("fix-a1", "Make it a real check and type it: *Did you understand?* (start *Can you try*)", ["Can you try it now while I'm here?", "Can you try it now?", "Can you try it while I'm here?"], "They show you."),
   ("fix-a2", "Make it patient and type it: *As I told you already.* (start *No problem*)", ["No problem, let's go through it again.", "No problem. Let's go through it again."], "Patient."),
   X,
   ("fix-d2", "Add a comparison and type it: (a VPN; start *A VPN is like*)", ["A VPN is like a private tunnel from your laptop to the office.", "A VPN is like a private tunnel to the office.", "A VPN is like a private tunnel."], "Comparison.")],
  [("short-e", 2, "How should you start explaining a tech change? [2]", "Say what it means for the person and what changes.\nLeave out how it works inside, unless they ask."),
   ("short-a", 2, "What should you do with jargon? [2]", "Swap it for plain words when you can.\nOr explain each term the first time you use it."),
   ("short-d", 3, "Give three tips for explaining tech clearly. [3]", "Start with what it means for them, without jargon.\nUse a comparison they already know.\nGive short steps and let them try while you watch.")],
  [(1, "ord-e2", O, ["Can you try it now?"], "Check."),
   (4, "ord-d1", O, ["It's a bit like a bank's OTP."], "Comparison.")])

BUG = with_orders("bug-reports",
  [("title", "Best bug title?", ("PDF download fails for invoices over ₹1,00,000", "Yes."), [("Urgent!!! Not working", "Says nothing."), ("Problem in app", "Which?"), ("Please check fast", "Not a title.")]),
   ("steps", "*Steps to reproduce* are:", ("what to do, in order, to make the bug happen again", "Yes."), [("how to fix it", "No."), ("who caused it", "No."), ("the history of the app", "No.")]),
   ("expected", "The *expected result* is:", ("what should happen", "Yes."), [("what actually happens", "That's actual."), ("the error message", "That's actual."), ("the deadline", "No.")]),
   ("one", "Two different bugs need:", ("two separate reports", "Yes."), [("one long report", "Harder to fix."), ("a phone call only", "Write it down."), ("nothing", "Report them.")]),
   ("details", "Which detail helps most?", ("the version and the browser you used", "Yes."), [("your mood", "No."), ("the weather", "No."), ("who you think coded it", "No.")]),
   ("tone", "The best tone for a bug report:", ("calm and factual", "Yes."), [("angry, to show it's urgent", "No."), ("blaming the developer", "No."), ("very long and emotional", "No.")])],
  [("tap-e1", "Tap the vague report.", "Hi team, [not working, please check].", "Steps, expected, actual."),
   ("tap-e2", "Tap the actual result.", "Expected: the PDF downloads. [Actual: an error says \"File not found\".]", "Actual."),
   ("tap-a1", "Tap the blaming line.", "The page goes blank. [Who coded this?]", "Facts, calmly."),
   ("tap-a2", "Tap the useful clue.", "It happens every time, and [it started after Monday's update].", "Clue."),
   ("tap-d1", "Tap the impact.", "The export fails, [so we can't send month-end reports to three clients].", "Impact."),
   ("tap-d2", "Tap the step.", "[2. Create an invoice for ₹1,20,000.] Then click Download.", "A step.")],
  [("sort-e", "Useful or not?", ["useful", "not useful"], [("steps to reproduce", 0), ("Urgent!!!", 1), ("a screenshot", 0)], "Facts."),
   ("sort-a", "Which part?", ["step", "expected", "actual"], [("Click Download PDF.", 0), ("The PDF downloads.", 1), ("An error says \"File not found\".", 2)], "Parts."),
   ("sort-d", "Good or not?", ["good", "not good"], [("one bug per report", 0), ("three bugs in one report", 1), ("saying since when", 0), ("It's not working at my end. (alone)", 1)], "Habits.")],
  [("fix-e1", "Type the word: a mistake in software.", ["bug"], "*bug*."),
   X,
   ("fix-a1", "Make it a fact and type it: *Who coded this? Very bad.* (start *It started after*)", ["It started after Monday's update.", "It started after the update on Monday."], "A clue, not blame."),
   ("fix-a2", "Write the expected result and type it: (the PDF should download; start *Expected result*)", ["Expected result: the PDF downloads.", "Expected result: the PDF should download."], "Expected."),
   X,
   ("fix-d2", "Give the impact and type it: (three clients' invoices due Friday; start *It's blocking*)", ["It's blocking invoices for three clients that are due on Friday.", "It's blocking invoices for three clients due on Friday.", "It's blocking three clients' invoices, due on Friday."], "Impact.")],
  [("short-e", 2, "What should a bug report include? [2]", "A specific title and numbered steps to reproduce.\nThe expected result and the actual result."),
   ("short-a", 2, "Why write one bug per report? [2]", "Each bug can be tracked and fixed on its own.\nTwo problems in one report often means one gets missed."),
   ("short-d", 3, "How should a bug report sound, and why? [3]", "Calm and factual, with no blame or capitals.\nThe developer is on your side and needs facts.\nThe impact shows the urgency better than Urgent!!!")],
  [(1, "ord-e2", O, ["Expected result: the PDF downloads."], "Expected."),
   (4, "ord-d1", O, ["It started after Monday's update."], "Clue.")])

ADMIN = with_orders("office-admin",
  [("invite", "A good meeting invite says:", ("why, when, how long, and where or which link", "Yes."), [("only *meeting tomorrow*", "Vague."), ("nothing: just send it", "Explain."), ("only the time", "Not enough.")]),
   ("time", "Best way to find a time?", ("Does Thursday at 3 work? If not, could you suggest two other times?", "Yes."), [("Come Thursday.", "Ask."), ("Be free on Thursday.", "Rude."), ("Any time is fine, tell.", "Vague.")]),
   ("chase", "To *chase* someone at work means:", ("to remind them again about something they haven't done", "Yes."), [("to run after them", "No."), ("to complain about them", "No."), ("to fire them", "No.")]),
   ("remind", "Best polite reminder?", ("Could you approve it by Wednesday, so we can pay on time?", "Yes."), [("Kindly revert at the earliest.", "No date or reason."), ("Reminder 2!!!", "Shouting."), ("Why no reply?", "Blaming.")]),
   ("ooo", "An out-of-office reply should include:", ("the dates you're away and who to contact", "Yes."), [("why you're away, in detail", "Not needed."), ("*I will be out of station*", "Not natural."), ("nothing", "Dates and a contact.")]),
   ("station", "Natural English for *I will be out of station*:", ("I'll be away.", "Yes."), [("I'll be at the station.", "No."), ("I'll be outside.", "No."), ("I'll be stationary.", "No.")])],
  [("tap-e1", "Tap the vague invite.", "Hi all, [meeting tomorrow, join].", "Why, when, how long, where?"),
   ("tap-e2", "Tap the reason in the reminder.", "Could you approve it by Wednesday, [so we can pay the supplier on time]?", "Reason."),
   ("tap-a1", "Tap the phrase to change.", "Dear Ms Shah, [kindly revert at the earliest].", "*Could you reply by Wednesday?*"),
   ("tap-a2", "Tap the contact in the out-of-office.", "I'm on leave until 14 June. [For anything urgent, please contact Arun Das.]", "Contact."),
   ("tap-d1", "Tap the shouting.", "[REMINDER 2!!!] Please approve.", "*I'm following up on my email of 3 June.*"),
   ("tap-d2", "Tap the calendar action.", "[I've blocked my calendar on Friday morning] for the audit.", "Calendar.")],
  [("sort-e", "Clear or not clear?", ["clear", "not clear"], [("Could you reply by Wednesday?", 0), ("Kindly revert at the earliest.", 1), ("I'm on leave from 10 to 14 June.", 0)], "Clear."),
   ("sort-a", "Invite, reminder or out-of-office?", ["invite", "reminder", "out-of-office"], [("Could we meet for 30 minutes on Thursday?", 0), ("Just a gentle reminder about the invoice.", 1), ("I'm on leave until 14 June.", 2)], "Types."),
   ("sort-d", "Good or not?", ["good", "not good"], [("following up on a specific email", 0), ("a reminder every day", 1), ("giving the time zone", 0), ("an invite with no purpose", 1)], "Habits.")],
  [("fix-e1", "Type the missing word: remind someone again. *I'll ___ the approval tomorrow.*", ["chase"], "*chase*."),
   X,
   ("fix-a1", "Make it natural and type it: *I will be out of station next week.* (start *I'll be away*)", ["I'll be away next week."], "Natural."),
   ("fix-a2", "Add a date and type it: *Kindly revert at the earliest.* (start *Could you reply by*)", ["Could you reply by Wednesday?", "Could you reply by Wednesday, please?", "Could you reply by Friday?"], "A date."),
   X,
   ("fix-d2", "Follow up politely and type it: *Reminder 2!!!* (start *I'm following up on*)", ["I'm following up on my email of 3 June.", "I'm following up on my earlier email.", "I'm following up on my email below."], "Polite.")],
  [("short-e", 2, "What should a meeting invite say? [2]", "Why you're meeting, the day and the time.\nHow long it will take, and where or which link."),
   ("short-a", 2, "How do you chase an approval politely? [2]", "Refer to your earlier email and what it was about.\nAsk with a date and give the reason it matters."),
   ("short-d", 3, "What goes in an out-of-office reply? [3]", "A thank-you and the dates you're away.\nWho to contact for anything urgent.\nWhen you'll be back and able to reply.")],
  [(1, "ord-e2", O, ["Could you reply by Wednesday?"], "A date."),
   (4, "ord-d1", O, ["I'm on leave until 14 June."], "Dates.")])

STAND = with_orders("standups-estimates",
  [("standup", "A *stand-up* is:", ("a short daily team meeting", "Yes."), [("a comedy show", "Not here."), ("a long weekly review", "No."), ("a desk", "No.")]),
   ("three", "The three lines of a stand-up:", ("yesterday, today, blocked", "Yes."), [("hello, story, goodbye", "No."), ("problems only", "Not enough."), ("plans for next year", "No.")]),
   ("estimate", "A good estimate has:", ("a range or *about*, plus the assumption", "Yes."), [("*today itself*", "Can you keep it?"), ("*will try*", "Not an estimate."), ("an exact minute", "Unrealistic.")]),
   ("unsure", "You don't know how long yet. You say:", ("I'll look into it and give you an estimate by 3 pm.", "Yes."), [("Today itself.", "A guess."), ("No idea.", "Say when you'll know."), ("Will try.", "Vague.")]),
   ("late", "Work will be late. When do you say?", ("as early as possible, with a reason and options", "Yes."), [("at the deadline", "Too late."), ("never", "No."), ("only if asked", "Say it.")]),
   ("extra", "A manager adds work that will delay your task. You say:", ("I can, but it would delay the payment page. Which is the priority?", "Yes."), [("Okay. (and miss both)", "Say the cost."), ("No.", "Too blunt."), ("Not my job.", "Rude.")])],
  [("tap-e1", "Tap the blocker.", "Today I'll start testing. [I'm blocked on the server details.]", "Blocker."),
   ("tap-e2", "Tap the assumption.", "About two days, [assuming the design is final].", "Assumption."),
   ("tap-a1", "Tap the promise that may not be true.", "Don't worry, [it'll be done today itself].", "*I'll aim for today, but…*"),
   ("tap-a2", "Tap the options.", "One more day is needed. [I can deliver the basic version today, or the full one tomorrow.]", "Options."),
   ("tap-d1", "Tap the misleading line.", "[It's done, only testing is pending.]", "*The code is written; testing will take a day.*"),
   ("tap-d2", "Tap the priority question.", "It would delay the payment page by two days. [Which is the priority?]", "Priority.")],
  [("sort-e", "Honest or not?", ["honest", "not honest"], [("About two days, assuming the design is final.", 0), ("Today itself. (not sure)", 1), ("I'm blocked on the server.", 0)], "Honest."),
   ("sort-a", "Yesterday, today or blocked?", ["yesterday", "today", "blocked"], [("I finished the login page.", 0), ("I'll start the reset.", 1), ("I'm waiting for the server details.", 2)], "Stand-up."),
   ("sort-d", "Good or not?", ["good", "not good"], [("warning early about a delay", 0), ("a five-minute stand-up story", 1), ("asking which is the priority", 0), ("No issues. (when blocked)", 1)], "Habits.")],
  [("fix-e1", "Type the word: a careful guess of how long something will take.", ["estimate"], "*estimate*."),
   X,
   ("fix-a1", "Make it honest and type it: *Will try.* (start *I don't think I can by Friday, but*)", ["I don't think I can by Friday, but I could by Monday.", "I don't think I can by Friday, but I could do it by Monday."], "Honest."),
   ("fix-a2", "Add an assumption and type it: *Two days.* (start *About two days, assuming*)", ["About two days, assuming the design is final.", "About two days, assuming nothing changes.", "About two days, assuming I get the server details today."], "Assumption."),
   X,
   ("fix-d2", "Ask about priorities and type it: (start *I can do that, but*)", ["I can do that, but it would delay the payment page. Which is the priority?", "I can do that, but it would delay the payment page by two days. Which is the priority?", "I can do that, but it would delay my other work. Which is the priority?"], "Priority.")],
  [("short-e", 2, "What do you say at a stand-up? [2]", "What you did yesterday and what you'll do today.\nAnything you're blocked on, briefly."),
   ("short-a", 2, "What makes a good estimate? [2]", "A range or about, not an exact promise.\nThe assumption it depends on, said clearly."),
   ("short-d", 3, "What should you do when your work will be late? [3]", "Say so as early as possible, before the deadline.\nGive the reason and a realistic new date.\nOffer options, like a basic version first.")],
  [(1, "ord-e2", O, ["Today I'll start the password reset."], "Today."),
   (4, "ord-d1", O, ["Which is the priority?"], "Priority.")])

TEXT = {"it-helpdesk.p-fix-e1", "explaining-tech.p-fix-e1", "bug-reports.p-fix-e1", "office-admin.p-fix-e1",
        "standups-estimates.p-fix-e1"}
ALL = HELP + TECH + BUG + ADMIN + STAND
for q in ALL:  # short answers without full stops: capitals and punctuation don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "formal-office", HELP + TECH + BUG)
    build(C, "formal-office-2", ADMIN + STAND)
