"""Say It Well, twenty-seventh batch (Unit 23, Writing for real life): 23.1 Building blocks (a clear
paragraph, linking paragraphs, proofreading). 24 questions per lesson; two of the six "fix" questions are
put-the-words-in-order. Run: python3 scripts/practice/english-usage/batch27.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch17 import with_orders, O

X = ("x", "x", "x", "x")

PARA = with_orders("paragraphs",
  [("one", "A paragraph should be about:", ("one main idea", "Yes."), [("as many ideas as possible", "One idea per paragraph."), ("exactly five sentences", "No fixed number."), ("anything you think of", "One idea.")]),
   ("first", "Where does the topic sentence usually go?", ("first", "Yes: readers know the point at once."), [("last", "That's the closing line."), ("in the middle", "Usually first."), ("anywhere", "Usually first.")]),
   ("topic", "Which is the best topic sentence for a paragraph about your college canteen?", ("Our college canteen is the best place to relax between classes.", "Yes: it states the main idea."), [("It has tea.", "A detail."), ("I went there yesterday.", "A detail, not the main idea."), ("Canteens exist in many places.", "Too general.")]),
   ("specific", "Which support is the most specific?", ("A plate of meals costs only ₹40, and the queue moves fast.", "Yes: numbers and a detail."), [("The food is good.", "Vague."), ("It is very nice.", "Vague."), ("Everything there is fine.", "Vague.")]),
   ("closing", "Which closing line fits a paragraph about the canteen?", ("For most of us, it's the heart of college life.", "Yes: it returns to the idea."), [("Also, the library is quiet.", "A new topic."), ("The bus leaves at five.", "A new topic."), ("Tea costs ₹10.", "Support, not a close.")]),
   ("newidea", "Halfway through a paragraph about your job, you want to write about your hobby. What should you do?", ("Start a new paragraph.", "Yes."), [("Add it to the same paragraph.", "One idea per paragraph."), ("Put it in the topic sentence.", "No."), ("Leave out the closing line.", "No.")])],
  [("tap-e1", "Tap the topic sentence.", "[Walking is the easiest exercise there is.] You need no equipment. You can do it anywhere.", "The main idea, first."),
   ("tap-e2", "Tap the closing line.", "Our street has a small library. It opens at seven. [For a quiet street, it's a real treasure.]", "It rounds off the idea."),
   ("tap-a1", "Tap the vague support.", "My town is lovely. [It is very nice.] The river runs past the temple, and the market opens at six.", "Vague: say what is nice."),
   ("tap-a2", "Tap the specific detail.", "The new bus service helps students. [It runs every 15 minutes from the station.] It is useful.", "A number makes it specific."),
   ("tap-d1", "Tap the sentence that doesn't belong.", "Morning walks wake me up. I walk 3 km by the lake. [My cousin works in Dubai.] I come home ready for the day.", "A new idea."),
   ("tap-d2", "Tap the closing line that starts a new topic.", "Tea is part of every day in our office. We stop at 11 and at 4. [Coffee prices have gone up too.]", "It should round off the tea idea.")],
  [("sort-e", "Which part of a paragraph?", ["topic sentence", "support", "closing line"], [("Cycling to work has changed my life.", 0), ("I ride 8 km each way.", 1), ("I won't go back to the bus.", 2)], "Idea, support, close."),
   ("sort-a", "Vague or specific?", ["vague", "specific"], [("The hall was nice.", 0), ("The hall seats 300 people.", 1), ("Things were good.", 0), ("The tickets sold out in two hours.", 1)], "Numbers, names, details."),
   ("sort-d", "Belongs, or a new idea?", ["belongs", "new idea"], [("Topic: my village is peaceful. — There is no traffic noise at night.", 0), ("Topic: my village is peaceful. — My brother is studying engineering.", 1), ("Topic: my village is peaceful. — People sit by the pond in the evening.", 0)], "One paragraph, one idea.")],
  [("fix-e1", "Type the word: a paragraph has one main ___.", ["idea"], "One main idea."),
   X,
   ("fix-a1", "Make this support specific and type it: *The bus is slow.* (use: takes 90 minutes)", ["The bus takes 90 minutes.", "The bus takes ninety minutes.", "The bus is slow: it takes 90 minutes.", "The bus is slow; it takes 90 minutes.", "The bus is slow and takes 90 minutes."], "A number makes it specific."),
   ("fix-a2", "Type the two words that often start a closing line (F… m…): ___, the metro is the best way to travel.", ["For me", "for me"], "*For me, …*"),
   X,
   ("fix-d2", "Write a topic sentence for a paragraph about why you enjoy cooking. Type it (start with *I enjoy cooking because*).", ["I enjoy cooking because it relaxes me.", "I enjoy cooking because it helps me relax.", "I enjoy cooking because I can try new dishes.", "I enjoy cooking because it makes my family happy.", "I enjoy cooking because it is creative."], "The main idea, with a reason.")],
  [("short-e", 2, "What are the three parts of a clear paragraph? [2]", "A topic sentence first, which gives the main idea.\nThen support with details, and a closing line."),
   ("short-a", 2, "Why should support be specific? Give an example. [2]", "Vague words like good and nice don't convince readers.\nFor example, it takes 25 minutes is better than it is fast."),
   ("short-d", 3, "Your paragraph about your hostel also talks about your favourite film. What's wrong, and how do you fix it? [3]", "The paragraph has two ideas instead of one.\nReaders lose the main point of the paragraph.\nMove the film to a new paragraph of its own.")],
  [(1, "ord-e2", O, ["The topic sentence comes first."], "Topic sentence first."),
   (4, "ord-d1", O, ["For me, the market is the best part of town."], "A closing line returning to the idea.")])

LINK = with_orders("linking-paragraphs",
  [("however", "Which word starts a paragraph about the other side?", ("However,", "Yes."), [("Also,", "Adds a similar point."), ("To sum up,", "Ends the piece."), ("First,", "Starts a list.")]),
   ("also", "Which word adds another point of the same kind?", ("Also,", "Yes."), [("However,", "The other side."), ("Overall,", "Ends the piece."), ("On the other hand,", "The other side.")]),
   ("ending", "Which phrase starts the ending?", ("To sum up,", "Yes."), [("In addition,", "Adds a point."), ("First,", "Starts a list."), ("However,", "The other side.")]),
   ("opening", "What should the opening paragraph do?", ("say what the piece is about and the main point", "Yes."), [("give every detail", "That's the middle."), ("sum everything up", "That's the ending."), ("start with an apology", "No.")]),
   ("overdo", "A writer starts every sentence with *Also*. What's the problem?", ("It sounds mechanical: one linker at the start of a paragraph is enough.", "Yes."), [("Also is a rude word.", "No."), ("Nothing: more linkers are better.", "Too many sound mechanical."), ("Also must come at the end.", "No.")]),
   ("splice", "Which is punctuated correctly?", ("Prices are low. However, delivery is slow.", "Yes."), [("Prices are low, however delivery is slow.", "A comma splice."), ("Prices are low however, delivery is slow.", "Full stop before, comma after."), ("Prices are low however delivery is slow.", "Needs a full stop and a comma.")])],
  [("tap-e1", "Tap the linking word that adds a point.", "Trains are cheap. [Also], they are rarely late.", "*Also* adds."),
   ("tap-e2", "Tap the phrase that starts the ending.", "[To sum up], the new road has helped everyone.", "The ending."),
   ("tap-a1", "Tap the linking word that shows the other side.", "Hostels are cheap. [However], they can be noisy.", "The other side."),
   ("tap-a2", "Tap the linker that shows order.", "[First], fill in the form. Then pay the fee.", "Order."),
   ("tap-d1", "Tap the wrong linking word.", "The phone has a great camera. [Also], the battery is weak.", "The other side needs *However*."),
   ("tap-d2", "Tap the comma that should be a full stop.", "The flat is big[,] however, the rent is high.", "*… is big. However, …*")],
  [("sort-e", "What does the linker do?", ["adds", "the other side"], [("Also,", 0), ("However,", 1), ("In addition,", 0)], "Adding or contrasting."),
   ("sort-a", "Which job?", ["adds", "the other side", "order", "ends"], [("Another reason is…", 0), ("On the other hand,", 1), ("Finally,", 2), ("Overall,", 3)], "Linking words show how paragraphs connect."),
   ("sort-d", "Which paragraph?", ["opening", "middle", "ending"], [("Many students now study online. It has clear benefits and some drawbacks.", 0), ("On the plus side, recorded classes can be watched again.", 1), ("To sum up, online classes work best alongside real ones.", 2)], "Opening, middle, ending.")],
  [("fix-e1", "Type the linking word: ___, the hotel was far from the beach. (the other side)", ["However", "however"], "*However*."),
   X,
   ("fix-a1", "Correct the punctuation and type it: *The food was good, however the service was slow.*", ["The food was good. However, the service was slow.", "The food was good; however, the service was slow."], "Full stop (or semicolon) before, comma after."),
   ("fix-a2", "Type the two-word linker that adds a point: In ___, the park has free Wi-Fi.", ["addition"], "*In addition*."),
   X,
   ("fix-d2", "Join these with a linker that shows the other side, and type the result: *The job pays well. The hours are long.*", ["The job pays well. However, the hours are long.", "The job pays well; however, the hours are long.", "The job pays well, but the hours are long.", "The job pays well. On the other hand, the hours are long.", "The job pays well, although the hours are long.", "Although the job pays well, the hours are long."], "*However* or *but*.")],
  [("short-e", 2, "What does each of the three paragraphs do in a short piece? [2]", "The opening says what it is about and the main point.\nThe middle gives the details, and the ending sums up."),
   ("short-a", 2, "Give two linking words for the other side and one for the ending. [2]", "However and On the other hand show the other side.\nTo sum up or Overall starts the ending."),
   ("short-d", 3, "A learner writes: *Rent is high, however the flat is near work.* Explain the mistake and correct it. [3]", "However cannot join two sentences with just a comma.\nIt is a comma splice that needs a full stop or semicolon.\nWrite: Rent is high. However, the flat is near work.")],
  [(1, "ord-e2", O, ["On the other hand, the rent is high."], "A linker that shows the other side."),
   (4, "ord-d1", O, ["To sum up, the plan has more benefits than problems."], "The ending.")])

PROOF = with_orders("proofreading",
  [("why", "Why do we miss our own mistakes?", ("We read what we meant, not what we wrote.", "Yes."), [("Our eyes are tired.", "Not the main reason."), ("Mistakes are invisible.", "No."), ("We type too slowly.", "No.")]),
   ("first", "What should you do first after writing an important email?", ("Pause, even for a minute.", "Yes: then read it fresh."), [("Send it at once.", "Check first."), ("Delete it.", "No."), ("Add more words.", "No.")]),
   ("aloud", "Why read your writing aloud?", ("Your ear catches what your eye skips.", "Yes."), [("It sounds more formal.", "No."), ("To learn it by heart.", "No."), ("It is faster.", "It's slower, and that helps.")]),
   ("trouble", "Which mistake can cause the most trouble at work?", ("a wrong date in a meeting invite", "Yes: people turn up on the wrong day."), [("ok instead of OK", "Small."), ("an extra space", "Small."), ("Hi instead of Hello", "Small.")]),
   ("list", "What is *your own list* in proofreading?", ("the three or four mistakes you often make", "Yes."), [("a list of everyone you email", "No."), ("a dictionary", "No."), ("a list of rules from a book", "Your own slips.")]),
   ("days", "Why write a day with a date (*Monday, 18 November*)?", ("A mismatch shows, so you catch a wrong date.", "Yes."), [("It looks longer.", "No."), ("It's required by law.", "No."), ("Days are more polite.", "No.")])],
  [("tap-e1", "Tap the small *i* that should be a capital.", "Thank you for your help. [i] will send the file today.", "*I*."),
   ("tap-e2", "Tap the day that needs a capital.", "The meeting is on [tuesday] at 10.", "*Tuesday*."),
   ("tap-a1", "Tap the name that doesn't match. (To: Mr Suresh Pillai)", "Dear Mr [Pilai],", "*Pillai*."),
   ("tap-a2", "Tap the comma that should be a full stop.", "I have sent the report[,] it is in the shared folder.", "A comma splice."),
   ("tap-d1", "Tap the date that doesn't match its day. (1 December is a Tuesday.)", "From Tuesday, 1 December to [Friday, 3 December].", "3 December is a Thursday."),
   ("tap-d2", "Tap the sentence that promises something missing. (Nothing is attached.)", "Hi Sana, [Please find the bill attached.] Thanks, Vivek", "Check the attachment.")],
  [("sort-e", "Big trouble or small?", ["big trouble", "small"], [("a wrong amount on an invoice", 0), ("an extra space", 1), ("a wrong meeting time", 0)], "Check names, numbers and dates first."),
   ("sort-a", "Which step?", ["pause", "read aloud", "check facts"], [("Wait a minute before you read it.", 0), ("Say each word slowly.", 1), ("Check names, dates and amounts.", 2)], "Part of the five-step check."),
   ("sort-d", "Correct or a mistake?", ["correct", "mistake"], [("Dear Ms Nair,", 0), ("i will call you.", 1), ("I'll come on monday.", 1), ("Please find the report attached.", 0)], "Capitals and the lone *i*.")],
  [("fix-e1", "Correct the sentence and type it: *i will join the call.*", ["I will join the call.", "I'll join the call."], "*I* is always a capital."),
   X,
   ("fix-a1", "Correct the sentence and type it: *The meeting is on friday.*", ["The meeting is on Friday."], "Days take a capital."),
   ("fix-a2", "Correct the punctuation and type it: *I called the office, nobody answered.*", ["I called the office. Nobody answered.", "I called the office, but nobody answered.", "I called the office; nobody answered.", "I called the office but nobody answered."], "A comma splice."),
   X,
   ("fix-d2", "Correct all the mistakes and type it: *dear ms rekha, i am on leave on monday.*", ["Dear Ms Rekha, I am on leave on Monday.", "Dear Ms Rekha, I'm on leave on Monday."], "Capitals for *Dear*, *Ms*, names, *I* and days.")],
  [("short-e", 2, "Give two steps for proofreading your own writing. [2]", "Pause for a minute, then read it aloud slowly.\nCheck names, numbers, dates and the attachment."),
   ("short-a", 2, "Why should you keep a list of your own usual mistakes? [2]", "Everyone repeats the same three or four mistakes.\nChecking your own list catches them before you send."),
   ("short-d", 3, "Name three things to check before sending a leave email. [3]", "The manager's name is spelt correctly in the greeting.\nThe leave dates match their days of the week.\nCapitals, the lone i and comma splices are fixed.")],
  [(1, "ord-e2", O, ["Read your email aloud before you send it."], "Read it aloud."),
   (4, "ord-d1", O, ["Please check that the file is attached."], "Check the attachment.")])

TEXT = {"paragraphs.p-fix-e1", "paragraphs.p-fix-a2", "linking-paragraphs.p-fix-e1", "linking-paragraphs.p-fix-a2"}
for q in PARA + LINK + PROOF:  # one-word answers: capitals and full stops don't matter
    if q["id"] in TEXT:
        for f in q["fields"]: f["format"] = "text"

if __name__ == "__main__":
    build(C, "writing-basics", PARA + LINK + PROOF)
