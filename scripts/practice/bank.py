"""Practice-bank builder. Each chapter script calls build(course, chapter, QS).
Q(...) = written, M(...) = MCQ. Text is written with single backslashes (normal LaTeX)."""
import json, re, os, sys, itertools
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
MANIFEST = json.load(open(f"{ROOT}/src/content/manifest.generated.json"))
# Forms in the current paper (2025-26 design): 1-mark MCQ, 1-mark assertion–reason, 2, 3,
# 4-mark case study (passage + 4 MCQ parts), 5.
FORMS = {"physics-11": ["mcq", "ar", "2", "3", "case", "5"], "chemistry-11": ["mcq", "ar", "2", "3", "case", "5"],
  # Cambridge IGCSE: Paper 2 MCQ, the theory paper's question categories (definition, short answer,
  # calculation, descriptive), practical/planning (Papers 5/6) and multi-part structured questions (Paper 4).
  "igcse-physics": ["mcq", "definition", "short", "calculation", "descriptive", "practical", "diagram", "structured"],
  "igcse-chemistry": ["mcq", "definition", "short", "calculation", "descriptive", "practical", "diagram", "structured"],
  # Computer Science Paper 1: no MCQ paper (MCQs are for practice only), no practical paper; "table" = tick-box
  # and complete-the-table questions.
  # Paper 2 adds "trace" (trace tables, truth tables, query results to complete) and "code" (write, amend or
  # correct pseudocode, SQL and logic expressions); Unit 1 chapters have none of these.
  "igcse-cs": ["mcq", "definition", "short", "calculation", "descriptive", "table", "trace", "code", "structured"],
  # English (docs/english.md): MCQ, tap the word(s), sort/tick tables, type the correction, short written
  # answers, writing tasks, and structured reading questions (a passage with parts).
  "english-foundation": ["mcq", "tap", "table", "fix", "short", "writing", "structured"],
  "english-lower-secondary": ["mcq", "tap", "table", "fix", "short", "writing", "structured"],
  # IGCSE 0500 adds "full": a whole exam question (e.g. Paper 1 Question 1: Text A and all its sub-questions).
  "igcse-english": ["mcq", "tap", "table", "fix", "short", "writing", "structured", "full"],
  # General English (usage): choose, find, sort and correct, plus a short "explain the difference".
  "english-usage": ["mcq", "tap", "table", "fix", "short"]}
CATEGORIES = ("definition", "short", "calculation", "descriptive", "practical", "diagram", "table", "trace", "code", "tap", "fix", "writing")
# Assertion–reason options as each subject's papers print them (d differs between Physics and Chemistry).
AR_OPTIONS_BY = {
  "physics-11": ["Both A and R are true, and R is the correct explanation of A.",
    "Both A and R are true, but R is not the correct explanation of A.",
    "A is true, but R is false.", "Both A and R are false."],
  "chemistry-11": ["Both A and R are true, and R is the correct explanation of A.",
    "Both A and R are true, but R is not the correct explanation of A.",
    "A is true, but R is false.", "A is false, but R is true."],
}
COURSE = os.environ.get("BANK_COURSE", "physics-11")
AR_OPTIONS = AR_OPTIONS_BY.get(COURSE, AR_OPTIONS_BY["physics-11"])
EVEN_SHUFFLE = {"igcse-physics", "igcse-chemistry", "igcse-cs", "english-foundation", "english-lower-secondary", "igcse-english", "english-usage"}

def form_of(q):
    if q["kind"] == "case": return q.get("form", "case")
    if q.get("form") == "assertion-reason": return "ar"
    if q.get("form") in CATEGORIES: return q["form"]
    if q["marks"] == 1: return "mcq"
    return str(q["marks"])
