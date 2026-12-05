// Written mock papers: Coursework Exam #2's page, a mock paper sat, typed, marked and saved, the marking schemes,
// printing, the plan; the final exam revision page, a whole-course paper, every paper's schemes and diagrams, and the final
// plan's paper steps; merging backups keeps every paper's best result and each part's newer mark; a finished paper can be
// marked later; where you lose marks (by topic, across every paper) and redoing one part; the written-answer page.
// Run after `python3 build.py`:  node tests/e2e_cw2.js
const path = require("path");
const { chromium } = require("playwright");
const REPO = path.dirname(__dirname);
const URL = process.env.CODELAB_URL || "file://" + REPO + "/dist/COMP2611-Code-Lab.html";
let fails = 0;
const check = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fails++; };
const wait = (pg, ms) => pg.waitForTimeout(ms);
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = [];
  pg.on("pageerror", (e) => errs.push(String(e)));
  // the papers follow the outline: 4 questions, 40 marks, 9 / 11 / 10 / 7 + 3 by area
  await pg.goto(URL + "#cw2"); await wait(pg, 900);
  const D = await pg.evaluate(() => {
    const c = CODELAB_DATA.cw2;
    return c.papers.map((p) => { const by = {}; p.questions.forEach((q) => q.parts.forEach((x) => { by[x.area] = (by[x.area] || 0) + x.marks; })); return { id: p.id, marks: p.marks, qs: p.questions.length, by }; });
  });
  check(D.length >= 3 && D.every((p) => p.marks === 40 && p.qs === 4 && p.by.lsq === 9 && p.by.trees === 11 && p.by.heaps === 10 && p.by.hashgraph === 7 && p.by.perf === 3), "every mock paper has 4 questions and the outline's marks per area");
  check((await pg.locator(".cw-area").count()) === 5, "the exam's page lists the five areas with their marks");
  // sit paper A: the clock, typed answers, leaving and coming back
  await pg.goto(URL + "#cw2-A"); await wait(pg, 600);
  await pg.click("[data-start]"); await wait(pg, 600);
  check(/^\d+:\d\d$/.test((await pg.locator(".cw-clock").innerText()).trim()), "the 90-minute clock runs");
  await pg.locator('.cw-part[data-id="cw2-a1b"] textarea').click(); await pg.keyboard.type("2 9 6");
  await pg.locator('.cw-part[data-id="cw2-a1a"] .ed-scroll').click();
  await pg.keyboard.insertText("Node * insertAtTail (Node * top, int n) {\n\tNode * newNode = createNode (n);\n\tif (top == NULL)\n\t\treturn newNode;\n\tNode * curr = top;\n\twhile (curr->next != NULL)\n\t\tcurr = curr->next;\n\tcurr->next = newNode;\n\treturn top;\n}\n");
  await wait(pg, 900);
  await pg.goto(URL + "#cw2"); await wait(pg, 300); await pg.goto(URL + "#cw2-A"); await wait(pg, 700);
  check((await pg.locator('.cw-part[data-id="cw2-a1b"] textarea').inputValue()) === "2 9 6", "leaving the page keeps the answers and the clock");
  // finish and mark
  await pg.click(".cw-bar [data-finish]"); await wait(pg, 200);
  await pg.click(".cw-bar [data-finish]"); await wait(pg, 700);
  check((await pg.locator(".cw-mark").count()) === (await pg.locator(".cw-part").count()), "marking shows a scheme for every part");
  for (const id of ["cw2-a1a", "cw2-a1b"]) {
    const rows = pg.locator('.cw-part[data-id="' + id + '"] .wr-sp');
    for (let i = 0; i < await rows.count(); i++) { const btns = rows.nth(i).locator("button"); await btns.nth((await btns.count()) - 1).click(); }
  }
  check((await pg.locator(".cw-totalbar .cw-total b").innerText()) === "7", "the total adds the points awarded");
  await pg.locator('.cw-part[data-id="cw2-a1a"] [data-test]').click(); await wait(pg, 400);
  check(/expected output/.test(await pg.locator('.cw-part[data-id="cw2-a1a"] .wr-tout').innerText()), "Test my code runs the typed answer against the model's output");
  await pg.locator(".cw-totalbar [data-save]").click(); await wait(pg, 700);
  const res = await pg.locator(".cw-score").innerText();
  check(/Your mark: 7\s*\/ 40/.test(res) && /Linked lists, stacks and queues\s*7 \/ 9/.test(res), "the score shows the total and each area");
  await pg.goto(URL + "#cw2"); await wait(pg, 600);
  check(/Best: 7\/40/.test(await pg.locator(".cw-papers").innerText()), "the exam's page shows the best score");
  // the schemes without sitting, and printing
  await pg.goto(URL + "#cw2-B"); await wait(pg, 500); await pg.click("[data-review]"); await wait(pg, 600);
  check((await pg.locator(".cw-ideal").count()) === (await pg.locator(".cw-part").count()), "every part's ideal answer can be read");
  await pg.goto(URL + "#cw2-C"); await wait(pg, 400); await pg.click("[data-print]"); await wait(pg, 500);
  check((await pg.locator(".cw-printable .cw-q").count()) === 4, "Print the questions lays out all four questions");
  // the plan and the home card
  await pg.goto(URL + "#path-cw2"); await wait(pg, 700);
  check((await pg.locator(".path-grp").count()) === 8 && (await pg.locator('.path-grp a[href="#cw2-A"]').count()) === 1, "the eight-day plan links to the mock papers");
  check((await pg.locator('.path-grp a[href^="#written-"]').count()) >= 10, "the plan's written-answer steps link to their questions");
  // merging a backup keeps each paper's best result from either device
  const mg = await pg.evaluate(() => {
    const here = { cw2: { att: { A: { best: 20, last: 20, n: 1, t: 100 } }, drafts: { "cw2-a1a": "mine" }, run: {}, marks: {} } };
    const backup = { cw2: { att: { A: { best: 30, last: 18, n: 3, t: 200 }, F1: { best: 25, last: 25, n: 1, t: 300 } }, drafts: { "cw2-a1a": "theirs", "fin-1-1a": "theirs" }, run: {}, marks: {} } };
    const M = CL.Progress.merge(here, backup).cw2;
    return [M.att.A.best, M.att.A.n, M.att.A.last, M.att.F1.best, M.drafts["cw2-a1a"], M.drafts["fin-1-1a"]].join(",");
  });
  check(mg === "30,3,18,25,mine,theirs", "merging a backup keeps the best result of every paper (" + mg + ")");
  // the final exam revision page and a whole-course paper
  const F = await pg.evaluate(() => CODELAB_DATA.final.papers.map((p) => { const by = {}; p.questions.forEach((q) => q.parts.forEach((x) => { by[x.area] = (by[x.area] || 0) + x.marks; })); return p.marks === 40 && p.questions.length === 4 && by.core === 10 && by.trees === 10 && by.hashgraph === 10 && by.sortperf === 10; }));
  check(F.length >= 4 && F.every(Boolean), "every whole-course paper (" + F.length + ") has 4 questions of 10 marks, one per area");
  await pg.goto(URL + "#final"); await wait(pg, 800);
  check((await pg.locator('.cw-paper a.btn.primary[href^="#final-"]').count()) === F.length && (await pg.locator('.cw-paper a.btn.primary[href^="#cw2-"]').count()) >= 3, "the final revision page lists the whole-course papers and the Coursework Exam #2 papers");
  await pg.goto(URL + "#final-F1"); await wait(pg, 600);
  await pg.click("[data-start]"); await wait(pg, 600);
  await pg.locator('.cw-part[data-id="fin-1-1a"] textarea').click(); await pg.keyboard.type("30 8 30 30");
  await wait(pg, 800);
  await pg.click(".cw-bar [data-finish]"); await wait(pg, 200); await pg.click(".cw-bar [data-finish]"); await wait(pg, 700);
  const rowsF = pg.locator('.cw-part[data-id="fin-1-1a"] .wr-sp');
  for (let i = 0; i < await rowsF.count(); i++) { const btns = rowsF.nth(i).locator("button"); await btns.nth((await btns.count()) - 1).click(); }
  await pg.locator(".cw-totalbar [data-save]").click(); await wait(pg, 700);
  const resF = await pg.locator(".cw-score").innerText();
  check(/Your mark: 3\s*\/ 40/.test(resF) && /Pointers, recursion and linked lists\s*3 \/ 10/.test(resF), "a whole-course paper is sat, marked and scored by area");
  check(/Back to Final exam revision/.test(resF), "its results lead back to the final revision page");
  // the final plan's last two weeks send the student to the whole-course papers, and sitting one ticks its step off
  await pg.goto(URL + "#path-final"); await wait(pg, 700);
  check((await pg.locator('.path-steps a[href^="#final-F"]').count()) === F.length, "the final plan links to every whole-course paper");
  check((await pg.locator('.path-steps li.ok a[href="#final-F1"]').count()) === 1 && (await pg.locator('.path-steps li.ok a[href="#final-F2"]').count()) === 0, "sitting a whole-course paper ticks off its step in the plan");
  // the newer papers: every marking scheme and diagram can be read without sitting them
  for (const id of ["F3", "F4"]) {
    await pg.goto(URL + "#final-" + id); await wait(pg, 500); await pg.click("[data-review]"); await wait(pg, 700);
    const nParts = await pg.locator(".cw-part").count();
    check(nParts === 12 && (await pg.locator(".cw-ideal").count()) === nParts, "Whole-course paper " + id.slice(1) + ": all 12 parts show their marking schemes");
    const dg = await pg.evaluate(() => { const ds = [...document.querySelectorAll(".diagram")]; return { n: ds.filter((d) => d.querySelector("svg")).length, bad: ds.some((d) => /could not be drawn/.test(d.textContent)) }; });
    check(dg.n >= 1 && !dg.bad, "Whole-course paper " + id.slice(1) + ": every diagram is drawn (" + dg.n + ")");
  }
  // where you lose marks: paper A (7/40) and paper 1 (3/40) are marked, part by part, by topic
  await pg.goto(URL + "#final"); await wait(pg, 700);
  const wk = await pg.evaluate(() => { const c = document.querySelector("#cw-weak"); return { text: c.innerText, open: c.querySelectorAll(".ws-topic[open]").length, redo: [...c.querySelectorAll(".ws-topic[open] a.ws-part")].map((a) => a.getAttribute("href")), pcs: [...c.querySelectorAll(".ws-topic .cw-area-m")].map((e) => +e.textContent.match(/(\d+)%/)[1]) }; });
  const nMarked = await pg.evaluate(() => [CODELAB_DATA.cw2.papers.find((p) => p.id === "A"), CODELAB_DATA.final.papers.find((p) => p.id === "F1")].reduce((t, p) => t + p.questions.reduce((u, q) => u + q.parts.length, 0), 0));
  check(new RegExp(nMarked + " parts you have marked, in 2 papers").test(wk.text) && wk.open === 1 && wk.redo.length >= 1 && wk.redo.every((x) => /^#redo-/.test(x)), "Where you lose marks adds up every marked part by topic and lists the parts to redo");
  check(wk.pcs.every((v, i) => i === 0 || wk.pcs[i - 1] <= v) && /Full marks so far:[^\n]*Linked lists/.test(wk.text), "its topics run weakest first, and full-mark topics share one line");
  // a finished paper waits to be marked, even after leaving the page, and keeps the points awarded so far
  await pg.goto(URL + "#final-F2"); await wait(pg, 600);
  await pg.click("[data-start]"); await wait(pg, 500);
  await pg.locator('.cw-part[data-id="fin-2-1a"] textarea').click(); await pg.keyboard.type("my answer");
  await wait(pg, 900);
  await pg.click(".cw-bar [data-finish]"); await wait(pg, 200); await pg.click(".cw-bar [data-finish]"); await wait(pg, 700);
  const b0 = pg.locator('.cw-part[data-id="fin-2-1a"] .wr-sp').first().locator("button"); await b0.nth((await b0.count()) - 1).click(); await wait(pg, 300);
  const kept = await pg.locator(".cw-totalbar .cw-total b").innerText();
  await pg.goto(URL + "#final"); await wait(pg, 500);
  check((await pg.locator('.cw-paper a.btn.primary[href="#final-F2"]').innerText()) === "Mark it", "a finished paper's card offers Mark it");
  await pg.goto(URL + "#final-F2"); await wait(pg, 700);
  check((await pg.locator(".cw-mark").count()) === 12 && /my answer/.test(await pg.locator('.cw-part[data-id="fin-2-1a"] .cw-ans-ro').innerText()) && (await pg.locator(".cw-totalbar .cw-total b").innerText()) === kept && kept !== "0", "coming back opens its marking with the answers and the points awarded (" + kept + ")");
  await pg.locator(".cw-totalbar [data-save]").click(); await wait(pg, 600);
  const b1 = pg.locator('.cw-part[data-id="fin-2-1b"] .wr-sp').first().locator("button"); await b1.nth((await b1.count()) - 1).click();
  await pg.locator(".cw-totalbar [data-save]").click(); await wait(pg, 600);
  const a2 = await pg.evaluate(() => CL.store.cw2.att.F2);
  check(a2.n === 1 && a2.best > +kept, "saving the same sitting again corrects its result without counting another sitting (n " + a2.n + ")");
  // redo one part: its question's stem and the part it builds on, then a new mark that replaces the old
  await pg.goto(URL + "#redo-cw2-a2b"); await wait(pg, 700);
  check((await pg.$$eval(".wr-plabel", (els) => els.map((e) => e.textContent).join("|"))) === "Question 2|Part (a), which this part builds on|(b)", "a redo shows the question's stem and the earlier part it builds on");
  await pg.locator("textarea.wr-ta").fill("my redo");
  await pg.click("[data-self]"); await wait(pg, 300);
  for (const r of await pg.locator(".wr-self .wr-sp").all()) { const bs = r.locator("button"); await bs.nth((await bs.count()) - 1).click(); }
  await pg.click("[data-done]"); await wait(pg, 500);
  check(/This part's mark is now 3\/3 \(it was 0\/3\)/.test(await pg.locator(".wr-score").innerText()) && (await pg.locator(".wr-ideal").count()) === 1, "marking a redo replaces the part's mark and shows the ideal answer");
  await pg.goto(URL + "#final"); await wait(pg, 600);
  check((await pg.locator('#cw-weak a[href="#redo-cw2-a2b"]').count()) === 0, "a part redone with full marks leaves the list");
  await pg.goto(URL + "#path-final"); await wait(pg, 600);
  check(await pg.evaluate(() => [...document.querySelectorAll(".path-steps a")].some((a) => /^#redo-/.test(a.getAttribute("href")) && /where you lost marks/.test(a.textContent))), "the final plan's last week has a step that opens the next part to redo");
  const mt = await pg.evaluate(() => {
    const here = { cw2: { marks: { p1: [1, 0], p2: [0, 0] }, mt: { p1: 100, p2: 300 }, redo: { p1: { n: 1, t: 100, best: 1 } } } };
    const there = { cw2: { marks: { p1: [2, 2], p2: [1, 1] }, mt: { p1: 200, p2: 50 }, redo: { p1: { n: 2, t: 200, best: 4 } } } };
    const M = CL.Progress.merge(here, there).cw2;
    return [M.marks.p1.join(""), M.marks.p2.join(""), M.redo.p1.n, M.redo.p1.best].join(",");
  });
  check(mt === "22,00,2,4", "merging a backup keeps each part's newer mark (" + mt + ")");
  // the written-answer page, which redoing a part shares, still marks and saves
  const wid = await pg.evaluate(() => CODELAB_DATA.written.find((q) => q.type !== "code").id);
  await pg.goto(URL + "#written-" + wid); await wait(pg, 700);
  await pg.locator("textarea.wr-ta").fill("my written answer");
  await pg.click("[data-self]"); await wait(pg, 300);
  const w0 = pg.locator(".wr-self .wr-sp").first().locator("button"); await w0.nth((await w0.count()) - 1).click();
  await pg.click("[data-done]"); await wait(pg, 500);
  const wr = await pg.evaluate((id) => CL.store.wr[id], wid);
  check(!!wr && wr.done === 1 && wr.ans === "my written answer" && (await pg.locator(".wr-ideal").count()) === 1 && (await pg.locator(".wr-nav a").count()) >= 2, "a written answer is marked, saved and shows its ideal answer");
  await pg.goto(URL + "#home"); await wait(pg, 900);
  check((await pg.locator('.exam-card a[href="#final"]').count()) >= 1, "the home page's final exam card links to the whole-course papers");
  check(/Parts to redo where you lost marks/.test(await pg.locator(".exam-card.final").innerText()), "and to the parts to redo");
  const ph = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  for (const r of ["#cw2-A", "#final", "#final-F2", "#final-F4", "#path-final", "#redo-cw2-a2b", "#redo-fin-3-3c"]) {
    await ph.goto(URL + r); await wait(ph, 700);
    check(await ph.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "no sideways scrolling on a phone: " + r);
  }
  for (const e of errs) console.log("  error:", e);
  check(!errs.length, "no page errors");
  await b.close();
  console.log("\n" + fails + " failures");
  process.exit(fails ? 1 : 0);
})();
