const assert = require("node:assert/strict");
const days = require("node:vm").runInNewContext(
  require("node:fs").readFileSync("data.js", "utf8") + ";days",
);
assert.equal(days.length, 15);
assert.equal(days[14].q.length, 36);
const stems = new Set();
let words = 0;
for (const d of days) {
  assert(d.q.length >= 4);
  words += d.v.length;
  for (const q of d.q) {
    assert.equal(q.length, 5);
    assert.equal(new Set(q.slice(1, 4).map((v) => v[0])).size, 3);
    assert(!stems.has(q[0][0]));
    stems.add(q[0][0]);
  }
  for (const [ja, en] of [d.title, ...d.v, ...d.q.flat()]) {
    assert(ja && en && !ja.includes("<rt></rt>"));
    assert(!/[一-龯]/.test(ja.replace(/<ruby>.*?<\/ruby>/g, "")), ja);
  }
}
console.log(words, "words and", stems.size, "distinct questions");