LEVELS = ["easy", "average", "difficult"]
# Questions per (marks × level) pair, scaled by the unit's marks in the paper design:
# round(2 × chapter marks / 3); a unit's marks are split evenly over its chapters.
PER = {"physics-11": {"units-and-measurement": 2, "motion-in-a-straight-line": 3, "motion-in-a-plane": 3,
  "laws-of-motion": 7, "work-energy-power": 4, "rotational-motion": 4, "gravitation": 3, "solids": 2,
  "fluids": 2, "thermal-properties": 2, "thermodynamics": 3, "kinetic-theory": 3, "oscillations": 3, "waves": 3},
  # Chemistry: the design's unit marks (older blueprint) with the same formula, at least 2 per pair.
  "chemistry-11": {"some-basic-concepts": 2, "structure-of-atom": 3, "periodicity": 3, "chemical-bonding": 3,
  "thermodynamics": 4, "equilibrium": 4, "redox-reactions": 3, "organic-basics": 5, "hydrocarbons": 5},
  # IGCSE: Cambridge gives no marks per topic, so each syllabus section is weighted by its number of
  # learning outcomes (1.1: 7, 1.2: 13, 1.3: 5, 1.4: 4, 1.5: 21, 1.6: 4, 1.7: 16, 1.8: 4), at least 2 per pair.
  # A chapter's value may be a dict per form ("default" for the rest): IGCSE has a larger MCQ bank
  # (Paper 1/2 is 40 MCQs), about 3.5 times the other forms, for timed MCQ papers.
  # Practical gets 2 more per level for Paper 5/6 skills (instrument readings, precision, graphs).
  "igcse-physics": {"measurement": {"mcq": 8, "practical": 4, "diagram": 2, "default": 2}, "motion": {"mcq": 13, "practical": 5, "diagram": 2, "default": 3},
  "mass-weight": {"mcq": 6, "practical": 4, "diagram": 2, "default": 2}, "density": {"mcq": 6, "practical": 4, "diagram": 2, "default": 2},
  "forces": {"mcq": 21, "practical": 6, "diagram": 2, "default": 4}, "momentum": {"mcq": 6, "practical": 4, "diagram": 2, "default": 2},
  "energy": {"mcq": 16, "practical": 5, "diagram": 2, "default": 3}, "pressure": {"mcq": 6, "practical": 4, "diagram": 2, "default": 2},
  # Unit 2 (2.1: 13 outcomes, 2.2: 15, 2.3: 17). 2.3 has few calculations in the syllabus, so 1 per level.
  "kinetic-particle-model": {"mcq": 13, "practical": 5, "diagram": 2, "default": 3}, "thermal-properties": {"mcq": 15, "practical": 5, "diagram": 2, "default": 3},
  "thermal-transfer": {"mcq": 16, "practical": 5, "diagram": 2, "calculation": 1, "default": 3}},
  # IGCSE Chemistry 0620, by learning outcomes (1.1: 6, 1.2: 2). Unit 1 is short, so the MCQ bank is
  # set to give at least one full 40-question unit paper (48 MCQs).
  "igcse-chemistry": {"solids-liquids-gases": {"mcq": 10, "practical": 4, "diagram": 2, "default": 2},
  "diffusion": {"mcq": 6, "practical": 4, "diagram": 2, "default": 2},
  # Unit 2 (Topic 2): sections are small and suit different forms, so counts are set per form (0 where a form
  # doesn't fit, e.g. no calculations in 2.1, 2.6, 2.7; no practical work in 2.2, 2.3). 126 MCQs in all.
  "elements-compounds-mixtures": {"mcq": 4, "definition": 1, "short": 1, "calculation": 0, "descriptive": 1, "practical": 1, "diagram": 1, "structured": 1, "default": 0},
  "atomic-structure": {"mcq": 8, "definition": 2, "short": 2, "calculation": 2, "descriptive": 2, "practical": 0, "diagram": 2, "structured": 2, "default": 0},
  "isotopes": {"mcq": 6, "definition": 2, "short": 2, "calculation": 2, "descriptive": 1, "practical": 0, "diagram": 1, "structured": 2, "default": 0},
  "ions-ionic-bonds": {"mcq": 8, "definition": 2, "short": 2, "calculation": 1, "descriptive": 2, "practical": 2, "diagram": 2, "structured": 2, "default": 0},
  "covalent-bonds": {"mcq": 6, "definition": 2, "short": 2, "calculation": 1, "descriptive": 2, "practical": 1, "diagram": 2, "structured": 2, "default": 0},
  "giant-covalent": {"mcq": 6, "definition": 1, "short": 2, "calculation": 0, "descriptive": 2, "practical": 1, "diagram": 1, "structured": 1, "default": 0},
  "metallic-bonding": {"mcq": 4, "definition": 1, "short": 1, "calculation": 0, "descriptive": 1, "practical": 1, "diagram": 1, "structured": 1, "default": 0}},
  # IGCSE Computer Science 0478, Section 1, by learning outcomes (Topic 1: 13, 2: 9, 3: 20, 4: 9, 5: 10, 6: 8).
  # Topic 1 is mostly calculation (conversions, file sizes); Topics 3–6 have none.
  "igcse-cs": {"data-representation": {"calculation": 6, "trace": 0, "code": 0, "default": 3}, "data-transmission": {"trace": 0, "code": 0, "default": 2},
  "hardware": {"calculation": 0, "trace": 0, "code": 0, "default": 4}, "software": {"calculation": 0, "trace": 0, "code": 0, "default": 2},
  "internet": {"calculation": 0, "trace": 0, "code": 0, "default": 2}, "emerging-tech": {"calculation": 0, "trace": 0, "code": 0, "default": 2},
  # Unit 2 (Paper 2), per level: weighted by learning outcomes. No calculations (mark-scheme sums) in Paper 2.
  "algorithm-design": {"mcq": 4, "definition": 2, "short": 3, "calculation": 0, "descriptive": 2, "table": 3, "trace": 4, "code": 4, "structured": 2, "default": 0},
  "programming": {"mcq": 5, "definition": 2, "short": 3, "calculation": 0, "descriptive": 2, "table": 2, "trace": 4, "code": 5, "structured": 3, "default": 0},
  "databases": {"mcq": 3, "definition": 2, "short": 2, "calculation": 0, "descriptive": 1, "table": 2, "trace": 3, "code": 3, "structured": 2, "default": 0},
  "boolean-logic": {"mcq": 4, "definition": 2, "short": 1, "calculation": 0, "descriptive": 1, "table": 2, "trace": 4, "code": 3, "structured": 2, "default": 0}},
  # Foundation English has no paper or unit marks: per level, about 3 items per lesson spread over the forms.
  "english-foundation": {
  "word-classes": {"mcq": 3, "tap": 3, "table": 2, "fix": 2, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "building-words": {"mcq": 2, "tap": 1, "table": 2, "fix": 2, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "spelling": {"mcq": 4, "tap": 2, "table": 2, "fix": 4, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "vocabulary": {"mcq": 3, "tap": 2, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  # Unit 2 Sentences: three-lesson chapters get 9 items per level, longer ones 11.
  "sentence-basics": {"mcq": 2, "tap": 1, "table": 1, "fix": 2, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "tenses": {"mcq": 3, "tap": 2, "table": 1, "fix": 2, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "joining-ideas": {"mcq": 3, "tap": 2, "table": 1, "fix": 2, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "verb-forms": {"mcq": 2, "tap": 1, "table": 1, "fix": 2, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "fixing-sentences": {"mcq": 2, "tap": 1, "table": 1, "fix": 2, "short": 1, "writing": 1, "structured": 1, "default": 0},
  # Unit 3 Punctuation leans on correcting and spotting: more fix and tap items.
  "ending-separating": {"mcq": 2, "tap": 2, "table": 1, "fix": 3, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "apostrophes": {"mcq": 2, "tap": 2, "table": 1, "fix": 3, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "speech-punctuation": {"mcq": 2, "tap": 1, "table": 1, "fix": 2, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "more-punctuation": {"mcq": 3, "tap": 2, "table": 1, "fix": 3, "short": 1, "writing": 1, "structured": 1, "default": 0},
  # Units 4–7 (texts, reading, writing, speaking): skills chapters, 8 items per level spread over the forms.
  "paragraphs": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "connectives": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "purpose-audience": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "register": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "finding-information": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "inference": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "fact-opinion-summary": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "language-effect": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "fiction": {"mcq": 3, "tap": 2, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "poetry-drama": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "non-fiction": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "planning": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "narrative": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 2, "structured": 1, "default": 0},
  "descriptive": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 2, "structured": 1, "default": 0},
  "non-fiction-writing": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 2, "structured": 1, "default": 0},
  "persuasive": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "editing": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "speaking-listening": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0}},
  # Lower Secondary Stage 7: per level, 8 items for three-lesson chapters, 9 for four, 10 for five.
  # IGCSE 0500 Unit 1 (Paper 1 Question 1): per level. Question 1 has no extended writing, so no writing tasks;
  # 1.3 holds the full Question 1 practice (Text A with all its sub-questions, 2 per level).
  # General English: per level, 8 items for a one-lesson chapter.
  "english-usage": {
  "speaking-verbs": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "everyday-verbs": {"mcq": 8, "tap": 8, "table": 4, "fix": 8, "short": 4, "default": 0},
  "look-alike-verbs": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "ability-permission": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "obligation-advice": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "future-offers": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "have-has": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "tricky-subjects": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  # Two- and three-lesson chapters: the same 8 per level for each lesson.
  "apostrophe-pairs": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "sound-alikes": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "articles": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "prepositions": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "quantities": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "present-past": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "future-forms": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "extra-words": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "mixed-expressions": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "indian-questions": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "indian-meanings": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "sentence-punctuation": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "apostrophes-marks": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "sentence-errors": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "clauses-structure": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "pron-sounds": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "pron-rhythm": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "work-writing": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "work-speaking": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "basics-sentences": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "basics-tenses": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "phrasal-verbs": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "tone-words": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "numbers-money": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "dates-times": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "say-nice": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "say-good": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "say-strong": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "say-verbs": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "say-words": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "about-you": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "chunks": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "home-family": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "out-about": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "time-plans": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "joining": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "telling": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "keep-going": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "translation-traps": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "word-families": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "if-sentences": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "passive": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "linking": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "reporting": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "polite-phrases": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "idioms": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "sayings": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "clear-sounds": {"mcq": 8, "tap": 8, "table": 4, "fix": 8, "short": 4, "default": 0},
  "rhythm-tune": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "practical-texts": {"mcq": 8, "tap": 8, "table": 4, "fix": 8, "short": 4, "default": 0},
  "reading-skills": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "critical-reading": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "everyday-listening": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "listening-meaning": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "longer-listening": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "work-pairings": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "writing-basics": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "writing-tasks": {"mcq": 10, "tap": 10, "table": 5, "fix": 10, "short": 5, "default": 0},
  "writing-inform": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "talk-moving": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "talk-content": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "talk-ending": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "talk-delivery": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "talk-occasions": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "group-discussion": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "own-tools": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "own-habits": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "basics-now": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "more-about-you": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "describing": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "some-any": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "past-continuous": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "short-replies": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "guesses-regrets": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "careful-claims": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "everyday-life": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "eating-tickets": {"mcq": 8, "tap": 8, "table": 4, "fix": 8, "short": 4, "default": 0},
  "get-verb": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "paraphrase": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "more-phrasal": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "news-ideas": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "first-writing": {"mcq": 12, "tap": 12, "table": 6, "fix": 12, "short": 6, "default": 0},
  "friends-writing": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "between-lines": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "casual-chats": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "casual-online": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-meetings": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-persuade": {"mcq": 8, "tap": 8, "table": 4, "fix": 8, "short": 4, "default": 0},
  "casual-family": {"mcq": 8, "tap": 8, "table": 4, "fix": 8, "short": 4, "default": 0},
  "formal-school": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "formal-community": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "formal-bridging": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-speakfor": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "formal-travel": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-abroad": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-lead": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-hire": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-reporting": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-opinion": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "casual-fast": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "casual-real": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "formal-nursing": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-nursing-2": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "future-precise": {"mcq": 2, "tap": 2, "table": 1, "fix": 2, "short": 1, "default": 0},
  "formal-study": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-jobsearch": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-everyday": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-hotel": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-hotel-2": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "formal-retail": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-retail-2": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "formal-office": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-office-2": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "formal-teaching": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "formal-teaching-2": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "casual-hosting": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "casual-later": {"mcq": 4, "tap": 4, "table": 2, "fix": 4, "short": 2, "default": 0},
  "casual-talk": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "casual-stories": {"mcq": 8, "tap": 8, "table": 4, "fix": 8, "short": 4, "default": 0},
  "formal-services": {"mcq": 8, "tap": 8, "table": 4, "fix": 8, "short": 4, "default": 0},
  "formal-home": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0},
  "talk-prep": {"mcq": 6, "tap": 6, "table": 3, "fix": 6, "short": 3, "default": 0}},
  "igcse-english": {
  "explicit-meaning": {"mcq": 3, "tap": 2, "table": 1, "fix": 2, "short": 3, "writing": 0, "structured": 1, "full": 0, "default": 0},
  "implicit-meaning": {"mcq": 3, "tap": 2, "table": 1, "fix": 1, "short": 3, "writing": 0, "structured": 2, "full": 0, "default": 0},
  "comprehension": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 0, "structured": 1, "full": 2, "default": 0},
  # Unit 2 (Question 2: the 120-word summary and the writer's attitude). Writing tasks are summaries to write;
  # full Question 2s (Text B with 2(a) and 2(b)) sit in 2.2 and 2.3, one per level each.
  "selecting-ideas": {"mcq": 2, "tap": 2, "table": 2, "fix": 1, "short": 2, "writing": 0, "structured": 1, "full": 0, "default": 0},
  "writing-summary": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 2, "structured": 1, "full": 1, "default": 0},
  "attitudes-opinions": {"mcq": 2, "tap": 2, "table": 1, "fix": 1, "short": 2, "writing": 0, "structured": 1, "full": 1, "default": 0}},
  "english-lower-secondary": {
  "s7-words": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s7-language": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s7-grammar": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "s7-structure": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s7-fiction": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "s7-poetry-drama": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s7-non-fiction": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "s7-writing": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "s7-presentation": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s7-speaking": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  # Stage 8: the same scale.
  "s8-words": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s8-language": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s8-grammar": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "s8-structure": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s8-fiction": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s8-poetry-drama": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s8-non-fiction": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s8-writing": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "s8-presentation": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s8-speaking": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  # Stage 9: the same scale.
  "s9-words": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s9-language": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s9-grammar": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s9-structure": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s9-fiction": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s9-poetry-drama": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s9-non-fiction": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s9-writing": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0},
  "s9-presentation": {"mcq": 2, "tap": 1, "table": 1, "fix": 1, "short": 1, "writing": 1, "structured": 1, "default": 0},
  "s9-speaking": {"mcq": 3, "tap": 1, "table": 1, "fix": 1, "short": 2, "writing": 1, "structured": 1, "default": 0}}}

def Q(topic, name, marks, level, question, answer, figure=None):
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="written", marks=marks, level=level, question=question, modelAnswer=answer)
    if figure: d["figure"] = figure
    return d

def opts(options):
    return [dict(text=t, **({"correct": True} if c else {}), feedback=f) for t, c, f in options]

def M(topic, name, marks, level, question, options, figure=None):
    """options: list of (text, correct: bool, feedback)."""
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="mcq", marks=marks, level=level, question=question, options=opts(options))
    if figure: d["figure"] = figure
    return d

def AR(topic, name, level, assertion, reason, correct, feedback):
    """correct: 0 (both true, R explains), 1 (both true, R doesn't explain), 2 (A true, R false), 3 (both false)."""
    q = M(topic, name, 1, level, f"**Assertion (A):** {assertion}\n**Reason (R):** {reason}",
          [(AR_OPTIONS[i], i == correct, feedback[i]) for i in range(4)])
    q["form"] = "assertion-reason"
    return q

def W(topic, name, form, marks, level, question, answer, figure=None, ext=False, code=False, words=None, source=None):
    """Cambridge written question in a category: definition, short, calculation, descriptive, practical.
    code=True: the answer is pseudocode (code-style box); the model answer is the mark points, then an
    example program between ``` lines."""
    assert form in CATEGORIES, form
    d = Q(topic, name, marks, level, question, answer, figure)
    d["form"] = form
    if ext: d["extended"] = True
    if code: d["code"] = True
    if words: d["wordLimit"] = words
    if source: d["source"] = source  # the answer is checked for phrases copied from this text
    return d

def _trace(columns, answer, given):
    """answer: the completed table (rows of strings, "" = blank). given: column indices printed in the
    question, or a function (row, col) -> bool."""
    g = given if callable(given) else (lambda r, c: c in given)
    rows = [[cell if g(i, c) else None for c, cell in enumerate(row)] for i, row in enumerate(answer)]
    return dict(columns=list(columns), rows=rows, answer=[[str(x) for x in row] for row in answer])

def TRACE(topic, name, level, question, columns, answer, given, explanation, marks=None, by="column", per_mark=None, figure=None, form="trace"):
    """A table to complete: trace table (marked by column), truth table or query output (by="cells")."""
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="trace", level=level, question=question, **_trace(columns, answer, given),
             explanation=explanation, form=form)
    if by != "column": d["markBy"] = by
    if per_mark: d["perMark"] = per_mark
    if figure: d["figure"] = figure
    d["marks"] = marks or sum(1 for c in range(len(columns)) if any(r[c] is None for r in d["rows"]))
    return d

def MC(topic, name, level, question, options, figure=None, ext=False, form=None):
    """Cambridge 1-mark multiple-choice question (four options). form="practical" for a practical-skills MCQ."""
    d = M(topic, name, 1, level, question, options, figure)
    if ext: d["extended"] = True
    if form: d["form"] = form
    return d

def NUM(topic, name, level, question, answer, tolerance, explanation, unit=None, units=None, decimals=None,
        sigfigs=None, figure=None, ext=False, form="practical"):
    """Typed numerical answer (value + unit), marked on the spot: value within tolerance, unit, and the
    precision (decimals for an instrument reading, or a [min, max] significant-figure range)."""
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="numeric", marks=2 if unit else 1, level=level, question=question,
             answer=answer, tolerance=tolerance, explanation=explanation, form=form)
    if unit: d["unit"] = unit
    if units: d["units"] = units
    if decimals is not None: d["decimals"] = decimals
    if sigfigs: d["sigFigs"] = list(sigfigs)
    if figure: d["figure"] = figure
    if ext: d["extended"] = True
    return d

def fit_line(points):
    n = len(points); sx = sum(p[0] for p in points); sy = sum(p[1] for p in points)
    sxx = sum(p[0] ** 2 for p in points); sxy = sum(p[0] * p[1] for p in points)
    m = (n * sxy - sx * sy) / (n * sxx - sx * sx)
    return m, (sy - m * sx) / n

def PLOT(topic, name, level, question, points, x, y, meaning, explanation, gradient_unit=None, minor=None, ext=False,
         scale=None, form="practical"):
    """Graph to plot from a table: x/y = (label, max, step[, min]). The explanation gets the best-fit gradient added."""
    m, c = fit_line(points)
    ax = lambda a: dict(label=a[0], max=a[1], step=a[2], **({"min": a[3]} if len(a) > 3 else {}))
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="plot", marks=4, level=level, question=question,
             points=[list(p) for p in points], x=ax(x), y=ax(y), gradientMeaning=meaning,
             explanation=explanation.replace("{m}", f"{m:.3g}").replace("{c}", f"{c:.3g}"), form=form)
    if scale:  # (x step options, y step options, (large squares across, up))
        d["scaleChoices"] = {"x": list(scale[0]), "y": list(scale[1]), "squares": list(scale[2])}
    # Show each column with one number of decimal places, as a results table would (0.020, not 0.02).
    def dp(v): t = repr(float(v)) if isinstance(v, float) else str(v); return len(t.split(".")[1]) if "." in t else 0
    dx = max(dp(p[0]) for p in points); dy = max(dp(p[1]) for p in points)
    d["table"] = [[f"{p[0]:.{dx}f}", f"{p[1]:.{dy}f}"] for p in points]
    if gradient_unit: d["gradientUnit"] = gradient_unit
    if minor: d["minor"] = minor
    if ext: d["extended"] = True
    return d

