let deck = [],
  shown = false;
const $ = (s) => document.querySelector(s),
  key = "yado1-v1";
let state = {
  done: 0,
  ruby: true,
  en: true,
  runs: {},
  miss: [],
  ...JSON.parse(localStorage.getItem(key) || "{}"),
};
let view = "home",
  day = 0,
  review = null,
  filter = "",
  timer;
const icons = {
  home: "M4 5h16v16H4ZM8 3v4m8-4v4M4 10h16M8 15l3 3 5-5",
  words: "M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-4-2-10 1v14",
  miss: "M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l3 2",
  exam: "M9 5H5v17h14V5h-4M9 3h6v4H9Zm0 10 2 2 4-4",
  lock: "M5 10h14v11H5Zm3 0V7a4 4 0 1 1 8 0v3m-4 5v2",
  go: "M4 12h16m-6-6 6 6-6 6",
  time: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
  tick: "M4 12l5 5L20 6",
  back: "M20 12H4m6 6-6-6 6-6",
  right: "M9 6l6 6-6 6",
};
const icon = (n) =>
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  icons[n] +
  '"/></svg>';
const pair = ([j, e]) =>
  '<span lang="ja">' + j + '</span><small class="en">' + e + "</small>";
const btn = (go, label, cls = "primary") =>
  '<button class="' + cls + '" data-go="' + go + '">' + label + "</button>";
const save = () => localStorage.setItem(key, JSON.stringify(state));
const progress = (a, b) =>
  '<div class="track"><div style="width:' + (a / b) * 100 + '%"></div></div>';
const title = (i) => pair(days[i].title),
  id = (d, i) => d + "-" + i;
const ref = (d) =>
  d === 14 ? "30 knowledge · 6 practical" : "Textbook pp. " + days[d].p;
