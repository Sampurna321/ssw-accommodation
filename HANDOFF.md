# Session handoff • 2026-12-26

Done — Yado 宿泊１号 initial release. The public site is https://sampurna321.github.io/ssw-accommodation/ on GitHub Pages from main at root. No pending deployment setup.

Read README.md for the page map and links. The private source is the 76-page bilingual 2024 宿泊 textbook in the sibling Books and Guides collection. Never publish the PDF. Course text and mock are original study materials. Page 13 needs the ministry qualification for visitors with no Japanese address, already reflected in Day 2.

Created index.html, style.css, inn.svg, app.js, course.txt, mock.txt, build.py, data.js, test.js, verify.py, preview.py and project notes. Checked the full course locally and on the public URL in a fresh Chrome profile. No account or backend. Automated readings include dictionary overrides. No independent instructor review yet.

Next step if continuing — have a Japanese hospitality instructor check nuanced wording, readings and distractors against the source, starting with Days 9 and 14. Preserve existing day and question indices. Keep future fields in separate sibling projects.

PDF extraction with MiKTeX missed Japanese glyphs. Rendered pages with pdftoppm from a temporary ASCII path were reliable.

## Expanded release • 2026-12-26

Completed 360 daily questions (207 workplace or knowledge, 153 meaning checks) with 20–32 per day. Read README.md for the page map and counts. Original exercises remain first so old question IDs survive. Cases and exams now include B&B, walk-ins, return guests, direct sales, all-inclusive plans, stakeholder relations, serving sides, cutlery signals, food storage, fire prevention and privacy. The 108 independent mock items rotate in three-paper cycles. Previous questions can reappear after a cycle. Scores persist in that browser.

Content additions are in cases.txt, definitions.txt, exams.txt and course.txt. See memory-bank/systemPatterns.md before adding items. app.js, rotation.js, index.html, build.py and data.js implement the expansion. node test.js passed 400 cycles. python verify.py checked progress migration, missed items, mock resume, score history, timeout, and a full mobile-size course. Do not assume a later perfect exam clears previous misses because the papers differ.

Next quality task is a bilingual instructor review of contextual readings, realistic distractors and source scope. No third-party validation yet. Keep the PDF private.

## Home page link • 2026-12-27

Added an "All fields" link above the header (index.html, style.css). It points to https://sampurna321.github.io/, the new home page in the sibling folder ホーム. node test.js and python verify.py passed. The home page is live and this link is published with this commit.

## Ten open mock exams and new design • 2026-12-27

Done and published on 2026-12-27 after the user approved. Ask the user before pushing later changes.

- 252 new mock questions in exams/c1–c6 (84 groups). With the first 108 they make 10 fixed exams of 36 without repeats. Old question IDs are unchanged.
- Mock exams and all 14 lessons are open at any time.
- Each day has three steps: Read, Words, Practice. The readings are in reading.txt (a story and eight notes per day, original text). Wrong answers link back to the reading.
- New engine and design in app.js, style.css, index.html, site.js, shared with 倉庫/1号. The look follows Japanese station signs.
- The user asked for the same pattern in every sector. The pattern is described in ホーム/README.md.
- Old progress moves automatically (saved data now has v: 2). rotation.js was removed.
- furigana.py and readings.txt now hold the readings that were inside build.py.
- node test.js and python verify.py pass.

Next step: a Japanese instructor should review wording and readings.

## Listening, review and checked readings • 2026-12-27

Published on 2026-12-27 after the user approved. Ask the user before pushing later changes.

- New in the shared app.js: listening, Today's review, returning mistakes and words, weak days, exam readiness, offline use (sw.js, manifest.json). See README.md.
- Furigana was compared with the readings printed in the textbooks, and the rest was read through. About 40 readings were corrected, such as 時計, 今後, 記念日 and 冷凍庫. readings.txt is now the same file in both courses.
- All questions were read against the textbook. No wrong answers were found. Question IDs are unchanged.
- node test.js and python verify.py pass.

Next step: a Japanese instructor should still review wording.

## Independent review and fixes • 2026-12-27

A fresh agent reviewed both courses. Fixed and published on 2026-12-27:

- About 80 names from the mock exams were not taught in any lesson. New notes and word lists (words.txt) now teach them.
- 63 first questions in course.txt and 7 in mock.txt have new wrong choices. Before, the longest choice was often right.
- Readiness and day scores were too kind. Lost progress with two tabs, blank exams saved as mistakes, lost keyboard focus and hidden choices on short phones are fixed.
- Question positions and right answers did not change. node test.js and python verify.py pass and now check these points.

Not done: a check by a Japanese teacher, a real phone, and a real screen reader.

## Design update: phone space, dark mode, daily goal • 2026-12-27

Published on 2026-12-27 after the user approved. Shared with 倉庫/1号, and ホーム has the same dark mode.

- One slim top bar on phones that leaves while reading, a small lesson title, and a result panel that keeps the question visible.
- Dark mode, a daily goal with a week view, a quieter mock exam block on the study plan (the exams are one tap further), short animations.
- Design rules are in README.md. node test.js and python verify.py pass.

Next step: try it on a real iPhone and Android phone. A Japanese instructor should still review wording.
