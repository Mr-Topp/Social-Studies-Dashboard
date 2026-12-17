// =====================================================================
//  NEXT-SEMESTER SOCIOLOGY · DAILY PAGE ENGINE ("Show vs. Your Life")
//  Built 2026-12-10 from Unit 1 Day 1 (Bonanza City: Night One), after Fynn's rounds of feedback that day:
//    - no codes for Part 2: it opens at a set time (end of the episode chunk) and stays open for make-up work
//    - not overwhelming / not a worksheet: short rounds, two cards side by side ("In the show" vs. "In your life")
//    - every tap uses the day's words (the buttons carry the slide definitions)
//    - the two cards in a round match (same theme), and every answer is clear-cut
//    - "Prove it": after the label, tap the words in the card that prove it (stops whizzing through)
//    - examples on the "Your call" screen (copying an example is blocked)
//    - Start over link at the bottom of the page
//  Each day's page sets window.DAY (see a day's day.js) and loads this file.
//
//  Flow (strict order, saves on this Chromebook): Start → Pick a side (locks in) → Watch (Part 2 opens at DAY.open)
//  → Pick again → Show vs. Your Life (need DAY.needRight rounds with BOTH cards fully right; a miss = new round;
//  2 misses = word help opens; 3 misses = "See your teacher" + teacher code) → Your call (writing with a Level 2 gate)
//  → Turn in. Leaving the page locks it (teacher code). Paste is blocked site-wide; a "Copy/AI?" flag goes to the
//  dashboard. Test T. can skip everything.
// =====================================================================
(function () {
  "use strict";
  const D = window.DAY;
  if (!D) return;
  const OLD_API = "https://fynn-class-assignment-submissions-20261024.neotboy.chatgpt.site/api/submit";
  // SHA-256 of Fynn's teacher code (same code as Day 1). Not the code itself.
  const TEACHER_CODE_HASH = "a5f643933b06668a9f74e6a6d378d41da76b4a7048fbabfd493c005eb2547a2e";
  const NEED_RIGHT = D.needRight || 4;
  const RETEACH_AT = 2, STUCK_AT = 3;
  const OPEN_H = D.open[0], OPEN_M = D.open[1];
  const OPEN_TXT = OPEN_H + ":" + String(OPEN_M).padStart(2, "0");
  const ROUNDS = D.rounds;
  const LABELS = D.labels;            // { key: { t, small, why } } — the buttons on both cards
  const LKEYS = Object.keys(LABELS);
  const SIDES = D.sides;

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const isTest = () => { try { return !!(window.classIsTestT && window.classIsTestT()); } catch (e) { return false; } };
  const clock = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  async function sha(s) {
    try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
    catch (e) { return ""; }
  }

  const STEPS = D.noWatch ? ["Start", "Pick a side", "Part 1 ✓", "Locked in", D.roundsName, "Your call", "Turn in"]
    : ["Start", "Pick a side", "Watch", "Pick again", D.roundsName, "Your call", "Turn in"];
  const S = { START: 0, PICK: 1, WATCH: 2, REPICK: 3, ZOOM: 4, WRITE: 5, DONE: 6 };
  const LOCKED_SCREENS = [S.PICK, S.REPICK, S.ZOOM, S.WRITE, S.DONE];

  // ---------------- Saved state ----------------
  function fresh() {
    return { step: 0, name: "", side1: "", side1At: 0, side2: "", switchWhy: "", order: shuffle(ROUNDS.map(m => m.id)), pick: {}, ytK: "",
      right: [], misses: [], firstTry: {}, opts: {}, reteach: false, stuck: 0, stuckOpen: false, writing: "",
      locks: [], lockOpen: false, partTwoBy: "", turnedIn: false, bursts: 0 };
  }
  let st;
  try { st = JSON.parse(localStorage.getItem(D.key)); } catch (e) {}
  if (!st || typeof st !== "object" || !Array.isArray(st.order) || !st.pick) st = fresh();
  const save = () => { try { localStorage.setItem(D.key, JSON.stringify(st)); } catch (e) {} };

  // ---------------- Full screen + lock ----------------
  function goFull() { try { if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {} }
  function leaveFull() { try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); } catch (e) {} }
  let pauseLock = false;
  const armed = () => !pauseLock && !isTest() && !st.turnedIn && LOCKED_SCREENS.includes(st.step) && st.step !== S.DONE;
  let leavingOnPurpose = false;
  function lockIt(why) {
    if (!armed() || st.lockOpen) return;
    st.lockOpen = true; st.locks.push(clock() + " (" + why + ")"); save();
    try { if (window.classProgress) window.classProgress.poke(); } catch (e) {}
    showLock();
  }
  function showLock() {
    if (!st.lockOpen || $("lockout")) return;
    const box = document.createElement("div"); box.id = "lockout"; box.setAttribute("role", "alertdialog"); box.setAttribute("aria-live", "assertive");
    box.innerHTML = '<div class="lk"><h2>🔒 Paused</h2><p><b>You left the assignment.</b> This page stays locked until your teacher unlocks it.</p>' +
      '<p>Raise your hand. Your teacher will type the code.</p><p><input id="lkCode" inputmode="numeric" autocomplete="off" maxlength="8" aria-label="Teacher code"> <button type="button" id="lkGo">Unlock</button></p><p class="msg bad" id="lkMsg"></p></div>';
    document.body.appendChild(box);
    const go = async () => {
      const v = ($("lkCode").value || "").trim();
      if (await sha(v) === TEACHER_CODE_HASH) { st.lockOpen = false; save(); box.remove(); goFull(); render(); }
      else { $("lkMsg").textContent = "That's not the code."; $("lkCode").value = ""; }
    };
    $("lkGo").onclick = go; $("lkCode").onkeydown = e => { if (e.key === "Enter") go(); };
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") lockIt("left the page"); });
  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) return;
    if (leavingOnPurpose) { leavingOnPurpose = false; return; }
    lockIt("left full screen");
  });

  // ---------------- Copy / AI flag ----------------
  let lastKeyTimes = [];
  document.addEventListener("input", e => {
    const t = e.target; if (!t || t.id !== "w_write") return;
    if (e.inputType === "insertText" && e.data && e.data.length >= 8) { st.bursts++; save(); }
    if (e.inputType === "insertText") {
      const now = Date.now(); lastKeyTimes.push(now); lastKeyTimes = lastKeyTimes.filter(x => now - x < 4000);
      if (lastKeyTimes.length > 64) { st.bursts++; lastKeyTimes = []; save(); }
    }
  }, true);

  // ---------------- HUD ----------------
  function hud() {
    $("hud").hidden = st.step === S.START;
    $("track").innerHTML = STEPS.map((s, i) => `<li class="${i < st.step ? "done" : i === st.step ? "now" : ""}">${i < st.step ? "✓ " : ""}${esc(s)}</li>`).join("");
  }
  const app = () => $("app");
  function next(step) { st.step = step; save(); render(); window.scrollTo(0, 0); }
  const figure = f => f ? `<figure class="shot"><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'bigIcon',textContent:'${D.icon || "🎬"}'}))"><figcaption>${esc(f.cap)}${f.credit ? ` <span class="credit">${esc(f.credit)}</span>` : ""}</figcaption></figure>`
    : `<figure class="shot"><div class="bigIcon" style="font-size:6rem;text-align:center;padding:30px 0">${D.icon || "🎬"}</div></figure>`;

  // ---------------- Screens ----------------
  function startScreen() {
    app().innerHTML = `<div class="card"><div class="row">
      ${figure(D.startImg)}
      <div><p class="kicker">${esc(D.kicker)}</p><h1>${esc(D.pageTitle)}</h1>
        <p class="hook">${esc(D.hook)}</p>
        <ul class="plan"><li><b>1.</b> Pick a side</li><li><b>2.</b> ${D.noWatch ? "Use what you read in Part 1" : "Watch"}</li><li><b>3.</b> ${esc(D.roundsName)}: ${NEED_RIGHT} rounds. Pick the word, then prove it.</li></ul>
        <p><b>Heads up:</b> this page goes full screen. If you leave it, it locks until your teacher unlocks it.</p>
        <div class="namebox"><label for="studentName"><b>Your name:</b></label><input id="studentName" data-student-name="1" placeholder="First name + last initial (Jordan M.)" autocomplete="off" value="${esc(st.name)}"></div>
        <p class="msg bad" id="startMsg"></p>
        <button class="big" id="startBtn" type="button">Start ▶</button></div></div></div>`;
    $("startBtn").onclick = () => {
      const v = ($("studentName").value || "").trim();
      const okName = window.classNameState ? window.classNameState(v) === "ok" : /\S+ \S/.test(v);
      if (!okName) { $("startMsg").textContent = "Type your first name and last initial, like Jordan M."; $("studentName").focus(); return; }
      st.name = window.classShortName ? window.classShortName(v) : v;
      goFull(); next(S.PICK);
    };
  }

  const sideBtns = sel => Object.keys(SIDES).map(k => `<button class="side${sel === k ? " sel" : ""}" data-k="${k}" type="button">${esc(SIDES[k].t)}<small>${esc(SIDES[k].d)}</small></button>`).join("");
  function pickScreen() {
    app().innerHTML = `<div class="card"><p class="kicker">${D.noWatch ? "You read Part 1" : "Before you watch"}</p><h2>Pick a side</h2>
      <p class="q">${esc(D.hotQ)}</p>
      <div class="sides">${sideBtns("")}</div>
      <p class="muted">No wrong answer. Your pick <b>locks in</b>${D.noWatch ? "." : " before you watch."}</p></div>`;
    app().querySelectorAll(".side").forEach(b => b.onclick = () => {
      st.side1 = b.dataset.k; st.side1At = Date.now(); save();
      try { if (window.classProgress) { window.classProgress.total(NEED_RIGHT); window.classProgress.poke(); } } catch (e) {}
      // D.noWatch (Fynn 12-17): the day's reading is Part 1 of a combined day, so there's no clock wait or second pick.
      if (D.noWatch) { st.side2 = st.side1; st.partTwoBy = "after the Part 1 reading"; save(); next(S.ZOOM); return; }
      leavingOnPurpose = !!document.fullscreenElement; leaveFull(); next(S.WATCH);
    });
  }

  let waitTick = 0;
  function watchScreen() {
    const d = new Date(st.side1At || Date.now()); d.setHours(OPEN_H, OPEN_M, 0, 0); const openAt = d.getTime();
    app().innerHTML = `<div class="card"><div class="row">
      ${figure(D.watchImg)}
      <div><p class="kicker">Locked in</p><h2>Now watch</h2>
        <p class="lockedin">Your pick: <b>${esc((SIDES[st.side1] || {}).t || "")}</b> 🔒</p>
        <p>${D.watchLine} You can close your Chromebook.</p>
        <p id="waitLine"><b>Part 2 opens at ${OPEN_TXT}</b>, when the video is over. <span class="timer" id="waitLeft"></span></p>
        <details><summary>Missed class?</summary><p>${D.missed}</p></details>
        <button class="big" id="openBtn" type="button" hidden>Open Part 2 ▶</button></div></div></div>`;
    const paint = () => {
      const left = openAt - Date.now();
      if (left <= 0 || isTest()) { clearInterval(waitTick); $("waitLine").innerHTML = "<b>Part 2 is open.</b> Tap the button below."; $("openBtn").hidden = false; return; }
      const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      $("waitLeft").textContent = "(" + (m >= 60 ? Math.floor(m / 60) + " hr " + (m % 60) + " min" : m + ":" + String(s).padStart(2, "0")) + " left)";
    };
    clearInterval(waitTick); paint(); waitTick = setInterval(paint, 1000);
    $("openBtn").onclick = () => { st.partTwoBy = st.partTwoBy || (isTest() ? "Test T." : (Date.now() - openAt > 60 * 60000 ? "after " + OPEN_TXT + " (later in the day or a make-up day)" : OPEN_TXT + " opening")); clearInterval(waitTick); goFull(); next(S.REPICK); };
  }

  function repickScreen() {
    app().innerHTML = `<div class="card"><p class="kicker">After you watch</p><h2>Pick again</h2>
      <p class="q">${esc(D.hotQ)}</p>
      <p class="lockedin">Before, you picked: <b>${esc((SIDES[st.side1] || {}).t || "")}</b></p>
      <div class="sides">${sideBtns(st.side2)}</div>
      <div id="switchBox" hidden><label for="w_switch"><b>You switched. What did you see that changed your mind?</b></label>
        <textarea id="w_switch" data-junk-skip="" style="min-height:70px" placeholder="One sentence about something you saw.">${esc(st.switchWhy)}</textarea></div>
      <p class="msg bad" id="repMsg"></p>
      <button class="big" id="repGo" type="button" disabled>Next ▶</button></div>`;
    const sync = () => {
      app().querySelectorAll(".side").forEach(b => b.classList.toggle("sel", b.dataset.k === st.side2));
      $("switchBox").hidden = !st.side2 || st.side2 === st.side1;
      $("repGo").disabled = !st.side2;
    };
    app().querySelectorAll(".side").forEach(b => b.onclick = () => { st.side2 = b.dataset.k; save(); sync(); });
    $("w_switch").oninput = () => { st.switchWhy = $("w_switch").value; save(); };
    sync();
    $("repGo").onclick = () => {
      if (st.side2 !== st.side1 && !isTest()) {
        const v = ($("w_switch").value || "").trim();
        if (v.split(/\s+/).filter(Boolean).length < 4 || (window.classWritingCheck && !window.classWritingCheck(v, { prompt: "What changed your mind?" }).ok)) {
          $("repMsg").textContent = "Say what you saw that changed your mind (one real sentence)."; $("w_switch").focus(); return;
        }
      }
      next(S.ZOOM);
    };
  }

  // ---------------- Show vs. Your Life ----------------
  const rnd = id => ROUNDS.find(m => m.id === id);
  function currentRound() {
    const used = new Set(st.right.concat(st.misses));
    let id = st.order.find(x => !used.has(x));
    if (!id) id = st.misses.find(x => !st.right.includes(x)) || st.order[0];
    return rnd(id);
  }
  const WORD_HELP = () => D.wordHelp.map(k => `<p>${D.vocab[k]}</p>`).join("");
  const WORD_BTNS = () => LKEYS.map(k => `<button class="opt wb" type="button" data-k="${k}"><b>${esc(LABELS[k].t)}</b><small>${esc(LABELS[k].small)}</small></button>`).join("");
  const optsClass = LKEYS.length > 2 ? "opts four" : "opts two";
  const mark = (text, clue) => { const i = text.indexOf(clue); return i < 0 ? esc(text) : esc(text.slice(0, i)) + "<mark>" + esc(clue) + "</mark>" + esc(text.slice(i + clue.length)); };
  const proofLine = (k, clue) => `"${clue}" ${LABELS[k].proof}`;
  let roundLocked = false;
  function zoomScreen() {
    if (st.stuckOpen && !isTest()) return stuckScreen();
    if (st.right.length >= NEED_RIGHT) return next(S.WRITE);
    const m = currentRound();
    const pk = st.pick[m.id] || (st.pick[m.id] = {});
    if (!st.opts[m.id]) { st.opts[m.id] = { show: shuffle([0, 1, 2]), life: shuffle([0, 1, 2]) }; save(); }
    const meter = Array.from({ length: NEED_RIGHT }, (_, i) => `<span class="${i < st.right.length ? "on" : ""}"></span>`).join("");
    const chips = side => (side === "show" ? st.opts[m.id].show.map(i => m.clue[i]) : st.opts[m.id].life.map(i => m.life.clue[i]))
      .map(c => `<button class="chip" type="button" data-c="${esc(c)}">${esc(c)}</button>`).join("");
    const showPic = m.img ? `<img src="${esc(m.img)}" alt="${esc(m.imgAlt || m.cap)}" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'bigIcon',textContent:'${m.icon || "🎬"}'}))">` : `<div class="bigIcon" aria-hidden="true">${m.icon || "🎬"}</div>`;
    const at = m.at ? ` <span class="muted">(${esc(m.at)})</span>` : "";
    app().innerHTML = `<div class="card vs">
      <div class="vsHead"><p class="kicker">Round ${Math.min(st.right.length + 1, NEED_RIGHT)} of ${NEED_RIGHT}</p><div class="meter" aria-label="${st.right.length} of ${NEED_RIGHT} done">${meter}</div>
        <p class="howto">Both cards: <b>${esc(m.theme)}</b></p>
        <details class="wordhelp"${st.reteach ? " open" : ""}><summary>Word help</summary>${WORD_HELP()}</details></div>
      <p class="howto" style="margin:6px 0 0"><b>${esc(D.roundQ)}</b></p>
      <div class="vsRow">
        <section class="vsCard bon"><p class="tag">${esc(D.showTag)}</p>
          ${showPic}<p class="cap" id="showCap">${esc(m.cap)}${at}</p>
          ${m.who ? `<p class="who" id="showWho">${esc(m.who)}</p>` : ""}
          <div class="${optsClass}" id="showOpts">${WORD_BTNS()}</div>
          <div class="prove" id="showProve" hidden><p class="q">${D.proofQ}</p><div class="chips" id="showChips">${chips("show")}</div></div></section>
        <div class="vsMid">VS</div>
        <section class="vsCard you"><p class="tag">🙋 In your life</p>
          <div class="icon" aria-hidden="true">${m.life.icon}</div><p class="lifeT" id="lifeT">${esc(m.life.t)}</p>${m.life.who ? `<p class="who">${esc(m.life.who)}</p>` : ""}
          <div class="${optsClass}" id="lifeOpts">${WORD_BTNS()}</div>
          <div class="prove" id="lifeProve" hidden><p class="q">${D.proofQ}</p><div class="chips" id="lifeChips">${chips("life")}</div></div></section>
      </div>
      <div id="why"></div><button class="big" id="zNext" type="button" hidden>Next round ▶</button></div>`;
    roundLocked = false;
    const paint = () => {
      app().querySelectorAll("#showOpts .opt").forEach(x => x.classList.toggle("sel", x.dataset.k === pk.show));
      app().querySelectorAll("#lifeOpts .opt").forEach(x => x.classList.toggle("sel", x.dataset.k === pk.life));
      app().querySelectorAll("#showChips .chip").forEach(x => x.classList.toggle("sel", x.dataset.c === pk.showC));
      app().querySelectorAll("#lifeChips .chip").forEach(x => x.classList.toggle("sel", x.dataset.c === pk.lifeC));
      $("showProve").hidden = !pk.show; $("lifeProve").hidden = !pk.life;
    };
    const check = () => {
      if (roundLocked || !pk.show || !pk.life || !pk.showC || !pk.lifeC) return; roundLocked = true;
      app().querySelectorAll(".vs .opt, .vs .chip").forEach(x => x.disabled = true);
      const showOk = pk.show === m.k && pk.showC === m.clue[0], lifeOk = pk.life === m.life.k && pk.lifeC === m.life.clue[0];
      if (m.cap.includes(m.clue[0])) $("showCap").innerHTML = mark(m.cap, m.clue[0]) + at; else if ($("showWho")) $("showWho").innerHTML = mark(m.who, m.clue[0]);
      $("lifeT").innerHTML = mark(m.life.t, m.life.clue[0]);
      const lines = `<p>${showOk ? "✓" : "✗"} <b>${esc(D.showShort)}:</b> It's <b>${esc(LABELS[m.k].it || LABELS[m.k].t.toLowerCase())}</b>. ${esc(proofLine(m.k, m.clue[0]))}</p>` +
        `<p>${lifeOk ? "✓" : "✗"} <b>Your life:</b> It's <b>${esc(LABELS[m.life.k].it || LABELS[m.life.k].t.toLowerCase())}</b>. ${esc(proofLine(m.life.k, m.life.clue[0]))}</p>`;
      if (showOk && lifeOk) {
        const first = !st.misses.includes(m.id);
        st.right.push(m.id); st.firstTry[m.id] = first; save();
        try { if (window.classFirstTry) window.classFirstTry.right(m.id); } catch (e) {}
        $("why").innerHTML = `<div class="why good">${lines}</div>`;
      } else {
        st.misses.push(m.id); delete st.pick[m.id]; delete st.opts[m.id]; save();
        try { if (window.classFirstTry) window.classFirstTry.wrong(); } catch (e) {}
        const n = st.misses.length;
        if (n >= STUCK_AT && st.stuck < Math.floor(n / STUCK_AT)) { st.stuck++; st.stuckOpen = true; save(); }
        if (n >= RETEACH_AT && !st.reteach) { st.reteach = true; save(); }
        $("why").innerHTML = `<div class="why bad">${lines}<p>You need the word AND the proof right on both cards. New round coming.</p></div>`;
      }
      $("zNext").hidden = false; $("zNext").focus();
    };
    const pickF = (k, v) => { if (roundLocked) return; pk[k] = v; save(); paint(); check(); };
    app().querySelectorAll("#showOpts .opt").forEach(b => b.onclick = () => pickF("show", b.dataset.k));
    app().querySelectorAll("#lifeOpts .opt").forEach(b => b.onclick = () => pickF("life", b.dataset.k));
    app().querySelectorAll("#showChips .chip").forEach(b => b.onclick = () => pickF("showC", b.dataset.c));
    app().querySelectorAll("#lifeChips .chip").forEach(b => b.onclick = () => pickF("lifeC", b.dataset.c));
    paint();
    $("zNext").onclick = () => render();
  }
  function stuckScreen() {
    app().innerHTML = `<div class="card"><p class="kicker">${esc(D.roundsName)}</p><h2>✋ See your teacher</h2>
      <p>Let's go over this together. Raise your hand. Your teacher will help you, then type the code so you can keep going.</p>
      <div class="teach vocab">${WORD_HELP()}${D.stuckTip ? `<p><b>Ask yourself:</b> ${esc(D.stuckTip)}</p>` : ""}</div>
      <div class="codebox"><input id="stCode" inputmode="numeric" autocomplete="off" aria-label="Teacher code" placeholder="Teacher code"><button type="button" id="stGo">Keep going</button></div><p class="msg bad" id="stMsg"></p></div>`;
    const go = async () => {
      if (await sha(($("stCode").value || "").trim()) === TEACHER_CODE_HASH) { st.stuckOpen = false; save(); render(); }
      else { $("stMsg").textContent = "That's not the code."; $("stCode").value = ""; }
    };
    $("stGo").onclick = go; $("stCode").onkeydown = e => { if (e.key === "Enter") go(); };
  }

  // ---------------- Your call ----------------
  const W = D.write;
  const starter = () => W.choices ? (W.choices[st.ytK] || {}).starter || "" : W.starter;
  const exBox = () => `<div class="examples">${W.examples.map(g => `<div><p class="exH">${esc(g.h)}</p>${g.items.map(e => `<p class="ex">"${esc(e)}"</p>`).join("")}</div>`).join("")}</div>`;
  const wordsOf = t => (t.toLowerCase().match(/[a-z0-9']+/g) || []);
  function copiesExample(v) {
    // Ignore the starter's own words (every answer shares them); compare only the student's filled-in words.
    const skip = new Set(wordsOf(starter() + " " + (W.choices ? Object.values(W.choices).map(c => c.starter).join(" ") : "")));
    const mine = new Set(wordsOf(v));
    return W.examples.some(g => g.items.some(e => { const w = wordsOf(e).filter(x => x.length > 3 && !skip.has(x)); return w.length >= 3 && w.filter(x => mine.has(x)).length / w.length >= 0.6; }));
  }
  function writeScreen() {
    const chooser = W.choices ? `<p class="q" style="margin-top:10px">${esc(W.choiceQ)}</p>
      <div class="opts ${Object.keys(W.choices).length > 2 ? "four" : "two"}" id="ytOpts">${Object.keys(W.choices).map(k => `<button class="opt" type="button" data-k="${k}">${esc(W.choices[k].t)}</button>`).join("")}</div>` : "";
    app().innerHTML = `<div class="card"><p class="kicker">Your call</p><h2>Your call</h2>
      <p class="q">${esc(W.prompt)}</p>
      ${exBox()}
      ${chooser}
      <div id="ytWrite"${W.choices ? " hidden" : ""}>
        <p class="starter" id="ytStarter"></p>
        <textarea id="w_write" placeholder="Use your own idea, not one of the examples." style="min-height:80px">${esc(st.writing)}</textarea>
        <p class="msg bad" id="wMsg"></p>
        <button class="big" id="wGo" type="button">Check my answer ▶</button></div></div>`;
    const sync = () => {
      if (W.choices) {
        app().querySelectorAll("#ytOpts .opt").forEach(x => x.classList.toggle("sel", x.dataset.k === st.ytK));
        $("ytWrite").hidden = !st.ytK;
      }
      if (!W.choices || st.ytK) $("ytStarter").textContent = "Starter: " + starter();
    };
    if (W.choices) app().querySelectorAll("#ytOpts .opt").forEach(b => b.onclick = () => { st.ytK = b.dataset.k; save(); sync(); if ($("w_write")) $("w_write").focus(); });
    sync();
    $("w_write").oninput = () => { st.writing = $("w_write").value; save(); };
    $("wGo").onclick = () => {
      const v = ($("w_write").value || "").trim(); st.writing = v; save();
      if (!isTest()) {
        const m = writeProblem(v);
        if (m) { $("wMsg").textContent = m; $("w_write").focus(); return; }
      }
      next(S.DONE);
    };
  }
  // Level 2 gate: a real sentence, the starter's key words filled with the student's own words.
  function writeProblem(v) {
    if (window.classJunkStop) { const m = window.classJunkStop($("w_write"), { prompt: W.prompt, starter: starter() }); if (m) return " "; }
    const low = v.toLowerCase();
    if (/_{2,}/.test(v)) return "Fill in the blanks (the ___ parts) with your own words.";
    if (v.split(/\s+/).filter(Boolean).length < (W.minWords || 9)) return W.shortMsg || "Finish the starter in your own words.";
    if (copiesExample(v)) return "That's too close to an example. Use your own idea and your own words.";
    for (const need of (W.need || [])) {
      const parts = low.split(new RegExp("\\b(?:" + need.word + ")\\b"));   // need.word may list options: "folkway|more"
      if (parts.length < 2) return need.msg;
      const after = parts.slice(1).join(" ");
      const own = (after.match(/[a-z']{3,}/g) || []).filter(w => !["the", "and", "that", "was", "were", "they", "it's", "its", "then", "because"].includes(w));
      if (own.length < (need.after || 2)) return need.msg;
    }
    return "";
  }

  function doneScreen() {
    const flips = st.side2 && st.side2 !== st.side1;
    app().innerHTML = `<div class="card"><p class="kicker">Last step</p><h2>Turn it in</h2>
      <ul class="summary">
        <li>Before: <b>${esc((SIDES[st.side1] || {}).t || "")}</b> · After: <b>${esc((SIDES[st.side2] || {}).t || "")}</b>${flips ? " (you switched)" : ""}</li>
        <li>${esc(D.roundsName)}: <b>${st.right.length} of ${NEED_RIGHT}</b> ✓</li>
        <li>Your writing: “${esc(st.writing)}”</li></ul>
      <p>This is page ${D.day} of your <b>case file</b>. You'll get it printed on the last day of the unit.</p>
      <button class="big" id="sendBtn" type="button"${st.turnedIn ? " disabled" : ""}>${st.turnedIn ? "✓ Turned in" : "Turn in"}</button>
      <p class="msg" id="sendMsg">${st.turnedIn ? "Turned in! You're done." : ""}</p></div>`;
    $("sendBtn").onclick = turnIn;
  }

  async function turnIn() {
    const msg = $("sendMsg");
    if (!window.classTurnIn) { msg.textContent = "Preview only: turning in is off here."; return; }
    if (st.right.length < NEED_RIGHT && !isTest()) { msg.textContent = "Finish " + D.roundsName + " first."; msg.className = "msg bad"; return; }
    $("sendBtn").disabled = true; msg.textContent = "Sending your work…"; msg.className = "msg";
    try {
      const res = await window.classTurnIn(OLD_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: st.name, assignmentId: D.id, assignmentTitle: D.title, answers: buildAnswers() }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your work did not save. Try again.");
      st.turnedIn = true; save(); leaveFull();
      msg.textContent = "Turned in! You're done."; msg.className = "msg good";
      $("sendBtn").textContent = "✓ Turned in";
    } catch (err) { msg.textContent = err.message || "Could not turn in. Try again."; msg.className = "msg bad"; $("sendBtn").disabled = false; }
  }

  function buildAnswers() {
    const a = { "Standard": D.standard };
    const firstRight = st.right.filter(id => st.firstTry[id]).length;
    a["First-try correct"] = firstRight + " of " + new Set(st.right.concat(st.misses)).size;
    a["Side before"] = (SIDES[st.side1] || {}).t || "";
    a["Side after"] = (SIDES[st.side2] || {}).t || "";
    a["Switched?"] = st.side2 && st.side2 !== st.side1 ? "Yes" : "No";
    if (st.side2 && st.side2 !== st.side1) a["Writing: What changed your mind?"] = (st.switchWhy || "").trim();
    a[D.roundsName] = st.right.length + " rounds right, " + st.misses.length + " missed" + (st.misses.length ? " (" + st.misses.join(", ") + ")" : "");
    if (W.choices) a["Their pick for Your call"] = (W.choices[st.ytK] || {}).t || "";
    a["Word help opened after 2 misses"] = st.reteach ? "Yes" : "No";
    if (st.stuck) a["See your teacher"] = "Got stuck " + st.stuck + " time" + (st.stuck === 1 ? "" : "s") + " (3 misses); teacher unlocked";
    a["Part 2 opened by"] = st.partTwoBy || "";
    a["Left the page (locked)"] = st.locks.length ? st.locks.length + ": " + st.locks.join(", ") : "Never";
    a["Writing: " + W.prompt] = (st.writing || "").trim();
    if (st.bursts) a["Pasted writing"] = "Copy/AI? Text showed up " + st.bursts + " time" + (st.bursts === 1 ? "" : "s") + " in chunks or faster than typing. Check with the student";
    return a;
  }

  // ---------------- Render ----------------
  function render() {
    clearInterval(waitTick);
    hud();
    if (st.lockOpen && armed()) showLock();
    if (st.step === S.START) startScreen();
    else if (st.step === S.PICK) pickScreen();
    else if (st.step === S.WATCH) watchScreen();
    else if (st.step === S.REPICK) repickScreen();
    else if (st.step === S.ZOOM) zoomScreen();
    else if (st.step === S.WRITE) writeScreen();
    else doneScreen();
  }
  render();

  // ---------------- Start over (shared/turnin.js moves this button to the very bottom of the page) ----------------
  $("startOverBtn").onclick = () => {
    if (st.lockOpen && armed()) return;
    // Student panel 12-17: Start over can't be used to get around the 3-miss "See your teacher" screen.
    if (st.stuckOpen && !isTest()) { alert("Raise your hand first. Your teacher will help, then type the code."); return; }
    pauseLock = true;
    const ok = confirm("Start over? This erases your work on this Chromebook and starts Day " + D.day + " from the beginning.");
    setTimeout(() => { pauseLock = false; }, 800);
    if (!ok) { if (st.step !== S.START && st.step !== S.WATCH && !st.turnedIn) goFull(); return; }
    const keepName = st.name; leaveFull(); st = fresh(); st.name = keepName; save(); render(); window.scrollTo(0, 0);
  };

  // ---------------- Test T. skip bar (shared/turnin.js) ----------------
  const sideKeys = Object.keys(SIDES);
  const firstChoice = () => W.choices ? Object.keys(W.choices)[0] : "";
  try {
    (window.classTestHooks = window.classTestHooks || []).push({
      count: () => STEPS.length,
      index: () => st.step,
      label: i => STEPS[i],
      go: i => {
        if (!st.name) st.name = "Test T.";
        if (i > S.PICK && !st.side1) { st.side1 = sideKeys[0]; st.side1At = Date.now(); }
        if (i > S.REPICK && !st.side2) st.side2 = sideKeys[1];
        if (i > S.ZOOM) while (st.right.length < NEED_RIGHT) { const m = currentRound(); st.right.push(m.id); st.firstTry[m.id] = true; }
        if (i > S.WRITE && !st.ytK) st.ytK = firstChoice();
        st.lockOpen = false; st.stuckOpen = false; st.step = i; save(); render(); window.scrollTo(0, 0);
      },
      solve: () => {
        if (st.step === S.PICK && !st.side1) { st.side1 = sideKeys[0]; st.side1At = Date.now(); st.step = S.WATCH; }
        else if (st.step === S.REPICK && !st.side2) st.side2 = sideKeys[1];
        else if (st.step === S.ZOOM) { const m = currentRound(); st.right.push(m.id); st.firstTry[m.id] = true; st.stuckOpen = false; }
        else if (st.step === S.WRITE && !st.ytK) st.ytK = firstChoice();
        save(); render();
      }
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}
  window.__vsDay = { state: () => JSON.parse(JSON.stringify(st)), rounds: ROUNDS };
})();
