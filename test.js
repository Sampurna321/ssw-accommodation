const assert = require("node:assert/strict");
const days = require("node:vm").runInNewContext(
  require("node:fs").readFileSync("data.js", "utf8") + ";days",
);
assert.equal(days.length, 15);
assert.equal(days[14].q.length, 108);
const stems = new Set();
let words = 0;
for (const d of days) {
  assert(d.q.length >= 20);
  words += d.v.length;
  for (const q of d.q) {
    assert.equal(q.length, 5);
    assert.equal(new Set(q.slice(1, 4).map((v) => v[0])).size, 3);
    assert(!stems.has(q[0][0]), q[0]);
    stems.add(q[0][0]);
  }
  for (const [ja, en] of [d.title, ...d.v, ...d.q.flat()]) {
    assert(ja && en && !ja.includes("<rt></rt>"));
    assert(!/[一-龯]/.test(ja.replace(/<ruby>.*?<\/ruby>/g, "")), ja);
  }
}
console.log(words, "words and", stems.size, "distinct questions");

const makePapers = require("./rotation");
const legacy = Array.from({ length: 36 }, (_, i) => "14-" + i);
for (let previous of [[], legacy]) {
  for (let cycle = 0; cycle < 200; cycle++) {
    const papers = makePapers(previous);
    const all = papers.flat();
    assert.equal(new Set(all).size, all.length);
    if (papers.length === 2)
      assert.equal(new Set([...previous, ...all]).size, 108);
    else assert.equal(all.length, 108);
    for (const paper of papers) {
      assert.equal(paper.length, 36);
      assert(!paper.some((k) => previous.includes(k)));
      const sections = [0, 0, 0, 0, 0, 0];
      paper.forEach((k, i) => {
        const n = Number(k.split("-")[1]);
        assert(days[14].q[n]);
        const section = Math.floor((n % 36) / 6);
        sections[section]++;
        assert.equal(section === 5, i >= 30);
        if (section < 5) {
          const d = days[14].source[n];
          assert.equal(
            [4, 7, 10, 13, 14].findIndex((end) => end > d),
            section,
          );
        }
      });
      assert(sections.every((n) => n === 6));
      previous = paper;
    }
  }
}
console.log(
  "400 rotation cycles passed, including upgrade from the original exam",
);
