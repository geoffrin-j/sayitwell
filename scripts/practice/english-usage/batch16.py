"""Say It Well, sixteenth batch (Unit 0, Start here): 0.3 About you (pronouns and possessives,
introducing yourself). 24 questions per lesson. Run: python3 scripts/practice/english-usage/batch16.py"""
import os, sys
os.environ["BANK_COURSE"] = "english-usage"
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, ".."))
sys.path.insert(0, HERE)
from bank import build
from batch1 import C
from batch3 import pair

PRON = pair("pronouns",
  [("he", "*My uncle is a farmer. ___ grows bananas.*", ("He", "Yes: an uncle is a man."), [("She", "*She* is for a woman."), ("Him", "*Him* comes after the verb."), ("It", "*It* is for things.")]),
   ("me", "*Please call ___ after six.*", ("me", "Yes: after the verb."), [("I", "*I* comes before the verb."), ("my", "*my* needs a thing after it."), ("mine", "*mine* stands alone.")]),
   ("our", "*This is ___ new house.*", ("our", "Yes: before a thing."), [("ours", "*ours* stands alone."), ("us", "*us* comes after a verb."), ("we", "*we* comes before a verb.")]),
   ("hers", "*Is this umbrella Meena's? Yes, it's ___.*", ("hers", "Yes: on its own."), [("her", "*her* needs a thing after it."), ("she", "*she* comes before a verb."), ("his", "Meena is a woman.")]),
   ("its", "Which is correct?", ("The cat is licking its paw.", "Yes: *its* = belonging to it."), [("The cat is licking it's paw.", "*it's* = it is."), ("The cat is licking his paw.", "For an animal, usually *its*."), ("The cat is licking it paw.", "*its paw*.")]),
   ("them", "Which is correct?", ("I met Ravi and Sita and gave them the tickets.", "Yes: after the verb."), [("I met Ravi and Sita and gave they the tickets.", "After the verb: *them*."), ("I met Ravi and Sita and gave their the tickets.", "*their* needs a thing after it."), ("I met Ravi and Sita and gave theirs the tickets.", "*them*.")])],
  [("tap-e1", "Tap the wrong word.", "[Him] is my best friend.", "*He*."),
   ("tap-e2", "Tap the wrong word.", "Is this [mine] book or yours?", "*my book*."),
   ("tap-a1", "Tap the wrong word.", "My grandmother is 80. [He] still walks every day.", "*She*."),
   ("tap-a2", "Tap the wrong word.", "Can you come with [we] to the temple?", "*us*."),
   ("tap-d1", "Tap the wrong word.", "[Me] and my brother share a room.", "*My brother and I*."),
   ("tap-d2", "Tap the wrong word.", "The company changed [it's] logo last year.", "*its*.")],
  [("sort-e", "Before the verb or after it?", ["before the verb", "after the verb"], [("we", 0), ("us", 1), ("he", 0)], "we, he before; us after."),
   ("sort-a", "Before a thing, or on its own?", ["before a thing", "on its own"], [("my", 0), ("mine", 1), ("their", 0), ("theirs", 1)], "my phone; it's mine."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("My friend and I went.", 0), ("Me and my friend went.", 1), ("She invited my friend and me.", 0), ("This is mine pen.", 1)], "I before the verb; me after; my pen.")],
  [("fix-e1", "Correct the sentence and type it: *Her is my sister.*", ["She is my sister.", "She's my sister."], "*She*."),
   ("fix-e2", "Correct the sentence and type it: *Give the keys to he.*", ["Give the keys to him."], "After *to*: *him*."),
   ("fix-a1", "Correct the sentence and type it: *Is this yours bag?*", ["Is this your bag?", "Is this bag yours?"], "*your bag* / *the bag is yours*."),
   ("fix-a2", "Correct the sentence and type it: *My mother is a doctor. He works at a clinic.*", ["My mother is a doctor. She works at a clinic."], "*She*."),
   ("fix-d1", "Correct the sentence and type it: *Me and Anil are classmates.*", ["Anil and I are classmates."], "*Anil and I*."),
   ("fix-d2", "Correct the sentence and type it: *The car is our, not their.*", ["The car is ours, not theirs."], "On their own: *ours*, *theirs*.")],
  [("short-e", 2, "What is the difference between *my* and *mine*? Give an example of each. [2]", "My comes before a thing: This is my phone.\nMine stands on its own: This phone is mine."),
   ("short-a", 2, "When do you use *he*, *she* and *it*? [2]", "He is for a man or boy, she for a woman or girl.\nIt is for a thing or an animal."),
   ("short-d", 3, "Why is *Me and my friend went to Kochi* wrong? Correct it and give a sentence that uses *me* correctly. [3]", "Before the verb you need I, not me.\nPut the other person first: My friend and I went to Kochi.\nAfter the verb, me is right: She called my friend and me.")])