def SKETCH(topic, name, level, question, x, y, segments, model, explanation, through=None, ext=False, smooth=False):
    """Sketch a graph freehand. x/y = (label, max, ticks); segments = (from, to, shape, label);
    through = (x, y, tolX, tolY, label); model = points of a correct sketch."""
    ax = lambda a: dict(label=a[0], max=a[1], **({"ticks": a[2]} if len(a) > 2 and a[2] else {}), **({"min": a[3]} if len(a) > 3 else {}))
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="sketch", marks=3, level=level, question=question,
             x=ax(x), y=ax(y), segments=[dict(**{"from": f}, to=t, shape=sh, label=lb) for f, t, sh, lb in segments],
             model=[list(p) for p in model], explanation=explanation, form="diagram")
    if through: d["through"] = [dict(x=a, y=b, tolX=tx, tolY=ty, label=lb) for a, b, tx, ty, lb in through]
    if smooth: d["modelSmooth"] = True
    if ext: d["extended"] = True
    return d

def FORCES(topic, name, level, question, scene_fig, origin, names, expected, explanation, sizes=None, ext=False):
    """Draw the forces on an object. scene_fig: a scene() figure (its alt is reused);
    expected = (name, angle); sizes = (a, b, "larger" | "equal")."""
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="forces", marks=3, level=level, question=question,
             scene=scene_fig["panels"][0], alt=scene_fig["alt"], origin=list(origin), names=names,
             expected=[dict(name=n, angle=a) for n, a in expected], explanation=explanation, form="diagram")
    if sizes: d["sizes"] = [dict(a=a, b=b, relation=r) for a, b, r in sizes]
    if ext: d["extended"] = True
    return d

