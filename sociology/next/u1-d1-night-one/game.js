// =====================================================================
//  BONANZA CITY: NIGHT ONE  (NEXT-QUARTER Sociology · Unit 1 · Day 1 · SS.9-12.Soc.2)
//  Built 2026-12-10 for Fynn's "Next Semester Sociology" tab. Kid Nation Ep. 1, 0:00-27:00.
//
//  Flow (strict order, saves on this Chromebook):
//    1. Pick a side BEFORE the episode (locks in).
//    2. Watch screen. No codes (Fynn, 12-10): Part 2 opens at 10:20 AM on the day the student picks a side, and stays open after
//       that, so kids who miss class can make it up any time (picking after 10:20 opens it right away).
//    3. Pick again (did you switch?).
//    4. Bonanza vs. Your Life (redo 12-10: Fynn said the first version was overwhelming and worksheet-like).
//       Each round = 2 quick taps, both asking the slide question "Personal trouble or public issue?": a real Bonanza
//       moment (a public issue, with who it hits) next to a moment from a teen's own life (4 troubles, 4 issues). Need 4 rounds with both right. A miss swaps
//       in a NEW round. 2 misses = word help opens. 3 misses = "See your teacher" (teacher code) and flagged.
//    5. Your turn: one problem from Bonanza or their own life -> personal trouble or public issue, plus one "because".
//    6. Turn in.
//  Fynn's rules (12-10): no submitting below Level 2; copying a neighbor doesn't work (each student gets
//  different moments, shuffled); the page goes full screen and LOCKS if they leave it (teacher code to unlock,
//  every lock logged); paste is blocked (shared/turnin.js) and a "Copy/AI?" flag goes to the dashboard.
//  Test T. can skip everything (no locks, no wait, no writing rules).
// =====================================================================
(function () {
  "use strict";
  const KEY = "socnext-u1-d1-night-one-v5";
  const ASSIGNMENT_ID = "socnext-u1-d1-night-one";
  const TITLE = "Next Sociology · Unit 1 · Day 1 · Bonanza City: Night One";
  const STANDARD = "SS.9-12.Soc.2";
  const OLD_API = "https://fynn-class-assignment-submissions-20261024.neotboy.chatgpt.site/api/submit";
  // SHA-256 of Fynn's teacher code (unlocks a page that locked when the student left it). Not the code itself. Changed 12-10.
  const TEACHER_CODE_HASH = "a5f643933b06668a9f74e6a6d378d41da76b4a7048fbabfd493c005eb2547a2e";
  const OPEN_H = 10, OPEN_M = 20; // Part 2 opens at 10:20 AM (Chromebook time) on the day the side was picked, then stays open
  const NEED_RIGHT = 4;         // Bonanza vs. Your Life: rounds needed (both taps right)
  const RETEACH_AT = 2, STUCK_AT = 3;
  const EPISODE_URL = "https://archive.org/details/01.-im-trying-to-be-a-leader-here_202108";

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const isTest = () => { try { return !!(window.classIsTestT && window.classIsTestT()); } catch (e) { return false; } };
  const clock = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  async function sha(s) {
    try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
    catch (e) { return ""; }
  }

  // Day 1 words. Same wording as the Day 1 slides and the unit test's "Say It Your Way."
  const VOCAB = {
    soc: "<b>Sociology</b> = the scientific study of groups, society, and how people act together.",
    imag: "<b>Sociological imagination</b> = seeing how your own life connects to bigger forces in society.",
    trouble: "<b>Personal trouble</b> = a problem one person has, from their own choices or situation.",
    issue: "<b>Public issue</b> = a problem lots of people share because of how society is set up.",
    context: "<b>Social context</b> = the people, places, and rules around you that shape how you act."
  };

  const SIDES = {
    kids: { t: "It's the kids' fault", d: "They made bad choices." },
    setup: { t: "It's how the town was set up", d: "The setup made it go wrong." }
  };
  const HOT_Q = "When things go wrong in Bonanza City, is it the kids' fault or how the town was set up?";

  // Real moments from Ep. 1 (0:00-27:00), checked frame by frame 12-10. Each is a PUBLIC ISSUE: "who" shows that lots of kids
  // share it because of how the town was set up (the Day 1 hot question). Both cards ask the slide question (Fynn, 12-10).
  // Each is paired with a moment from a teen's own life (Fynn, 12-10: "so they can see it in their lives too").
  // life.k: "trouble" = personal trouble, "issue" = public issue (4 and 4).
  // Rewritten 12-10 after Fynn missed some (then paired by theme so the two cards match, 12-10): every card is clear-cut. Personal trouble = ONE person, their OWN choice,
  // nobody else affected. Public issue = LOTS of people, caused by a rule, money, or how things are set up.
  const ROUNDS = [
    { id: "haul", theme: "🎒 Carrying the load", img: "img/haul.jpg", at: "about 8:15", cap: "Kids drag heavy carts of supplies across the desert. Some fall down.",
      who: "Who has this problem? All 40 kids. The show made them haul everything in, with no trucks and no adults.", clue: ["with no trucks and no adults", "heavy carts of supplies", "across the desert"],
      life: { icon: "🛍️", t: "Carrying groceries in, you hurt your back because you tried to carry it all in one trip.", k: "trouble", clue: ["tried to carry it all in one trip", "Carrying groceries in", "you hurt your back"] } },
    { id: "bunks", theme: "🛏️ Not enough space", img: "img/bunks.jpg", at: "about 10:50", cap: "Kids open the bunkhouses: old mattresses, dust, and no plan for who sleeps where.",
      who: "Who has this problem? All 40 kids. Nobody made a plan for who sleeps where.", clue: ["Nobody made a plan", "Kids open the bunkhouses", "old mattresses"],
      life: { icon: "🔒", t: "Your school only has 300 lockers for 600 students, so lots of kids have to share.", k: "issue", clue: ["300 lockers for 600 students", "so lots of kids have to share", "Your school"] } },
    { id: "pasta", theme: "🍝 Cooking", img: "img/pasta.jpg", at: "about 12:50", cap: "The first dinner goes wrong: \"way too much pasta\" and \"it's not going to cook.\"",
      who: "Who has this problem? All 40 kids go hungry. Nobody in town was taught to cook for 40 people.", clue: ["Nobody in town was taught to cook", "The first dinner goes wrong", "way too much pasta"],
      life: { icon: "🧀", t: "You burned your mac and cheese because you were on your phone.", k: "trouble", clue: ["you were on your phone", "You burned your mac and cheese", "mac and cheese"] } },
    { id: "wait", theme: "⏳ Waiting to eat", img: "img/wait-dinner.jpg", at: "about 14:05", cap: "Dinner still isn't ready. Hungry kids wait: \"Fifteen minutes... fifteen minutes.\"",
      who: "Who has this problem? All 40 kids wait. One small kitchen has to feed everyone at once.", clue: ["One small kitchen", "Dinner still isn't ready", "Hungry kids wait"],
      life: { icon: "🍕", t: "Your school has one lunch line for 500 students, so most kids only get 10 minutes to eat.", k: "issue", clue: ["one lunch line for 500 students", "so most kids only get 10 minutes to eat", "Your school"] } },
    { id: "pancake", theme: "🥞 Not enough food", img: "img/pancake.jpg", at: "about 18:10", cap: "Breakfast the next morning: one pancake each.",
      who: "Who has this problem? All 40 kids. The town only has so much food to split.", clue: ["only has so much food", "Breakfast the next morning", "one pancake each"],
      life: { icon: "🛒", t: "Rent goes up all over town, so lots of families have less money for groceries.", k: "issue", clue: ["Rent goes up all over town", "lots of families have less money for groceries", "groceries"] } },
    { id: "council-night", theme: "😩 Stressed about being in charge", img: "img/council-night.jpg", at: "about 17:00", cap: "Late at night, Town Council kids sit together, stressed about running the town.",
      who: "Who has this problem? The whole town. The show put four kids in charge of 40, with no adults to help.", clue: ["with no adults to help", "stressed about running the town", "Late at night"],
      life: { icon: "📋", t: "You're stressed running your group project because you waited until the night before to start.", k: "trouble", clue: ["you waited until the night before", "You're stressed running your group project", "You're stressed"] } }
  ];
  const LIFE_WHY = {
    trouble: "That came from <b>one person's own choice</b>. It's a <b>personal trouble</b>.",
    issue: "<b>Lots of people</b> have this problem because of how things are set up. It's a <b>public issue</b>."
  };
  const BON_WHY = "It's a <b>public issue</b>: lots of kids share this problem because of how the town was set up.";
  // Same two buttons on both cards, with the slide definitions on them.
  const WORD_BTNS = `<button class="opt wb" type="button" data-k="trouble"><b>Personal trouble</b><small>just one person, from their own choice</small></button><button class="opt wb" type="button" data-k="issue"><b>Public issue</b><small>lots of people, because of how things are set up</small></button>`;

  const STEPS = ["Start", "Pick a side", "Watch", "Pick again", "Bonanza vs. You", "Your turn", "Turn in"];
  const S = { START: 0, PICK: 1, WATCH: 2, REPICK: 3, ZOOM: 4, WRITE: 5, DONE: 6 };
  // Screens where leaving the page locks it.
  const LOCKED_SCREENS = [S.PICK, S.REPICK, S.ZOOM, S.WRITE, S.DONE];

  // ---------------- Saved state ----------------
  function fresh() {
    return { step: 0, name: "", side1: "", side1At: 0, side2: "", switchWhy: "", order: shuffle(ROUNDS.map(m => m.id)), pos: 0, pick: {}, ytK: "",
      right: [], misses: [], firstTry: {}, opts: {}, reteach: false, stuck: 0, stuckOpen: false, writing: "",
      locks: [], lockOpen: false, partTwoBy: "", turnedIn: false, bursts: 0 };
  }
  let st;
  try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!st || typeof st !== "object" || !Array.isArray(st.order) || !st.pick) st = fresh();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  // ---------------- Full screen + lock ----------------
  function goFull() { try { if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {} }
  function leaveFull() { try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); } catch (e) {} }
  let pauseLock = false;   // while the "Start over?" box is open (it can drop full screen)
  const armed = () => !pauseLock && !isTest() && !st.turnedIn && LOCKED_SCREENS.includes(st.step) && st.step !== S.DONE;
  let leavingOnPurpose = false;   // our own exitFullscreen() (going to the watch screen) is not "leaving"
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
  // Paste is already blocked site-wide (shared/turnin.js counts paste tries). This adds: text that shows up in
  // chunks or faster than a person types (an extension, auto-typer, or someone else typing it in).
  let lastKeyTimes = [];
  document.addEventListener("input", e => {
    const t = e.target; if (!t || t.id !== "w_write") return;
    if (e.inputType === "insertText" && e.data && e.data.length >= 8) { st.bursts++; save(); }
    if (e.inputType === "insertText") {
      const now = Date.now(); lastKeyTimes.push(now); lastKeyTimes = lastKeyTimes.filter(x => now - x < 4000);
      if (lastKeyTimes.length > 64) { st.bursts++; lastKeyTimes = []; save(); }   // 16+ characters a second for 4 seconds
    }
  }, true);

  // ---------------- HUD ----------------
  function hud() {
    $("hud").hidden = st.step === S.START;
    $("track").innerHTML = STEPS.map((s, i) => `<li class="${i < st.step ? "done" : i === st.step ? "now" : ""}">${i < st.step ? "✓ " : ""}${s}</li>`).join("");
  }
  const app = () => $("app");
  function next(step) { st.step = step; save(); render(); window.scrollTo(0, 0); }

  // ---------------- Screens ----------------
  function startScreen() {
    app().innerHTML = `<div class="card"><div class="row">
      <figure class="shot"><img src="img/bonanza-town.jpg" alt="Bonanza City from the air: old wooden buildings on a dirt street in the New Mexico desert."><figcaption>Bonanza City, New Mexico. Kid Nation, Episode 1.</figcaption></figure>
      <div><p class="kicker">Kid Nation · Episode 1</p><h1>Bonanza City: Night One</h1>
        <p class="hook">40 kids. No parents. One ghost town. What could go wrong?</p>
        <ul class="plan"><li><b>1.</b> Pick a side</li><li><b>2.</b> Watch the episode</li><li><b>3.</b> Bonanza vs. Your Life: 4 rounds. Pick the word, then prove it.</li></ul>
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

  function pickScreen() {
    app().innerHTML = `<div class="card"><p class="kicker">Before you watch</p><h2>Pick a side</h2>
      <p class="q">${esc(HOT_Q)}</p>
      <div class="sides">${Object.keys(SIDES).map(k => `<button class="side" data-k="${k}" type="button">${esc(SIDES[k].t)}<small>${esc(SIDES[k].d)}</small></button>`).join("")}</div>
      <p class="muted">No wrong answer. Your pick <b>locks in</b> before the episode starts.</p></div>`;
    app().querySelectorAll(".side").forEach(b => b.onclick = () => {
      st.side1 = b.dataset.k; st.side1At = Date.now(); save();
      try { if (window.classProgress) { window.classProgress.total(NEED_RIGHT); window.classProgress.poke(); } } catch (e) {}
      leavingOnPurpose = !!document.fullscreenElement; leaveFull(); next(S.WATCH);
    });
  }

  let waitTick = 0;
  function watchScreen() {
    const d = new Date(st.side1At || Date.now()); d.setHours(OPEN_H, OPEN_M, 0, 0); const openAt = d.getTime();
    app().innerHTML = `<div class="card"><div class="row">
      <figure class="shot"><img src="img/host-rules.jpg" alt="The Kid Nation host talking to a group of kids in the desert, wagons behind them."><figcaption>Kid Nation, Episode 1.</figcaption></figure>
      <div><p class="kicker">Locked in</p><h2>Now watch</h2>
        <p class="lockedin">Your pick: <b>${esc((SIDES[st.side1] || {}).t || "")}</b> 🔒</p>
        <p>Watch <b>Kid Nation, Episode 1</b>. You can close your Chromebook.</p>
        <p id="waitLine"><b>Part 2 opens at 10:20</b>, when the episode is over. <span class="timer" id="waitLeft"></span></p>
        <details><summary>Missed class?</summary><p>Watch Episode 1 from the start to the "Day 3" title card (0:00 to 27:00): <a href="${EPISODE_URL}" target="_blank" rel="noopener">Kid Nation, Episode 1</a>. Then come back here.</p></details>
        <button class="big" id="openBtn" type="button" hidden>Open Part 2 ▶</button></div></div></div>`;
    const paint = () => {
      const left = openAt - Date.now();
      if (left <= 0 || isTest()) { clearInterval(waitTick); $("waitLine").innerHTML = "<b>Part 2 is open.</b> Tap the button below."; $("openBtn").hidden = false; return; }
      const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      $("waitLeft").textContent = "(" + (m >= 60 ? Math.floor(m / 60) + " hr " + (m % 60) + " min" : m + ":" + String(s).padStart(2, "0")) + " left)";
    };
    clearInterval(waitTick); paint(); waitTick = setInterval(paint, 1000);
    $("openBtn").onclick = () => { st.partTwoBy = st.partTwoBy || (isTest() ? "Test T." : (Date.now() - openAt > 60 * 60000 ? "after 10:20 (later in the day or a make-up day)" : "10:20 opening")); clearInterval(waitTick); goFull(); next(S.REPICK); };
  }

  function repickScreen() {
    app().innerHTML = `<div class="card"><p class="kicker">After the episode</p><h2>Pick again</h2>
      <p class="q">${esc(HOT_Q)}</p>
      <p class="lockedin">Before the episode you picked: <b>${esc((SIDES[st.side1] || {}).t || "")}</b></p>
      <div class="sides">${Object.keys(SIDES).map(k => `<button class="side${st.side2 === k ? " sel" : ""}" data-k="${k}" type="button">${esc(SIDES[k].t)}<small>${esc(SIDES[k].d)}</small></button>`).join("")}</div>
      <div id="switchBox" hidden><label for="w_switch"><b>You switched. What in the episode changed your mind?</b></label>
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
          $("repMsg").textContent = "Say what you saw in the episode that changed your mind (one real sentence)."; $("w_switch").focus(); return;
        }
      }
      next(S.ZOOM);
    };
  }

  // Bonanza vs. Your Life
  const rnd = id => ROUNDS.find(m => m.id === id);
  function currentRound() {
    const used = new Set(st.right.concat(st.misses));
    let id = st.order.find(x => !used.has(x));
    if (!id) id = st.misses.find(x => !st.right.includes(x)) || st.order[0];
    return rnd(id);
  }
  const WORD_HELP = () => `<p>${VOCAB.trouble}</p><p>${VOCAB.issue}</p>`;
  let roundLocked = false;
  // Prove it (Fynn, 12-10: "they will wiz right through this"): after the label, tap the words in the card that prove it.
  // clue[0] is the proof; the other two are details from the same card. A card counts only with the right label AND clue.
  const PROOF_WHY = {
    bon: c => `"${c}" shows the town's setup caused it for everyone.`,
    trouble: c => `"${c}" shows it was one person's own choice.`,
    issue: c => `"${c}" shows a rule or setup causes it for lots of people.`
  };
  const mark = (text, clue) => { const i = text.indexOf(clue); return i < 0 ? esc(text) : esc(text.slice(0, i)) + "<mark>" + esc(clue) + "</mark>" + esc(text.slice(i + clue.length)); };
  function zoomScreen() {
    if (st.stuckOpen && !isTest()) return stuckScreen();
    if (st.right.length >= NEED_RIGHT) return next(S.WRITE);
    const m = currentRound();
    const pk = st.pick[m.id] || (st.pick[m.id] = {});
    if (!st.opts[m.id]) { st.opts[m.id] = { bon: shuffle([0, 1, 2]), life: shuffle([0, 1, 2]) }; save(); }
    const meter = Array.from({ length: NEED_RIGHT }, (_, i) => `<span class="${i < st.right.length ? "on" : ""}"></span>`).join("");
    const chips = side => (side === "bon" ? st.opts[m.id].bon.map(i => m.clue[i]) : st.opts[m.id].life.map(i => m.life.clue[i]))
      .map(c => `<button class="chip" type="button" data-c="${esc(c)}">${esc(c)}</button>`).join("");
    app().innerHTML = `<div class="card vs">
      <div class="vsHead"><p class="kicker">Round ${Math.min(st.right.length + 1, NEED_RIGHT)} of ${NEED_RIGHT}</p><div class="meter" aria-label="${st.right.length} of ${NEED_RIGHT} done">${meter}</div>
        <p class="howto">Both cards: <b>${esc(m.theme)}</b></p>
        <details class="wordhelp"${st.reteach ? " open" : ""}><summary>Word help</summary>${WORD_HELP()}</details></div>
      <div class="vsRow">
        <section class="vsCard bon"><p class="tag">🏜️ In Bonanza City</p>
          <img src="${esc(m.img)}" alt="${esc(m.cap)}"><p class="cap" id="bonCap">${esc(m.cap)} <span class="muted">(Ep. 1, ${esc(m.at)})</span></p>
          <p class="who" id="bonWho">${esc(m.who)}</p>
          <div class="opts two" id="bonOpts">${WORD_BTNS}</div>
          <div class="prove" id="bonProve" hidden><p class="q">Prove it: which words show the <b>cause</b>?</p><div class="chips" id="bonChips">${chips("bon")}</div></div></section>
        <div class="vsMid">VS</div>
        <section class="vsCard you"><p class="tag">🙋 In your life</p>
          <div class="icon" aria-hidden="true">${m.life.icon}</div><p class="lifeT" id="lifeT">${esc(m.life.t)}</p>
          <div class="opts two" id="lifeOpts">${WORD_BTNS}</div>
          <div class="prove" id="lifeProve" hidden><p class="q">Prove it: which words show the <b>cause</b>?</p><div class="chips" id="lifeChips">${chips("life")}</div></div></section>
      </div>
      <div id="why"></div><button class="big" id="zNext" type="button" hidden>Next round ▶</button></div>`;
    roundLocked = false;
    const paint = () => {
      app().querySelectorAll("#bonOpts .opt").forEach(x => x.classList.toggle("sel", x.dataset.k === pk.bon));
      app().querySelectorAll("#lifeOpts .opt").forEach(x => x.classList.toggle("sel", x.dataset.k === pk.life));
      app().querySelectorAll("#bonChips .chip").forEach(x => x.classList.toggle("sel", x.dataset.c === pk.bonC));
      app().querySelectorAll("#lifeChips .chip").forEach(x => x.classList.toggle("sel", x.dataset.c === pk.lifeC));
      $("bonProve").hidden = !pk.bon; $("lifeProve").hidden = !pk.life;
    };
    const check = () => {
      if (roundLocked || !pk.bon || !pk.life || !pk.bonC || !pk.lifeC) return; roundLocked = true;
      app().querySelectorAll(".vs .opt, .vs .chip").forEach(x => x.disabled = true);
      const bonOk = pk.bon === "issue" && pk.bonC === m.clue[0], lifeOk = pk.life === m.life.k && pk.lifeC === m.life.clue[0];
      // Show the proof right in the cards.
      if (m.cap.includes(m.clue[0])) $("bonCap").innerHTML = mark(m.cap, m.clue[0]) + ` <span class="muted">(Ep. 1, ${esc(m.at)})</span>`; else $("bonWho").innerHTML = mark(m.who, m.clue[0]);
      $("lifeT").innerHTML = mark(m.life.t, m.life.clue[0]);
      const lines = `<p>${bonOk ? "✓" : "✗"} <b>Bonanza:</b> ${BON_WHY} ${esc(PROOF_WHY.bon(m.clue[0]))}</p>` +
        `<p>${lifeOk ? "✓" : "✗"} <b>Your life:</b> ${LIFE_WHY[m.life.k]} ${esc(PROOF_WHY[m.life.k](m.life.clue[0]))}</p>`;
      if (bonOk && lifeOk) {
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
    app().querySelectorAll("#bonOpts .opt").forEach(b => b.onclick = () => pickF("bon", b.dataset.k));
    app().querySelectorAll("#lifeOpts .opt").forEach(b => b.onclick = () => pickF("life", b.dataset.k));
    app().querySelectorAll("#bonChips .chip").forEach(b => b.onclick = () => pickF("bonC", b.dataset.c));
    app().querySelectorAll("#lifeChips .chip").forEach(b => b.onclick = () => pickF("lifeC", b.dataset.c));
    paint();
    $("zNext").onclick = () => render();
  }
  function stuckScreen() {
    app().innerHTML = `<div class="card"><p class="kicker">Bonanza vs. Your Life</p><h2>✋ See your teacher</h2>
      <p>Let's go over this together. Raise your hand. Your teacher will help you, then type the code so you can keep going.</p>
      <div class="teach vocab">${WORD_HELP()}<p><b>Ask yourself:</b> would almost ANY kid have this problem? If yes, it's about the setup: a public issue.</p></div>
      <div class="codebox"><input id="stCode" inputmode="numeric" autocomplete="off" aria-label="Teacher code" placeholder="Teacher code"><button type="button" id="stGo">Keep going</button></div><p class="msg bad" id="stMsg"></p></div>`;
    const go = async () => {
      if (await sha(($("stCode").value || "").trim()) === TEACHER_CODE_HASH) { st.stuckOpen = false; save(); render(); }
      else { $("stMsg").textContent = "That's not the code."; $("stCode").value = ""; }
    };
    $("stGo").onclick = go; $("stCode").onkeydown = e => { if (e.key === "Enter") go(); };
  }

  // Your turn
  const WRITE_PROMPT = "Pick ONE problem, from Bonanza or your own life. Is it a personal trouble or a public issue? Why?";
  const starterFor = k => k === "trouble" ? "___ is a personal trouble because ___." : "___ is a public issue because ___.";
  // Examples on the screen (Fynn, 12-10: "give them examples when it gets to your call"). Copying one is blocked below.
  const EXAMPLES = {
    trouble: ["My phone dying at work is a personal trouble because I forgot to charge it.",
              "Getting a speeding ticket is a personal trouble because I chose to drive too fast."],
    issue: ["Kids going hungry in Bonanza is a public issue because nobody in town was taught to cook for 40 people.",
            "Teens not finding jobs is a public issue because lots of stores in town closed and stopped hiring."]
  };
  const exBox = () => `<div class="examples"><div><p class="exH">Personal trouble examples</p>${EXAMPLES.trouble.map(e => `<p class="ex">"${esc(e)}"</p>`).join("")}</div>
    <div><p class="exH">Public issue examples</p>${EXAMPLES.issue.map(e => `<p class="ex">"${esc(e)}"</p>`).join("")}</div></div>`;
  const wordsOf = t => (t.toLowerCase().match(/[a-z0-9']+/g) || []);
  function copiesExample(v) {
    const mine = new Set(wordsOf(v));
    return EXAMPLES.trouble.concat(EXAMPLES.issue).some(e => { const w = wordsOf(e).filter(x => x.length > 3); return w.length && w.filter(x => mine.has(x)).length / w.length >= 0.6; });
  }
  function writeScreen() {
    app().innerHTML = `<div class="card"><p class="kicker">Your turn</p><h2>Your call</h2>
      <p class="q">${esc(WRITE_PROMPT)}</p>
      ${exBox()}
      <p class="q" style="margin-top:10px">Your problem is a...</p>
      <div class="opts two" id="ytOpts"><button class="opt" type="button" data-k="trouble">Personal trouble</button><button class="opt" type="button" data-k="issue">Public issue</button></div>
      <div id="ytWrite" hidden>
        <p class="starter" id="ytStarter"></p>
        <textarea id="w_write" placeholder="Use your own problem, not one of the examples." style="min-height:80px">${esc(st.writing)}</textarea>
        <p class="msg bad" id="wMsg"></p>
        <button class="big" id="wGo" type="button">Check my answer ▶</button></div></div>`;
    const sync = () => {
      app().querySelectorAll("#ytOpts .opt").forEach(x => x.classList.toggle("sel", x.dataset.k === st.ytK));
      $("ytWrite").hidden = !st.ytK;
      if (st.ytK) $("ytStarter").textContent = "Starter: " + starterFor(st.ytK);
    };
    app().querySelectorAll("#ytOpts .opt").forEach(b => b.onclick = () => { st.ytK = b.dataset.k; save(); sync(); if ($("w_write")) $("w_write").focus(); });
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
  // Level 2 gate: a real sentence, a real problem, a real "because".
  function writeProblem(v) {
    if (window.classJunkStop) { const m = window.classJunkStop($("w_write"), { prompt: WRITE_PROMPT, starter: starterFor(st.ytK) }); if (m) return " "; }
    const low = v.toLowerCase();
    if (/_{2,}/.test(v)) return "Fill in the blanks (the ___ parts) with your own words.";
    if (v.split(/\s+/).filter(Boolean).length < 9) return "Finish the starter. Name the problem, then say why.";
    if (copiesExample(v)) return "That's too close to an example. Pick your own problem and use your own words.";
    const after = low.split(/\bbecause\b/).slice(1).join(" ");
    const ownAfter = (after.match(/[a-z']{3,}/g) || []).filter(w => !["the", "and", "that", "was", "were", "they", "it's", "its"].includes(w));
    if (!after || ownAfter.length < 3) return st.ytK === "trouble" ? "After \"because,\" say what choice the person made." : "After \"because,\" say how things are set up for lots of people.";
    return "";
  }

  function doneScreen() {
    const flips = st.side2 && st.side2 !== st.side1;
    app().innerHTML = `<div class="card"><p class="kicker">Last step</p><h2>Turn it in</h2>
      <ul class="summary">
        <li>Before: <b>${esc((SIDES[st.side1] || {}).t || "")}</b> · After: <b>${esc((SIDES[st.side2] || {}).t || "")}</b>${flips ? " (you switched)" : ""}</li>
        <li>Bonanza vs. Your Life: <b>${st.right.length} of ${NEED_RIGHT}</b> ✓</li>
        <li>Your writing: “${esc(st.writing)}”</li></ul>
      <p>This is page 1 of your <b>case file</b>. You'll get it printed on the last day of the unit.</p>
      <button class="big" id="sendBtn" type="button"${st.turnedIn ? " disabled" : ""}>${st.turnedIn ? "✓ Turned in" : "Turn in"}</button>
      <p class="msg" id="sendMsg">${st.turnedIn ? "Turned in! You're done." : ""}</p></div>`;
    $("sendBtn").onclick = turnIn;
  }

  async function turnIn() {
    const msg = $("sendMsg");
    if (!window.classTurnIn) { msg.textContent = "Preview only: turning in is off here."; return; }
    if (st.right.length < NEED_RIGHT && !isTest()) { msg.textContent = "Finish Bonanza vs. Your Life first."; msg.className = "msg bad"; return; }
    $("sendBtn").disabled = true; msg.textContent = "Sending your work…"; msg.className = "msg";
    try {
      const res = await window.classTurnIn(OLD_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: st.name, assignmentId: ASSIGNMENT_ID, assignmentTitle: TITLE, answers: buildAnswers() }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your work did not save. Try again.");
      st.turnedIn = true; save(); leaveFull();
      msg.textContent = "Turned in! You're done."; msg.className = "msg good";
      $("sendBtn").textContent = "✓ Turned in";
    } catch (err) { msg.textContent = err.message || "Could not turn in. Try again."; msg.className = "msg bad"; $("sendBtn").disabled = false; }
  }

  function buildAnswers() {
    const a = { "Standard": STANDARD };
    const firstRight = st.right.filter(id => st.firstTry[id]).length;
    a["First-try correct"] = firstRight + " of " + new Set(st.right.concat(st.misses)).size;
    a["Side before the episode"] = (SIDES[st.side1] || {}).t || "";
    a["Side after the episode"] = (SIDES[st.side2] || {}).t || "";
    a["Switched?"] = st.side2 && st.side2 !== st.side1 ? "Yes" : "No";
    if (st.side2 && st.side2 !== st.side1) a["Writing: What changed your mind?"] = (st.switchWhy || "").trim();
    a["Bonanza vs. Your Life"] = st.right.length + " rounds right, " + st.misses.length + " missed" + (st.misses.length ? " (" + st.misses.join(", ") + ")" : "");
    a["Their pick for Your turn"] = st.ytK === "trouble" ? "Personal trouble" : st.ytK === "issue" ? "Public issue" : "";
    a["Word help opened after 2 misses"] = st.reteach ? "Yes" : "No";
    if (st.stuck) a["See your teacher"] = "Got stuck " + st.stuck + " time" + (st.stuck === 1 ? "" : "s") + " (3 misses); teacher unlocked";
    a["Part 2 opened by"] = st.partTwoBy || "";
    a["Left the page (locked)"] = st.locks.length ? st.locks.length + ": " + st.locks.join(", ") : "Never";
    a["Writing: " + WRITE_PROMPT] = (st.writing || "").trim();
    // Copy/AI flag (Fynn 12-10). Paste tries are counted by shared/turnin.js ("Writing check").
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
    if (st.lockOpen && armed()) return;   // a locked page stays locked until the teacher unlocks it
    pauseLock = true;
    const ok = confirm("Start over? This erases your work on this Chromebook and starts Day 1 from the beginning.");
    setTimeout(() => { pauseLock = false; }, 800);
    if (!ok) { if (st.step !== S.START && st.step !== S.WATCH && !st.turnedIn) goFull(); return; }
    const keepName = st.name; leaveFull(); st = fresh(); st.name = keepName; save(); render(); window.scrollTo(0, 0);
  };

  // ---------------- Test T. skip bar (shared/turnin.js) ----------------
  try {
    (window.classTestHooks = window.classTestHooks || []).push({
      count: () => STEPS.length,
      index: () => st.step,
      label: i => STEPS[i],
      go: i => {
        if (!st.name) st.name = "Test T.";
        if (i > S.PICK && !st.side1) { st.side1 = "kids"; st.side1At = Date.now(); }
        if (i > S.REPICK && !st.side2) st.side2 = "setup";
        if (i > S.ZOOM) while (st.right.length < NEED_RIGHT) { const m = currentRound(); st.right.push(m.id); st.firstTry[m.id] = true; }
        if (i > S.WRITE && !st.ytK) st.ytK = "issue";
        st.lockOpen = false; st.stuckOpen = false; st.step = i; save(); render(); window.scrollTo(0, 0);
      },
      solve: () => {
        if (st.step === S.PICK && !st.side1) { st.side1 = "kids"; st.side1At = Date.now(); st.step = S.WATCH; }
        else if (st.step === S.REPICK && !st.side2) st.side2 = "setup";
        else if (st.step === S.ZOOM) { const m = currentRound(); st.right.push(m.id); st.firstTry[m.id] = true; st.stuckOpen = false; }
        else if (st.step === S.WRITE && !st.ytK) st.ytK = "issue";
        save(); render();
      }
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}
  window.__nightOne = { state: () => JSON.parse(JSON.stringify(st)), rounds: ROUNDS };
})();
