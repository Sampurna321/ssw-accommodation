# Yado · 宿泊１号

[Start Day 1](https://sampurna321.github.io/ssw-accommodation/)

A mobile-friendly 14-day Japanese and English course for the accommodation SSW 1 exam. The app uses original practice questions. It has no accounts. Use the same browser and device to retain progress. Clearing site data erases it.

Every day has the same steps: read a work story and eight key ideas (`reading.txt`), learn the words, then practice. All days are open from the start.

Days 1–14 include 207 workplace and knowledge questions and 153 vocabulary questions. Ten mock exams have 36 questions each, 360 in total, and no question is in two exams. Students can take any exam at any time. Each exam has 30 theory questions (six per chapter, a practice design choice) and 6 practical questions.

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

Read AGENTS.md and HANDOFF.md before editing. Serve with `python -m http.server`. No runtime dependencies. Use `python build.py` after content changes and commit data.js. `app.js`, `style.css`, `furigana.py`, `test.js` and `verify.py` are the same files as in the warehouse course (`倉庫/1号`). After changing one, copy it there and test both. Course settings are in `site.js`. See memory-bank/techContext.md for test and deployment commands.