def PARTICLES(topic, name, level, question, state, explanation, minimum=None, ext=False):
    """Draw the particles of a solid, liquid or gas in a box; 3 marks (separation, arrangement, number)."""
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="particles", marks=3, level=level, question=question,
             state=state, explanation=explanation, form="diagram")
    if minimum: d["min"] = minimum
    if ext: d["extended"] = True
    return d

def _typed(fields):
    """fields: (label, answers, format[, bits]); answers a string or list of strings."""
    out = []
    for f in fields:
        d = {"answers": [f[1]] if isinstance(f[1], str) else list(f[1]), "format": f[2]}
        if f[0]: d["label"] = f[0]
        if len(f) > 3 and f[3]: d["bits"] = f[3]
        out.append(d)
    return out

def TY(topic, name, level, question, fields, explanation, form="calculation", figure=None, marks=None):
    """Typed answers marked exactly (binary, hex, denary, short words): one mark per box unless marks given."""
    fs = _typed(fields)
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="typed", marks=marks or len(fs), level=level, question=question,
             fields=fs, explanation=explanation, form=form)
    if figure: d["figure"] = figure
    return d

def TAP(topic, name, level, question, text, explanation, marks=None, form="tap"):
    """Tap the word(s): text with each word to find in [square brackets]. One mark per word unless marks given."""
    n = len(re.findall(r"\[[^\]]+\]", text))
    assert n and text.count("[") == text.count("]") == n, f"tap targets in {topic}.p-{name}"
    return dict(topic=topic, id=f"{topic}.p-{name}", kind="tap", marks=marks or n, level=level, question=question,
                text=text, explanation=explanation, form=form)

