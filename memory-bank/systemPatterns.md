# System patterns

index.html loads generated data.js before app.js. The source files use Japanese/English pairs. Day headers in course.txt contain title, page range and words. Question rows use a pipe between prompt, correct answer, two distractors and explanation. mock.txt prefixes the source day. The first 30 mock rows are knowledge, last six practical. build.py annotates Japanese with ruby. Review generated readings before pushing.

app.js persists yado1-v1 in localStorage. IDs combine zero-based day and row. Append rather than reorder unless migrating saved state. Completing all daily answers unlocks the next day regardless of score. Day 15 scores 20/30 and 4/6 separately, uses a wall-clock deadline and permits retakes. Study progress tracks completion separately from passing.

## Expanded release

build.py assembles daily items from course.txt, then cases.txt, then definitions.txt. Each definition line maps to the word at that position in the day header. Keep those aligned. A group in cases.txt or exams.txt has one @day header with three bilingual choices and three prompt/explanation rows, in matching order. Each row uses its corresponding choice as correct. The player shuffles display order. Keep bank offsets stable or migrate state first, as inserting cases shifts vocabulary IDs.

mock.txt contains the original 36 rows. exams.txt contains two additional blocks of 36 with matching layout. rotation.js makes batches of three papers. Each contains six items from each of the five knowledge categories and six practical scenarios. For a saved pre-upgrade exam, the first two new attempts exhaust the remaining 72 questions before the next cycle. The browser stores pending papers, the current attempt, last answer review and section score pairs. Tests cover cross-cycle overlap and legacy state.

## Current structure • 2026-12-27 (replaces the rotation and Day 15 rules above)

Mock bank: days[14] holds ten blocks of 36 (30 knowledge, then 6 practical). Blocks 1–3 come from mock.txt and exams.txt, blocks 4–10 from exams/c*.txt, where each chapter file gives two groups per block. paperIds in app.js puts position p of block b in exam (b + p % 3) % 10, so the three questions that share choices are always in different exams. Append only: changing the order breaks saved mistakes.

site.js holds the storage key, line letter, exam sections and pass marks. State: done {dayIndex: true}, runs {0–13, 14 = exam, review}, exams {n: {s, tries}}, history, miss, recent, v: 2. Pages use the address hash (#day-3, #exam-2, #exams, #words, #mistakes, #quiz, #check, #result).

Lessons no longer lock. days[d].story and days[d].notes come from reading.txt. state.steps[d] = {read, words}; finishing practice sets done[d]. Extra addresses: #read-3, #words-3, #practice-3, #cards-3.
