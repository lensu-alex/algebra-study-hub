# Handoff

**2026-12-27:** Stamate papers. exams.html now has sections by source: "From Stamate" (field `prof: true`: 27 Jan 2025, 5 Sep / 20 Feb / 30 Jan 2024, and 25 Jan 2023, which is only *probably* Stamate's), "Similar to what Stamate has given so far" (`style: "stamate"`, generated: stamate-like-1..4, with the warning that five papers are too few for a pattern), tests by topic, and older papers not confirmed as Stamate's. `label` is the badge on a card; exams/server.py passes prof/style/label on (**restart Exam Prep once** on each laptop after pulling, or the new papers land in the wrong sections). Sources: github.com/vlaxcs/FMI-INFO-S15-2024-2027 (folder Stamate), GenericName20/MaterialeFMI (Seria 15). Solutions checked with sympy and brute force. In 20 Feb 2024 2a the group is cut off in the photo, so ours is a stand-in. `examInfo` in data/hub.js shows the 2026-27 syllabus facts: groups (topic 9) and permutations (10) come after fields.
**Next:** when notes on groups and permutations arrive, add them and give `refs` to the group/permutation parts of the past-*, stamate-* papers (now empty). Originals are only on the Mac, ~/Downloads/stamate-algebra-exams.

**2026-12-25 (evening):** one Desktop shortcut, "Exam Prep", opens the front page with all hubs at http://localhost:8640 and Claude corrects exams in each of them (server: `../lensu-alex.github.io/local/`, shortcut: `sh ../lensu-alex.github.io/local/make-shortcut.sh`, once per laptop). `exams/start.sh` now opens that server; the per-hub shortcut and script are gone. This hub's `exams/server.py` still does its own grading logic. Every page links back to "All subjects".

**2026-12-25:** the public exam page is self-check only (model answers and rubrics, no mention of Claude). Claude grading works when the page is opened through the local server / Desktop shortcut.

**2026-12-16 (evening):** New notes from Collage-Classes commit 4459261: c17 Ideals in a ring, c18 Factor rings, c19 Ring homomorphisms + CRT, c20 Fields (K[X]/(f)), Seminars 9-11 (s10 file upstream is "Yeminar 10.pdf"). Full content sets writer 6 (courses) and 7 (seminars, + drill-lessons entries). Upstream renamed Polynomials_261124_224345.pdf -> Polynomials.pdf and Divisibility in KX_261124_224343.pdf -> Divisibility in KX.pdf (identical bytes); docs.json links updated. Now 32 docs, 430 exercises.

**2026-12-16:** 10 REAL past papers added to exams/bank (kind "past"): past-2025-s13 (27 Jan 2025, seria 13, github.com/tudororor/FMI-UNIBUC-LICENTA-INFO-GRUPA-34-2024-2027), past-2020-01/06/09 (github.com/ionutdd/FMI-Unibuc), past-2013-09, past-2014-02a/b/c, past-2015-02a/b (from subiecte-examene-vechi.pdf in github.com/Fusneica-FlorentinCristian/FMI-UniBuc; 17 more papers there could be added the same way). Worked solutions verified with sympy; parts on groups/permutations/ideals (not yet in the notes) have no refs.

**2026-12-10:** practice exercises no longer show the method (field `topic`) next to the title; it is now the first hint ("Method: …"), before the written hints. Code in assets/app.js (hintsOf), same in both hubs.

**Later 2026-12-09:** exercises are grouped by COURSE: each seminar/tutoring exercise is filed under the course it
practises (data/drill-lessons.js, HUB_DRILL_LESSON id → course; check.js requires an entry for every one).
Fermat/Euler and the rational root theorem are not stated in any course yet; those exercises sit under c13 / c16.

**Earlier 2026-12-09:** (1) Collage-Classes updated Algebra/Courses/Rings.pdf on 2026-12-06 (week 10): c14 grew
from 2 to 20 pages; all of them now have transcript, notes, typed slide, quiz/theory/formulas/glossary (writer-3 files).
(2) Practice page (#/drills): 349 exercises for EVERY course, seminar and tutoring 2, grouped by lesson, with levels
(Easy/Medium/Hard); the 65 exercises actually solved in the seminars/tutoring are typed out and highlighted
"From Seminar N" (field orig). Format: tools/EXERCISE-GUIDE.md; new files data/drills-11..15.js; old drills got frozen
ids so saved progress survives. check.js validates drills, skips exams/bank/index.json. Fixed the t2 p9 note
(Im f is not a system of representatives).

**Last change (2026-12-05):** exams.html also works without the local server (GitHub Pages): it reads `exams/bank/index.json` + the papers, you take a paper and mark yourself against the model answer and rubric (scores in localStorage). Run `python3 exams/make-index.py` after adding or removing a paper in exams/bank/.

**State (2026-12-04):** Algebra study hub built from the CSA/TTCS hubs, for Dumitru I. Stamate's Algebraic
Structures in Computer Science. Public repo, live on GitHub Pages: https://lensu-alex.github.io/algebra-study-hub/ (published
2026-12-04 with the user's approval; credit to Daniel Rusu on the home page). Content complete (as of 2026-12-16) for all 20 course-note documents, seminars 1-11 and tutoring 2.

- Source: handwritten notes from github.com/DanielRusu25/Collage-Classes (Algebra/) + 151fmi.com tutoring-2.pdf.
  210 pages, each shown as a typed slide (data/deck-*.js; the scan is behind
  the Original button) with a transcript (data/text-*.js) and an explanation (data/notes-*.js); KaTeX for math (offline).
- 216 quiz questions, 193 theory flashcards, 161 formula-sheet rows, 262 glossary terms, 104 practice exercises
  with hints and solutions (#/drills), 8 practice tests (exams/bank/test01-08.json, modelled on the tutoring test
  models: Diophantine equation, piecewise function, equivalence relation, powers mod n, double-inclusion proof)
  graded by the local Claude grader on port 8644.
- App code (assets/app.js, app.css, math.js, exams.html, exams/server.py, tools/*) is identical to
  ~/Projects/calculus-study-hub; course settings live in data/hub.js and assets/theme.css. Change both repos together.

**Next:** when new notes appear in the Collage-Classes repo, add them (README.txt). More past papers: translate into exams/bank/past-*.json (EXAM-GUIDE.md), then exams/make-index.py.
online; if the user gets some, translate them into exams/bank/past-*.json.

**Machine-specific:** pdfs/ and .venv exist only on the Mac (gitignored). exams/results/ is private, synced via `proj data`.