def ORDER(topic, name, level, question, answers, explanation, form="fix"):
    """Put the words in order (English): answers[0] is the model sentence, shown as shuffled word tiles; other
    answers are accepted orders of the same words. Counts as a "fix" question (1 mark)."""
    answers = [answers] if isinstance(answers, str) else answers
    base = sorted(answers[0].rstrip(".?!").lower().split())
    assert all(sorted(a.rstrip(".?!").lower().split()) == base for a in answers), f"order answers use other words in {topic}.p-{name}"
    return dict(topic=topic, id=f"{topic}.p-{name}", kind="order", marks=1, level=level, question=question,
                answers=answers, explanation=explanation, form=form)

def FIX(topic, name, level, question, answers, explanation, label=None, fmt="sentence", marks=None):
    """Type the correction (English): one box per answer; each answer is a string or a list of accepted versions.
    fmt="sentence": capitals and punctuation count; "text": a single word, capitals ignored."""
    fields = [(label if len(answers) == 1 else (label or [None])[i] if isinstance(label, list) else None, a, fmt) for i, a in enumerate(answers)]
    return TY(topic, name, level, question, fields, explanation, form="fix", marks=marks)

def _rows(rows):
    return [{"label": r[0], "answer": [r[1]] if isinstance(r[1], int) else list(r[1])} for r in rows]

