/* We the People bell ringer engine.
   index.html sets window.BELL = { ids, assignmentId, std } from the ?r= link and shared/assignments.js.
   A link can hold one reading (?r=courts) or several (?r=courts,gault,equal). Fynn (11-15) wanted stacked
   bell ringers to be ONE assignment, so several readings = one page, one turn-in.
   Flow: type name -> for each reading: read it + 2 multiple-choice checks (a wrong pick shows a hint and reshuffles)
   + "pick the best ending" for that reading's sentence starter -> turn in.
   No typing on bell ringers except the name (Fynn, 12-01: "no bell ringers should have typing"); each reading's
   right ending is end[0] in data.js.
   Turn-in goes through shared/turnin.js (classTurnIn), so it lands on the teacher dashboard under its course/unit/day.
   Progress is kept on this Chromebook under the student's name, so they pick up where they left off. */
(function () {
  "use strict";
  const CFG = window.BELL || {};
  const ALL = window.BELL_RINGERS || {};
  const ids = (CFG.ids || (CFG.id ? [CFG.id] : [])).filter(id => ALL[id]);
  const app = document.getElementById("app"), hdr = document.getElementById("hdr");
  if (!ids.length || ids.length !== (CFG.ids || [CFG.id]).length) { app.textContent = "This bell ringer didn't load. Refresh the page."; return; }
  const parts = ids.map(id => ALL[id]);
  const MULTI = parts.length > 1;
  const meta = (window.CLASS_ASSIGNMENTS || {})[CFG.assignmentId] || {};
  const TITLE = meta.title || parts[0].title;
  const SHOWN_TITLE = MULTI ? (meta.title || parts.map(p => p.title).join(" + ")).replace(/^Days? [\d–-]+ · /, "").replace(/^Bell Ringer: /, "").replace(/ \(Reading\)$/, "") : parts[0].title;
  // Every check in order: { p: reading index, j: check index in that reading, q }. Each reading ends with its
  // "pick the best ending" check (fin: true).
  const CHECKS = []; parts.forEach((r, p) => {
    r.qs.forEach((q, j) => CHECKS.push({ p, j, q }));
    if (r.end) CHECKS.push({ p, j: r.qs.length, fin: true, q: { q: "Pick the best way to finish this sentence:", stem: r.stem, c: r.end,
      why: "That ending matches what the reading says.", hint: "Reread the reading, then pick the ending it backs up." } });
  });
  const N = CHECKS.length;            // multiple-choice checks (endings included)
  const TOTAL = N + 1;                // + turn in
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const isTest = () => !!(window.classIsTestT && window.classIsTestT());
  const nameOk = n => window.classNameState ? window.classNameState(n) === "ok" : /\S+ \S/.test(n || "");

  // ---- saved progress (per student name, on this Chromebook) ----
  const KEY = "bell:" + ids.join(",") + ":";
  let name = "";
  try { name = localStorage.getItem("site-student-name") || localStorage.getItem("bell:last-name") || ""; } catch (e) {}
  const fresh = () => ({ step: 0, wrong: Array(N).fill(0), done: false });
  let st = fresh();
  function load() { st = fresh(); if (!nameOk(name)) return; try { const v = JSON.parse(localStorage.getItem(KEY + name.toLowerCase())); if (v && typeof v === "object") st = Object.assign(fresh(), v); } catch (e) {}
    while (st.wrong.length < N) st.wrong.push(0); st.step = Math.min(st.step, N); }
  function save() { if (!nameOk(name)) return; try { localStorage.setItem(KEY + name.toLowerCase(), JSON.stringify(st)); localStorage.setItem("bell:last-name", name); } catch (e) {} }
  if (!nameOk(name) && window.classIsTestT && window.classIsTestT()) name = "Test T.";
  load();
  const welcomeBack = st.step > 0 && !st.done;
  let view = -1;   // which reading is on screen (-1 = follow the current check)

  // Which reading goes with the current step. The turn-in step shows the last reading.
  const partOfStep = () => st.step < N ? CHECKS[st.step].p : parts.length - 1;
  const shownPart = () => view >= 0 ? view : partOfStep();
  const reached = p => st.done || st.step >= N || CHECKS[st.step].p >= p;

  // ---- page frame ----
  const mins = 5 * parts.length;
  hdr.innerHTML = `<div class="in"><span class="kicker">Bell ringer · about ${mins} min</span><h1>${esc(SHOWN_TITLE)}</h1><div class="steps" id="steps"></div>
    <div class="namebar"><label for="studentName">Your name</label><input type="text" id="studentName" data-student-name="1" autocomplete="off" placeholder="Like Jordan M." value="${esc(name)}"></div></div>`;
  app.innerHTML = `${MULTI ? `<nav class="ptabs" id="ptabs" aria-label="Readings"></nav>` : ""}<div class="layout">
    <section class="card reading" id="reading"></section>
    <div class="side"><div id="figbox"></div>
      <section class="card" id="qbox"><div id="welcome"></div><div id="q"></div></section>
    </div></div>`;
  if (welcomeBack) $("welcome").innerHTML = `<div class="welcome">Welcome back! ${st.step < N ? `You're on check ${st.step + 1} of ${N}.` : "Every check is done. Just turn it in."}</div>`;

  function steps() {
    return Array.from({ length: TOTAL }, (_, k) => `<span class="${st.done || k < st.step ? "ok" : k === st.step ? "on" : ""}"></span>`).join("");
  }
  function drawReading() {
    const p = shownPart(), r = parts[p];
    const box = $("reading");
    box.className = "card reading" + (r.serious ? " serious" : "");
    box.innerHTML = `${MULTI ? `<span class="qtag">Reading ${p + 1} of ${parts.length}</span>` : ""}<div class="goal"><b>${MULTI ? "Goal" : "Today's goal"}:</b> ${esc(r.goal)}</div>${MULTI ? `<h2 class="rtitle">${esc(r.title)}</h2>` : ""}${r.html}`;
    const im = r.image;
    $("figbox").innerHTML = im ? `<figure class="fig"><div class="imgwrap"><img src="${esc(im.src)}" alt="${esc(im.caption)}" title="Click to make it bigger"></div><figcaption>${esc(im.caption)} <span class="credit">Public domain · Wikimedia Commons (${esc(im.file.replace(/\.[a-z]+$/i, ""))})</span></figcaption></figure>` : "";
    if (MULTI) {
      const cur = partOfStep();
      $("ptabs").innerHTML = parts.map((r2, k) => {
        const ok = reached(k), on = k === p;
        const doneMark = st.done || st.step >= N || (st.step < N && CHECKS[st.step].p > k) ? "✓ " : "";
        return `<button type="button" class="ptab${on ? " on" : ""}" data-p="${k}" ${ok ? "" : "disabled"} title="${ok ? "" : "Finish the reading before this one first"}">${doneMark}${k + 1}. ${esc(r2.title)}</button>`;
      }).join("") + (view >= 0 && view !== cur ? `<button type="button" class="ptab back" data-p="-1">↩ Back to my question</button>` : "");
      $("ptabs").querySelectorAll(".ptab").forEach(b => b.onclick = () => { const k = +b.dataset.p; view = k === partOfStep() ? -1 : k; drawReading(); });
    }
  }

  $("studentName").addEventListener("input", e => {
    const v = e.target.value.replace(/\s+/g, " ").trim();
    if (v === name) return;
    name = v; $("welcome").innerHTML = ""; load(); view = -1; draw();
  });

  // ---- the question box ----
  function draw() {
    $("steps").innerHTML = steps();
    drawReading();
    const box = $("q");
    if (!nameOk(name) && !isTest()) {
      box.innerHTML = `<p class="locked">Type your name at the top (first name and last initial) to start the checks.</p>`;
      return;
    }
    if (st.done) {
      box.innerHTML = `<div class="donecard"><div class="big">✅</div><h2>Nice work! <span class="stamp">✓ TURNED IN</span></h2>
        ${st.answer ? `<p>Your sentence${MULTI ? "s" : ""}:<br><i>${esc(st.answer)}</i></p>` : ""}</div>`;
      return;
    }
    if (st.step < N) {
      const c = CHECKS[st.step], q = c.q;
      const order = shuffle(q.c.map((t, k) => ({ t, k })));
      const newPart = MULTI && c.j === 0 && c.p > 0 ? `<div class="nextread">📖 New reading! Read <b>${esc(parts[c.p].title)}</b> on the left first.</div>` : "";
      box.innerHTML = `${newPart}<span class="qtag">Check ${st.step + 1} of ${N}${MULTI ? " · Reading " + (c.p + 1) : ""}${c.fin ? " · Finish the sentence" : ""}</span><div class="qtext">${esc(q.q)}</div>
        ${c.fin ? `<span class="stem" style="display:block;font-weight:700;margin:4px 0 8px">${esc(q.stem)}…</span>` : ""}
        ${order.map(o => `<button class="choice" type="button" data-k="${o.k}">${esc(o.t)}</button>`).join("")}<div id="fb"></div>`;
      box.querySelectorAll(".choice").forEach(b => b.onclick = () => answer(+b.dataset.k));
      return;
    }
    // every check done: turn in (no typing; the name is already at the top)
    box.innerHTML = `<span class="qtag">All ${N} checks done ✓</span><div class="qtext">Last step: turn it in.</div>
      <button class="btn green" id="go" type="button">Turn in</button><div class="status" id="status"></div>`;
    $("go").onclick = turnIn;
  }

  function answer(k) {
    const q = CHECKS[st.step].q;
    if (k === 0) {
      $("q").querySelectorAll(".choice").forEach(b => { b.disabled = true; if (+b.dataset.k === 0) b.classList.add("right"); });
      if (window.classProgress) { window.classProgress.total(N); window.classProgress.step("b" + st.step, !st.wrong[st.step]); }   // dashboard "working on it" box (Fynn, 12-01)
      const last = st.step === N - 1, nextNew = !last && CHECKS[st.step + 1].p !== CHECKS[st.step].p;
      $("fb").innerHTML = `<div class="fb good"><span><b>Right!</b> ${esc(q.why)}</span><button class="btn" id="nx" type="button">${nextNew ? "Next reading →" : "Next →"}</button></div>`;
      $("nx").onclick = () => { st.step++; view = -1; save(); draw(); };
    } else {
      st.wrong[st.step]++; save(); if (window.classRush) window.classRush.answer(false);
      draw();   // reshuffle, nothing left marked red
      $("fb").innerHTML = `<div class="fb try"><b>Not quite.</b> ${esc(q.hint)} The choices have been mixed up. Try again.</div>`;
    }
  }

  async function turnIn() {
    const status = $("status"), go = $("go");
    status.className = "status bad";
    if (!nameOk(name)) { status.textContent = "Type your first name and last initial at the top, like Jordan M."; $("studentName").focus(); return; }
    const full = parts.filter(r => r.end).map(r => r.stem + " " + r.end[0]).join(" / ");
    const firstTry = st.wrong.filter(x => x === 0).length;
    const answers = {
      "Standard": CFG.std || "",
      "Reading": "We the People bell ringer: " + parts.map(p => p.title).join(" + "),
      "First-try correct": firstTry + " of " + N
    };
    CHECKS.forEach((c, i) => {
      const label = (MULTI ? "Reading " + (c.p + 1) + " · " : "") + "Check " + (MULTI ? c.j + 1 : i + 1) + " · " + (c.fin ? "Finish the sentence (picked): " + c.q.stem + "…" : c.q.q);
      const pickedText = c.fin ? c.q.stem + " " + c.q.c[0] : c.q.c[0];
      answers[label] = i < st.step ? pickedText + (st.wrong[i] ? " (after " + st.wrong[i] + " wrong " + (st.wrong[i] === 1 ? "try" : "tries") + ")" : " (first try)") : "Skipped in teacher preview";
    });
    go.disabled = true; status.className = "status"; status.textContent = "Sending your work…";
    try {
      if (!window.classTurnIn) throw Error("Turn-in connection did not load. Refresh and try again; your work is saved.");
      const res = await window.classTurnIn("", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentName: name, assignmentId: CFG.assignmentId, assignmentTitle: TITLE, answers }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw Error(data.error || "Could not send your work.");
      st.done = true; st.answer = full; save(); draw();
    } catch (e) {
      status.className = "status bad"; status.textContent = e.message || "Could not turn in. Your work is saved; try again."; go.disabled = false;
    }
  }

  draw();

  // ---- picture zoom ----
  document.addEventListener("click", e => {
    const t = e.target;
    if (t.matches && t.matches(".imgwrap img")) { const z = document.createElement("div"); z.className = "zoom"; z.innerHTML = `<img src="${t.src}" alt="${esc(t.alt)}">`; z.onclick = () => z.remove(); document.body.appendChild(z); }
  });

  // ---- Start over (bottom of page): clears only this bell ringer for this name on this Chromebook ----
  $("restartBtn").onclick = () => {
    if (st.done && !isTest()) return;   // stays locked after turn-in (Fynn, 11-22); Test T. can still restart
    if (!confirm("Start over? This clears only this bell ringer's progress on this device.")) return;
    try { localStorage.removeItem(KEY + name.toLowerCase()); } catch (e) {}
    st = fresh(); view = -1; $("welcome").innerHTML = ""; draw();
  };

  // ---- Test T. hook (shared/turnin.js draws the 🧪 bar) ----
  (window.classTestHooks = window.classTestHooks || []).push({
    count: () => TOTAL + 1,
    index: () => st.done ? TOTAL : st.step,
    label: i => i < N ? (MULTI ? "Reading " + (CHECKS[i].p + 1) + " · " : "") + (CHECKS[i].fin ? "Finish the sentence" : "Check " + (CHECKS[i].j + 1)) : i === N ? "Turn in" : "Turned in",
    go: i => { if (i >= TOTAL) { st.done = true; st.answer = st.answer || "(Test T. preview)"; } else { st.done = false; st.step = i; } view = -1; save(); draw(); },
    solve: () => { if (!st.done && st.step < N) answer(0); }
  });
  if (window.classTestSkip) window.classTestSkip.refresh();
})();
