/* COMP 2611 Code Lab — written mock papers: Coursework Exam #2's page (what the course said to expect, the topics and
   their marks, its mock papers, its plan), the final exam revision page (whole-course papers, the plan, more practice),
   and the papers themselves, sat like the real thing: 4 short-answer questions, 40 marks, 90 minutes. You write every
   part, then mark it against its marking scheme (yourself, or the tutor), and see your score for each area. The
   questions are original, written for this site; none is from a past paper. */
(function (CL) {
  "use strict";
  var esc = CL.esc, LN = CL.Learn;
  CL.pages = CL.pages || {};
  // from the course's "what to expect" sheet
  var CW2 = CL.CW2 = {
    name: "Coursework Exam #2", weight: "20%", when: new Date("2026-11-17T09:00:00-04:00"), minutes: 90,
    time: "9:00 to 10:30 am", where: "JFK Auditorium", format: "4 short-answer questions, 40 marks",
    note: "You will not have to write the code of a stack or a queue, but you may need to use one to solve another problem (for example, a queue in a level-order traversal).",
    // where each area of the outline is taught
    links: {
      lsq: [["l", "c2-traversal"], ["l", "c3-insertion"], ["l", "c4-deletion"], ["l", "e1-stacks"], ["l", "e2-queues"], ["l", "e3-applications"]],
      trees: [["l", "f1-terminology"], ["l", "f2-traversals"], ["l", "f3-tree-code"], ["l", "f4-level-order-types"], ["l", "g2-insert-search"], ["l", "g3-parent-successor"], ["l", "g4-deletion"]],
      heaps: [["l", "h1-heap-arrays"], ["l", "h2-heapify-build"], ["l", "h3-delete-heapsort"], ["l", "h4-insert-priority"]],
      hashgraph: [["l", "i1-hash-tables"], ["l", "i2-probing"], ["l", "i3-chaining-strings"], ["l", "j1-graph-basics"], ["l", "j3-bfs-dfs"], ["l", "j4-dijkstra"]],
      perf: [["l", "l1-performance"], ["l", "g5-performance"]]
    },
    labs: { lsq: ["lists", "stackqueue"], trees: ["traversal", "bst"], heaps: ["heap"], hashgraph: ["hash", "graph"], perf: [] }
  };
  var TYPE = { code: "Write code", trace: "Trace", explain: "Explain", complexity: "Complexity", proof: "Proof", design: "Design" };
  function S() { return CL.store; }
  function data() { return (window.CODELAB_DATA && window.CODELAB_DATA.cw2) || { areas: [], papers: [] }; }
  function paper(id) { return data().papers.filter(function (p) { return p.id === id; })[0] || null; }
  function areaOf(id) { return data().areas.filter(function (a) { return a.id === id; })[0] || { id: id, title: id, marks: 0 }; }
  function store() {
    var s = S();
    s.cw2 = s.cw2 || {};
    ["drafts", "att", "run", "marks", "mt", "redo"].forEach(function (k) { s.cw2[k] = s.cw2[k] || {}; });
    return s.cw2;
  }
  function allParts(pp) { var out = []; pp.questions.forEach(function (q) { out = out.concat(q.parts); }); return out; }
  function lessonTitle(id) { var D = window.CODELAB_DATA, l = D.lessons[id]; return l ? l.title : id; }
  function daysTo(t) { var now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()); return Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - d0) / 86400000); }
  CW2.daysText = function () {
    var d = daysTo(CW2.when);
    return d < 0 ? "was on " + CW2.when.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" }) : d === 0 ? "is today" : d === 1 ? "is tomorrow" : "is in " + d + " days";
  };
  CW2.best = function (pid) { var a = store().att[pid]; return a ? a.best : null; };
  // where a paper's latest sitting stands: "writing" (the clock is running), "unmarked" (finished, and its answers wait
  // to be marked, even after leaving the page), or "" (no sitting, or it has been marked). Sittings finished before
  // run.marked existed count as marked when a result was saved after they ended.
  function sitting(pid) {
    var st = store(), run = st.run[pid], a = st.att[pid];
    if (!run || !run.t0) return "";
    if (!run.done) return "writing";
    return run.marked || (a && a.t >= (run.t1 || run.t0)) ? "" : "unmarked";
  }
  function sumOf(arr) { return arr.reduce(function (t, v) { return t + v; }, 0); }
  CW2.sat = function (pid) { return !!store().att[pid]; };
  function fmtClock(ms) { var neg = ms < 0, s = Math.floor(Math.abs(ms) / 1000); return (neg ? "+" : "") + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }

  // ---------------------------------------------------------------- the exam's page
  CL.pages.cw2 = { nav: "train", draw: function (ui) {
    var p = ui.page("cw-page"), h = ui.h, D = data(), st = store();
    ui.setTutor("home", "Coursework Exam #2", function () {
      return ui.progressText() + "\n\nThe student is on the Coursework Exam #2 page. The exam: " + CW2.when.toDateString() + ", " + CW2.time + ", " + CW2.where + ". " + CW2.format + ", 90 minutes. Areas and marks: " +
        D.areas.map(function (a) { return a.title + " (about " + a.marks + ")"; }).join(", ") + ". " + CW2.note;
    });
    p.innerHTML = '<div class="eyebrow">Coursework Exam #2 · ' + CW2.weight + " of your grade</div>" +
      '<h1 class="title">Coursework Exam #2 ' + esc(CW2.daysText()) + "</h1>" +
      '<p class="lede"><b>' + esc(CW2.when.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })) + ", " + esc(CW2.time) + "</b> (90 minutes), <b>" + esc(CW2.where) + "</b>. " + esc(CW2.format) + ". This page has everything for it: what is on it, three mock papers in its format, and a day-by-day plan.</p>";
    if (Date.now() > CW2.when.getTime() + CW2.minutes * 60000) {
      var over = h("a", "cw2-banner");
      over.href = "#final";
      over.innerHTML = "<b>Coursework Exam #2 is over</b><span>Its mock papers are still good practice for the final: they cover lists, trees, heaps, hashing and graphs. The final exam revision page has whole-course papers too.</span><span class=\"btn primary small\">Final exam revision</span>";
      p.appendChild(over);
    }
    // what is on it
    var on = h("section", "cw-card");
    on.innerHTML = '<h2>What is on it</h2><p class="small muted">From the course\'s "what to expect" sheet. The marks are approximate.</p>' +
      '<div class="cw-areas">' + D.areas.map(function (a) {
        return '<div class="cw-area"><div class="cw-area-h"><b>' + esc(a.title) + '</b><span class="cw-area-m">about ' + a.marks + " marks</span></div>" +
          '<div class="cw-area-bar"><i style="width:' + Math.round(100 * a.marks / 40) + '%"></i></div>' +
          '<div class="cw-area-l">' + (CW2.links[a.id] || []).map(function (x) { return '<a href="#l-' + x[1] + '">' + esc(lessonTitle(x[1])) + "</a>"; }).join("") + (CW2.labs[a.id] || []).map(function (lid) { var lb = (window.CODELAB_DATA.labs || []).filter(function (l) { return l.id === lid; })[0]; return lb ? '<a class="cw-lab" href="#lab-' + lid + '">🔬 ' + esc(lb.title) + "</a>" : ""; }).join("") + "</div></div>";
      }).join("") + "</div>" +
      '<p class="cw-nb"><b>Note from the course:</b> ' + esc(CW2.note) + "</p>";
    p.appendChild(on);
    // the mock papers
    var mp = h("section", "cw-card");
    mp.innerHTML = '<h2>Mock papers in the same format</h2><p class="small muted">Each paper has 4 questions and 40 marks, split like the real exam: Q1 linked lists, stacks and queues (9), Q2 binary trees and BSTs (11), Q3 heaps and priority queues (10), Q4 hashing and graphs (7) plus performance analysis (3). Sit one in 90 minutes, then mark it against its marking scheme. Original questions written for this site, checked by compiling every code answer.</p>' +
      paperCards(EXAMS.cw2);
    p.appendChild(mp);
    mp.addEventListener("click", function (e) { var b = e.target.closest("[data-print]"); if (b) { st.printNext = b.getAttribute("data-print"); CL.save(true); } });
    // the plan and quick practice
    var pl = h("section", "cw-card");
    var path = LN.paths().filter(function (x) { return x.id === "cw2"; })[0], pd = 0, pt = 0;
    if (path) path.groups.forEach(function (g) { pt += g.steps.length; pd += g.steps.filter(LN.stepDone).length; });
    pl.innerHTML = "<h2>Your plan, day by day</h2><p>Eight days, one area a day weighted by its marks, then the mock papers under exam conditions. Every step ticks itself off as you work.</p>" +
      (path ? '<div class="pg-planbar"><div class="bar"><i style="width:' + (pt ? Math.round(100 * pd / pt) : 0) + '%"></i></div><span>' + pd + " of " + pt + " steps done</span></div>" : "") +
      '<div class="btns"><a class="btn blue" href="#path-cw2">Open the plan</a>' + (S().path === "cw2" ? "" : '<button type="button" class="btn" data-pick>Make it my plan</button>') + '<a class="btn ghost" href="#exam" data-drill>Quick drill: multiple choice on these topics</a><a class="btn ghost" href="#written">Written answers</a></div>';
    pl.addEventListener("click", function (e) {
      if (e.target.closest("[data-pick]")) { S().path = "cw2"; CL.save(); ui.toast("Plan chosen. Its next step shows on the home page."); ui.route(); }
    });
    p.appendChild(pl);
    var adv = h("section", "cw-card");
    adv.innerHTML = '<h2>How the course says to prepare</h2><ul class="cw-list">' +
      "<li><b>Past papers.</b> The UWI Library has the 2025/2026 and 2024/2025 Semester 1 examinations; the 2023/2024 Semester 1 examination is on myeLearning. The coursework exam's questions are similar in style.</li>" +
      "<li><b>Review session.</b> The Week 11 lab sessions (including the online lab on Tuesday 10 November) review past-paper questions and questions from Labs 1 to 10.</li>" +
      "<li><b>Revise</b> the solutions to the lab sheets and the lecture slides, and attempt as many past-paper questions as you can.</li></ul>" +
      '<p class="small muted">This site has no past papers. Its mock papers and written answers are practice in the same style, and the <a href="#exam-review">exam review</a> shows how to lay out answers for full marks.</p>';
    p.appendChild(adv);
  } };

  // ---------------------------------------------------------------- the sets of written papers
  // Coursework Exam #2's mock papers, and the whole-course papers for the final. They share one store (paper and part
  // ids are unique across the sets), so progress, backups and merging treat them alike.
  function setOf(key) { return (window.CODELAB_DATA && window.CODELAB_DATA[key]) || { areas: [], papers: [] }; }
  var FINAL_LINKS = {
    core: [["l", "b1-addresses"], ["l", "b4-pitfalls"], ["l", "d1-how-recursion-works"], ["l", "d2-recursion-lists"], ["l", "c5-more-ops"]],
    trees: [["l", "f1-terminology"], ["l", "f3-tree-code"], ["l", "f4-level-order-types"], ["l", "g4-deletion"], ["l", "h2-heapify-build"], ["l", "h4-insert-priority"]],
    hashgraph: [["l", "i2-probing"], ["l", "i3-chaining-strings"], ["l", "j1-graph-basics"], ["l", "j3-bfs-dfs"], ["l", "j5-mst"]],
    sortperf: [["l", "k1-simple-sorts"], ["l", "k2-merge-sort"], ["l", "k3-quick-sort"], ["l", "m3-binary-search"], ["l", "k4-sorting-performance"]]
  };
  function exam(key, o) {
    o.key = key;
    o.data = function () { return setOf(key); };
    o.paper = function (id) { return o.data().papers.filter(function (x) { return x.id === id; })[0] || null; };
    o.area = function (id) { return o.data().areas.filter(function (a) { return a.id === id; })[0] || { id: id, title: id, marks: 0 }; };
    return o;
  }
  var EXAMS = CL.Papers = {
    cw2: exam("cw2", { hub: "#cw2", hubName: "Coursework Exam #2", route: "cw2-", plan: "#path-cw2", links: CW2.links, origin: "Original questions in the format of the course's outline",
      paperName: function (pp) { return "Mock paper " + pp.id; } }),
    final: exam("final", { hub: "#final", hubName: "Final exam revision", route: "final-", plan: "#path-final", links: FINAL_LINKS, origin: "Original questions in the short-answer style of the coursework exams",
      paperName: function (pp) { return "Whole-course paper " + pp.id.replace(/^F/, ""); } })
  };
  // the cards for a set's papers, with each one's best score; "Print it" opens the paper and prints its questions
  function paperCards(ex) {
    var st = store();
    return '<div class="cw-papers">' + ex.data().papers.map(function (pp) {
      var a = st.att[pp.id], s = sitting(pp.id);
      return '<div class="cw-paper"><div class="cw-paper-t"><b>' + esc(ex.paperName(pp)) + '</b><span class="small muted">' + pp.questions.length + " questions · " + pp.marks + " marks · " + pp.minutes + " minutes</span></div>" +
        '<div class="cw-paper-s">' + (s === "writing" ? "In progress" : s === "unmarked" ? "<b>Finished, not marked yet</b>" : a ? "Best: <b>" + a.best + "/" + pp.marks + "</b>" + (a.n > 1 ? " · sat " + a.n + " times" : "") : "Not sat yet") + "</div>" +
        '<div class="btns"><a class="btn primary" href="#' + ex.route + pp.id + '">' + (s === "writing" ? "Carry on" : s === "unmarked" ? "Mark it" : a ? "Sit it again" : "Sit it") + '</a><a class="btn ghost small" href="#' + ex.route + pp.id + '" data-print="' + pp.id + '">Print it</a></div></div>';
    }).join("") + "</div>";
  }
  function wirePrint(el) { el.addEventListener("click", function (e) { var b = e.target.closest("[data-print]"); if (b) { store().printNext = b.getAttribute("data-print"); CL.save(true); } }); }

  // ---------------------------------------------------------------- the final exam revision page
  CL.pages.final = { nav: "train", draw: function (ui) {
    var p = ui.page("cw-page"), h = ui.h, ex = EXAMS.final, F = ex.data(), when = LN.examDate(), d = daysTo(when);
    var over = Date.now() > when.getTime() + ((CL.store.goal || {}).examMin || 120) * 60000;
    ui.setTutor("home", "Final exam revision", function () {
      return ui.progressText() + "\n\nThe student is on the final exam revision page. Their final exam date (set on the Progress page): " + when.toString().slice(0, 21) +
        ". It offers whole-course practice papers in the short-answer style of the coursework exams (the official format of the final may differ), the week-by-week plan, and more practice.";
    });
    p.innerHTML = '<div class="eyebrow">Final exam revision</div><h1 class="title">' + (over ? "Your final exam has passed" : d === 0 ? "Your final exam is today" : d === 1 ? "Your final exam is tomorrow" : "Your final exam is in " + d + " days") + "</h1>" +
      '<p class="lede"><b>' + esc(when.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })) + ", " + esc(when.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })) + "</b>. " + (over ? "The papers, your marks and your last look stay here if you need them again, for a resit or a later course that builds on this one. " : "The final covers the whole course. Everything for it is here: where you lose marks, whole-course papers, the week-by-week plan, and more practice. ") + "<a href=\"#progress\">Change the date</a> if yours is different.</p>";
    var ld = lastDaysCard(ui);
    if (ld) p.appendChild(ld);
    p.appendChild(weakCard(ui));
    var mp = h("section", "cw-card");
    mp.innerHTML = "<h2>Whole-course papers</h2>" +
      '<p class="small muted">4 questions, 40 marks, 90 minutes, in the short-answer style of the coursework exams: Q1 pointers, recursion and linked lists, Q2 trees, BSTs and heaps, Q3 hashing and graphs (with spanning trees), Q4 sorting, searching and performance. The real final may be laid out differently, but its topics are the whole course. Original questions; every code answer is compiled with g++.</p>' +
      paperCards(ex) +
      "<h3>Also good practice</h3><p class=\"small\">The <a href=\"#cw2\">Coursework Exam #2 mock papers</a> cover linked lists, stacks and queues, trees, heaps, hashing and graphs in the same format.</p>" + paperCards(EXAMS.cw2);
    wirePrint(mp);
    p.appendChild(mp);
    var on = h("section", "cw-card");
    on.innerHTML = "<h2>The four areas of these papers</h2><p class=\"small muted\">Where each area is taught. <a href=\"#learn\">All lessons</a></p>" +
      '<div class="cw-areas">' + F.areas.map(function (a) {
        return '<div class="cw-area"><div class="cw-area-h"><b>' + esc(a.title) + '</b><span class="cw-area-m">' + a.marks + " marks a paper</span></div>" +
          '<div class="cw-area-l">' + (FINAL_LINKS[a.id] || []).map(function (x) { return '<a href="#l-' + x[1] + '">' + esc(lessonTitle(x[1])) + "</a>"; }).join("") + "</div></div>";
      }).join("") + "</div>";
    p.appendChild(on);
    var path = LN.paths().filter(function (x) { return x.id === "final"; })[0], pd = 0, pt = 0;
    if (path) path.groups.forEach(function (g) { pt += g.steps.length; pd += g.steps.filter(LN.stepDone).length; });
    var pl = h("section", "cw-card");
    pl.innerHTML = "<h2>The week-by-week plan</h2><p>Five weeks ending on your exam date: find your weak spots, revise each topic until it is Good, then sit full papers under time. The last three days are planned day by day. Every step ticks itself off as you work.</p>" +
      (path ? '<div class="pg-planbar"><div class="bar"><i style="width:' + (pt ? Math.round(100 * pd / pt) : 0) + '%"></i></div><span>' + pd + " of " + pt + " steps done</span></div>" : "") +
      (over ? '<p class="small muted">This plan ended with your exam.</p><div class="btns"><a class="btn blue" href="#path-final">Open the plan</a><a class="btn" href="#paths">Other study plans</a></div>' :
      '<div class="btns"><a class="btn blue" href="#path-final">Open the plan</a>' + (CL.store.path === "final" ? "" : '<button type="button" class="btn" data-pick>Make it my plan</button>') + "</div>");
    pl.addEventListener("click", function (e) { if (e.target.closest("[data-pick]")) { CL.store.path = "final"; CL.save(); ui.toast("Plan chosen. Its next step shows on the home page."); ui.route(); } });
    p.appendChild(pl);
    var more = h("section", "cw-card");
    more.innerHTML = '<h2>More practice</h2><ul class="cw-list">' +
      '<li><a href="#diag">The diagnostic test</a>: find the topics to fix first.</li>' +
      '<li><a href="#exam">Mock exams</a>: the whole course as timed multiple choice, with marks by topic.</li>' +
      '<li><a href="#lastlook">Your last look</a>: every marking-scheme point you missed, on one page.</li>' +
      '<li><a href="#written">Written answers</a>: single exam-style questions, marked against a scheme.</li>' +
      '<li><a href="#cards">Flashcards</a>: terms, costs and code, with spaced repetition.</li>' +
      '<li><a href="#boss">Boss Battles</a>: one boss per topic, then the Final Exam boss.</li>' +
      '<li><a href="#exam-review">Exam technique</a>: answer formats, handwritten C++ and timing.</li></ul>';
    p.appendChild(more);
  } };

  // ---------------------------------------------------------------- where marks are lost, and redoing one part
  // Every part marked so far, in either set of papers, counts once with its latest mark (from a sitting or a redo),
  // under the topic it tests. Redoing a part replaces its mark, so a topic climbs as its parts are put right.
  var SETS = ["final", "cw2"];
  function eachPart(fn) {
    SETS.forEach(function (k) {
      var ex = EXAMS[k];
      ex.data().papers.forEach(function (pp) { pp.questions.forEach(function (q) { q.parts.forEach(function (x) { fn({ ex: ex, pp: pp, q: q, x: x }); }); }); });
    });
  }
  function findPart(id) { var out = null; eachPart(function (r) { if (r.x.id === id) out = r; }); return out; }
  function topicTitle(t) { var x = CL.Train && CL.Train.topicById[t]; return x ? x.title : t; }
  function partName(r) { return r.ex.paperName(r.pp) + ", question " + r.q.q + " (" + r.x.part + ")"; }
  // a question's first line of text (no code, no Markdown), to recognise it by
  function gist(md) {
    var line = String(md).replace(/```[\s\S]*?```/g, "\n").split("\n").map(function (l) { return l.trim(); }).filter(Boolean)[0] || "";
    line = line.replace(/\*\*|`/g, "").replace(/^\(i\)\s*/, "");
    return line.length > 110 ? line.slice(0, 106).replace(/\s+\S*$/, "") + " …" : line;
  }
  function weakSpots() {
    var st = store(), by = {}, papers = {}, n = 0;
    eachPart(function (r) {
      var m = st.marks[r.x.id];
      if (!m || m.length !== r.x.rubric.length) return;
      r.got = sumOf(m);
      n++;
      papers[r.pp.id] = 1;
      var t = by[r.x.topic] = by[r.x.topic] || { id: r.x.topic, got: 0, of: 0, lost: [] };
      t.got += r.got; t.of += r.x.marks;
      if (r.got < r.x.marks) t.lost.push(r);
    });
    var topics = Object.keys(by).map(function (k) { return by[k]; });
    // within a topic, the part with the smallest share of its marks first; topics weakest first, then the most marks lost
    topics.forEach(function (t) { t.lost.sort(function (a, b) { return a.got / a.x.marks - b.got / b.x.marks || b.x.marks - a.x.marks; }); });
    topics.sort(function (a, b) { return a.got / a.of - b.got / b.of || (b.of - b.got) - (a.of - a.got); });
    return { n: n, papers: Object.keys(papers).length, topics: topics, by: by };
  }
  // the parts to redo, weakest topic first
  function redoQueue() { var out = []; weakSpots().topics.forEach(function (t) { out = out.concat(t.lost); }); return out; }
  EXAMS.weakSpots = weakSpots;
  EXAMS.redoQueue = redoQueue;
  // the whole-course paper to sit next: one being written or waiting to be marked, then the first one not sat yet, then
  // (of those not marked since a time) the one with the lowest best mark
  EXAMS.nextFinal = function (since) {
    var st = store(), ex = EXAMS.final, list = ex.data().papers, pick = null;
    list.forEach(function (pp) { var s = sitting(pp.id); if (!pick && s) pick = { pp: pp, text: ex.paperName(pp) + (s === "writing" ? ", which you have started" : ", which is finished and waits to be marked") }; });
    if (pick) return pick;
    var fresh = list.filter(function (pp) { return !st.att[pp.id]; })[0];
    if (fresh) return { pp: fresh, text: ex.paperName(fresh) + ", not sat yet" };
    var old = list.filter(function (pp) { var a = st.att[pp.id]; return (a.marked || a.t || 0) < (since || 0); }).sort(function (a, b) { return st.att[a.id].best - st.att[b.id].best; })[0];
    return old ? { pp: old, text: ex.paperName(old) + " again (your best so far: " + st.att[old.id].best + "/" + old.marks + ")" } : null;
  };
  function band(pc) { return pc >= 70 ? "ok" : pc >= 40 ? "mid" : "low"; }
  // the last three days and the exam's day (LN.lastDays), from the first of them to the end of the exam: today's plan
  // open, the other days a click away
  function lastDaysCard(ui) {
    var days = LN.lastDays ? LN.lastDays() : [], now = Date.now();
    if (!days.length || now < days[0].from || now >= days[days.length - 1].to) return null;
    var sec = ui.h("section", "cw-card ld-card");
    sec.id = "ld";
    sec.innerHTML = "<h2>The last three days</h2>" +
      '<p class="small muted">A short plan for each day until your exam. Its steps tick themselves off as you work, and each link opens the right paper, part or topic for you. ' +
      (CL.store.path === "final" ? "They are the last part of your plan." : 'They are also the end of the <a href="#path-final">week-by-week plan</a>.') + "</p>" +
      '<div class="ld-days">' + days.map(function (d) {
        var cur = now >= d.from && now < d.to, done = d.steps.filter(LN.stepDone).length, all = done === d.steps.length;
        return '<details class="ld-day' + (cur ? " now" : now >= d.to ? " past" : "") + (all ? " ok" : "") + '"' + (cur ? " open" : "") + "><summary>" +
          '<span class="ld-when"><b>' + esc(new Date(d.from).toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })) + "</b><span>" + esc(d.rel) + "</span></span>" +
          '<span class="ld-aim">' + esc(d.aim) + "</span>" +
          '<span class="ld-n">' + (cur ? '<span class="mchip m2">today</span>' : "") + '<span class="ld-count">' + (all ? "✓ " : "") + done + "/" + d.steps.length + "</span></span></summary>" +
          '<div class="ld-body"><p class="path-note">' + esc(d.note) + '</p><ol class="path-steps">' + d.steps.map(CL.stepRow).join("") + "</ol></div></details>";
      }).join("") + "</div>";
    CL.wireStepLinks(sec);
    return sec;
  }
  function weakCard(ui) {
    var sec = ui.h("section", "cw-card cw-weak"), w = weakSpots();
    sec.id = "cw-weak";
    if (!w.n) {
      sec.innerHTML = '<h2>Where you lose marks</h2><p class="small muted">Sit any of the papers below and mark it. This card then adds up your marks by topic across every paper you have sat, weakest first, and lists the parts to redo.</p>';
      return sec;
    }
    var lost = w.topics.reduce(function (t, x) { return t + x.lost.length; }, 0);
    var weak = w.topics.filter(function (t) { return t.lost.length; }), full = w.topics.filter(function (t) { return !t.lost.length; });
    var untested = (CL.Train ? CL.Train.topics : []).filter(function (t) { return !w.by[t.id]; }).map(function (t) { return t.title; });
    sec.innerHTML = "<h2>Where you lose marks</h2>" +
      '<p class="small muted">Your latest mark for each of the ' + w.n + " part" + (w.n > 1 ? "s" : "") + " you have marked, in " + w.papers + " paper" + (w.papers > 1 ? "s" : "") + ", added up by topic, weakest first. " +
      (lost ? "Open a topic to see the parts where you lost marks. When you redo a part, its new mark replaces the old one." : "You have full marks on every part so far.") + "</p>" +
      (weak.length ? '<div class="ws-list">' + weak.map(function (t, i) {
        var pc = Math.round(100 * t.got / t.of);
        return '<details class="ws-topic"' + (i === 0 ? " open" : "") + '><summary><span class="ws-name">' + esc(topicTitle(t.id)) + '</span><span class="cw-area-m">' + t.got + " / " + t.of + " · " + pc + "%</span>" +
          '<span class="cw-area-bar ' + band(pc) + '"><i style="width:' + pc + '%"></i></span></summary><div class="ws-body">' + topicBody(ui, t) + "</div></details>";
      }).join("") + "</div>" : "") +
      (full.length ? '<p class="small ws-full"><b>Full marks so far:</b> ' + full.map(function (t) { return esc(topicTitle(t.id)) + ' <span class="muted">(' + t.got + "/" + t.of + ")</span>"; }).join(", ") + ".</p>" : "") +
      (untested.length ? '<p class="small muted ws-untested">Not in any part you have marked yet: ' + esc(untested.join(", ")) + ".</p>" : "") +
      (lost ? '<p class="small ws-look">Every point you missed, on one page to read the evening before: <a href="#lastlook">Your last look</a>.</p>' : "");
    sec.addEventListener("click", function (e) { var a = e.target.closest("[data-train]"); if (a) { (CL.store.trainPref = CL.store.trainPref || {}).mode = a.getAttribute("data-train"); CL.save(); } });
    return sec;
  }
  function topicBody(ui, t) {
    // the lessons the lost parts point to, the ones pointed to most first
    var count = {}, order = [], D = window.CODELAB_DATA;
    t.lost.forEach(function (r) { (r.x.lessons || []).forEach(function (l) { if (!count[l]) { count[l] = 0; order.push(l); } count[l]++; }); });
    var les = order.filter(function (l) { return D.lessons[l]; }).sort(function (a, b) { return count[b] - count[a]; }).slice(0, 4);
    return '<div class="cw-k">Redo the parts where you lost marks</div><div class="ws-parts">' + t.lost.map(function (r) {
        return '<a class="ws-part" href="#redo-' + r.x.id + '"><span class="ws-got">' + r.got + "/" + r.x.marks + '</span><span class="ws-main"><b>' + esc(partName(r)) + '</b><span class="ws-gist">' + esc(gist(r.x.q)) + '</span></span><span class="btn small ws-go">Redo</span></a>';
      }).join("") + "</div>" +
      '<p class="ws-revise small">' + (les.length ? "Revise: " + les.map(function (l) { return '<a href="#l-' + l + '">' + esc(lessonTitle(l)) + "</a>"; }).join(" · ") + " · " : "") +
      '<a href="#train" data-train="' + t.id + '">Practise ' + esc(ui.lcTitle(topicTitle(t.id))) + " in the Trace Trainer</a></p>";
  }

  // redo one part: the question's stem and the earlier parts it builds on ("the tree from part (a)"), then the part,
  // answered and marked like a written answer; its new mark replaces the old one
  CL.pages["redo-"] = { nav: "train", draw: function (ui, id) {
    var r = findPart(id);
    if (!r || !CL.writtenView) return false;
    var st = store(), x = r.x, before = st.marks[x.id], was = before && before.length === x.rubric.length ? sumOf(before) : null;
    var need = {}, todo = [x];
    while (todo.length) {
      (todo.pop().q.match(/part \(([a-e])\)/g) || []).forEach(function (m) {
        var l = m.charAt(m.length - 2), y = r.q.parts.filter(function (z) { return z.part === l; })[0];
        if (l < x.part && !need[l] && y) { need[l] = 1; todo.push(y); }
      });
    }
    var context = [];
    if (r.q.stem) context.push({ label: "Question " + r.q.q, md: r.q.stem });
    r.q.parts.forEach(function (y) { if (need[y.part]) context.push({ label: "Part (" + y.part + "), which this part builds on", md: y.q }); });
    var next = redoQueue().filter(function (z) { return z.x.id !== x.id; })[0];
    CL.writtenView(ui, x, {
      eyebrow: '<a href="#final">Final exam revision</a> · Redo a part · ' + esc(topicTitle(x.topic)),
      title: "Redo: " + partName(r),
      origin: was === null ? "Not marked yet" : "Your last mark: " + was + "/" + x.marks,
      context: context,
      label: "(" + x.part + ")",
      tutor: "The student is redoing one part of " + r.ex.paperName(r.pp) + " (question " + r.q.q + ", part " + x.part + ")",
      draft: (st.redo[x.id] || {}).draft || "",
      keepDraft: function (text) { var d = st.redo[x.id] = st.redo[x.id] || {}; d.draft = text.slice(0, 6000); CL.save(true); },
      save: function (total, points) {
        var d = st.redo[x.id] = st.redo[x.id] || {}, now = Date.now(), first = !d.n;
        d.n = (d.n || 0) + 1; d.t = now; d.last = total; d.best = Math.max(d.best || 0, total);
        delete d.draft;
        st.marks[x.id] = points.slice();
        st.mt[x.id] = now;
        CL.Progress.log("w");
        // the first redo of a part counts toward the concepts of its lessons
        if (first) { var seen = {}; (x.lessons || []).forEach(function (l) { var c = LN.forLesson(l); if (c && !seen[c]) { seen[c] = 1; LN.record(c, total / x.marks >= 0.6, 1); } }); }
        CL.save();
      },
      scoreNote: function (total) { return '<div class="small ws-now">' + (was === null ? "This is now the mark for this part in Where you lose marks." : "This part's mark is now " + total + "/" + x.marks + " (it was " + was + "/" + x.marks + ").") + "</div>"; },
      nav: '<a class="btn ghost" href="#final">← Where you lose marks</a>' + (next ? '<a class="btn ghost" href="#redo-' + next.x.id + '">Next part to redo →</a>' : "<span></span>")
    });
  } };

  // ---------------------------------------------------------------- the last look: every marking-scheme point missed
  // From the latest mark of every part marked so far (a sitting or a redo): the lines of its scheme not fully earned,
  // with the part's common mistakes, by topic, weakest first. A part redone with full marks leaves the page.
  function missedOf(r) {
    var m = store().marks[r.x.id] || [];
    return r.x.rubric.map(function (ru, i) { return { pts: ru.pts, got: m[i] || 0, text: ru.text }; }).filter(function (z) { return z.got < z.pts; });
  }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  function lookTopic(t) {
    var pc = Math.round(100 * t.got / t.of);
    return '<section class="cw-card ll-topic"><h2><span>' + esc(topicTitle(t.id)) + '</span><span class="cw-area-m">' + t.got + " / " + t.of + " · " + pc + "%</span></h2>" +
      t.lost.map(function (r) {
        return '<article class="ll-part"><div class="ll-ph"><span class="ws-got">' + r.got + "/" + r.x.marks + '</span><span class="ws-main"><b>' + esc(partName(r)) + '</b><span class="ll-gist">' + esc(gist(r.x.q)) + "</span></span>" +
          '<a class="btn small ll-redo" href="#redo-' + r.x.id + '">Redo</a></div>' +
          '<div class="cw-k">The points you missed</div><ul class="ll-miss">' + missedOf(r).map(function (z) { return '<li><span class="ll-pts">' + z.got + "/" + z.pts + "</span><span>" + CL.inline(z.text) + "</span></li>"; }).join("") + "</ul>" +
          ((r.x.mistakes || []).length ? '<div class="cw-k">Mistakes to avoid</div><ul class="ll-mist">' + r.x.mistakes.map(function (m) { return "<li>" + CL.inline(m) + "</li>"; }).join("") + "</ul>" : "") +
          "</article>";
      }).join("") + "</section>";
  }
  CL.pages.lastlook = { nav: "train", draw: function (ui) {
    var p = ui.page("cw-page ll-page"), w = weakSpots(), weak = w.topics.filter(function (t) { return t.lost.length; }), nParts = 0, nPts = 0;
    weak.forEach(function (t) { t.lost.forEach(function (r) { nParts++; missedOf(r).forEach(function (z) { nPts += z.pts - z.got; }); }); });
    ui.setTutor("home", "Your last look", function () {
      return ui.progressText() + "\n\nThe student is reading their last look before the final exam: every marking-scheme point they missed on the parts of the practice papers they have marked, by topic.\n" +
        weak.map(function (t) { return topicTitle(t.id) + " (" + t.got + "/" + t.of + "):\n" + t.lost.map(function (r) { return "- " + partName(r) + ": " + gist(r.x.q) + "\n  Missed: " + missedOf(r).map(function (z) { return z.text; }).join(" | "); }).join("\n"); }).join("\n").slice(0, 7000);
    });
    var head = '<div class="eyebrow"><a href="#final">Final exam revision</a></div><h1 class="title">Your last look</h1>' +
      '<p class="lede">Every point of the marking schemes that you missed, from your latest mark on each part, by topic, weakest first. Read it the evening before your exam and again that morning. When you redo a part and earn its points, they leave this page.</p>';
    if (!w.n) {
      p.innerHTML = head + '<section class="cw-card"><h2>Nothing marked yet</h2><p>Sit a paper and mark it against its scheme. This page then lists every point you missed, so that the evening before the exam you read only what you need.</p>' +
        '<div class="btns"><a class="btn primary" href="#final">The whole-course papers</a><a class="btn" href="#exam-review">Exam technique</a></div></section>';
      return;
    }
    var untested = (CL.Train ? CL.Train.topics : []).filter(function (t) { return !w.by[t.id]; }).map(function (t) { return t.title; });
    p.innerHTML = head +
      '<div class="ll-sum"><span class="chip">' + plural(nPts, "mark") + ' missed</span><span class="chip">in ' + plural(nParts, "part") + '</span><span class="chip">' + plural(weak.length, "topic") + "</span>" +
      '<span class="small muted">from the ' + plural(w.n, "part") + " you have marked, in " + plural(w.papers, "paper") + '</span><button type="button" class="btn small ghost" data-llprint>Print it</button></div>' +
      (weak.length ? weak.map(lookTopic).join("") : '<section class="cw-card"><h2>Nothing missed</h2><p>Every part you have marked has full marks. Sit another paper to test the topics it has not covered yet.</p></section>') +
      (untested.length ? '<p class="small muted ll-untested">Not in any part you have marked yet: ' + esc(untested.join(", ")) + '. Look over their <a href="#cards">flashcards</a> or the <a href="#ref">cheat sheets</a>.</p>' : "");
    p.appendChild(CL.readMark(ui, "lastlook"));
    var pb = p.querySelector("[data-llprint]");
    if (pb) pb.addEventListener("click", function () { document.body.classList.add("ll-printing"); try { window.print(); } finally { document.body.classList.remove("ll-printing"); } });
  } };

  // ---------------------------------------------------------------- a mock paper
  function paperPage(ex) { return { nav: "train", draw: function (ui, id) {
    var pp = ex.paper(id);
    if (!pp) return false;
    var p = ui.page("cw-page cw-sit"), h = ui.h, st = store(), parts = allParts(pp);
    var run = st.run[pp.id] = st.run[pp.id] || {}, now0 = sitting(pp.id);
    var mode = now0 === "writing" ? "writing" : now0 === "unmarked" ? "marking" : "ready", review = false;
    var editors = {}, timer = null, draftT = null, marking = null;
    var printNow = st.printNext === pp.id;
    if (printNow) delete st.printNext;
    ui.setTutor("home", ex.hubName + ": " + ex.paperName(pp), function () {
      var s = ui.progressText() + "\n\nThe student is on " + ex.hubName + ", " + ex.paperName(pp) + " (4 short-answer questions, 40 marks, 90 minutes). ";
      if (mode !== "marking") return s + "They have NOT finished it: do not give answers, model answers or marking schemes; if asked, give hints about method only.";
      return s + "They have finished and are marking it against these schemes:\n" + parts.map(function (x) { return "Q" + x.qn + "(" + x.part + "), " + x.marks + " marks: " + x.q.slice(0, 300) + "\nScheme: " + x.rubric.map(function (r) { return r.pts + ": " + r.text; }).join(" | "); }).join("\n\n");
    });
    function head() {
      return '<div class="eyebrow"><a href="' + ex.hub + '">' + esc(ex.hubName) + "</a> · " + esc(ex.paperName(pp)) + "</div>" +
        '<h1 class="title">' + esc(ex.paperName(pp)) + "</h1>" +
        '<div class="wr-head"><span class="chip">4 questions</span><span class="chip">' + pp.marks + ' marks</span><span class="chip">90 minutes</span><span class="wr-orig small muted">' + esc(ex.origin) + "</span></div>";
    }
    function draw() {
      if (timer) { clearInterval(timer); timer = null; }
      editors = {};
      marking = null;
      if (mode === "ready") drawReady();
      else if (mode === "writing") drawWriting();
      else drawMarking();
    }
    ui.setCurrent({ destroy: function () { if (timer) clearInterval(timer); clearTimeout(draftT); } });
    function clearAnswers() { parts.forEach(function (x) { delete st.drafts[x.id]; }); }

    // one click handler for every state of the page
    p.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest("[data-start]")) { run = st.run[pp.id] = { t0: Date.now(), done: false }; clearAnswers(); CL.save(); mode = "writing"; draw(); window.scrollTo(0, 0); return; }
      if (t.closest("[data-print]")) { printQuestions(); return; }
      if (t.closest("[data-review]")) { review = true; mode = "marking"; draw(); window.scrollTo(0, 0); return; }
      var jq = t.closest("[data-q]");
      if (jq) { e.preventDefault(); var tq = p.querySelector("#cw-q" + jq.getAttribute("data-q")); if (tq) tq.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      var fin = t.closest("[data-finish]");
      if (fin && mode === "writing") {
        var empty = parts.filter(function (x) { return !(editors[x.id] && editors[x.id].get().trim()); }).length;
        if (empty && !fin.classList.contains("confirm")) { fin.classList.add("confirm"); fin.textContent = empty + " part" + (empty > 1 ? "s are" : " is") + " empty. Finish anyway?"; return; }
        saveDrafts();
        run.done = true; run.t1 = Date.now(); CL.save();
        review = false; mode = "marking"; draw(); window.scrollTo(0, 0);
        return;
      }
      var ab = t.closest("[data-abandon]");
      if (ab) {
        if (!ab.classList.contains("confirm")) { ab.classList.add("confirm"); ab.textContent = "This clears your answers. Sure?"; return; }
        clearAnswers(); delete st.run[pp.id]; CL.save(); location.hash = ex.hub;
        return;
      }
      var ag = t.closest("[data-again]");
      if (ag) {
        if (!run.marked && !ag.classList.contains("confirm")) { ag.classList.add("confirm"); ag.textContent = "Your marks are not saved. Clear your answers anyway?"; return; }
        clearAnswers(); run = st.run[pp.id] = {}; CL.save(); review = false; mode = "ready"; draw(); window.scrollTo(0, 0); return;
      }
      if (marking) marking(e);
    });

    // ready: the rules, then start the clock
    function drawReady() {
      var a = st.att[pp.id];
      p.innerHTML = head() +
        '<section class="cw-card cw-rules"><h2>Exam conditions</h2><ul class="cw-list">' +
        "<li>90 minutes for 40 marks: about 2 minutes a mark. The clock starts when you press Start, and keeps running if you leave the page.</li>" +
        "<li>Answer every part in its own box, as you would on paper: no notes, and no running code. Show your working: it earns method marks.</li>" +
        "<li>When you finish (or the time is up), mark each part against its marking scheme, honestly, point by point." + (CL.Tutor && CL.Tutor.ready ? " The tutor can mark it strictly for you instead." : "") + "</li>" +
        "<li>Prefer paper? Print the questions, write your answers by hand, then come back to see the schemes and mark them.</li></ul>" +
        (a ? '<p class="small">Your best so far: <b>' + a.best + "/" + pp.marks + "</b>. Sitting it again starts with empty answers.</p>" : "") +
        '<div class="btns"><button type="button" class="btn primary" data-start>▶ Start the 90 minutes</button><button type="button" class="btn" data-print>Print the questions</button><button type="button" class="btn ghost" data-review>See the marking schemes</button></div></section>' +
        '<div class="cw-printable"></div>';
      if (printNow) { printNow = false; setTimeout(printQuestions, 300); }
    }
    function printQuestions() {
      var box = p.querySelector(".cw-printable") || p.appendChild(h("div", "cw-printable"));
      box.innerHTML = "";
      box.appendChild(h("div", "cw-print-h", "<b>COMP 2611 · " + esc(ex.hubName) + " · " + esc(ex.paperName(pp)) + "</b><span>4 questions · 40 marks · 90 minutes · answer every question</span>"));
      pp.questions.forEach(function (q) { box.appendChild(questionBlock(q, false)); });
      document.body.classList.add("cw-printing");
      setTimeout(function () { try { window.print(); } catch (er) { /* printing is not available here */ } document.body.classList.remove("cw-printing"); }, 80);
    }
    function questionBlock(q, withAnswers) {
      var sec = h("section", "cw-q");
      sec.id = "cw-q" + q.q;
      var areas = [];
      q.parts.forEach(function (x) { if (areas.indexOf(x.area) < 0) areas.push(x.area); });
      sec.appendChild(h("div", "cw-qh", "<h2>Question " + q.q + '</h2><span class="chip">' + q.marks + ' marks</span><span class="cw-qa">' + areas.map(function (a) { return esc(ex.area(a).title); }).join(" · ") + "</span>"));
      if (q.stem) { var stem = CL.renderMd(q.stem, ui.mdHooks({ noRun: true })); stem.classList.add("cw-stem", "md"); sec.appendChild(stem); }
      q.parts.forEach(function (x) {
        var part = h("div", "cw-part");
        part.setAttribute("data-id", x.id);
        part.appendChild(h("div", "cw-ph", "<b>(" + esc(x.part) + ")</b><span class=\"chip\">" + x.marks + " mark" + (x.marks > 1 ? "s" : "") + '</span><span class="small muted">' + TYPE[x.type] + " · about " + x.minutes + " min</span>"));
        var qq = CL.renderMd(x.q, ui.mdHooks({ noRun: true }));
        qq.classList.add("cw-pq", "md");
        part.appendChild(qq);
        if (withAnswers) part.appendChild(answerBox(x));
        sec.appendChild(part);
      });
      return sec;
    }
    function answerBox(x) {
      var wrap = h("div", "cw-ans"), saved = st.drafts[x.id] || "", label = "Your answer to question " + x.qn + " (" + x.part + ")";
      wrap.appendChild(h("div", "cw-k", "Your answer" + (x.type === "code" ? " (code, as you would write it on paper)" : "")));
      if (x.type === "code") {
        var host = h("div", "wr-ed");
        wrap.appendChild(host);
        var ed = new CL.Editor(host, { value: saved, label: label, minLines: 9 });
        editors[x.id] = { get: function () { return ed.getValue(); } };
        ed.onChange(keepDrafts);
      } else {
        var ta = h("textarea", "wr-ta cw-ta");
        ta.rows = 7;
        ta.value = saved;
        ta.setAttribute("aria-label", label);
        ta.setAttribute("spellcheck", "true");
        ta.addEventListener("input", keepDrafts);
        wrap.appendChild(ta);
        editors[x.id] = { get: function () { return ta.value; } };
      }
      return wrap;
    }
    function saveDrafts() { Object.keys(editors).forEach(function (k) { var v = editors[k].get(); if (v) st.drafts[k] = v.slice(0, 6000); else delete st.drafts[k]; }); }
    function keepDrafts() { clearTimeout(draftT); draftT = setTimeout(function () { saveDrafts(); CL.save(true); }, 700); }

    // writing: the questions, a clock, and Finish
    function drawWriting() {
      p.innerHTML = head();
      var bar = h("div", "cw-bar");
      bar.innerHTML = '<span class="cw-clock" aria-live="off"></span><span class="cw-left small"></span><button type="button" class="btn primary small" data-finish>Finish and mark</button>';
      p.appendChild(bar);
      var nav = h("nav", "cw-jump");
      nav.setAttribute("aria-label", "Questions");
      nav.innerHTML = pp.questions.map(function (q) { return '<a href="#' + ex.route + pp.id + '" data-q="' + q.q + '">Q' + q.q + " · " + q.marks + " marks</a>"; }).join("");
      p.appendChild(nav);
      pp.questions.forEach(function (q) { p.appendChild(questionBlock(q, true)); });
      p.appendChild(h("div", "btns cw-end", '<button type="button" class="btn primary" data-finish>Finish and mark</button><button type="button" class="btn ghost" data-abandon>Stop, and clear my answers</button>'));
      var clock = bar.querySelector(".cw-clock"), left = bar.querySelector(".cw-left");
      function tick() {
        var rem = pp.minutes * 60000 - (Date.now() - run.t0);
        clock.textContent = fmtClock(rem);
        clock.classList.toggle("low", rem < 10 * 60000 && rem >= 0);
        clock.classList.toggle("over", rem < 0);
        left.textContent = rem >= 0 ? "left" : "over time: in the real exam you would have stopped";
      }
      tick();
      timer = setInterval(tick, 1000);
    }

    // marking: each part against its scheme, with the ideal answer; then the score by area
    function drawMarking() {
      var got = {};
      var kept = (!review && run.got) || {};
      parts.forEach(function (x) { var m = kept[x.id]; got[x.id] = m && m.length === x.rubric.length ? m.slice() : x.rubric.map(function () { return 0; }); });
      // the points awarded so far are kept with the sitting, so leaving the page before saving loses nothing
      function keepGot() { if (review) return; run.got = {}; parts.forEach(function (x) { run.got[x.id] = got[x.id].slice(); }); CL.save(true); }
      p.innerHTML = head();
      var used = run.t1 && run.t0 ? run.t1 - run.t0 : 0;
      p.appendChild(h("section", "cw-card cw-howmark", review ? "<h2>The marking schemes</h2><p>Every part with its marking scheme and its ideal answer. If you sat the paper on paper, mark it here: press <b>Start</b> later to type your answers instead.</p>" :
        "<h2>Now mark it</h2><p>For each part, compare your answer with the marking scheme and award a point only if your answer clearly contains it: vague or partly right statements earn nothing in the exam. The ideal answer under each scheme shows what the marker looks for." +
        (used ? " You used <b>" + fmtClock(used).replace("+", "") + "</b> of the 90 minutes." : "") + "</p>" +
        (CL.Tutor && CL.Tutor.ready ? '<div class="btns"><button type="button" class="btn blue" data-aiall>Let the tutor mark every part strictly</button><span class="small muted cw-aiprog"></span></div>' : "")));
      var totalBar = h("div", "cw-bar cw-totalbar");
      totalBar.innerHTML = '<span class="cw-total"><b>0</b> / ' + pp.marks + '</span><button type="button" class="btn primary small" data-save>Save my marks</button>';
      if (!review) p.appendChild(totalBar);
      var result = h("div", "cw-result");
      p.appendChild(result);
      var boxes = [];
      pp.questions.forEach(function (q) {
        var sec = questionBlock(q, false);
        sec.querySelectorAll(".cw-part").forEach(function (pe) {
          var x = parts.filter(function (y) { return y.id === pe.getAttribute("data-id"); })[0];
          var mb = markBox(x);
          boxes.push(mb);
          pe.appendChild(mb);
        });
        p.appendChild(sec);
      });
      p.appendChild(h("div", "btns cw-end", (review ? '<button type="button" class="btn primary" data-start>▶ Start the 90 minutes</button>' : '<button type="button" class="btn primary" data-save>Save my marks</button>') + '<a class="btn" href="' + ex.hub + '">Back to ' + esc(ex.hubName) + "</a>" + (review ? "" : '<button type="button" class="btn ghost" data-again>Sit this paper again</button>')));
      function total() { return parts.reduce(function (t, x) { return t + got[x.id].reduce(function (a, v) { return a + v; }, 0); }, 0); }
      function refresh() { var b = totalBar.querySelector(".cw-total b"); if (b) b.textContent = total(); }
      refresh();
      function markBox(x) {
        var box = h("div", "cw-mark"), ans = st.drafts[x.id] || "";
        if (!review) {
          var yours = h("div", "cw-yours");
          yours.appendChild(h("div", "cw-k", "Your answer"));
          var pre = h("pre", "cw-ans-ro" + (ans ? "" : " empty"));
          pre.textContent = ans || "(no answer)";
          yours.appendChild(pre);
          box.appendChild(yours);
        }
        var rub = h("div", "wr-self cw-rub");
        rub.innerHTML = '<div class="cw-k">Marking scheme · ' + x.marks + " mark" + (x.marks > 1 ? "s" : "") + "</div>" + x.rubric.map(function (r, i) {
          return '<div class="wr-sp"><span class="wr-sp-t">' + esc(r.text) + '<span class="wr-why" data-why="' + i + '"></span></span>' + (review ? '<span class="wr-pts">' + r.pts + (r.pts > 1 ? " marks" : " mark") + "</span>" :
            '<span class="wr-sp-b" role="group" aria-label="Marks for this point">' + Array.apply(null, Array(r.pts + 1)).map(function (_, k) { return '<button type="button" data-pid="' + x.id + '" data-i="' + i + '" data-v="' + k + '"' + (got[x.id][i] === k ? ' class="on"' : "") + ">" + k + "</button>"; }).join("") + "</span>") + "</div>";
        }).join("");
        box.appendChild(rub);
        box._part = x;
        box._setMarks = function (rows) {
          rows.forEach(function (r, i) {
            got[x.id][i] = r.got;
            var grp = rub.querySelectorAll(".wr-sp-b")[i];
            if (grp) grp.querySelectorAll("button").forEach(function (y) { y.classList.toggle("on", +y.getAttribute("data-v") === r.got); });
            var why = rub.querySelector('[data-why="' + i + '"]');
            if (why) why.textContent = r.reason || "";
          });
          refresh();
          keepGot();
        };
        var ideal = h("details", "wr-ideal cw-ideal");
        ideal.open = true;
        ideal.innerHTML = "<summary><b>The ideal answer</b></summary>";
        var md = CL.renderMd(x.answer, ui.mdHooks({ noRun: true }));
        md.classList.add("md");
        ideal.appendChild(md);
        if (x.format) ideal.insertAdjacentHTML("beforeend", "<h3>How to present it</h3><p>" + CL.inline(x.format) + "</p>");
        if (x.mistakes && x.mistakes.length) ideal.insertAdjacentHTML("beforeend", "<h3>Where marks are usually lost</h3><ul>" + x.mistakes.map(function (m) { return "<li>" + CL.inline(m) + "</li>"; }).join("") + "</ul>");
        if (x.lessons && x.lessons.length) ideal.insertAdjacentHTML("beforeend", '<p class="small">Revise: ' + x.lessons.map(function (l) { return ui.lessonLink(l); }).join(" · ") + "</p>");
        ui.wireSectionLinks(ideal);
        if (x.type === "code" && x.check && ans.trim() && !review) {
          var tb = h("div", "wr-test");
          tb.innerHTML = '<button type="button" class="btn small" data-test="' + x.id + '">Test my code</button><span class="small muted">Runs your answer with a small test program and compares its output with the model answer\'s.</span><div class="wr-tout"></div>';
          ideal.appendChild(tb);
        }
        box.appendChild(ideal);
        return box;
      }
      function save() {
        var areas = {}, t = 0, now = Date.now(), first = !run.marked;
        parts.forEach(function (x) {
          var g = sumOf(got[x.id]);
          areas[x.area] = (areas[x.area] || 0) + g;
          t += g;
          st.marks[x.id] = got[x.id].slice();
          st.mt[x.id] = now;
        });
        var a = st.att[pp.id] = st.att[pp.id] || { best: 0, n: 0 };
        // the first save of a sitting counts it; saving the same sitting again (after changing a mark) only corrects its result
        if (first) { run.base = a.best || 0; a.n = (a.n || 0) + 1; a.marked = now; }
        a.last = t; a.best = Math.max(run.base || 0, t); a.t = now; a.areas = areas; a.ms = used || 0;
        run.marked = now;
        delete run.got;
        if (first) {
          CL.Progress.log("w");
          // each part's result counts toward the concepts of its lessons, once per sitting
          var seen = {};
          parts.forEach(function (x) { (x.lessons || []).forEach(function (l) { var c = LN.forLesson(l); if (c && !seen[c]) { seen[c] = 1; LN.record(c, sumOf(got[x.id]) / x.marks >= 0.6, 1); } }); });
        }
        CL.save();
        showResult(t, areas);
      }
      function showResult(t, areas) {
        var weak = ex.data().areas.map(function (ar) { return { a: ar, pct: (areas[ar.id] || 0) / ar.marks }; }).sort(function (x, y) { return x.pct - y.pct; })[0];
        result.innerHTML = '<section class="cw-card cw-score"><h2>Your mark: <b>' + t + "</b> / " + pp.marks + ' <span class="muted">(' + Math.round(100 * t / pp.marks) + "%)</span></h2>" +
          '<div class="cw-areas">' + ex.data().areas.map(function (ar) {
            var g = areas[ar.id] || 0, pc = Math.round(100 * g / ar.marks);
            return '<div class="cw-area"><div class="cw-area-h"><b>' + esc(ar.title) + '</b><span class="cw-area-m">' + g + " / " + ar.marks + "</span></div>" + '<div class="cw-area-bar ' + (pc >= 70 ? "ok" : pc >= 40 ? "mid" : "low") + '"><i style="width:' + pc + '%"></i></div></div>';
          }).join("") + "</div>" +
          (weak && weak.pct < 0.7 ? "<p>Revise first: <b>" + esc(weak.a.title) + "</b>: " + (ex.links[weak.a.id] || []).slice(0, 4).map(function (x) { return '<a href="#l-' + x[1] + '">' + esc(lessonTitle(x[1])) + "</a>"; }).join(" · ") + "</p>" : "<p>Every area is at 70% or more. Sit another paper to make sure it holds.</p>") +
          '<p class="small">Each part\'s mark now counts in <a href="#final">Where you lose marks</a> on the Final exam revision page, which adds up every paper you have sat by topic and lists the parts to redo.</p>' +
          '<div class="btns"><a class="btn primary" href="' + ex.hub + '">Back to ' + esc(ex.hubName) + '</a><a class="btn" href="' + ex.plan + '">Your plan</a></div></section>';
        result.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      marking = function (e) {
        var b = e.target.closest("[data-v]");
        if (b && b.hasAttribute("data-pid")) {
          got[b.getAttribute("data-pid")][+b.getAttribute("data-i")] = +b.getAttribute("data-v");
          b.parentNode.querySelectorAll("button").forEach(function (y) { y.classList.toggle("on", y === b); });
          refresh();
          keepGot();
          return;
        }
        if (e.target.closest("[data-save]")) { save(); return; }
        var tb = e.target.closest("[data-test]");
        if (tb) {
          var x = parts.filter(function (y) { return y.id === tb.getAttribute("data-test"); })[0], ans = st.drafts[x.id] || "", out = tb.parentNode.querySelector(".wr-tout");
          var r = CPP.run((x.given || "") + "\n\n" + ans + "\n" + x.check + "\n", { maxSteps: 2000000 });
          var ok = r.compiled && !r.err && r.out.replace(/\s+$/, "") === x.expect.replace(/\s+$/, "");
          out.innerHTML = !r.compiled ? '<div class="errbox"><b>It does not compile.</b> ' + esc(r.err.msg) + "</div>" : ok ? '<div class="okbox"><b>✓ Your code gives the expected output.</b></div>' :
            '<div class="errbox"><b>Not the expected output.</b> Expected <code>' + esc(x.expect.trim()) + "</code>, yours gave <code>" + esc(r.out.trim() || "(nothing)") + "</code>" + (r.err ? ". " + esc(r.err.msg) : "") + "</div>";
          return;
        }
        var ai = e.target.closest("[data-aiall]");
        if (ai) tutorMarkAll(ai);
      };
      function tutorMarkAll(btn) {
        var prog = p.querySelector(".cw-aiprog"), k = 0;
        btn.disabled = true;
        function next() {
          if (k >= boxes.length) { btn.disabled = false; prog.textContent = "Done. Check the marks, then press Save my marks."; return; }
          var box = boxes[k], x = box._part, ans = st.drafts[x.id] || "";
          prog.textContent = "Marking part " + (k + 1) + " of " + boxes.length + "…";
          k++;
          if (!ans.trim()) { box._setMarks(x.rubric.map(function () { return { got: 0, reason: "No answer." }; })); next(); return; }
          var stem = pp.questions[x.qn - 1] && pp.questions[x.qn - 1].stem;
          var prompt = "You are marking a student's answer to one part of an exam-style question for COMP 2611 Data Structures (C++) at UWI.\n" +
            "Mark STRICTLY against the marking scheme. Award a scheme point only when the answer clearly and correctly contains it. Vague, partly correct, or missing statements earn 0 for that point (you may award part of a multi-mark point only when the scheme's text clearly splits). Do not award anything outside the scheme. A correct answer written in a different valid form still earns the point. Code is marked as written: do not assume missing lines.\n" +
            "Return JSON only, exactly in this shape: {\"points\": [{\"i\": 0, \"awarded\": 0, \"reason\": \"one short sentence that points at the student's own words or the missing piece\"}]}. Include one entry for every scheme point, in order.\n\n" +
            (stem ? "QUESTION STEM:\n" + stem + "\n\n" : "") + "PART (" + x.part + "), " + x.marks + " marks:\n" + x.q + "\n\nMARKING SCHEME (index: marks: what earns it):\n" + x.rubric.map(function (r, i) { return i + ": " + r.pts + ": " + r.text; }).join("\n") +
            "\n\nMODEL ANSWER (reference only):\n" + x.answer + "\n\nSTUDENT'S ANSWER:\n" + ans.slice(0, 6000);
          CL.Tutor.json(prompt, { modelTier: "default" }).then(function (j) {
            if (!j || !Array.isArray(j.points)) throw { code: "invalid_json" };
            box._setMarks(x.rubric.map(function (r, i) {
              var pnt = j.points.filter(function (y) { return +y.i === i; })[0] || {};
              return { got: Math.max(0, Math.min(r.pts, Math.round(+pnt.awarded || 0))), reason: String(pnt.reason || "").slice(0, 300) };
            }));
            next();
          }).catch(function (er) {
            btn.disabled = false;
            prog.textContent = CL.Tutor.errorText(er && er.code) + " Mark the remaining parts yourself.";
          });
        }
        next();
      }
    }
    draw();
  } }; }
  CL.pages["cw2-"] = paperPage(EXAMS.cw2);
  CL.pages["final-"] = paperPage(EXAMS.final);
})(CL);