def GRID(topic, name, level, question, columns, rows, explanation, marks=None, multi=False, form="table"):
    """Tick-box table: rows = (statement, column index or list of indices)."""
    d = dict(topic=topic, id=f"{topic}.p-{name}", kind="grid", marks=marks or len(rows), level=level, question=question,
             columns=list(columns), rows=_rows(rows), explanation=explanation, form=form)
    if multi: d["multi"] = True
    return d

def ST(topic, name, level, passage, parts, figure=None, ext=False, form="structured"):
    """Cambridge structured question: a set-up (and figure) with lettered parts.
    parts: (question, marks, answer) for written parts, or ("mcq", question, options) for a 1-mark choice."""
    cid = f"{topic}.p-{name}"
    ps = []
    for i, p in enumerate(parts):
        pid = f"{cid}-{i + 1}"
        if p[0] == "mcq": ps.append(dict(kind="mcq", id=pid, question=p[1], options=opts(p[2])))
        elif p[0] == "typed":  # ("typed", question, fields, explanation[, marks])
            fs = _typed(p[2]); ps.append(dict(kind="typed", id=pid, question=p[1], fields=fs, explanation=p[3], marks=p[4] if len(p) > 4 else len(fs)))
        elif p[0] == "trace":  # ("trace", question, columns, answer, given, explanation[, marks[, by[, per_mark]]])
            t = dict(kind="trace", id=pid, question=p[1], **_trace(p[2], p[3], p[4]), explanation=p[5])
            by = p[7] if len(p) > 7 else "column"
            if by != "column": t["markBy"] = by
            if len(p) > 8 and p[8]: t["perMark"] = p[8]
            t["marks"] = p[6] if len(p) > 6 and p[6] else sum(1 for c in range(len(p[2])) if any(r[c] is None for r in t["rows"]))
            ps.append(t)
        elif p[0] == "tap":  # ("tap", question, text, explanation[, marks])
            n = len(re.findall(r"\[[^\]]+\]", p[2]))
            ps.append(dict(kind="tap", id=pid, question=p[1], text=p[2], explanation=p[3], marks=p[4] if len(p) > 4 else n))
        elif p[0] == "grid":  # ("grid", question, columns, rows, explanation[, marks[, multi]])
            g = dict(kind="grid", id=pid, question=p[1], columns=list(p[2]), rows=_rows(p[3]), explanation=p[4], marks=p[5] if len(p) > 5 and p[5] else len(p[3]))
            if len(p) > 6 and p[6]: g["multi"] = True
            ps.append(g)
        else:  # (question, marks, answer[, code])
            w = dict(kind="written", id=pid, question=p[0], modelAnswer=p[2], marks=p[1])
            if len(p) > 3 and p[3]: w["code"] = True
            ps.append(w)
    marks = sum(x.get("marks", 1) for x in ps)
    d = dict(topic=topic, id=cid, kind="case", marks=marks, level=level, passage=passage, parts=ps, form=form)
    if figure: d["figure"] = figure
    if ext: d["extended"] = True
    return d

# Paper 1 Question 1 (0500 specimen from 2027): nine written items, 20 marks.
Q1_LABELS = ["(a)", "(b)(i)", "(b)(ii)", "(c)", "(d)", "(e)(i)", "(e)(ii)", "(f)(i)", "(f)(ii)"]
Q1_MARKS = [1, 2, 2, 2, 2, 3, 3, 2, 3]

