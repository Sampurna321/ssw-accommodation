# System patterns

index.html loads generated data.js before app.js. The source files use Japanese/English pairs. Day headers in course.txt contain title, page range and words. Question rows use a pipe between prompt, correct answer, two distractors and explanation. mock.txt prefixes the source day. The first 30 mock rows are knowledge, last six practical. build.py annotates Japanese with ruby. Review generated readings before pushing.

app.js persists yado1-v1 in localStorage. IDs combine zero-based day and row. Append rather than reorder unless migrating saved state. Completing all daily answers unlocks the next day regardless of score. Day 15 scores 20/30 and 4/6 separately, uses a wall-clock deadline and permits retakes. Study progress tracks completion separately from passing.
