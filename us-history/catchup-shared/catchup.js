// =====================================================================
//  CATCH-UP ENGINE (Fynn, 12-10): bare-bones Level 1 path through a unit's standards.
//  One stop per standard: short brief + real source, 2 checks, 1 sentence. Strict order, no skipping.
//  Cheat guards: pasting is already off site-wide (shared/turnin.js); this page also logs every time
//  the student leaves it (other tab / app / window) and sends that log with the turn-in.
//  Wrong answer = short hint, 4-second lock, choices reshuffle (no red left behind).
//  Progress saves on this device. Test T. can skip everything (🧪 bar).
// =====================================================================
(function () {
  "use strict";
  const C = window.CATCHUP;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const isTest = () => { try { return !!(window.classIsTestT && window.classIsTestT()); } catch (e) { return false; } };
  const KEY = "catchup:" + C.assignmentId;
  const LOCK = 4;
  const N = C.stops.length;
  const fresh = () => ({ name: "", stop: -1, done: {}, wrong: {}, writing: {}, leaves: [], started: 0, turnedIn: false });
  let st;
  try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!st || typeof st !== "object" || !st.done) st = fresh();
  try {   // shared Chromebook: a different student signed in → start clean
    const now = localStorage.getItem("site-student-name") || "", short = window.classShortName || (x => x);
    if (st.name && now && short(st.name).toLowerCase() !== short(now).toLowerCase()) st = fresh();
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const app = $("app");
  let locked = false;
  try { if (window.classProgress) window.classProgress.total(N * 2); } catch (e) {}

  // ---------- Leaving-the-page log ----------
  let awayAt = 0, awayWhere = "";
  function where() {
    if (st.stop < 0) return "start screen";
    if (st.stop >= N) return "turn-in screen";
    const s = C.stops[st.stop];
    const part = s.qs.every(q => st.done[q.id]) ? "writing" : "checks";
    return s.short.split(" · ")[0] + " " + part;
  }
  let quietBlur = false;   // our own confirm() box steals focus; that isn't leaving
  function goAway() { if (quietBlur || awayAt || st.stop < 0 || st.turnedIn) return; awayAt = Date.now(); awayWhere = where(); }
  function comeBack() {
    if (!awayAt) return;
    const secs = Math.round((Date.now() - awayAt) / 1000), at = new Date(awayAt);
    awayAt = 0;
    if (secs < 2) return;   // a blink (alert, focus flicker) doesn't count
    st.leaves.push({ w: awayWhere, s: secs, t: at.toLocaleString([], { month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" }) });
    save(); paintLeaveNote();
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) goAway(); else comeBack(); });
  window.addEventListener("blur", goAway);
  window.addEventListener("focus", comeBack);
  window.addEventListener("pagehide", () => { if (awayAt) comeBack(); });
  const mmss = s => s >= 60 ? Math.floor(s / 60) + " min " + (s % 60) + " s" : s + " s";
  function leaveText() {
    const L = st.leaves || [];
    if (!L.length) return "Never left the page";
    const total = L.reduce((a, x) => a + x.s, 0);
    const list = L.map(x => x.t + " · " + x.w + " · " + mmss(x.s)).join(" | ");
    return "Left the page " + L.length + (L.length === 1 ? " time" : " times") + " · " + mmss(total) + " away in all — " + list;
  }
  function paintLeaveNote() {
    const n = $("leaveNote"); if (!n) return;
    const k = (st.leaves || []).length;
    n.hidden = !k || isTest();
    n.textContent = "You've left this page " + k + (k === 1 ? " time" : " times") + ". Your teacher sees when and for how long.";
  }

  // ---------- HUD ----------
  function hud() {
    const n = st.stop < 0 ? 0 : Math.min(st.stop, N);
    $("progressText").textContent = st.stop < 0 ? N + " stops" : st.stop >= N ? "All " + N + " stops done" : "Stop " + (st.stop + 1) + " of " + N;
    $("progressFill").style.width = Math.round(n / N * 100) + "%";
    paintLeaveNote();
  }

  // ---------- Intro ----------
  function intro() {
    app.innerHTML = `<section class="card intro">
      <p class="kicker">${esc(C.unitLine)}</p>
      <h1>${esc(C.title)}</h1>
      <p class="hook">${C.hook}</p>
      <div class="plan"><div><b>${N} stops</b><span>one for each thing you need to know</span></div><div><b>Each stop</b><span>read a little → answer 2 questions → write 1 sentence</span></div><div><b>${esc(C.minutes)} min</b><span>saves on this Chromebook</span></div></div>
      <p class="rules">✋ <b>Do it yourself.</b> You can't paste here. This page also keeps track of every time you leave it for another tab or app. Your teacher sees that.</p>
      <label for="nameBox">Your name: first name + last initial (like Jordan M.)</label>
      <input id="nameBox" maxlength="60" autocomplete="off" placeholder="First name + last initial" value="${esc(st.name)}">
      <p id="introMsg" class="msg" role="status"></p>
      <button type="button" class="go" id="startBtn">Start →</button></section>`;
    $("startBtn").onclick = () => {
      const fixed = window.classShortName ? window.classShortName($("nameBox").value) : $("nameBox").value.trim();
      if (!/^\S+ [A-Z]\.$/.test(fixed)) { $("introMsg").textContent = "Type your first name and last initial, like Jordan M."; $("introMsg").className = "msg bad"; $("nameBox").focus(); return; }
      st.name = fixed; st.stop = 0; st.started = st.started || Date.now(); save(); render(); window.scrollTo(0, 0);
    };
  }

  // ---------- One stop ----------
  function sourceHtml(s) {
    let h = "";
    if (s.table) h += `<table class="cmp"><thead><tr>${s.table.head.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th scope="row">${x}</th>`).join("")}</tr>`).join("")}</tbody></table>`;
    if (s.quotes) h += s.quotes.map(q => `<figure class="quote"><blockquote>“${esc(q.text)}”</blockquote><figcaption>— ${esc(q.who)}</figcaption><p class="plain"><b>In plain words:</b> ${q.plain}</p></figure>`).join("");
    if (s.cards) h += `<div class="cards">${s.cards.map(c => `<div class="pcard"><b>${esc(c[0])}</b><p>${c[1]}</p></div>`).join("")}</div>`;
    if (s.src) h += `<figure class="photo${s.src.tall ? " tall" : ""}${s.src.small ? " mini" : ""}"><button type="button" class="zoom" data-src="${C.img}${s.src.file}" aria-label="Make the picture bigger"><img src="${C.img}${s.src.file}" alt="${esc(s.src.alt)}" loading="eager"></button><figcaption>${s.src.cap} <span class="zhint">Tap the picture to zoom.</span></figcaption>${s.src.plain ? `<p class="plain"><b>In plain words, this page says:</b> ${s.src.plain}</p>` : ""}</figure>`;
    return h;
  }

  function stopView() {
    const s = C.stops[st.stop];
    const qDone = s.qs.filter(q => st.done[q.id]).length;
    app.innerHTML = `<section class="card stop">
      <div class="stop-top"><p class="kicker">Stop ${st.stop + 1} of ${N} · ${esc(s.short)}</p><h2>${esc(s.title)}</h2></div>
      <div class="stop-grid">
        <div class="read"><div class="brief">${s.brief}</div>${sourceHtml(s)}</div>
        <div class="work" id="work"></div>
      </div></section>`;
    app.querySelectorAll(".zoom").forEach(b => b.onclick = () => openZoom(b.dataset.src, b.querySelector("img").alt));
    const work = $("work");
    s.qs.forEach((q, i) => {
      if (i > qDone) return;
      work.appendChild(qEl(q, i, st.done[q.id]));
    });
    if (qDone >= s.qs.length) work.appendChild(writeEl(s));
  }

  function qEl(q, i, done) {
    const box = document.createElement("div");
    box.className = "q" + (done ? " done" : "");
    box.innerHTML = `<p class="qtag">Question ${i + 1} of 2${done ? ' <span class="stamp">✓ Done</span>' : ""}</p><h3>${esc(q.prompt)}</h3>`;
    if (done) { box.insertAdjacentHTML("beforeend", `<p class="answered">✓ ${esc(q.options[0])}</p>`); return box; }
    const area = document.createElement("div"); area.className = "choices";
    const fb = document.createElement("p"); fb.className = "msg"; fb.setAttribute("aria-live", "polite");
    function draw() {
      area.replaceChildren();
      shuffle(q.options.map((t, n) => ({ t, n }))).forEach(o => {
        const b = document.createElement("button"); b.type = "button"; b.className = "choice"; b.textContent = o.t;
        b.onclick = () => {
          if (locked) return;
          if (o.n === 0) {
            st.done[q.id] = true; if (window.classFirstTry) window.classFirstTry.right(q.id);
            save(); render(true);
          } else {
            st.wrong[q.id] = (st.wrong[q.id] || 0) + 1; if (window.classFirstTry) window.classFirstTry.wrong(); save();
            locked = true; area.querySelectorAll("button").forEach(x => x.disabled = true);
            let left = LOCK;
            const tick = () => {
              fb.className = "msg try";
              if (left <= 0) { locked = false; fb.textContent = "Not quite. " + q.hint + " Try again."; draw(); return; }
              fb.textContent = "Not quite. " + q.hint + " The choices will mix up. Try again in " + left + "…";
              left--; setTimeout(tick, 1000);
            };
            tick();
          }
        };
        area.appendChild(b);
      });
    }
    draw();
    box.appendChild(area); box.appendChild(fb);
    return box;
  }

  const plain = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function writeEl(s) {
    const w = s.write, id = "w_" + st.stop;
    const box = document.createElement("div"); box.className = "q write";
    box.innerHTML = `<p class="qtag">Your sentence</p>
      <label for="${id}"><b>In your own words:</b> finish the sentence with a real fact from this stop.</label>
      <p class="stem">${esc(w.stem)} …</p>
      <textarea id="${id}" rows="3" spellcheck="true" placeholder="${esc(w.stem)} …">${esc(st.writing[s.std] || "")}</textarea>
      <p class="msg" id="wmsg" role="status" aria-live="polite"></p>
      <button type="button" class="go" id="nextBtn">${st.stop === N - 1 ? "Finish →" : "Next stop →"}</button>`;
    const ta = box.querySelector("textarea");
    ta.addEventListener("input", () => { st.writing[s.std] = ta.value; save(); });
    box.querySelector("#nextBtn").onclick = () => {
      const msg = box.querySelector("#wmsg");
      const v = ta.value.trim();
      if (!isTest()) {
        if (window.classJunkStop) { const j = window.classJunkStop(ta, { starter: w.stem, prompt: w.stem }); if (j) { msg.textContent = ""; return; } /* the shared note under the box already says what to fix */ }
        if (v.length < 30) { msg.textContent = "Write a full sentence (finish the starter with a real fact)."; msg.className = "msg bad"; ta.focus(); return; }
        const stemWords = new Set(plain(w.stem).match(/[a-z']+/g) || []);
        const mine = new Set((plain(v).match(/[a-z']{3,}/g) || []).filter(x => !stemWords.has(x)));
        if (mine.size < 3) { msg.textContent = "Add more of your own words. Use a fact from this stop."; msg.className = "msg bad"; ta.focus(); return; }
        if (!w.must.some(m => plain(v).includes(plain(m)))) { msg.textContent = w.mustMsg; msg.className = "msg bad"; ta.focus(); return; }
      }
      st.writing[s.std] = v; st.stop++; save(); render(); window.scrollTo(0, 0);
    };
    return box;
  }

  // ---------- Zoom ----------
  function openZoom(src, alt) {
    const z = document.createElement("div"); z.className = "zoombox"; z.setAttribute("role", "dialog"); z.setAttribute("aria-label", "Big picture");
    z.innerHTML = `<button type="button" class="zclose">✕ Close</button><img src="${src}" alt="${esc(alt)}">`;
    const close = () => z.remove();
    z.onclick = e => { if (e.target === z || e.target.classList.contains("zclose")) close(); };
    document.addEventListener("keydown", function k(e) { if (e.key === "Escape") { close(); document.removeEventListener("keydown", k); } });
    document.body.appendChild(z); z.querySelector(".zclose").focus();
  }

  // ---------- Finish + turn in ----------
  function finish() {
    app.innerHTML = `<section class="card finale">
      <p class="kicker">Last step</p><h2>Turn it in</h2>
      <p>You finished all ${N} stops. Here's what you wrote:</p>
      <ol class="recap">${C.stops.map(s => `<li><b>${esc(s.short)}</b><span>${esc(st.writing[s.std] || "")}</span></li>`).join("")}</ol>
      <button type="button" class="go" id="sendBtn"${st.turnedIn ? " disabled" : ""}>${st.turnedIn ? "Turned in ✓" : "Turn in"}</button>
      <p id="sendMsg" class="msg${st.turnedIn ? " good" : ""}" role="status" aria-live="polite">${st.turnedIn ? "✓ Turned in. Nice work." : ""}</p>
      <p class="small">Need to fix a sentence? <button type="button" class="linkish" id="backBtn">Go back to stop ${N}</button></p></section>`;
    $("backBtn").onclick = () => { st.stop = N - 1; save(); render(); window.scrollTo(0, 0); };
    $("sendBtn").onclick = async () => {
      const msg = $("sendMsg");
      const answers = { "Standard": C.stops.map(s => s.std).join(", ") };
      const all = C.stops.flatMap(s => s.qs);
      answers["First-try correct"] = all.filter(q => !st.wrong[q.id]).length + " of " + all.length;
      answers["First-try by standard"] = C.stops.map(s => s.std + ": " + s.qs.filter(q => !st.wrong[q.id]).length + " of " + s.qs.length).join(" · ");
      answers["Left the page"] = leaveText();
      // The writing boxes are gone by now (one per stop), so the shared writing check is filled in here from its saved counts.
      try {
        const wc = JSON.parse(localStorage.getItem("writingcheck:" + location.pathname) || "{}");
        let typed = 0, pastes = 0; C.stops.forEach((s, i) => { const x = wc["w_" + i] || {}; typed += x.typed || 0; pastes += x.pastes || 0; });
        const written = C.stops.reduce((a, s) => a + (st.writing[s.std] || "").length, 0);
        answers["Writing check"] = "Typed about " + typed + " characters" + (pastes ? " · " + pastes + " paste tr" + (pastes === 1 ? "y" : "ies") + " blocked" : "") + " · final writing " + written + " characters";
      } catch (e) {}
      answers["Questions on the page"] = C.stops.map(s => s.short + ": In your own words, finish the sentence with a real fact from this stop. " + s.write.stem + " …");
      if (st.started) answers["Time from start to turn-in"] = mmss(Math.round((Date.now() - st.started) / 1000)).replace(/ \d+ s$/, "") + (Date.now() - st.started > 3 * 3600e3 ? " (done over more than one sitting)" : "");
      C.stops.forEach(s => {
        answers["Writing: " + s.short] = st.writing[s.std] || "";
        s.qs.forEach((q, i) => { answers[s.short + " · check " + (i + 1)] = q.options[0] + (st.wrong[q.id] ? " (after " + st.wrong[q.id] + " wrong " + (st.wrong[q.id] === 1 ? "try" : "tries") + ")" : " (first try)"); });
      });
      $("sendBtn").disabled = true; msg.textContent = "Sending your work…"; msg.className = "msg";
      try {
        const res = await window.classTurnIn(C.oldApi, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: st.name, assignmentId: C.assignmentId, assignmentTitle: C.title, answers }) });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Your work did not save. Try again.");
        st.turnedIn = true; save();
        msg.textContent = "✓ Turned in. Nice work."; msg.className = "msg good"; $("sendBtn").textContent = "Turned in ✓";
      } catch (err) { msg.textContent = err.message || "Could not turn in. Try again."; msg.className = "msg bad"; $("sendBtn").disabled = false; }
    };
  }

  let firstRender = true;
  function render(keepScroll) {
    if (!firstRender && $("welcome")) $("welcome").hidden = true;   // "Welcome back" only on the first screen after coming back
    firstRender = false;
    hud();
    if (st.stop < 0) return intro();
    if (st.stop >= N) return finish();
    const y = window.scrollY;
    stopView();
    if (keepScroll) { window.scrollTo(0, y); const cur = app.querySelector(".q:not(.done)"); if (cur && cur.scrollIntoView && window.innerWidth < 900) cur.scrollIntoView({ block: "center", behavior: "smooth" }); }
  }

  // Start over (small link at the very bottom; never near Turn in / Next)
  $("restartBtn").onclick = () => {
    quietBlur = true; const ok = confirm("Start over? This clears your work on this Chromebook."); setTimeout(() => { quietBlur = false; }, 300);
    if (!ok) return;
    const keep = { name: st.name, leaves: st.leaves, turnedIn: st.turnedIn && !isTest() };   // the leave log is never wiped
    st = fresh(); Object.assign(st, keep);
    if (window.classFirstTry) window.classFirstTry.reset();
    save(); render(); window.scrollTo(0, 0);
  };
  if (st.stop >= 0 && st.name) {
    const w = $("welcome");
    w.textContent = "Welcome back, " + st.name + " — you're on " + (st.stop >= N ? "the turn-in screen." : "stop " + (st.stop + 1) + " of " + N + ".");
    const b = document.createElement("button"); b.type = "button"; b.className = "notyou"; b.textContent = "Not " + st.name + "? Start fresh";
    b.onclick = () => { try { localStorage.removeItem(KEY); localStorage.removeItem("site-student-name"); } catch (e) {} if (window.classFirstTry) window.classFirstTry.reset(); location.reload(); };
    w.appendChild(b); w.hidden = false;
  }
  render();

  // ---------- Test T. skip bar (shared/turnin.js) ----------
  try {
    (window.classTestHooks = window.classTestHooks || []).push({
      count: () => N + 2,
      index: () => st.stop < 0 ? 0 : Math.min(st.stop, N) + 1,
      label: i => i === 0 ? "Start" : i <= N ? C.stops[i - 1].short : "Turn in",
      go: i => {
        if (!st.name) st.name = "Test T.";
        locked = false;
        st.stop = i === 0 ? -1 : i - 1;
        if (i > 0 && i <= N) C.stops[i - 1].qs.forEach(q => { st.done[q.id] = true; });
        if (st.stop >= 0 && !st.started) st.started = Date.now();
        save(); render(); window.scrollTo(0, 0);
      },
      solve: () => {
        const s = C.stops[st.stop]; if (!s) return;
        locked = false; s.qs.forEach(q => { st.done[q.id] = true; }); save(); render();
      }
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}
})();