def FULL(topic, name, level, passage, parts, labels=None):
    """A whole exam question (IGCSE English): a long text and all its sub-questions, parts as in ST.
    Numbered paragraphs, "(1) …", get a blank line between them so the text reads like the insert.
    Nine parts are labelled like Paper 1 Question 1 and must carry its marks."""
    d = ST(topic, name, level, re.sub(r"\n(?=\(\d+\) )", "\n\n", passage), parts, form="full")
    marks = [p.get("marks", 1) for p in d["parts"]]
    if labels is None and len(parts) == 9:
        labels = Q1_LABELS
        assert marks == Q1_MARKS, f"Question 1 marks in {d['id']}"
    if len(parts) == 2:  # Question 2: (a) the 120-word summary [15: 10 reading + 5 writing], (b) attitude [5]
        assert marks == [15, 5], f"Question 2 marks in {d['id']}"
        d["parts"][0]["wordLimit"] = 120
        d["parts"][0]["source"] = d["passage"]  # the summary is checked for phrases copied from Text B
    if labels: d["labels"] = labels
    return d

def CASE(topic, name, level, passage, parts, figure=None, marks=4):
    """parts: list of (question, options) where options are (text, correct, feedback) tuples."""
    cid = f"{topic}.p-{name}"
    d = dict(topic=topic, id=cid, kind="case", marks=marks, level=level, passage=passage,
             parts=[dict(kind="mcq", id=f"{cid}-{i + 1}", question=qq, options=opts(o)) for i, (qq, o) in enumerate(parts)])
    if figure: d["figure"] = figure
    return d

def to_mcq(qs, name, options, question=None):
    """Turn an existing 1-mark written question into an MCQ (the current paper has no 1-mark written form)."""
    for i, q in enumerate(qs):
        if q["id"].endswith(".p-" + name):
            qs[i] = M(q["topic"], name, q["marks"], q["level"], question or q["question"], options, q.get("figure"))
            return
    raise KeyError(name)

def fig(qs, name, figure, question=None):
    """Attach a figure to an existing question (optionally rewording it to refer to the figure)."""
    for q in qs:
        if q["id"].endswith(".p-" + name):
            q["figure"] = figure
            if question: q["question"] = question
            return
    raise KeyError(name)

def graph(alt, x, y, lines, labels=None, guides=None):
    """One-panel graph figure. x/y: (label, max, ticks[, min]); lines: list of point lists or dicts."""
    def ax(a):
        d = {"label": a[0], "max": a[1]}
        if len(a) > 2 and a[2]: d["ticks"] = a[2]
        if len(a) > 3: d["min"] = a[3]
        return d
    ls = [l if isinstance(l, dict) else {"points": l} for l in lines]
    p = {"type": "graph", "x": ax(x), "y": ax(y), "lines": ls}
    if labels: p["labels"] = [dict(at=list(a), text=t) | (o if len(lb) > 2 else {}) for lb in labels for a, t, *rest in [lb] for o in [rest[0] if rest else {}]]
    if guides: p["guides"] = [list(g) for g in guides]
    return {"alt": alt, "panels": [p]}

def scene(alt, w, h, items):
    return {"alt": alt, "panels": [{"type": "scene", "w": w, "h": h, "items": items}]}

def panels(alt, *ps):
    """Several labelled panels; each p is the panel dict from graph()/scene()."""
    return {"alt": alt, "panels": [x["panels"][0] for x in ps]}

def nlx(v):
    if isinstance(v, str): return nl(v)
    if isinstance(v, list): return [nlx(x) for x in v]
    if isinstance(v, dict): return {k: nlx(x) for k, x in v.items()}
    return v

def nl(v):
    # Raw strings keep "\n" literally; turn it into a line break unless it starts a LaTeX command (\nu, \neq…).
    return re.sub(r"\\n(?![a-z])", "\n", v)

def ts(v): return json.dumps(nl(v), ensure_ascii=False)

def tidy_mcq(m, is_ar):
    """Shuffle options (fixed per id, so rebuilds are stable) and drop a leading "Right" (the UI already says Correct)."""
    import random, copy
    m = copy.deepcopy(m)
    for o in m["options"]:
        if o.get("correct"):
            f = o["feedback"]
            for pre in ("Right. ", "Right: ", "Right, ", "Right."):
                if f.startswith(pre):
                    f = f[len(pre):].strip()
                    f = f[:1].upper() + f[1:] if f and not f.startswith("$") else f
                    break
            o["feedback"] = f
    if not is_ar:
        rnd = random.Random(m["id"])
        if COURSE in EVEN_SHUFFLE:
            # Cambridge papers spread answers evenly over A–D: a plain shuffle (fixed per id).
            rnd.shuffle(m["options"])
        else:
            for _ in range(10):
                rnd.shuffle(m["options"])
                # avoid the correct answer always landing first
                if not m["options"][0].get("correct") or rnd.random() < 0.25: break
    return m

def render(q, ind):
    q = dict(q)
    if q["kind"] == "mcq": q = tidy_mcq(q, q.get("form") == "assertion-reason")
    if q["kind"] == "case": q["parts"] = [tidy_mcq(p, False) if p["kind"] == "mcq" else p for p in q["parts"]]
    obj = {k: v for k, v in q.items() if k != "topic"}
    body = json.dumps(nlx(obj), ensure_ascii=False, indent=2)
    return "\n".join(ind + line for line in body.split("\n")) + ","

