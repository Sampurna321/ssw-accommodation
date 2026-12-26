// Each block of 36 in the bank contains six items per chapter and six scenarios.
// Mix three blocks, assigning one item per triplet to each paper.
function makePapers(previous = []) {
  function mix(items) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }
  const recent = new Set(previous);
  const items = (start) =>
    Array.from({ length: 3 }, (_, i) => "14-" + (start + i));
  // Learners with a pre-upgrade paper have seen exactly the first block.
  const legacy =
    recent.size === 36 && [...recent].every((k) => Number(k.slice(3)) < 36);
  const papers = Array.from({ length: legacy ? 2 : 3 }, () => ({
    knowledge: [],
    practical: [],
  }));
  for (let section = 0; section < 6; section++) {
    const part = section === 5 ? "practical" : "knowledge";
    for (let offset = 0; offset < 6; offset += 3) {
      const start = section * 6 + offset;
      if (legacy) {
        const [a, b] = mix([mix(items(start + 36)), mix(items(start + 72))]);
        const pool = [a[0], b[0], b[1], a[1], a[2], b[2]];
        papers[0][part].push(...pool.slice(0, 3));
        papers[1][part].push(...pool.slice(3));
      } else {
        for (const block of [0, 36, 72]) {
          const pool = mix(items(start + block));
          const j = pool.findIndex((k) => !recent.has(k));
          [pool[0], pool[j]] = [pool[j], pool[0]];
          pool.forEach((k, i) => papers[i][part].push(k));
        }
      }
    }
  }
  return papers.map((p) => [...mix(p.knowledge), ...mix(p.practical)]);
}
if (typeof module !== "undefined") module.exports = makePapers;
