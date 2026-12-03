// =====================================================================
//  THE COLD WAR MUSEUM (World History Unit 2 Day 5, Fynn 12-03)
//  "Students pick a place from what we've learned, research it, and it goes to an online
//   gallery like a real art gallery walk. They answer 3 questions about each day they didn't pick."
//  1) Pick one place from Days 1–5   2) Research file + 2 checks   3) Build the exhibit (guided)
//  4) Hang it: it goes live on the class wall (shared/arena.js, same saver as turn-ins; no names shown)
//  5) Gallery: visit one exhibit from every other day, 3 questions each, then turn in.
//  Built-in "curator" exhibits fill every room, so the gallery works even if nobody else is online
//  (absent students, or if the live wall can't connect).
// =====================================================================
(function () {
  "use strict";
  const ID = "wh-u2-d5-museum";
  const TITLE = "Day 5 · The Cold War Museum (Project)";
  const STANDARD = "SS.9-12.WH.34, SS.9-12.WH.35, SS.9-12.WH.36, SS.9-12.WH.37";
  const OLD_API = "about:blank";
  const KEY = "museum:" + location.pathname;
  const DAYS = window.MUSEUM_DAYS, PL = window.MUSEUM_PLACES;
  const DAYNUMS = DAYS.map(d => d.day);
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const isTestT = () => !!(window.classIsTestT && window.classIsTestT());
  const short = n => (window.classShortName ? window.classShortName(n || "") : String(n || "").trim());
  const dayOf = d => DAYS.find(x => x.day === d);
  const HEAD_MAX = 70, WHY_MAX = 260;
  // Headlines hang on the class wall, so they get a plain check (the shared writing check expects sentences).
  const JUNK = /^(idk|lol|lmao|bruh|nah|asdf|test|bro|shit|fuck|fucking|bitch|damn|ass|hell|sex|gay|dick|stupid|dumb|hate|sucks)$/;
  const WHY_STARTER = "This place mattered in the Cold War because ";

  // "Why it matters" lines for the curator's exhibits (written for this page).
  const CURATOR_WHY = {
    berlin: "Berlin showed the Cold War could be fought without shooting. The airlift kept West Berlin free, and Germany ended up split in two.",
    ussr: "The Soviet Union kept power through one party, secret police, and censorship. That is the system the U.S. was trying to contain.",
    china: "When Mao's Communists won, the world's biggest country joined the communist side. Mao's plans then cost tens of millions of lives.",
    korea: "Korea was the first time the Cold War turned into a real war. Both superpowers fought through other armies, and Korea is still split.",
    cuba: "Cuba brought the Cold War to America's doorstep. For 13 days, the two superpowers came closer to nuclear war than ever before.",
    india: "India showed that peaceful protest could help beat an empire. Its freedom inspired colonies all over Asia and Africa.",
    ghana: "Ghana proved a colony could win freedom through protest and elections. It started a wave that freed most of Africa.",
    kenya: "Kenya shows that some colonies had to fight for freedom, and that Britain used prison camps to hold on.",
    algeria: "Algeria shows how hard some empires fought to stay. Eight years of war killed hundreds of thousands before France let go.",
    congo: "The Congo shows how the Cold War hijacked new nations. Its elected leader was killed, and a U.S.-backed dictator ruled for 32 years."
  };

  // ---------------- Saved state (this Chromebook) ----------------
  const fresh = () => ({ name: "", screen: 0, place: "", research: {}, ex: { ph: -1, h: "", f: [], w: -1, y: "" }, hung: false,
                          visits: {}, visiting: null, starred: [], wrong: {}, turnedIn: false });
  let st;
  try { st = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { st = fresh(); }
  if (!st.ex || typeof st.ex !== "object") st.ex = fresh().ex;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  if (!st.name) try { st.name = short(localStorage.getItem("site-student-name") || ""); } catch (e) {}

  // ---------------- Live wall (shared/arena.js) ----------------
  let board = [], live = false, joined = false;
  const starCount = {};   // exhibit key -> stars seen this session
  const keyOf = name => { let h = 7; for (const c of String(name).toLowerCase()) h = (h * 31 + c.charCodeAt(0)) >>> 0; return "x" + h.toString(36); };
  const numOf = key => 10 + (parseInt(key.slice(1), 36) % 90);
  function exhibitData() {
    return { p: st.place, ph: st.ex.ph, h: st.ex.h.slice(0, HEAD_MAX), f: st.ex.f.slice(0, 3), w: st.ex.w, y: st.ex.y.slice(0, WHY_MAX) };
  }
  function joinWall() {
    if (joined || !window.Arena || !st.hung) return;   // Test T. joins too (to watch the wall) but never posts an exhibit
    const nm = short(st.name);
    if (!/^\S+ [A-Z]\.$/.test(nm)) return;
    joined = true;
    window.Arena.join({
      game: ID, name: nm,
      onBoard: (players, ok) => {
        live = ok;
        board = (players || []).filter(p => p.extra && PL[p.extra.p] && p.name !== nm).map(p => ({ key: keyOf(p.name), ex: p.extra }));
        if (st.screen === 4) render();
      },
      onEvent: ev => {
        if (ev.kind !== "star" || !ev.data || !ev.data.k) return;
        starCount[ev.data.k] = (starCount[ev.data.k] || 0) + 1;
        if (ev.data.k === keyOf(nm)) toast("⭐ Someone starred your exhibit!");
        if (st.screen === 4) render();
      }
    });
    window.Arena.update({ score: Object.keys(st.visits).length, stage: "exhibit", extra: isTestT() ? {} : exhibitData() });
  }
  function toast(t) { const el = $("toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 3200); }

  // ---------------- Exhibits ----------------
  const curator = p => ({ key: "c-" + p, curator: true, ex: { p, ph: 0, h: PL[p].pitch, f: [0, 2, 3], w: 0, y: CURATOR_WHY[p] } });
  function exhibitsFor(day) {
    const mine = keyOf(short(st.name));
    const kids = board.filter(b => PL[b.ex.p].day === day && b.key !== mine);
    return kids.concat(dayOf(day).places.map(curator));
  }
  function exhibitHTML(ex, opts) {
    opts = opts || {};
    const P = PL[ex.p]; if (!P) return "";
    const ph = P.photos[ex.ph] || null;
    const facts = (ex.f || []).filter(i => P.facts[i] != null);
    return `<div class="exhibit"><div class="in">
      ${ph ? `<img class="ph" src="${esc(ph.src)}" alt="${esc(ph.cap)}"><p class="cap">${esc(ph.cap)}</p>` : `<p class="empty">[ Pick a photo ]</p>`}
      <p class="place-line">${esc(P.icon)} ${esc(P.name)} · ${esc(P.years)}</p>
      ${ex.h ? `<h2>${esc(ex.h)}</h2>` : `<h2 class="empty">[ Your headline ]</h2>`}
      ${facts.length ? `<ul>${facts.map(i => `<li>${esc(P.facts[i])}</li>`).join("")}</ul>` : `<p class="empty">[ Your 3 key facts ]</p>`}
      ${ex.y ? `<div class="whyb"><b>Why it matters</b>${esc(ex.y)}</div>` : `<p class="empty">[ Why it matters ]</p>`}
      ${ex.w >= 0 && P.wait[ex.w] ? `<div class="wtr"><b>Wait, that's real?</b> ${esc(P.wait[ex.w])}</div>` : `<p class="empty">[ Wait, that's real? ]</p>`}
      <div class="plaque"><span>${opts.label ? esc(opts.label) : "Day " + P.day + " · " + esc(dayOf(P.day).name)}</span><span>${opts.stars ? "⭐ " + opts.stars : ""}</span></div>
    </div></div>`;
  }

  // ---------------- Checks (retry until right; first try is what counts) ----------------
  // Order of choices is shuffled every time the question is drawn, and again after a wrong answer.
  const order = {};
  function checkHTML(cid, q, done, n) {
    if (!order[cid]) order[cid] = shuffle(q.o.map((_, i) => i));
    return `<div class="check${done ? " done" : ""}" id="ck-${cid}">
      <span class="tag">Question ${n} · ${esc(q.std.replace("SS.9-12.", ""))}</span>
      <p class="q">${esc(q.t)}</p>
      ${done ? `<p class="ok">✓ ${esc(q.o[0])}</p>` :
        `<div class="opts">${order[cid].map(i => `<button type="button" class="opt" data-c="${cid}" data-i="${i}">${esc(q.o[i])}</button>`).join("")}</div><p class="try" id="tr-${cid}" hidden></p>`}
    </div>`;
  }
  function wireChecks(onRight) {
    document.querySelectorAll(".opt[data-c]").forEach(b => b.onclick = () => {
      const cid = b.dataset.c, i = +b.dataset.i;
      if (i === 0) {
        try { window.classFirstTry && window.classFirstTry.right(cid); } catch (e) {}
        onRight(cid); save(); render();
      } else {
        st.wrong[cid] = (st.wrong[cid] || 0) + 1; save();
        try { window.classFirstTry && window.classFirstTry.wrong(); } catch (e) {}
        const box = $("ck-" + cid); box.querySelectorAll(".opt").forEach(o => o.disabled = true);
        const tr = $("tr-" + cid); tr.hidden = false; tr.textContent = "Not quite. Look back at the numbered facts, then try again.";
        setTimeout(() => { order[cid] = shuffle(order[cid]); render(); }, isTestT() ? 0 : 1600);
      }
    });
  }

  // ---------------- Progress bar ----------------
  const STAGES = ["Pick", "Research", "Build", "Gallery", "Turn in"];
  function route() {
    const at = st.screen <= 0 ? -1 : st.screen === 5 ? 3 : Math.min(st.screen - 1, 4);
    const done = [!!st.place && st.screen > 1, researchDone() && st.screen > 2, st.hung, galleryDone(), st.turnedIn];
    $("route").innerHTML = STAGES.map((s, i) => `<li class="${done[i] ? "done" : ""}"><a href="#app" aria-current="${i === at ? "step" : "false"}"><span class="dot"><span>${i + 1}</span></span><span>${s}<small>${["1 of 10 places", "5 facts · 2 checks", "your exhibit", "4 rooms · 12 questions", "one button"][i]}</small></span></a></li>`).join("");
  }
  const researchDone = () => !!st.place && [0, 1].every(i => st.research[st.place + "-r" + i]);
  const toVisit = () => DAYNUMS.filter(d => !st.place || PL[st.place].day !== d);
  const galleryDone = () => toVisit().every(d => st.visits[d] && st.visits[d].done);

  // ---------------- Screens ----------------
  function render() {
    route();
    const app = $("app");
    const s = st.screen;
    if (s === 0) return startScreen(app);
    if (s === 1) return pickScreen(app);
    if (s === 2) return researchScreen(app);
    if (s === 3) return buildScreen(app);
    if (s === 4) return galleryScreen(app);
    if (s === 5) return visitScreen(app);
  }
  const go = n => { st.screen = n; save(); render(); window.scrollTo({ top: document.querySelector(".route").offsetTop, behavior: "smooth" }); };

  function startScreen(app) {
    app.innerHTML = `<section class="card">
      <div class="entrance">${["berlin", "china", "cuba", "india", "congo"].map((p, i) => `<figure style="--r:${[-3, 2, -1, 3, -2][i]}deg"><img src="${esc(PL[p].photos[p === "congo" ? 0 : p === "cuba" ? 1 : 0].src)}" alt=""><figcaption>Room ${PL[p].day}</figcaption></figure>`).join("")}</div>
      <h2>You're the curator.</h2>
      <p>A museum is opening about the Cold War and the end of empires. Every room is one day from our unit. You get to build one exhibit, and the whole class will walk past it.</p>
      <div class="three">
        <div><b>1. Research</b>Pick one place from Days 1–5. Read its 5-fact file. Answer 2 quick checks.</div>
        <div><b>2. Build</b>Pick a real photo, write a headline, choose 3 facts, and say why it matters.</div>
        <div><b>3. Gallery walk</b>Visit one exhibit from each other day. Answer 3 questions in each room.</div>
      </div>
      <label class="nm" for="studentName">First name + last initial (like Jordan M.)</label>
      <input class="txt" id="studentName" maxlength="40" autocomplete="off" placeholder="Jordan M." value="${esc(st.name)}">
      <div class="row" style="margin-top:16px"><button type="button" class="btn big gold" id="startBtn">Open the museum ▶</button></div>
      <p class="msg" id="startMsg"></p>
    </section>`;
    $("startBtn").onclick = () => {
      const nm = short($("studentName").value);
      if (!isTestT() && !/^\S+ [A-Z]\.$/.test(nm)) { $("startMsg").textContent = "Type your first name and last initial, like Jordan M."; $("startMsg").className = "msg bad"; $("studentName").focus(); return; }
      st.name = nm || "Test T."; try { localStorage.setItem("site-student-name", st.name); } catch (e) {}
      go(st.place ? (st.hung ? 4 : 2) : 1);
    };
  }

  function pickScreen(app) {
    app.innerHTML = `<section class="card">
      <h2>Pick your place</h2>
      <p>Choose the place you want to teach the class about. Pick something you remember, or something you want to know more about.</p>
      ${DAYS.map(d => `<div class="dayrow"><h3>Day ${d.day} · ${esc(d.name)}</h3><div class="places">
        ${d.places.map(p => `<button type="button" class="place${st.place === p ? " mine" : ""}" data-p="${p}">
          <img src="${esc(PL[p].photos[0].src)}" alt=""><span><b>${esc(PL[p].icon)} ${esc(PL[p].name)}</b><span>${esc(PL[p].pitch)}</span></span></button>`).join("")}
      </div></div>`).join("")}
    </section>`;
    app.querySelectorAll(".place").forEach(b => b.onclick = () => {
      const p = b.dataset.p;
      if (st.hung && p !== st.place && !confirm("Your exhibit is already hanging. Switch places and build a new one?")) return;
      if (p !== st.place) { st.place = p; st.ex = fresh().ex; st.hung = false; st.visits = {}; }
      go(2);
    });
  }

  function researchScreen(app) {
    const P = PL[st.place];
    const qs = P.q.slice(0, 2);
    app.innerHTML = `<section class="card">
      <h2>${esc(P.icon)} Research file: ${esc(P.name)}</h2>
      <p>Read all 5 facts. You'll put 3 of them in your exhibit. Then answer 2 quick checks to unlock the builder.</p>
      <div class="file">
        <div class="folder"><span class="tab">Day ${P.day} · ${esc(P.years)}</span>
          <img src="${esc(P.photos[0].src)}" alt="${esc(P.photos[0].cap)}" style="width:100%;max-height:230px;object-fit:cover;border-radius:8px">
          <p class="cap" style="font-size:.8rem;color:var(--muted);font-style:italic;margin:4px 0 0">${esc(P.photos[0].cap)}</p>
          <ol class="facts">${P.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ol>
          ${P.wait.map(w => `<p class="wtr"><b>Wait, that's real?</b> ${esc(w)}</p>`).join("")}
        </div>
        <div>${qs.map((q, i) => checkHTML(st.place + "-r" + i, q, !!st.research[st.place + "-r" + i], i + 1)).join("")}
          <div class="row"><button type="button" class="btn ghost" id="backBtn">← Pick a different place</button>
          <button type="button" class="btn gold" id="nextBtn"${researchDone() || isTestT() ? "" : " disabled"}>Build my exhibit ▶</button></div>
        </div>
      </div></section>`;
    wireChecks(cid => { st.research[cid] = true; });
    $("backBtn").onclick = () => go(1);
    $("nextBtn").onclick = () => go(3);
  }

  function buildScreen(app) {
    const P = PL[st.place], ex = st.ex;
    const ok = { ph: ex.ph >= 0, h: ex.h.trim().split(/\s+/).filter(Boolean).length >= 3, f: ex.f.length === 3, y: ex.y.trim().length > WHY_STARTER.length + 10, w: ex.w >= 0 };
    app.innerHTML = `<section class="card">
      <h2>Build your exhibit: ${esc(P.name)}</h2>
      <p>Five steps. Your exhibit updates on the right as you go. Classmates won't see your name.</p>
      <div class="build"><div>
        <div class="step${ok.ph ? " ok" : ""}"><h3>1 · Pick the photo</h3><p class="hint">Which real image grabs a visitor's attention?</p>
          <div class="photos">${P.photos.map((p, i) => `<button type="button" class="photo${ex.ph === i ? " on" : ""}" data-ph="${i}" title="${esc(p.cap)}"><img src="${esc(p.src)}" alt="${esc(p.cap)}"></button>`).join("")}</div></div>
        <div class="step${ok.h ? " ok" : ""}"><h3>2 · Write a headline</h3><p class="hint">Make people want to stop and look. Like a news headline. (3–12 words)</p>
          <input class="txt" id="hBox" maxlength="${HEAD_MAX}" value="${esc(ex.h)}" placeholder="Example: A City Kept Alive by Airplanes"></div>
        <div class="step${ok.f ? " ok" : ""}"><h3>3 · Choose the 3 most important facts</h3><p class="hint">Pick the 3 that best explain your place. <span class="count">${ex.f.length} of 3 picked</span></p>
          ${P.facts.map((f, i) => `<button type="button" class="pick${ex.f.includes(i) ? " on" : ""}" data-f="${i}"><span class="box"></span><span>${esc(f)}</span></button>`).join("")}</div>
        <div class="step${ok.y ? " ok" : ""}"><h3>4 · Why does it matter?</h3><p class="hint">In 1–2 sentences of your own: how did this place change the Cold War or the world?</p>
          <textarea class="txt" id="yBox" maxlength="${WHY_MAX}" placeholder="${esc(WHY_STARTER)}…">${esc(ex.y)}</textarea>
          ${ex.y ? "" : `<button type="button" class="starter" id="starterBtn">Use the sentence starter</button>`}</div>
        <div class="step${ok.w ? " ok" : ""}"><h3>5 · Pick the "Wait, that's real?" fact</h3><p class="hint">The surprising fact at the bottom of your exhibit.</p>
          ${P.wait.map((w, i) => `<button type="button" class="pick${ex.w === i ? " on" : ""}" data-w="${i}"><span class="box"></span><span>${esc(w)}</span></button>`).join("")}</div>
        <div class="row"><button type="button" class="btn ghost" id="backBtn">← Research file</button>
          <button type="button" class="btn big gold" id="hangBtn">${st.hung ? "Update my exhibit ▶" : "Hang it in the museum ▶"}</button></div>
        <p class="msg" id="buildMsg"></p>
      </div>
      <div class="preview-wrap"><p class="eyebrow">Your exhibit (live preview)</p><div id="preview">${exhibitHTML(Object.assign({ p: st.place }, ex))}</div></div>
      </div></section>`;
    const refresh = () => { $("preview").innerHTML = exhibitHTML(Object.assign({ p: st.place }, st.ex)); save(); };
    app.querySelectorAll("[data-ph]").forEach(b => b.onclick = () => { st.ex.ph = +b.dataset.ph; save(); render(); });
    app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => {
      const i = +b.dataset.f, at = st.ex.f.indexOf(i);
      if (at >= 0) st.ex.f.splice(at, 1);
      else if (st.ex.f.length < 3) st.ex.f.push(i);
      else { $("buildMsg").textContent = "You already picked 3. Tap one to remove it first."; $("buildMsg").className = "msg bad"; return; }
      st.ex.f.sort((a, b) => a - b); save(); render();
    });
    app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { st.ex.w = +b.dataset.w; save(); render(); });
    $("hBox").oninput = e => { st.ex.h = e.target.value; refresh(); };
    $("yBox").oninput = e => { st.ex.y = e.target.value; refresh(); };
    if ($("starterBtn")) $("starterBtn").onclick = () => { st.ex.y = WHY_STARTER; save(); render(); const b = $("yBox"); b.focus(); b.setSelectionRange(b.value.length, b.value.length); };
    $("backBtn").onclick = () => go(2);
    $("hangBtn").onclick = hang;
  }

  function hang() {
    const msg = $("buildMsg"), ex = st.ex;
    const bad = (t, el) => { msg.textContent = t; msg.className = "msg bad"; if (el) el.focus(); };
    if (!isTestT()) {
      if (ex.ph < 0) return bad("Step 1: pick a photo.");
      const words = ex.h.trim().split(/\s+/).filter(Boolean).length;
      if (words < 3 || words > 12) return bad("Step 2: your headline needs 3 to 12 words.", $("hBox"));
      if (ex.f.length !== 3) return bad("Step 3: pick exactly 3 facts.");
      const hw = ex.h.toLowerCase().match(/[a-z']+/g) || [];
      if (hw.filter(x => x.length >= 2).length < 3 || new Set(hw).size < Math.ceil(hw.length / 2) || /(.)\1{3,}/.test(ex.h) || hw.some(x => JUNK.test(x)))
        return bad("Step 2: write a real headline about " + PL[st.place].name + ", like a newspaper would.", $("hBox"));
      const y = ex.y.trim();
      if (y.length < WHY_STARTER.length + 15 || y.split(/\s+/).length < 12) return bad("Step 4: write a little more about why it matters (1–2 full sentences).", $("yBox"));
      if (window.classJunkStop) { const j = window.classJunkStop($("yBox"), { prompt: "Why does this place matter in the Cold War?", starter: WHY_STARTER, source: "from the research file" }); if (j) return bad("Step 4: " + j, $("yBox")); }
      if (ex.w < 0) return bad("Step 5: pick a \"Wait, that's real?\" fact.");
    } else {
      if (ex.ph < 0) ex.ph = 0; if (!ex.h) ex.h = "Test T. preview headline"; if (ex.f.length !== 3) ex.f = [0, 1, 2]; if (!ex.y) ex.y = WHY_STARTER + "it is a Test T. preview."; if (ex.w < 0) ex.w = 0;
    }
    st.hung = true; save();
    try { window.classProgress && window.classProgress.poke && window.classProgress.poke(); } catch (e) {}
    if (joined && window.Arena) window.Arena.update({ extra: isTestT() ? {} : exhibitData() }); else joinWall();
    st.justHung = true;
    go(4);
  }

  function galleryScreen(app) {
    const mineDay = PL[st.place].day;
    const left = toVisit().filter(d => !(st.visits[d] && st.visits[d].done));
    const tops = Object.keys(starCount).map(k => ({ k, n: starCount[k] })).sort((a, b) => b.n - a.n).slice(0, 3)
      .map(t => { const e = board.find(b => b.key === t.k) || (t.k.startsWith("c-") ? curator(t.k.slice(2)) : null); return e ? { e, n: t.n } : null; }).filter(Boolean);
    const fresh1 = st.justHung; st.justHung = false; save();
    app.innerHTML = (fresh1 ? `<section class="card opening"><div class="ribbon">✂️ Now showing</div>
      <h2>Your exhibit is on the wall!</h2><p>Classmates are walking past it right now. Watch for ⭐ stars. Now go see what everyone else built.</p></section>` : "") + `<section class="card">
      <div class="row" style="justify-content:space-between"><h2 style="margin:0">The Gallery</h2>
        <span class="livechip${live ? "" : " off"}">${live ? "Live: " + board.length + " classmate exhibit" + (board.length === 1 ? "" : "s") + " on the wall" : "Curator exhibits (live wall offline)"}</span></div>
      <p>Visit <b>one exhibit in each room</b> below (not your own day). Each visit has 3 questions. Give a ⭐ to exhibits you think are great.</p>
      <div class="rooms">${DAYS.map(d => {
        const v = st.visits[d.day];
        const cls = d.day === mineDay ? "mine" : v && v.done ? "done" : "";
        return `<div class="room ${cls}"><img class="thumb" src="${esc(PL[d.places[0]].photos[0].src)}" alt=""><h3>Room ${d.day} · ${esc(d.name)}</h3>
          <p class="sub">${d.places.map(p => esc(PL[p].name)).join(", ")}</p>
          ${d.day === mineDay ? `<span class="state">Your exhibit hangs here ✓</span>` : v && v.done ? `<span class="state">✓ Visited: ${esc(v.label)}</span>` : `<button type="button" class="btn" data-room="${d.day}">Enter Room ${d.day} ▶</button>`}
        </div>`; }).join("")}</div>
      ${tops.length ? `<div class="top3"><h3>⭐ Most-starred so far</h3><ol>${tops.map(t => `<li>${esc(PL[t.e.ex.p].name)}: “${esc(t.e.ex.h)}” · ⭐ ${t.n}</li>`).join("")}</ol></div>` : ""}
      <div id="roomWall"></div>
      <h3 style="margin-top:18px">Your exhibit</h3>
      <div style="max-width:440px">${exhibitHTML(Object.assign({ p: st.place }, st.ex), { label: "Your exhibit · only you see this label", stars: starCount[keyOf(short(st.name))] || 0 })}</div>
      <div class="row" style="margin-top:12px"><button type="button" class="btn ghost" id="editBtn">✏️ Edit my exhibit</button></div>
      <div class="card done-card" id="finish" style="margin-top:20px">
        ${left.length ? `<p><b>${left.length} room${left.length === 1 ? "" : "s"} to go.</b> Turning in opens after your last room.</p>` : `<div class="big">🏛️</div><h2>You walked the whole museum.</h2>`}
        <button type="button" class="btn big gold" id="sendBtn"${left.length && !isTestT() ? " disabled" : ""}${st.turnedIn ? " disabled" : ""}>${st.turnedIn ? "✓ Turned in" : "Turn in"}</button>
        <p class="msg" id="sendMsg" role="status"></p>
      </div>
    </section>`;
    app.querySelectorAll("[data-room]").forEach(b => b.onclick = () => showRoom(+b.dataset.room));
    $("editBtn").onclick = () => go(3);
    $("sendBtn").onclick = send;
    if (st.room) showRoom(st.room, true);
  }

  function showRoom(day, quiet) {
    st.room = day; save();
    const d = dayOf(day), list = exhibitsFor(day);
    $("roomWall").innerHTML = `<h3 style="margin-top:16px">Room ${day} · ${esc(d.name)}: pick one exhibit to visit</h3>
      <div class="wall">${list.map(e => { const P = PL[e.ex.p], ph = P.photos[e.ex.ph] || P.photos[0];
        return `<button type="button" class="frame${e.curator ? " curator" : ""}" data-k="${esc(e.key)}"><div class="in"><img src="${esc(ph.src)}" alt="${esc(ph.cap)}"><b>${esc(e.ex.h)}</b>
          <small><span>${e.curator ? "Curator's pick" : "Exhibit #" + numOf(e.key)}</span><span>${esc(P.name)}${starCount[e.key] ? " · ⭐" + starCount[e.key] : ""}</span></small></div></button>`; }).join("")}</div>`;
    $("roomWall").querySelectorAll(".frame").forEach(b => b.onclick = () => {
      const e = list.find(x => x.key === b.dataset.k); if (!e) return;
      st.visiting = { day, key: e.key, curator: !!e.curator, ex: e.ex, label: (e.curator ? "Curator's pick" : "Exhibit #" + numOf(e.key)) + " · " + PL[e.ex.p].name };
      go(5);
    });
    if (!quiet) $("roomWall").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function visitScreen(app) {
    const v = st.visiting; if (!v || !PL[v.ex.p]) return go(4);
    const P = PL[v.ex.p], pre = "g" + v.day + "-" + v.ex.p + "-";
    const done = i => !!(st.visits[v.day] && st.visits[v.day].right && st.visits[v.day].right[i] && st.visits[v.day].place === v.ex.p);
    const all = [0, 1, 2].every(done);
    const starred = st.starred.includes(v.key);
    app.innerHTML = `<section class="card">
      <div class="row" style="justify-content:space-between"><h2 style="margin:0">Room ${v.day} · ${esc(dayOf(v.day).name)}</h2><button type="button" class="btn ghost" id="leaveBtn">← Back to the gallery</button></div>
      <div class="visit" style="margin-top:14px">
        <div>${exhibitHTML(v.ex, { label: v.label, stars: starCount[v.key] || 0 })}
          <div class="label-card"><h3>📋 Museum label: ${esc(P.name)}, the full story</h3><ol>${P.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ol></div>
        </div>
        <div>${P.q.map((q, i) => checkHTML(pre + i, q, done(i), i + 1)).join("")}
          <div class="row"><button type="button" class="star${starred ? " on" : ""}" id="starBtn">${starred ? "⭐ Starred" : "☆ Give this exhibit a star"}</button></div>
          ${all ? `<p class="msg good">✓ Room ${v.day} done.</p><div class="row"><button type="button" class="btn gold" id="nextRoom">Back to the gallery ▶</button></div>` : ""}
        </div>
      </div></section>`;
    wireChecks(cid => {
      const i = +cid.slice(pre.length);
      const rec = st.visits[v.day] && st.visits[v.day].place === v.ex.p ? st.visits[v.day] : { place: v.ex.p, label: v.label, right: {}, curator: v.curator };
      rec.right[i] = true; rec.done = [0, 1, 2].every(k => rec.right[k]);
      st.visits[v.day] = rec;
      if (rec.done && joined && window.Arena) window.Arena.update({ score: Object.values(st.visits).filter(x => x.done).length });
    });
    $("leaveBtn").onclick = () => go(4);
    if ($("nextRoom")) $("nextRoom").onclick = () => { st.room = null; go(4); };
    $("starBtn").onclick = () => {
      if (st.starred.includes(v.key)) return;
      st.starred.push(v.key); starCount[v.key] = (starCount[v.key] || 0) + 1; save();
      if (joined && window.Arena && window.Arena.live) window.Arena.send("*", "star", { k: v.key });
      render();
    };
  }

  // ---------------- Turn in ----------------
  async function send() {
    const msg = $("sendMsg");
    if (!galleryDone() && !isTestT()) { msg.textContent = "Visit one exhibit in each room first."; msg.className = "msg bad"; return; }
    if (typeof window.classTurnIn !== "function") { msg.textContent = "Turn-in isn't working right now. Keep this page open and tell your teacher."; msg.className = "msg bad"; return; }
    const P = PL[st.place];
    const checks = [];
    [0, 1].forEach(i => checks.push({ id: st.place + "-r" + i, q: P.q[i], where: "Research · " + P.name }));
    toVisit().forEach(d => { const v = st.visits[d]; if (v) PL[v.place].q.forEach((q, i) => checks.push({ id: "g" + d + "-" + v.place + "-" + i, q, where: "Room " + d + " · " + PL[v.place].name })); });
    const first = checks.filter(c => !st.wrong[c.id]).length;
    const answers = { "Standard": STANDARD, "First-try correct": first + " of " + checks.length };
    const byStd = {};
    checks.forEach(c => { const k = c.q.std; byStd[k] = byStd[k] || [0, 0]; byStd[k][1]++; if (!st.wrong[c.id]) byStd[k][0]++; });
    answers["First-try by standard"] = Object.keys(byStd).sort().map(k => k + ": " + byStd[k][0] + " of " + byStd[k][1]).join(" · ");
    answers["My exhibit · place"] = "Day " + P.day + " · " + P.name;
    answers["My exhibit · headline"] = st.ex.h.trim();
    answers["My exhibit · facts picked"] = st.ex.f.map(i => "#" + (i + 1)).join(", ");
    answers["Writing: Why it matters"] = st.ex.y.trim();
    answers["My exhibit · wait, that's real"] = P.wait[st.ex.w] || "";
    checks.forEach(c => { const w = st.wrong[c.id]; answers[c.q.std + " · " + c.where + " · " + c.q.t] = c.q.o[0] + (w ? " (after " + w + " wrong " + (w === 1 ? "try" : "tries") + ")" : " (first try)"); });
    answers["Gallery visits"] = toVisit().map(d => st.visits[d] ? "Room " + d + ": " + st.visits[d].label : "Room " + d + ": not visited").join(" · ");
    answers["Stars given"] = String(st.starred.length);
    $("sendBtn").disabled = true; msg.textContent = "Sending your work…"; msg.className = "msg";
    try {
      const res = await window.classTurnIn(OLD_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: short(st.name), assignmentId: ID, assignmentTitle: TITLE, answers }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your work did not save. Try again.");
      if (!(data && data.part)) st.turnedIn = true;
      save();
      msg.textContent = data && data.part ? "✓ Saved." : "✓ Turned in. Your teacher can see your work."; msg.className = "msg good";
      $("sendBtn").textContent = "✓ Turned in";
    } catch (err) { msg.textContent = err.message || "Could not turn in. Try again."; msg.className = "msg bad"; $("sendBtn").disabled = false; }
  }

  // ---------------- Start over / welcome back ----------------
  $("restartBtn").onclick = () => {
    if (!confirm("Start over? This clears your exhibit and gallery work on this Chromebook.")) return;
    const name = st.name, was = st.turnedIn; st = fresh(); st.name = name; st.turnedIn = was;
    try { window.classFirstTry && window.classFirstTry.reset(); } catch (e) {}
    save(); render();
  };
  if (st.screen > 0 && st.name) {
    const w = $("welcome"); w.style.display = "block";
    w.textContent = "👋 Welcome back, " + st.name + ". Your work was saved.";
  }
  if (st.screen > 1 && !st.place) st.screen = 1;
  if (st.screen > 3 && !st.hung) st.screen = 3;
  render();
  joinWall();

  // ---------------- Test T. skip bar (shared/turnin.js) ----------------
  const SCREENS = [["Start", 0], ["Pick a place", 1], ["Research", 2], ["Build", 3], ["Gallery", 4]]
    .concat(DAYNUMS.map(d => ["Room " + d + " visit", 5, d]));
  try {
    (window.classTestHooks = window.classTestHooks || []).push({
      count: () => SCREENS.length,
      index: () => { if (st.screen === 5 && st.visiting) return 4 + DAYNUMS.indexOf(st.visiting.day) + 1; return Math.min(st.screen, 4); },
      label: i => SCREENS[i][0],
      go: i => {
        const [, scr, day] = SCREENS[i];
        if (!st.name) st.name = "Test T.";
        if (scr >= 2 && !st.place) st.place = day && day !== 1 ? "berlin" : "congo";
        if (scr >= 4 && !st.hung) { const e = curator(st.place); st.ex = { ph: 0, h: e.ex.h, f: e.ex.f.slice(), w: 0, y: e.ex.y }; st.hung = true; joinWall(); }
        if (scr === 5) { const c = curator(dayOf(day).places[0]); st.visiting = { day, key: c.key, curator: true, ex: c.ex, label: "Curator's pick · " + PL[c.ex.p].name }; }
        st.screen = scr; save(); render();
      },
      solve: () => {
        const b = document.querySelector('.opt[data-i="0"]:not([disabled])'); if (b) b.click();
      }
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}
})();