def render_old(q, ind):
    i2 = ind + "  "
    out = [f"{ind}{{", f'{i2}kind: "{q["kind"]}",', f"{i2}id: {ts(q['id'])},", f"{i2}marks: {q['marks']},", f'{i2}level: "{q["level"]}",', f"{i2}question: {ts(q['question'])},"]
    if q["kind"] == "written":
        out.append(f"{i2}modelAnswer: {ts(q['modelAnswer'])},")
    else:
        out.append(f"{i2}options: [")
        for o in q["options"]:
            parts = [f"text: {ts(o['text'])}"] + (["correct: true"] if o.get("correct") else []) + [f"feedback: {ts(o['feedback'])}"]
            out.append(f"{i2}  {{ {', '.join(parts)} }},")
        out.append(f"{i2}],")
    out.append(f"{ind}}},")
    return "\n".join(out)

def build(course, chapter, qs):
    ch = next(c for c in MANIFEST["courses"][course]["chapters"] if c["id"] == chapter)
    files = {t["id"]: t["file"] for t in ch["topics"]}
    errs = []
    ids = [q["id"] for q in qs]
    if len(ids) != len(set(ids)): errs.append("duplicate ids")
    for q in qs:
        if q["topic"] not in files: errs.append("unknown topic " + q["topic"])
        f = form_of(q)
        if f not in FORMS[course] or q["level"] not in LEVELS: errs.append("bad form/level " + q["id"])
        if f == "mcq" and q["kind"] != "mcq": errs.append("1-mark must be MCQ " + q["id"])
        if q["kind"] == "numeric" and abs(q["answer"]) < q["tolerance"]: errs.append("tolerance too big " + q["id"])
        mcqs = [p for p in q["parts"] if p["kind"] == "mcq"] if q["kind"] == "case" else [q] if q["kind"] == "mcq" else []
        for g in ([q] if q["kind"] == "grid" else []) + [p for p in q.get("parts", []) if p["kind"] == "grid"]:
            for r in g["rows"]:
                if not r["answer"] or any(not 0 <= a < len(g["columns"]) for a in r["answer"]) or (not g.get("multi") and len(r["answer"]) != 1):
                    errs.append("bad grid row " + g["id"] + ": " + r["label"])
        for t in ([q] if q["kind"] == "typed" else []) + [p for p in q.get("parts", []) if p["kind"] == "typed"]:
            for fl in t["fields"]:
                if fl["format"] == "binary" and fl.get("bits") and any(len(a.replace(" ", "")) != fl["bits"] for a in fl["answers"]):
                    errs.append("binary answer length " + t["id"])
        for t in ([q] if q["kind"] == "trace" else []) + [p for p in q.get("parts", []) if p["kind"] == "trace"]:
            if any(len(r) != len(t["columns"]) for r in t["answer"]): errs.append("trace row length " + t["id"])
            if not any(c is None for r in t["rows"] for c in r): errs.append("trace has nothing to fill " + t["id"])
        if f == "case" and len(q["parts"]) != 4: errs.append("case needs 4 parts " + q["id"])
        if f == "structured" and not 3 <= len(q["parts"]) <= 6: errs.append("structured needs 3-6 parts " + q["id"])
        if f == "full" and not (2 <= len(q["parts"]) <= 10 and 15 <= q["marks"] <= 20): errs.append("full question needs 2-10 parts and 15-20 marks " + q["id"])
        for m in mcqs:
            if sum(1 for o in m["options"] if o.get("correct")) != 1: errs.append("mcq needs one correct " + m["id"])
        texts = [q.get("question", ""), q.get("modelAnswer", ""), q.get("passage", "")] + [m["question"] for m in mcqs if m is not q] + [o["text"] + o["feedback"] for m in mcqs for o in m["options"]]
        texts += [p["question"] + p["modelAnswer"] for p in q.get("parts", []) if p["kind"] == "written"]
        for t in texts:
            # "$" is a price here, not maths (this site renders no formulas).
            if COURSE != "english-usage" and t.count("$") % 2: errs.append("odd $ in " + q["id"])
    for m, l in itertools.product(FORMS[course], LEVELS):
        n = sum(1 for q in qs if form_of(q) == m and q["level"] == l)
        per = PER[course][chapter]
        need = per.get(m, per["default"]) if isinstance(per, dict) else per
        if n != need: errs.append(f"{m}/{l}: {n} (need {need})")
    if errs:
        print("ERRORS", chapter, *errs, sep="\n  "); sys.exit(1)
    by = {}
    for q in qs: by.setdefault(q["topic"], []).append(q)
    START, END = "  // practice-bank:start", "  // practice-bank:end"
    for tid, f in files.items():
        p = f"{ROOT}/src/courses/{course}/chapters/{f}"
        src = open(p).read()
        src = re.sub(r"\n  // practice-bank:start\n.*?  // practice-bank:end", "", src, flags=re.S)
        if tid in by:
            block = "\n".join([START, "  practice: ["] + [render(q, "    ") for q in by[tid]] + ["  ],", END])
            assert src.rstrip().endswith("};"), p
            body = src.rstrip()[:-2].rstrip()
            src = body + "\n" + block + "\n};\n"
        open(p, "w").write(src)
    print(chapter, "ok:", len(qs), "questions in", len(by), "topics")
