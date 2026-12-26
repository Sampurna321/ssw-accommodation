# Yado · 宿泊１号

[Start Day 1](https://sampurna321.github.io/ssw-accommodation/)

A mobile-friendly 14-day Japanese and English course for the accommodation SSW 1 exam. The app uses original practice questions. It has no accounts. Use the same browser and device to retain progress. Clearing site data erases it.

Every day has the same steps: read a work story and 8 to 16 key ideas (`reading.txt`), learn the words (`course.txt`, extra words in `words.txt`), then practice. All days are open from the start.

Days 1–14 include 207 workplace and knowledge questions and 153 vocabulary questions. Ten mock exams have 36 questions each, 360 in total, and no question is in two exams. Students can take any exam at any time. Each exam has 30 theory questions (six per chapter, a practice design choice) and 6 practical questions.

## Learning tools

- Listen: the browser's own Japanese voice reads stories, notes, words, questions and explanations, normal or slow. Course words are read like their furigana. No audio files. Without a Japanese voice the buttons are hidden. There is no Listen button on exam questions.
- Today's review: ten questions, mistakes first, then weak points from finished days. After one round it says it is done for today.
- Fixed mistakes come back after 1 day and again after 4 days. Flashcard words come back after 1, 3, 7, 21 and 60 days.
- Review shows each day's score. A mistake counts as wrong until it was also answered correctly on later days.
- Exams start without English. The readiness goal is 3 passes in a row. Only exams without English count, and only if the exam is new or the last try was more than 14 days ago.
- Unanswered exam questions are not saved as mistakes. A running exam can be stopped. Several open tabs share the same progress.
- `test.js` fails if answers can be guessed from the length of the choices, or if too many exam answers are missing from the lessons.
- `sw.js` saves the course for use without internet. `manifest.json` lets students add it to the home screen.

## Textbook coverage

The supplied December 2024 宿泊分野 学習用テキスト stays outside this repository.

| Day | Questions | Pages | Focus |
| --- | --- | --- | --- |
| 1 | 29 | 5–10 | Availability, pricing, reservation details, changes, cancellation |
| 2 | 23 | 11–14 | Check-in, registration, keys and emergency information |
| 3 | 22 | 15–19 | Internal calls, hotel roles, concierge and room entry |
| 4 | 23 | 20–21 | Extra services, bills, payments and receipts |
| 5 | 30 | 23–27 | Target guests, B&B, walk-ins, repeat guests, deposits, direct booking, OTA, FIT and dynamic pricing |
| 6 | 27 | 27–29 | All-inclusive plans, seasonality, OCC, ADR, RevPAR and revenue management |
| 7 | 25 | 30–35 | Stakeholders, public relations, websites, SEO, social media and feedback |
| 8 | 22 | 37–43 | Greetings, posture and bows |
| 9 | 27 | 44–48 | Keigo, hospitality, guiding and accessibility |
| 10 | 20 | 49–50 | Telephone etiquette and complaints |
| 11 | 27 | 52–56 | Restaurant presentation, requests, serving food and drinks |
| 12 | 25 | 57–61 | Japanese and Western meals, placement and course order |
| 13 | 28 | 62–66 | Allergy risks, opening, closing, sanitation and terminology |
| 14 | 32 | 68–75 | Emergencies, guest safety, privacy, health, facilities and sustainability |
| Mock exams 1–10 | 36 each | All | Timed, 60 minutes, separate section scores |

## References

[CAIPT format](https://caipt.or.jp/tokuteiginou/) · [Prometric timing](https://www.prometric-jp.com/ssw/test_list/archives/12) · [Tourism Agency scoring, p. 66](https://www.mlit.go.jp/kankocho/content/001897527.pdf#page=66) · [Ministry guidance on passport requests](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000130600_00001.html)

## Maintenance

Read AGENTS.md and HANDOFF.md before editing. Serve with `python -m http.server`. No runtime dependencies. Use `python build.py` after content changes and commit data.js. `app.js`, `style.css`, `furigana.py`, `test.js`, `verify.py`, `readings.txt` and `sw.js` are the same files as in the warehouse course (`倉庫/1号`). After changing one, copy it there and test both. Course settings are in `site.js`. See memory-bank/techContext.md for test and deployment commands.

## Design rules

- Colours are variables at the top of `style.css`, with a dark set under `[data-theme="dark"]`. Use `--mark` for coloured text and borders, and `--line` only behind white text. `verify.py` checks the contrast in both modes.
- Dark mode follows the device. The moon button saves a choice in `machi-theme`, shared with the home page and the other courses.
- Daily goal: 10 answers or flashcards. The week shows study days. Missing a day has no penalty.
- After an answer the page stays at the question, and the result opens in a panel at the bottom.
- Movement is short, plays once, and is off for people who prefer less motion.