const active = () => Math.min(state.done, 14);
const shuffle = () => {
  let a = [1, 2, 3];
  for (let i = 2; i; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
function controls() {
  document.body.className =
    (state.en ? "" : "noen ") + (state.ruby ? "" : "noruby");
  $("#tools").innerHTML = ["ruby", "en"]
    .map(
      (k, i) =>
        '<button aria-pressed="' +
        state[k] +
        '" data-go="' +
        k +
        '">' +
        (i ? "English" : "ふりがな") +
        "<i></i></button>",
    )
    .join("");
}
function home() {
  const n = active(),
    d = days[n],
    r = state.runs[n],
    done = state.done;
  return (
    '<section class="hero"><div class="eyebrow"><b>DAY ' +
    (n + 1) +
    "</b> 特定技能１号 · 宿泊</div><h1>" +
    title(n) +
    '</h1><div class="meta">' +
    icon("time") +
    (n === 14 ? "60" : "25") +
    " min　" +
    icon("words") +
    (n === 14
      ? "36 questions"
      : d.v.length + " words　·　" + d.q.length + " questions") +
    "</div>" +
    btn(
      "open" + n,
      (done === 15
        ? r
          ? "Resume exam"
          : "New mock exam"
        : r
          ? "Continue lesson"
          : n === 14
            ? "View mock exam"
            : "Start lesson") + icon("go"),
    ) +
    "</section>" +
    '<section class="plan"><div class="line"><h2>15-day study plan</h2><strong>' +
    done +
    " / 15 days complete</strong></div>" +
    progress(done, 15) +
    days
      .map((d, i) => {
        const cls = i < done ? "complete" : i === done ? "now" : "locked";
        return (
          '<button class="row ' +
          cls +
          '" data-go="open' +
          i +
          '" ' +
          (i > done ? "disabled" : "") +
          '><span class="num">' +
          (i < done ? icon("tick") : String(i + 1).padStart(2, "0")) +
          '</span><span class="rowtitle">' +
          title(i) +
          '</span><span class="tail">' +
          (i === done ? "<b>Current</b>" : "") +
          icon(i > done ? "lock" : "right") +
          "</span></button>"
        );
      })
      .join("") +
    "</section>"
  );
}
function vocab(d) {
  return (
    '<div class="grid">' +
    days[d].v.map((v) => "<div>" + pair(v) + "</div>").join("") +
    "</div>"
  );
}
const back = () => btn("home", icon("back") + " Study plan", "back");
function lesson() {
  const d = days[day];
  return (
    back() +
    '<section class="card"><label>Day ' +
    (day + 1) +
    "　·　" +
    ref(day) +
    "</label><h2>" +
    title(day) +
    "</h2><h3>Vocabulary · ことば</h3>" +
    vocab(day) +
    btn("cards", "Practice flashcards " + icon("words"), "back") +
    "<p>" +
    d.terms +
    " workplace questions · " +
    d.v.length +
    " vocabulary questions</p>" +
    btn("begin", "Start practice " + icon("go")) +
    "<details><summary>Study notes · ポイント</summary>" +
    d.q
      .slice(0, d.terms)
      .map((q) => "<p>" + pair(q[4]) + "</p>")
      .join("") +
    "</details>" +
    "</section>"
  );
}
function words() {
  return (
    '<h2>Vocabulary</h2><p>Search by Japanese, reading or English.</p><input type="search" placeholder="Search words…" aria-label="Search vocabulary"><div id="list">' +
    days
      .slice(0, 14)
      .map(
        (d, i) =>
          '<section class="card"><label>Day ' +
          (i + 1) +
          " · " +
          d.title[1] +
          "</label>" +
          vocab(i) +
          "</section>",
      )
      .join("") +
    "</div>"
  );
}
function addScore(r) {
  const count = (start, end) =>
    r.ids.slice(start, end).filter((_, i) => r.answers[start + i] === 1).length;
  state.history.push([count(0, 30), count(30, 36)]);
}
if (!state.history) {
  state.history = [];
  if (state.last) addScore(state.last);
}
// Extend unfinished lessons without disturbing their saved order or answers.
for (let d = 0; d < 14; d++) {
  const r = state.runs[d];
  if (!r) continue;
  for (let i = r.ids.length; i < days[d].q.length; i++) {
    r.ids.push(id(d, i));
    r.orders.push(shuffle());
  }
}
function historyList() {
  return state.history.length
    ? "<h3>Exam history · きろく</h3>" +
        state.history
          .map(
            ([k, p], i) =>
              "<p><strong>#" +
              (i + 1) +
              "　" +
              (k >= 20 && p >= 4 ? "Pass" : "Review") +
              "</strong>　Knowledge " +
              k +
              "/30 · Practical " +
              p +
              "/6</p>",
          )
          .reverse()
          .join("")
    : "";
}
function intro() {
  if (state.done < 14)
    return (
      '<section class="card"><label>Day 15 · Mock exam</label><h2>' +
      title(14) +
      "</h2><p>Finish Day 14 to unlock the 60-minute mock exam. You’ll answer 30 knowledge questions and 6 practical scenarios. Aim for at least 65% in each section.</p>" +
      btn("open" + active(), "Go to Day " + (active() + 1) + icon("go")) +
      "</section>"
    );
  return (
    '<section class="card"><label>Day 15　·　60 min</label><h2>' +
    title(14) +
    "</h2><p>Attempt #" +
    (state.history.length + 1) +
    ' · 30 knowledge questions and 6 practical scenarios.</p><p>108 questions rotate across three exams. After that, mixed sets reuse earlier questions. Consecutive exams never share a question.</p><p>Choose one of three answers. Aim for at least 65% in each section (20/30 and 4/6).</p><p>The timer continues if you leave. Unanswered questions count as incorrect. You can check and change answers before submitting. Turn off English for exam practice.</p><p lang="ja">60分で36もん。三つの中から一つえらびます。学科と実技はそれぞれ65％以上で合格です。</p>' +
    (state.runs[14]
      ? btn("resume", "Resume exam " + icon("go"))
      : btn(
          "begin",
          "Start exam #" + (state.history.length + 1) + " " + icon("go"),
        )) +
    (state.last ? btn("last", "Last results", "back") : "") +
    historyList() +
    "</section>"
  );
}
function start() {
  let ids;
  if (review) ids = [...state.miss];
  else if (day === 14) {
    if (!state.papers?.length) state.papers = makePapers(state.last?.ids);
    ids = state.papers.shift();
  } else ids = days[day].q.map((_, i) => id(day, i));
  const r = { ids, pos: 0, answers: {}, orders: ids.map(shuffle) };
  if (review) review = r;
  else {
    if (day === 14) r.until = Date.now() + 3600000;
    state.runs[day] = r;
  }
  view = "quiz";
}
const run = () => review || state.runs[day];
const question = (k) => {
  const [d, i] = k.split("-");
  return days[d].q[i];
};
function feedback(k, a) {
  const [d, i] = k.split("-").map(Number),
    q = question(k);
  return (
    '<div class="note ' +
    (a === 1 ? "good" : "bad") +
    '"><strong>' +
    (a === 1
      ? "Correct · せいかい"
      : a
        ? "Try again · もういちど"
        : "Unanswered") +
    "</strong><p>" +
    pair(q[4]) +
    "</p><label>" +
    ref(d === 14 ? days[14].source[i] : d) +
    "</label></div>"
  );
}
function quiz() {
  const r = run(),
    i = r.pos,
    k = r.ids[i],
    q = question(k),
    a = r.answers[i],
    mock = !!r.until,
    show = !mock && a;
  const final = i === r.ids.length - 1;
  return (
    back() +
    '<section class="card"><div class="line"><label>' +
    (review
      ? "Review"
      : mock
        ? i < 30
          ? "Knowledge · 学科"
          : "Practical · 実技"
        : "Day " +
          (day + 1) +
          (i === 0
            ? " · Reading"
            : i >= days[day].terms
              ? " · Vocabulary"
              : " · Practice")) +
    "</label>" +
    (mock ? '<strong id="clock"></strong>' : "") +
    "<strong>" +
    (i + 1) +
    " / " +
    r.ids.length +
    "</strong></div>" +
    progress(i + (a ? 1 : 0), r.ids.length) +
    "<h3>" +
    pair(q[0]) +
    "</h3>" +
    r.orders[i]
      .map(
        (v, j) =>
          '<button data-go="pick' +
          v +
          '" class="choice ' +
          (show
            ? v === 1
              ? "yes"
              : v === a
                ? "no"
                : ""
            : a === v
              ? "chosen"
              : "") +
          '" ' +
          (show ? "disabled" : "") +
          "><b>" +
          "ABC"[j] +
          "</b><span>" +
          pair(q[v]) +
          "</span>" +
          (show && v === 1 ? icon("tick") : "") +
          "</button>",
      )
      .join("") +
    (show ? feedback(k, a) : "") +
    '<div class="actions">' +
    (i && mock ? btn("prev", "Previous", "back") : "") +
    (mock || show
      ? btn(
          "next",
          (final ? (mock ? "Check answers" : "See results") : "Next") +
            icon("go"),
        )
      : "") +
    "</div></section>"
  );
}
function check() {
  const r = run();
  return (
    '<section class="card"><h2>Check answers</h2><p>' +
    Object.keys(r.answers).length +
    ' / 36 answered　 <strong id="clock"></strong></p><div class="jump">' +
    r.ids
      .map((k, i) => btn("jump" + i, i + 1, r.answers[i] ? "chosen" : ""))
      .join("") +
    "</div>" +
    btn("submit", "Submit exam") +
    "</section>"
  );
}
function mark(k, a) {
  state.miss = state.miss.filter((x) => x !== k);
  if (a !== 1) state.miss.push(k);
}
let result;
function finish(r) {
  result = r;
  if (r.until) {
    addScore(r);
    state.last = r;
    r.ids.forEach((k, i) => mark(k, r.answers[i]));
    day = 14;
    review = null;
  }
  if (!review) {
    delete state.runs[day];
    state.done = Math.max(state.done, day + 1);
  }
  view = "result";
}
function results() {
  const r = result,
    correct = r.ids.map((_, i) => r.answers[i] === 1),
    score = (a) => a.filter(Boolean).length;
  const a = score(correct.slice(0, 30)),
    b = score(correct.slice(30)),
    mock = r.until;
  return (
    '<section class="card"><label>' +
    (mock ? "Mock exam" : review ? "Review" : "Day " + (day + 1)) +
    " · Complete</label><h2>" +
    (mock
      ? a >= 20 && b >= 4
        ? "Practice pass"
        : "Keep practicing"
      : score(correct) + " / " + correct.length + " correct") +
    "</h2>" +
    (mock
      ? "<p>Knowledge " +
        a +
        "/30 · Practical " +
        b +
        "/6<br>Target 20/30 and 4/6</p>"
      : "") +
    (!review && day < 14
      ? btn("open" + (day + 1), "Start Day " + (day + 2) + icon("go"))
      : mock
        ? btn("exam", "Next mock exam " + icon("go"))
        : btn("home", "Study plan")) +
    " " +
    (state.miss.length ? btn("miss", "Review mistakes", "back") : "") +
    (mock
      ? "<details open><summary>Answer review</summary>" +
        r.ids
          .map((k, i) => {
            const q = question(k),
              v = r.answers[i];
            return (
              "<h3>" +
              (i + 1) +
              ". " +
              pair(q[0]) +
              "</h3>" +
              (v && v !== 1 ? "<p>Your choice · " + pair(q[v]) + "</p>" : "") +
              "<p>Answer · " +
              pair(q[1]) +
              "</p>" +
              feedback(k, v)
            );
          })
          .join("") +
        "</details>"
      : "") +
    "</section>"
  );
}
function miss() {
  return (
    '<section class="card"><h2>Mistakes · ' +
    state.miss.length +
    "</h2>" +
    (state.miss.length
      ? "<p>Answer correctly to clear a question.</p>" +
        btn("retry", "Practice mistakes " + icon("go")) +
        state.miss.map((k) => "<h3>" + pair(question(k)[0]) + "</h3>").join("")
      : "<p>No missed questions to review yet.</p>" +
        btn("home", "Study plan")) +
    "</section>"
  );
}
function tick() {
  const r = state.runs[14];
  if (!r) return;
  const t = Math.ceil((r.until - Date.now()) / 1000);
  if (t <= 0) {
    finish(r);
    render();
    return;
  }
  if ($("#clock"))
    $("#clock").textContent =
      Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}
function render() {
  clearInterval(timer);
  save();
  controls();
  const tab = ["lesson", "quiz", "result"].includes(view)
    ? review
      ? "miss"
      : day === 14
        ? "exam"
        : "home"
    : view;
  $("nav").innerHTML = Object.entries({
    home: "Study plan",
    words: "Vocabulary",
    miss: "Mistakes",
    exam: "Mock exam",
  })
    .map(([k, v]) => btn(k, icon(k) + v, tab === k ? "active" : ""))
    .join("");
  $("#main").innerHTML = {
    home,
    cards,
    words,
    miss,
    exam: intro,
    lesson,
    quiz,
    check,
    result: results,
  }[view]();
  window.scrollTo(0, 0);
  if (state.runs[14]) {
    timer = setInterval(tick, 500);
    tick();
  }
}
document.addEventListener("input", (e) => {
  if (e.target.type !== "search") return;
  filter = e.target.value.trim().toLowerCase();
  for (const section of document.querySelectorAll("#list section")) {
    const cells = [...section.querySelectorAll(".grid>div")];
    cells.forEach((c) => {
      const joined = (sel) =>
        [...c.querySelectorAll(sel)].map((x) => x.textContent).join("");
      const clone = c.cloneNode(true);
      clone.querySelectorAll("rt").forEach((x) => x.remove());
      c.hidden = ![c.textContent, joined("rt"), clone.textContent].some((s) =>
        s.toLowerCase().includes(filter),
      );
    });
    section.hidden = cells.every((c) => c.hidden);
  }
});
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-go]")?.dataset.go;
  if (!g) return;
  if (["en", "ruby"].includes(g)) {
    state[g] = !state[g];
    controls();
    save();
    return;
  }
  const r = run(),
    n = Number(g.match(/\d+/)?.[0]);
  if (["home", "miss", "exam", "words"].includes(g)) {
    view = g;
    review = null;
    if (g === "exam") day = 14;
  } else if (g.startsWith("open")) {
    day = n;
    review = null;
    view = day === 14 ? "exam" : run() ? "quiz" : "lesson";
  } else if (g === "retry") {
    review = {};
    start();
  } else if (g === "cards") {
    deck = days[day].v.map((_, i) => i);
    shown = false;
    view = "cards";
  } else if (g === "show") shown = true;
  else if (g === "known" || g === "again") {
    const first = deck.shift();
    if (g === "again") deck.push(first);
    shown = false;
    if (!deck.length) view = "lesson";
  } else if (g === "begin") start();
  else if (g === "resume") view = "quiz";
  else if (g === "last") {
    result = state.last;
    view = "result";
  } else if (g.startsWith("pick")) {
    r.answers[r.pos] = n;
    if (!r.until) mark(r.ids[r.pos], n);
  } else if (g === "prev") r.pos--;
  else if (g.startsWith("jump")) {
    r.pos = n;
    view = "quiz";
  } else if (g === "next") {
    if (r.pos < r.ids.length - 1) r.pos++;
    else if (r.until) view = "check";
    else finish(r);
  } else if (g === "submit") finish(r);
  render();
});
render();

function cards() {
  const v = days[day].v[deck[0]];
  return (
    btn("open" + day, icon("back") + " Lesson", "back") +
    '<section class="card flash"><label>Day ' +
    (day + 1) +
    " · " +
    deck.length +
    ' left</label><p>Read aloud and recall the meaning.</p><h2 lang="ja">' +
    (shown ? v[0] : v[0].replace(/<rt>.*?<\/rt>/g, "")) +
    "</h2>" +
    (shown
      ? "<p>" +
        v[1] +
        "</p>" +
        btn("again", "Repeat later", "back") +
        btn("known", "Got it " + icon("tick"))
      : btn("show", "Show reading & meaning")) +
    "</section>"
  );
}