INTRO = pair("introduce-yourself",
  [("start", "Best way to start in a new group?", ("Hi, I'm Sneha.", "Yes."), [("Myself Sneha.", "Say *I'm Sneha*."), ("Me Sneha.", "Needs a verb."), ("Sneha is me.", "Not natural.")]),
   ("from", "Your home town is Palakkad. Which is correct?", ("I'm from Palakkad.", "Yes."), [("I am coming from Palakkad.", "Sounds like you're travelling now."), ("I am belong to Palakkad.", "No *am*; say *I'm from*."), ("I from Palakkad.", "Needs *am*: *I'm from*.")]),
   ("work", "Which is correct?", ("I'm a driver.", "Yes."), [("I am doing driver job.", "Say *I'm a driver*."), ("I am driver.", "Needs *a*: *I'm a driver*."), ("Myself driver.", "Say *I'm a driver*.")]),
   ("have", "Which is correct?", ("I have two children.", "Yes: *have* for facts."), [("I am having two children.", "Not for possession."), ("I having two children.", "Needs *have*."), ("I am have two children.", "No *am*.")]),
   ("meet", "Someone says *I'm Joseph.* Best reply?", ("Nice to meet you, Joseph.", "Yes."), [("Ok Joseph.", "Sounds cold."), ("Same to you.", "Doesn't fit."), ("I am also meeting you.", "Not natural.")]),
   ("ask", "You've said your five sentences. Best way to keep the talk going?", ("And you? What do you do?", "Yes: ask back."), [("That's all.", "Ends the talk."), ("Finished.", "Ends the talk."), ("Now you tell yourself.", "Not natural.")])],
  [("tap-e1", "Tap the word to change.", "Good morning, [myself] Fatima.", "*I'm Fatima*."),
   ("tap-e2", "Tap the word to change.", "I am [having] one sister.", "*I have one sister*."),
   ("tap-a1", "Tap the words to change: it's his home town.", "Hi, I'm Vinod. I am [coming from] Kottayam.", "*I'm from Kottayam*."),
   ("tap-a2", "Tap the words to change.", "I am [doing job] in a supermarket.", "*I work at a supermarket*."),
   ("tap-d1", "Tap the missing-word mistake.", "I'm [nurse] at the district hospital.", "*I'm a nurse*."),
   ("tap-d2", "Tap the word to change: Kochi is her permanent home.", "I'm Divya. I [am living] in Kochi with my family.", "*I live in Kochi*.")],
  [("sort-e", "Correct or wrong?", ["Correct", "Wrong"], [("I'm Arun.", 0), ("Myself Arun.", 1), ("My name is Arun.", 0)], "I'm / My name is."),
   ("sort-a", "Which sentence goes with which topic?", ["home", "work", "likes"], [("I live in Thrissur.", 0), ("I work at a hotel.", 1), ("I like badminton.", 2), ("I'm from Kannur.", 0)], "The five things to say."),
   ("sort-d", "Correct or wrong?", ["Correct", "Wrong"], [("I'm a homemaker.", 0), ("I am doing job.", 1), ("I'm studying commerce.", 0), ("I am having a bike.", 1)], "I work at / I have.")],
  [("fix-e1", "Correct the sentence and type it: *Myself Kiran.*", ["I'm Kiran.", "I am Kiran.", "My name is Kiran.", "My name's Kiran."], "*I'm Kiran*."),
   ("fix-e2", "Correct the sentence and type it: *I am having one brother.*", ["I have one brother.", "I've got one brother."], "*I have*."),
   ("fix-a1", "Correct the sentence and type it: *I am coming from Kollam.* (your home town)", ["I'm from Kollam.", "I am from Kollam."], "*I'm from*."),
   ("fix-a2", "Correct the sentence and type it: *I am teacher.*", ["I am a teacher.", "I'm a teacher."], "*a teacher*."),
   ("fix-d1", "Correct the sentence and type it: *I am doing job in a bank.*", ["I work at a bank.", "I work in a bank.", "I have a job at a bank.", "I have a job in a bank."], "*I work at…*"),
   ("fix-d2", "Correct the sentence and type it: *Hi, myself Anu, I am coming from Thrissur.* (home town)", ["Hi, I'm Anu. I'm from Thrissur.", "Hi, I'm Anu, and I'm from Thrissur.", "Hi, I'm Anu from Thrissur.", "Hi, my name is Anu. I'm from Thrissur."], "*I'm Anu. I'm from Thrissur.*")],
  [("short-e", 2, "Write two sentences to introduce yourself: your name and where you live. [2]", "A sentence with your name, such as My name is Anu or I'm Anu.\nA sentence with where you live, such as I live in Kochi."),
   ("short-a", 2, "Why is *I live in Kochi* better than *I am living in Kochi* for your permanent home? [2]", "Facts about your life that don't change use the simple present.\nI am living is for a short time, like I'm living with my aunt this month."),
   ("short-d", 3, "Write three more sentences for an introduction: work, family and likes. [3]", "I work at a bank (or I'm a nurse, I'm studying commerce).\nI have two children (or I live with my parents).\nI like cricket (or cooking, music).")])

if __name__ == "__main__":
    build(C, "about-you", PRON + INTRO)
