// =====================================================================
//  MODERN AMERICA MUSEUM (U.S. History Unit 6, Fynn 12-04)
//  Unit 6 is ONE day (Mon 1/4): quick teach on the slides, then this project. Fynn chose "project is the test":
//  this IS the Unit 6 summative. Kids who need more time can finish through Wed 1/6.
//  Built on the Civics Friday 5 museum (civics/friday5-civics-museum/), same design studio and live wall.
//  1) Choose one exhibit (10 exhibits, 3 rooms), read its source packet, answer its 2 questions
//  2) Design studio: layout, wall color, real archive photos in frames, title, wall intro, artifact labels
//  3) Gallery wall: visit EVERY other exhibit (classmate's or the Curator's pick) and answer its questions (20 in all)
//  4) Explain It (the written part of the test, one per student): pick ONE prompt, sentence starter, "Go for a 4" add-on
//  Live wall: the same Google saver the class games use (arena_post / arena_event), two "game" keys per exhibit.
//  Classmates never see names: exhibits show a number only. Fynn sees names in the turn-in.
// =====================================================================
(function () {
  "use strict";
  const ID = "ush-u6-d1-museum";
  const TITLE = "Day 1 · Modern America Museum (Project · counts as the Unit 6 test)";
  const STANDARD = "SS.9-12.US.51, SS.9-12.US.52, SS.9-12.US.53, SS.9-12.US.54, SS.9-12.US.55, SS.9-12.US.56";
  const OLD_API = "about:blank";
  const KEY = "ushmuseum1:" + location.pathname;
  const GAME_A = "ush-u6-museum", GAME_B = "ush-u6-museum-b";
  const DAYS = window.MUSEUM_DAYS, PL = window.MUSEUM_PLACES;
  const ORDER = DAYS.reduce((a, d) => a.concat(d.places), []);
  const DAYNUMS = DAYS.map(d => d.day);
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const isTestT = () => !!(window.classIsTestT && window.classIsTestT());
  const short = n => (window.classShortName ? window.classShortName(n || "") : String(n || "").trim());
  const dayOf = d => DAYS.find(x => x.day === d);
  const words = s => String(s || "").trim().split(/\s+/).filter(Boolean).length;
  const LIM = { t: 60, i: 330, c: 110 };
  const INTRO_STARTER = "In ____, ____. This mattered because ____.";
  const LABEL_STARTER = "This shows ____. It matters because ____.";
  const STOP = new Set("about after again also because before being between both could during every first from have into just made many more most much only other over said same some such than that their them then there these they this those through very were what when where which while will with would your years year".split(" "));
  const factWords = p => { const P = PL[p]; const set = new Set(); (P.facts.join(" ") + " " + P.name + " " + P.photos.map(x => x.cap).join(" ")).toLowerCase().match(/[a-z]{4,}/g).forEach(w => { if (!STOP.has(w)) set.add(w.slice(0, 5)); }); return set; };
  const topicHits = (p, text) => { const fw = factWords(p); const seen = new Set(); (String(text).toLowerCase().match(/[a-z]{4,}/g) || []).forEach(w => { if (fw.has(w.slice(0, 5))) seen.add(w.slice(0, 5)); }); return seen.size; };
  const COPIED = /(in your words|what is this, and why|like: a city|your exhibit title|your wall intro|your artifact label)/i;
  const JUNK = /^(idk|lol|lmao|bruh|nah|asdf|bro|shit|fuck|fucking|bitch|damn|ass|sex|dick|stupid|dumb|sucks|poop)$/;

  const LAYOUTS = [
    { id: "hero", name: "Big photo", icon: "▭" },
    { id: "split", name: "Side by side", icon: "◧" },
    { id: "trio", name: "Gallery of 3", icon: "▦" }
  ];
  const THEMES = [
    { id: "navy", name: "Navy", bg: "#18364a", fg: "#fff", ac: "#e6bd64" },
    { id: "oxblood", name: "Oxblood", bg: "#5e1f1c", fg: "#fff", ac: "#f1d991" },
    { id: "forest", name: "Forest", bg: "#1f3d2e", fg: "#fff", ac: "#e6bd64" },
    { id: "charcoal", name: "Charcoal", bg: "#2a2a2a", fg: "#fff", ac: "#ef8a7e" },
    { id: "paper", name: "Gallery white", bg: "#f4efe4", fg: "#1c2a33", ac: "#a33d36" }
  ];
  const FONTS = [{ id: "serif", name: "Classic" }, { id: "bold", name: "Bold" }, { id: "type", name: "Typewriter" }];

  // Curator exhibits (one per place), so the wall is never empty.
  const CUR = {
    warnings: { l: "split", c: "charcoal", f: "type", t: "The Attacks Before the Attack", ph: [0, 1], i: "In 1993 terrorists bombed the World Trade Center. In 1998 al-Qaeda bombed two U.S. embassies in Africa, and Clinton fired missiles at its camps in Afghanistan. These were warning signs before 9/11." },
    sept11: { l: "trio", c: "navy", f: "serif", t: "The Morning Everything Changed", ph: [0, 1, 2], i: "On September 11, 2001, al-Qaeda terrorists took over four planes and killed nearly 3,000 people. Flight 93 passengers fought back, and 343 firefighters died saving others. That is civic virtue." },
    wars: { l: "split", c: "forest", f: "bold", t: "Twenty Years of War", ph: [0, 1], i: "After 9/11 the U.S. invaded Afghanistan to remove the Taliban, who hid al-Qaeda. In 2003 it invaded Iraq over weapons that were never found in large supplies, so Americans argued about the war." },
    patriot: { l: "trio", c: "paper", f: "serif", t: "With Us or With the Terrorists", ph: [0, 1, 2], i: "Bush told Congress every country had to pick a side. At home, the Patriot Act made it easier to collect phone and internet records. Supporters said it kept us safe, but critics said it hurt privacy." },
    katrina: { l: "hero", c: "navy", f: "bold", t: "Waiting on the Rooftops", ph: [0, 1], i: "In 2005 Hurricane Katrina broke the levees and flooded most of New Orleans. Thousands waited days for help, and many had no car to leave. FEMA was blamed for a slow response." },
    flood: { l: "trio", c: "forest", f: "serif", t: "When the Cedar River Took Downtown", ph: [0, 1, 2], i: "In June 2008 the Cedar River rose to 31 feet and flooded over 5,000 homes in Cedar Rapids. The city, the state, and FEMA spent years rebuilding, and the city is still building flood walls." },
    recession: { l: "split", c: "oxblood", f: "type", t: "The Loans That Broke the Economy", ph: [0, 1], i: "Risky home loans helped cause the Great Recession, and millions lost jobs and homes. Congress bailed out the banks. Supporters said it stopped a depression, but critics said it rewarded risky banks." },
    covid: { l: "split", c: "charcoal", f: "bold", t: "The Year Everything Closed", ph: [0, 1], i: "In 2020 COVID-19 closed schools and businesses, and more than 1 million Americans died. The government sent relief checks and sped up vaccines, while Americans argued about masks and closings." },
    ada: { l: "trio", c: "paper", f: "bold", t: "Crawling Up the Capitol Steps", ph: [0, 1, 2], i: "Disabled activists protested for years, even crawling up the Capitol steps in 1990. Iowa's Senator Tom Harkin led the ADA in Congress, and it banned discrimination against people with disabilities." },
    marriage: { l: "split", c: "navy", f: "serif", t: "Iowa Ruled First", ph: [0, 1], i: "In 2009 the Iowa Supreme Court ruled that same-sex couples could marry, and voters later removed three justices. In 2015 the U.S. Supreme Court ruled every state must allow same-sex marriage." }
  };


  const LINKS = window.MUSEUM_LINKS || {};
  const linksHTML = p => (LINKS[p] || []).length ? `<div class="sites"><b>🔎 Dig deeper (opens a new tab):</b> ${(LINKS[p] || []).map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}<small>Find one more fact for your exhibit that's not in the packet.</small></div>` : "";
  const curator = p => ({ key: "c-" + p, curator: true, ex: Object.assign({ p }, CUR[p], { cp: CUR[p].ph.map(i => PL[p].photos[i].cap) }) });

  // ---------------- Saved state (this Chromebook) ----------------
  const blankEx = () => ({ l: "hero", c: "navy", f: "serif", t: "", i: "", ph: [], cp: [] });
  const fresh = () => ({ name: "", screen: 0, place: "", research: {}, ex: blankEx(), hung: false,
                          visits: {}, starred: [], wrong: {}, explain: { pick: "", text: "" }, turnedIn: false });
  let st;
  try { st = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { st = fresh(); }
  if (!st.ex || typeof st.ex !== "object") st.ex = blankEx();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  if (!st.name) try { st.name = short(localStorage.getItem("site-student-name") || ""); } catch (e) {}
  const slots = () => (st.ex.l === "trio" ? 3 : 2);

  // ---------------- Live wall ----------------
  const saverUrl = () => { try { return typeof GOOGLE_SAVER_URL === "string" ? GOOGLE_SAVER_URL : ""; } catch (e) { return ""; } };
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const keyOf = name => { let h = 7; for (const c of String(name).toLowerCase()) h = (h * 31 + c.charCodeAt(0)) >>> 0; return "x" + h.toString(36); };
  const numOf = key => 10 + (parseInt(key.slice(1), 36) % 90);
  const W = { on: false, live: false, fails: 0, a: {}, b: {}, since: 0, timer: null, turn: 0 };
  const starCount = {};
  const partA = () => isTestT() || !st.hung ? {} : { p: st.place, l: st.ex.l, c: st.ex.c, f: st.ex.f, t: st.ex.t.slice(0, LIM.t), i: st.ex.i.slice(0, LIM.i) };
  const partB = () => isTestT() || !st.hung ? {} : { ph: st.ex.ph.slice(0, 3), cp: st.ex.cp.slice(0, 3).map(c => String(c || "").slice(0, LIM.c)) };
  async function call(body) {
    const r = await fetch(saverUrl(), { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" });
    return r.json();
  }
  async function tick() {
    clearTimeout(W.timer);
    const nm = isTestT() ? "Test T." : short(st.name);
    const useB = W.turn++ % 2 === 1;
    try {
      const d = await call({ action: "arena_post", game: useB ? GAME_B : GAME_A, room: today(), name: nm, score: Object.values(st.visits).filter(v => v.done).length, stage: st.hung ? "hung" : "", extra: useB ? partB() : partA(), since: useB ? 0 : W.since });
      if (!d || !d.ok) throw new Error("wall");
      W.fails = 0; W.live = true;
      const map = {};
      (d.players || []).forEach(p => { if (p.name !== nm) map[keyOf(p.name)] = p.extra || {}; });
      if (useB) W.b = map; else { W.a = map; W.since = d.now || Date.now(); (d.events || []).forEach(onEvent); }
      if (st.screen === 4 && !$("zoom")) drawWall();
    } catch (e) {
      W.fails++;
      if (W.fails >= 3) { W.live = false; if (st.screen === 4 && !$("zoom")) drawWall(); }
      if (W.fails >= 6) return;   // give up quietly; curator exhibits still work
    }
    W.timer = setTimeout(tick, 5000 + Math.floor(Math.random() * 1500));
  }
  function onEvent(ev) {
    if (ev.kind !== "star" || !ev.data || !ev.data.k) return;
    starCount[ev.data.k] = (starCount[ev.data.k] || 0) + 1;
    if (ev.data.k === keyOf(short(st.name))) toast("⭐ Someone starred your exhibit!");
  }
  function startWall() {
    if (W.on || !saverUrl()) return;
    if (!isTestT() && (!st.hung || !/^\S+ [A-Z]\.$/.test(short(st.name)))) return;
    W.on = true; tick();
  }
  const pushNow = () => { if (W.on) { W.turn = 0; tick(); setTimeout(() => { W.turn = 1; tick(); }, 1500); } else startWall(); };
  function sendStar(k) {
    if (!W.live) return;
    call({ action: "arena_event", game: GAME_A, room: today(), from: isTestT() ? "Test T." : short(st.name), to: "*", kind: "star", data: { k } }).catch(() => {});
  }
  function liveExhibits() {
    const out = [];
    Object.keys(W.a).forEach(k => {
      const a = W.a[k], b = W.b[k] || {};
      if (!a || !PL[a.p] || !a.t) return;
      out.push({ key: k, ex: { p: a.p, l: a.l, c: a.c, f: a.f, t: a.t, i: a.i, ph: (b.ph || []).map(n => (n != null && PL[a.p].photos[n] ? n : null)), cp: b.cp || [] } });
    });
    return out;
  }
  function toast(t) { const el = $("toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 3200); }

  // ---------------- The board (an exhibit) ----------------
  function boardHTML(ex, opts) {
    opts = opts || {};
    const P = PL[ex.p]; if (!P) return "";
    const th = THEMES.find(t => t.id === ex.c) || THEMES[0];
    const lay = (LAYOUTS.find(l => l.id === ex.l) || LAYOUTS[0]).id;
    const n = lay === "trio" ? 3 : 2;
    const frames = [];
    for (let k = 0; k < n; k++) {
      const pi = (ex.ph || [])[k], ph = pi != null ? P.photos[pi] : null, cap = (ex.cp || [])[k] || "";
      if (!ph && !opts.edit) continue;
      frames.push(`<figure class="fr${opts.edit ? " drop" : ""}" data-slot="${k}">
        ${ph ? `<img src="${esc(ph.src)}" alt="${esc(ph.cap)}">` : `<div class="empty-fr">Tap a photo below<br>or drag it here</div>`}
        <figcaption>${cap ? esc(cap) : opts.edit ? `<i>Your artifact label</i>` : ""}</figcaption></figure>`);
    }
    return `<article class="board lay-${lay} font-${esc(ex.f || "serif")}${opts.mini ? " mini" : ""}" style="--bg:${th.bg};--fg:${th.fg};--ac:${th.ac}">
      <div class="b-top"><span class="b-kick">${esc(P.icon)} ${esc(P.name)} · ${esc(P.years)}</span><span class="b-room">Room ${P.day}</span></div>
      <h2 class="b-title">${ex.t ? esc(ex.t) : opts.edit ? `<i>Your exhibit title</i>` : ""}</h2>
      <div class="b-body">
        <div class="b-frames">${frames.join("")}</div>
        <p class="b-intro">${ex.i ? esc(ex.i) : opts.edit ? `<i>Your wall intro: what should visitors know?</i>` : ""}</p>
      </div>
    </article>`;
  }

  // ---------------- Checks (retry until right; first try is what counts) ----------------
  const order = {}, lockUntil = {}, timers = [];
  function clearLocks() { timers.forEach(clearTimeout); timers.length = 0; Object.keys(lockUntil).forEach(k => delete lockUntil[k]); }
  function checkHTML(cid, q, done, n) {
    const locked = (lockUntil[cid] || 0) > Date.now();
    if (!order[cid]) order[cid] = shuffle(q.o.map((_, i) => i));
    return `<div class="check${done ? " done" : ""}" id="ck-${cid}">
      <span class="tag">Question ${n} · ${q.tq ? "Test " + esc(q.tq) + " · " : ""}${esc(q.std.replace("SS.9-12.", ""))}</span>
      <p class="q">${esc(q.t)}</p>
      ${done ? `<p class="ok">✓ ${esc(q.o[0])}</p>` :
        `<div class="opts">${order[cid].map(i => `<button type="button" class="opt" data-c="${cid}" data-i="${i}"${locked ? " disabled" : ""}>${esc(q.o[i])}</button>`).join("")}</div><p class="try" id="tr-${cid}"${locked ? "" : " hidden"}>${locked ? "Not quite. Look back at the facts. You can try again in a second." : ""}</p>`}
    </div>`;
  }
  function wireChecks(root, onRight, redraw) {
    root.querySelectorAll(".opt[data-c]").forEach(b => b.onclick = () => {
      const cid = b.dataset.c, i = +b.dataset.i;
      if (i === 0) {
        try { window.classFirstTry && window.classFirstTry.right(cid); } catch (e) {}
        onRight(cid); save(); redraw();
      } else {
        st.wrong[cid] = (st.wrong[cid] || 0) + 1; save();
        try { window.classFirstTry && window.classFirstTry.wrong(); } catch (e) {}
        const wait = isTestT() ? 0 : 2000;
        lockUntil[cid] = Date.now() + wait; order[cid] = shuffle(order[cid]);
        const box = $("ck-" + cid); box.querySelectorAll(".opt").forEach(o => o.disabled = true);
        const tr = $("tr-" + cid); tr.hidden = false; tr.textContent = "Not quite. Look back at the facts. You can try again in a second.";
        const scr = st.screen;
        timers.push(setTimeout(() => { delete lockUntil[cid]; if (st.screen === scr && $("ck-" + cid)) redraw(); }, wait + 30));
      }
    });
  }

  // ---------------- Progress ----------------
  const researchDone = () => !!st.place && PL[st.place].q.every((_, i) => st.research[st.place + "-r" + i]);
  const toVisit = () => ORDER.filter(p => p !== st.place);
  const galleryDone = () => toVisit().every(p => st.visits[p] && st.visits[p].done);
  const STAGES = [["Choose + research", "your source packet"], ["Design", "build your exhibit"], ["Gallery", "9 exhibits · 18 questions"], ["Explain + turn in", "one short answer"]];
  function route() {
    const at = st.screen - 2;
    const done = [researchDone(), st.hung, galleryDone(), st.turnedIn];
    $("route").innerHTML = STAGES.map((s, i) => `<li class="${done[i] ? "done" : ""}"><a href="#app" aria-current="${i === at ? "step" : "false"}"><span class="dot"><span>${i + 1}</span></span><span>${s[0]}<small>${s[1]}</small></span></a></li>`).join("");
  }

  // ---------------- Screens ----------------
  function render() {
    route();
    const app = $("app");
    [startScreen, placeScreen, placeScreen, studioScreen, wallScreen][Math.max(0, Math.min(st.screen, 4))](app);
  }
  const topOfApp = () => { const h = document.querySelector(".gr-head"); return h ? h.offsetTop + h.offsetHeight : 0; };
  const go = n => { clearLocks(); st.screen = n; save(); render(); window.scrollTo({ top: topOfApp(), behavior: "auto" }); };

  function startScreen(app) {
    const samples = ["sept11", "flood", "ada", "katrina"].map(curator);
    app.innerHTML = `<section class="card entrance-card">
      <div class="entrance">${samples.map((e, i) => `<div class="ent" style="--r:${[-2, 1.5, -1, 2][i]}deg">${boardHTML(e.ex, { mini: true })}</div>`).join("")}</div>
      <h2>The museum opens today. You're the curator (the person who builds the exhibits).</h2>
      <p>Today's slides covered America from 1993 to today: 9/11 and the wars after it, crises at home, and the fight for rights. The museum has one exhibit for each big event. You build one. Then you walk the whole museum. <b>This project is your Unit 6 test.</b></p>
      <div class="three">
        <div><b>1. Choose + research</b>Pick an event. Read 5 facts. Answer 2 questions. <i>(5 min)</i></div>
        <div><b>2. Design</b>A title, one photo with a label, and 1–2 sentences. <i>(10 min)</i></div>
        <div><b>3. Walk the museum + explain</b>Visit the other 9 exhibits, 2 questions each. Then write one short answer. <i>(25 min)</i></div>
      </div>
      <label class="nm" for="studentName">First name + last initial (like Jordan M.)</label>
      <input class="txt" id="studentName" maxlength="40" autocomplete="off" placeholder="Jordan M." value="${esc(st.name)}">
      <div class="row" style="margin-top:16px"><button type="button" class="btn big gold" id="startBtn">Open the museum ▶</button><span class="muted">About 40 minutes · finish by Wed 1/6</span></div>
      <p class="msg" id="startMsg"></p>
    </section>`;
    $("startBtn").onclick = () => {
      const nm = short($("studentName").value);
      if (!isTestT() && !/^\S+ [A-Z]\.$/.test(nm)) { $("startMsg").textContent = "Type your first name and last initial, like Jordan M."; $("startMsg").className = "msg bad"; $("studentName").focus(); return; }
      st.name = nm || "Test T."; try { localStorage.setItem("site-student-name", st.name); } catch (e) {}
      go(!researchDone() ? 2 : !st.hung ? 3 : 4);
    };
  }

  function placeScreen(app) {
    const draw = () => {
      route();
      if (!st.place) {
        app.innerHTML = `<section class="card">
          <h2>Choose your exhibit</h2>
          <p>Which event do you want to teach the class about? Whatever you choose, you'll get its source packet to research it.</p>
          ${DAYS.map(d => `<div class="dayrow"><h3>Room ${d.day} · ${esc(d.name)}</h3><div class="places">
            ${d.places.map(p => `<button type="button" class="place" data-p="${p}"><img src="${esc(PL[p].photos[0].src)}" alt=""><span><b>${esc(PL[p].icon)} ${esc(PL[p].name)}</b><span>${esc(PL[p].pitch)}</span></span></button>`).join("")}
          </div></div>`).join("")}
        </section>`;
        app.querySelectorAll(".place").forEach(b => b.onclick = () => { st.place = b.dataset.p; st.ex = blankEx(); save(); draw(); window.scrollTo({ top: topOfApp() }); });
        return;
      }
      const P = PL[st.place];
      app.innerHTML = `<section class="card">
        <div class="row" style="justify-content:space-between"><h2 style="margin:0">📁 Source packet: ${esc(P.name)}</h2><button type="button" class="btn ghost" id="swapBtn">← Choose a different place</button></div>
        <p>Read these 5 facts. You'll need them for your exhibit. Then answer its ${P.q.length} questions.</p>
        <div class="file">
          <div class="folder"><span class="tab">Room ${P.day} · ${esc(P.years)}</span>
            <h3 style="margin:6px 0 6px">Photos + maps</h3>
            <div class="strip">${P.photos.map(ph => `<figure><img src="${esc(ph.src)}" alt="${esc(ph.cap)}"><figcaption>${esc(ph.cap)}</figcaption></figure>`).join("")}</div>
            <h3 style="margin:14px 0 0">The facts</h3>
            <ol class="facts">${P.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ol>
            ${P.wait.map(w => `<p class="wtr"><b>Wait, that's real?</b> ${esc(w)}</p>`).join("")}
            ${linksHTML(st.place)}
          </div>
          <div>${P.q.map((q, i) => checkHTML(st.place + "-r" + i, q, !!st.research[st.place + "-r" + i], i + 1)).join("")}
            <div class="row"><button type="button" class="btn big gold" id="nextBtn"${researchDone() || isTestT() ? "" : " disabled"}>Open the design studio ▶</button></div>
          </div>
        </div></section>`;
      wireChecks(app, cid => { st.research[cid] = true; }, draw);
      $("swapBtn").onclick = () => {
        if (st.hung && !confirm("Your exhibit is already hanging. Start a new one on a different place?")) return;
        st.place = ""; st.hung = false; st.ex = blankEx(); st.visits = {}; save(); draw();
      };
      $("nextBtn").onclick = () => go(3);
    };
    draw();
  }

  function studioScreen(app) {
    const P = PL[st.place];
    const ex = st.ex;
    const fixSlots = () => { ex.ph = ex.ph.slice(0, slots()); ex.cp = ex.cp.slice(0, slots()); };
    fixSlots();
    app.innerHTML = `<section class="card studio">
      <h2>🎨 Design studio: ${esc(P.name)}</h2>
      <p>This is your exhibit. Every choice is yours. Classmates see it on the wall with a number, not your name. They will answer questions from it, so make it teach.</p>
      <div class="studio-grid">
        <div class="tools">
          <div class="tool"><h3>1 · Layout</h3><div class="seg" id="laySeg">${LAYOUTS.map(l => `<button type="button" data-l="${l.id}" class="${ex.l === l.id ? "on" : ""}"><span>${l.icon}</span>${esc(l.name)}</button>`).join("")}</div></div>
          <div class="tool"><h3>2 · Wall color + lettering</h3>
            <div class="swatches">${THEMES.map(t => `<button type="button" data-c="${t.id}" class="sw${ex.c === t.id ? " on" : ""}" style="background:${t.bg}" title="${esc(t.name)}" aria-label="${esc(t.name)}"></button>`).join("")}</div>
            <div class="seg small" id="fontSeg">${FONTS.map(f => `<button type="button" data-f="${f.id}" class="font-${f.id}${ex.f === f.id ? " on" : ""}">${esc(f.name)}</button>`).join("")}</div></div>
          <div class="tool"><h3>3 · Artifacts (archive photos)</h3><p class="hint">Tap a photo to put it in a frame, then write its label. One photo is enough.</p>
            <div class="tray">${P.photos.map((ph, i) => `<button type="button" class="tr-ph${ex.ph.includes(i) ? " used" : ""}" draggable="true" data-ph="${i}" title="${esc(ph.cap)}"><img src="${esc(ph.src)}" alt="${esc(ph.cap)}"></button>`).join("")}</div>
            <div id="labels">${Array.from({ length: slots() }, (_, n) => {
              const pi = ex.ph[n];
              return pi == null ? `<p class="lbl-empty">Frame ${n + 1}: empty</p>` : `<div class="lbl"><div class="lbl-top"><img src="${esc(P.photos[pi].src)}" alt=""><span><b>Frame ${n + 1} label</b><small>What it shows: ${esc(P.photos[pi].cap)}</small></span><button type="button" class="x" data-x="${n}" aria-label="Empty frame ${n + 1}">✕</button></div>
                <input class="txt cp" data-n="${n}" maxlength="${LIM.c}" value="${esc(ex.cp[n] || "")}" placeholder="In your words: what is this, and why does it matter?"><button type="button" class="starter lblStarter" data-n="${n}">Use a starter</button></div>`; }).join("")}</div></div>
          <div class="tool"><h3>4 · Exhibit title</h3><p class="hint">Make people stop and look. 3–10 words.</p>
            <input class="txt" id="tBox" maxlength="${LIM.t}" value="${esc(ex.t)}" placeholder="Like: A Morning That Started a War"></div>
          <div class="tool"><h3>5 · Wall intro</h3><p class="hint">1–2 sentences in your own words: what happened, and why it matters.</p>
            <textarea class="txt" id="iBox" maxlength="${LIM.i}" placeholder="1–2 sentences. Stuck? Tap 'Use a sentence starter.'">${esc(ex.i)}</textarea>
            <div class="row" style="justify-content:space-between"><button type="button" class="starter" id="starterBtn">Use a sentence starter</button></div>
            ${linksHTML(st.place)}<details class="packet"><summary>📁 Need facts? Open your source packet</summary><ol>${P.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ol>${P.wait.map(w => `<p class="wtr"><b>Wait, that's real?</b> ${esc(w)}</p>`).join("")}</details></div>
          <div class="row"><button type="button" class="btn ghost" id="backBtn">← Source packet</button>
            <button type="button" class="btn big gold" id="hangBtn">${st.hung ? "Update my exhibit ▶" : "Hang it on the wall ▶"}</button></div>
          <p class="msg" id="buildMsg"></p>
        </div>
        <div class="canvas-wrap"><p class="eyebrow">Your exhibit, live</p><div id="canvas">${boardHTML(Object.assign({ p: st.place }, ex), { edit: true })}</div></div>
      </div></section>`;
    const redrawCanvas = () => { $("canvas").innerHTML = boardHTML(Object.assign({ p: st.place }, ex), { edit: true }); wireDrops(); save(); };
    const keepScroll = fn => { const y = window.scrollY; fn(); window.scrollTo(0, y); };
    const place = (pi, slot) => {
      const at = ex.ph.indexOf(pi);
      if (at >= 0) { if (slot == null || slot === at) return; const op = ex.ph[slot], oc = ex.cp[slot]; ex.ph[slot] = pi; ex.cp[slot] = ex.cp[at]; ex.ph[at] = op == null ? null : op; ex.cp[at] = oc || ""; }
      else {
        if (slot == null) { slot = Array.from({ length: slots() }, (_, n) => n).find(n => ex.ph[n] == null); if (slot == null) { $("buildMsg").textContent = "All frames are full. Tap ✕ on a frame label to swap a photo."; $("buildMsg").className = "msg bad"; return; } }
        ex.ph[slot] = pi; ex.cp[slot] = "";
      }
      for (let n = 0; n < slots(); n++) if (ex.ph[n] === undefined) ex.ph[n] = null;
      save(); keepScroll(() => studioScreen(app));
    };
    function wireDrops() {
      $("canvas").querySelectorAll(".drop").forEach(f => {
        f.ondragover = e => { e.preventDefault(); f.classList.add("over"); };
        f.ondragleave = () => f.classList.remove("over");
        f.ondrop = e => { e.preventDefault(); const pi = parseInt(e.dataTransfer.getData("text/plain"), 10); if (!isNaN(pi)) place(pi, +f.dataset.slot); };
      });
    }
    wireDrops();
    app.querySelectorAll(".tr-ph").forEach(b => { b.onclick = () => place(+b.dataset.ph, null); b.ondragstart = e => e.dataTransfer.setData("text/plain", b.dataset.ph); });
    app.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { const n = +b.dataset.x; ex.ph[n] = null; ex.cp[n] = ""; save(); keepScroll(() => studioScreen(app)); });
    app.querySelectorAll("#laySeg [data-l]").forEach(b => b.onclick = () => { ex.l = b.dataset.l; fixSlots(); save(); keepScroll(() => studioScreen(app)); });
    app.querySelectorAll(".sw[data-c]").forEach(b => b.onclick = () => { ex.c = b.dataset.c; app.querySelectorAll(".sw").forEach(s => s.classList.toggle("on", s === b)); redrawCanvas(); });
    app.querySelectorAll("#fontSeg [data-f]").forEach(b => b.onclick = () => { ex.f = b.dataset.f; app.querySelectorAll("#fontSeg button").forEach(s => s.classList.toggle("on", s === b)); redrawCanvas(); });
    app.querySelectorAll("input.cp").forEach(inp => inp.oninput = () => { ex.cp[+inp.dataset.n] = inp.value; redrawCanvas(); });
    $("tBox").oninput = e => { ex.t = e.target.value; redrawCanvas(); };
    $("iBox").oninput = e => { ex.i = e.target.value; redrawCanvas(); };
    app.querySelectorAll(".lblStarter").forEach(b => b.onclick = () => { const n = +b.dataset.n, box = document.querySelector(`input.cp[data-n="${n}"]`); if (!box.value.trim()) { box.value = LABEL_STARTER; ex.cp[n] = LABEL_STARTER; redrawCanvas(); } box.focus(); const k = box.value.indexOf("____"); if (k >= 0) box.setSelectionRange(k, k + 4); });
    $("starterBtn").onclick = () => { if (!ex.i.trim()) ex.i = INTRO_STARTER; const b = $("iBox"); b.value = ex.i; b.focus(); const k = b.value.indexOf("____"); if (k >= 0) b.setSelectionRange(k, k + 4); redrawCanvas(); };
    $("backBtn").onclick = () => go(2);
    $("hangBtn").onclick = hang;
  }

  function hang() {
    const msg = $("buildMsg"), ex = st.ex;
    const bad = (t, el) => { msg.textContent = t; msg.className = "msg bad"; if (el) { el.focus(); el.scrollIntoView({ block: "center", behavior: "smooth" }); } };
    const plainOk = s => { const w = String(s).toLowerCase().match(/[a-z']+/g) || []; return !(w.some(x => JUNK.test(x)) || /(.)\1{3,}/.test(s) || new Set(w).size < Math.ceil(w.length / 2)); };
    if (!isTestT()) {
      const placed = ex.ph.filter(n => n != null);
      if (placed.length < 1) return bad("Step 3: put at least 1 photo in a frame.");
      for (let n = 0; n < ex.ph.length; n++) if (ex.ph[n] != null) {
        const box = document.querySelector(`input.cp[data-n="${n}"]`), v = (ex.cp[n] || "").trim();
        if (words(v) < 5) return bad("Step 3: write a label for frame " + (n + 1) + " (5+ words: what it is and why it matters).", box);
        if (/_{2,}/.test(v)) return bad("Step 3: fill in the blanks (____) in the label for frame " + (n + 1) + ".", box);
        if (!plainOk(v) || COPIED.test(v) || topicHits(st.place, v) < 1) return bad("Step 3: for frame " + (n + 1) + ", say what the photo shows and why it matters. Use a fact from your packet.", box);
      }
      const tw = words(ex.t);
      if (tw < 3 || tw > 10 || !plainOk(ex.t) || COPIED.test(ex.t)) return bad("Step 4: write your own title, 3–10 words, about " + PL[st.place].name + ".", $("tBox"));
      const iv = ex.i.trim();
      if (words(iv) < 10) return bad("Step 5: your wall intro needs 1–2 full sentences (10+ words).", $("iBox"));
      if (/_{2,}/.test(iv)) return bad("Step 5: fill in the blanks (____) with your own words.", $("iBox"));
      if (!plainOk(iv) || COPIED.test(iv)) return bad("Step 5: try using different words in your intro.", $("iBox"));
      if (topicHits(st.place, iv) < 2) return bad("Step 5: use facts from your packet. Say what happened (" + PL[st.place].name + ") and why it mattered.", $("iBox"));
      if (window.classJunkStop) { const j = window.classJunkStop($("iBox"), { prompt: "Write a wall intro: what happened and why it mattered", starter: INTRO_STARTER, source: "from the source packet" }); if (j) return bad("Step 5: " + j, $("iBox")); }
    } else {
      const c = CUR[st.place];
      if (ex.ph.filter(n => n != null).length < 2) { ex.ph = c.ph.slice(0, slots()); ex.cp = ex.ph.map(i => PL[st.place].photos[i].cap); }
      if (!ex.t) ex.t = "Test T. preview: " + c.t; if (!ex.i) ex.i = c.i;
    }
    ex.cp = ex.cp.map(c => String(c || "").trim());
    st.hung = true; st.justHung = true; save();
    pushNow();
    go(4);
  }

  // ---------------- The gallery wall ----------------
  let filter = 0;
  function wallScreen(app) {
    const first = st.justHung; st.justHung = false; save();
    app.innerHTML = `${first ? `<section class="card opening"><div class="ribbon">✂️ Now showing</div><h2>Your exhibit is on the wall.</h2><p>Now walk the museum. Zoom in on every event you didn't build and answer its questions. Don't wait for classmates: every event already has a finished Curator's exhibit.</p></section>` : ""}
      <section class="hall">
        <div class="hall-head">
          <div><p class="hall-kick">Modern America Museum · Main Hall</p><h2>The Gallery Wall</h2></div>
          <span class="livechip" id="liveChip"></span>
        </div>
        <p class="hall-tip">Every event has a finished <b>Curator's pick</b> ready now. Visit those, or a classmate's exhibit on the same topic when it goes up. Either one stamps your passport.</p>
        <div class="passport" id="passport"></div>
        <div class="filters" id="filters"></div>
        <div class="wall" id="wall"></div>
      </section>
      <section class="card">
        <h3>Your exhibit</h3>
        <div class="mine-wrap">${boardHTML(Object.assign({ p: st.place }, st.ex))}</div>
        <div class="row" style="margin-top:12px"><button type="button" class="btn ghost" id="editBtn">✏️ Edit my exhibit</button><span class="muted" id="myStars"></span></div>
      </section>
      <section class="card done-card" id="finish"></section>`;
    $("editBtn").onclick = () => go(3);
    drawWall();
    startWall();
  }
  function drawWall() {
    if (!$("wall")) return;
    const live = liveExhibits();
    const mine = keyOf(short(st.name));
    const all = live.filter(e => e.key !== mine).concat(Object.keys(PL).map(curator));
    $("liveChip").className = "livechip" + (W.live ? "" : " off");
    $("liveChip").textContent = W.live ? "Live · " + live.length + " classmate exhibit" + (live.length === 1 ? "" : "s") : W.on ? "Connecting to the wall…" : "Curator exhibits";
    $("passport").innerHTML = `<b>Gallery passport:</b> ${ORDER.map(p => {
      const mine = p === st.place, v = st.visits[p];
      return `<span class="stamp${mine ? " own" : v && v.done ? " got" : ""}">${mine ? "✎" : v && v.done ? "✓" : "○"} ${esc(PL[p].icon)} ${esc(PL[p].name)}</span>`; }).join("")}`;
    $("filters").innerHTML = [0].concat(DAYNUMS).map(d => `<button type="button" class="chip${filter === d ? " on" : ""}" data-d="${d}">${d ? "Room " + d + " · " + esc(dayOf(d).name) : "All rooms"}</button>`).join("");
    $("filters").querySelectorAll(".chip").forEach(b => b.onclick = () => { filter = +b.dataset.d; drawWall(); });
    const shown = all.filter(e => !filter || PL[e.ex.p].day === filter)
      .sort((a, b) => (a.curator - b.curator) || (PL[a.ex.p].day - PL[b.ex.p].day));
    const top3 = Object.keys(starCount).filter(k => starCount[k] > 0).sort((a, b) => starCount[b] - starCount[a]).slice(0, 3);
    $("wall").innerHTML = shown.map(e => {
      const P = PL[e.ex.p], v = st.visits[e.ex.p], seen = v && v.key === e.key;
      return `<button type="button" class="hang" data-k="${esc(e.key)}"><span class="spot"></span>${boardHTML(e.ex, { mini: true })}
        ${top3.includes(e.key) ? `<span class="ribbon-pc">🏅 People's Choice</span>` : ""}<span class="plaque">${e.curator ? "Curator's pick · ready now" : "Exhibit #" + numOf(e.key)} · ${esc(P.name)}${starCount[e.key] ? " · ⭐" + starCount[e.key] : ""}${seen ? " · ✓ visited" : ""}</span></button>`; }).join("");
    $("wall").querySelectorAll(".hang").forEach(b => b.onclick = () => { const e = all.find(x => x.key === b.dataset.k); if (e) zoom(e); });
    const ms = starCount[mine]; $("myStars").textContent = ms ? "⭐ Your exhibit has " + ms + " star" + (ms === 1 ? "" : "s") : "";
    drawFinish();
  }
  // Explain It: the written part of the Unit 6 test (Fynn's test model: Pick ONE, sentence starter, "Go for a 4").
  const EXPLAIN = [
    { id: "e1", std: "SS.9-12.US.52, SS.9-12.US.55", q: "Was the U.S. response to 9/11 mostly right or mostly wrong? Use one fact: Afghanistan, Iraq, Homeland Security, or the Patriot Act.",
      starter: "The response to 9/11 was mostly ____ because ____. One fact that shows this is ____.", four: "Go for a 4: also explain one effect it had on Americans or on another country." },
    { id: "e2", std: "SS.9-12.US.53", q: "Pick one crisis: Hurricane Katrina, the 2008 Cedar Rapids flood, or COVID-19. Give the government a grade (A–F) for how it responded, and back it up with a fact.",
      starter: "The government's response to ____ deserves a ____ because ____.", four: "Go for a 4: explain WHY the response went that way (what caused it to go well or badly)." },
    { id: "e3", std: "SS.9-12.US.56, SS.9-12.US.51", q: "Pick one: the Flight 93 passengers, the 9/11 firefighters, Senator Tom Harkin, or the disability activists. How did they show civic virtue (putting the common good ahead of yourself)?",
      starter: "____ showed civic virtue when they ____. This helped ____ because ____.", four: "Go for a 4: explain how their action changed a law, a rule, or the country." }
  ];
  const explainOk = () => {
    const x = st.explain || {}, v = String(x.text || "").trim();
    if (!x.pick) return "Pick ONE question to answer.";
    if (words(v) < 15) return "Write at least 2 sentences (15+ words).";
    if (/_{2,}/.test(v)) return "Fill in the blanks (____) with your own words.";
    return "";
  };
  function drawFinish() {
    const left = toVisit().filter(p => !(st.visits[p] && st.visits[p].done));
    const x = st.explain || (st.explain = { pick: "", text: "" });
    const E = EXPLAIN.find(e => e.id === x.pick);
    const open = !left.length || isTestT();
    $("finish").innerHTML = `${left.length ? `<p><b>${left.length} exhibit${left.length === 1 ? "" : "s"} left on your passport:</b> ${left.map(p => esc(PL[p].name)).join(", ")}. The last step opens when your passport is full.</p>` : `<div class="big">🏛️</div><h2>Passport full. You walked the whole museum.</h2>`}
      ${open ? `<div class="explain">
        <h3>Last step · Explain It</h3>
        <p>Pick ONE question. Answer it in 2–3 sentences in your own words. Use a fact from the museum.</p>
        <div class="xpick-one">${EXPLAIN.map(e => `<label class="xpick${x.pick === e.id ? " on" : ""}"><input type="radio" name="exPick" value="${e.id}"${x.pick === e.id ? " checked" : ""}${st.turnedIn ? " disabled" : ""}> <span>${esc(e.q)}</span></label>`).join("")}</div>
        ${E ? `<p class="hint"><b>${esc(E.four)}</b></p>
        <textarea class="txt" id="exBox" rows="5" maxlength="900" placeholder="2–3 sentences. Stuck? Tap 'Use a sentence starter.'"${st.turnedIn ? " disabled" : ""}>${esc(x.text)}</textarea>
        <div class="row"><button type="button" class="starter" id="exStarter"${st.turnedIn ? " disabled" : ""}>Use a sentence starter</button></div>` : ""}
      </div>` : ""}
      <button type="button" class="btn big gold" id="sendBtn"${(!open || st.turnedIn) ? " disabled" : ""}>${st.turnedIn ? "✓ Turned in" : "Turn in"}</button>
      <p class="msg" id="sendMsg" role="status"></p>`;
    $("finish").querySelectorAll('input[name="exPick"]').forEach(r => r.onchange = () => { x.pick = r.value; save(); drawFinish(); });
    if ($("exBox")) $("exBox").oninput = e => { x.text = e.target.value; save(); };
    if ($("exStarter")) $("exStarter").onclick = () => { const b = $("exBox"); if (!b.value.trim()) { b.value = E.starter; x.text = E.starter; save(); } b.focus(); const k = b.value.indexOf("____"); if (k >= 0) b.setSelectionRange(k, k + 4); };
    $("sendBtn").onclick = send;
  }
  const nextUp = () => toVisit().find(p => !(st.visits[p] && st.visits[p].done));
  function zoom(e) {
    const P = PL[e.ex.p], pk = e.ex.p, NQ = P.q.length;
    const own = st.place === pk;
    const pre = "g-" + pk + "-";
    const label = (e.curator ? "Curator's pick" : "Exhibit #" + numOf(e.key)) + " · " + P.name;
    let ov = $("zoom");
    if (!ov) { ov = document.createElement("div"); ov.id = "zoom"; ov.className = "zoom"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); document.body.appendChild(ov); document.body.classList.add("zoomed"); }
    const close = () => { ov.remove(); document.body.classList.remove("zoomed"); route(); drawWall(); };
    const draw = () => {
      const v = st.visits[pk];
      const done = i => !!(v && v.right && v.right[i]);
      const all3 = P.q.every((_, i) => done(i));
      const starred = st.starred.includes(e.key);
      ov.innerHTML = `<div class="zoom-in">
        <div class="zoom-bar"><b>${esc(label)}</b><button type="button" class="btn ghost" id="closeZoom">✕ Back to the wall</button></div>
        <div class="zoom-grid">
          <div>${boardHTML(e.ex)}
            <div class="row" style="margin-top:10px"><button type="button" class="star${starred ? " on" : ""}" id="starBtn">${starred ? "⭐ Starred" : "☆ Star this exhibit"}</button></div>
            <details class="label-card"><summary>📋 Stuck? Open the museum label: the facts on ${esc(P.name)}</summary><ol>${P.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ol></details>
          </div>
          <div>${own ? `<div class="check"><p class="q">This is your own event. You already answered its questions. Pick a different exhibit to stamp your passport.</p></div>`
            : v && v.done && v.key !== e.key ? `<div class="check done"><p class="ok">✓ You already stamped ${esc(P.name)} with ${esc(v.label)}. You can still look and give stars.</p></div>`
            : `<p class="muted">Answer from the exhibit and the museum label.</p>${P.q.map((q, i) => checkHTML(pre + i, q, done(i), i + 1)).join("")}
               ${all3 ? `<p class="msg good">✓ ${esc(P.name)} stamped on your passport!</p><div class="row">${nextUp() ? `<button type="button" class="btn gold" id="goNext">Next exhibit: ${esc(PL[nextUp()].name)} ▶</button>` : ""}<button type="button" class="btn ${nextUp() ? "ghost" : "gold"}" id="nextBtn">Back to the wall</button></div>` : ""}`}
          </div>
        </div></div>`;
      $("closeZoom").onclick = close;
      if ($("nextBtn")) $("nextBtn").onclick = close;
      if ($("goNext")) $("goNext").onclick = () => { const np = nextUp(); const live = liveExhibits().filter(x => x.ex.p === np && x.key !== keyOf(short(st.name))); zoom(live.length ? live[Math.floor(Math.random() * live.length)] : curator(np)); };
      $("starBtn").onclick = () => { if (st.starred.includes(e.key)) return; st.starred.push(e.key); starCount[e.key] = (starCount[e.key] || 0) + 1; save(); sendStar(e.key); draw(); };
      wireChecks(ov, cid => {
        const i = +cid.slice(pre.length);
        const rec = st.visits[pk] || { place: pk, key: e.key, label, right: {} };
        rec.right[i] = true; rec.done = P.q.every((_, k) => rec.right[k]);
        st.visits[pk] = rec;
      }, () => { save(); draw(); });
    };
    ov.onclick = ev => { if (ev.target === ov) close(); };
    document.onkeydown = ev => { if (ev.key === "Escape" && $("zoom")) close(); };
    draw();
    ov.scrollTop = 0;
  }

  // ---------------- Turn in ----------------
  async function send() {
    const msg = $("sendMsg");
    if (!galleryDone() && !isTestT()) { msg.textContent = "Fill your passport first: every exhibit you didn't build."; msg.className = "msg bad"; return; }
    if (!isTestT()) {
      const bad = explainOk();
      if (bad) { msg.textContent = "Explain It: " + bad; msg.className = "msg bad"; if ($("exBox")) $("exBox").focus(); return; }
      if (window.classJunkStop && $("exBox")) { const E = EXPLAIN.find(e => e.id === st.explain.pick); const j = window.classJunkStop($("exBox"), { prompt: E.q, starter: E.starter, source: "from the museum" }); if (j) { msg.textContent = "Explain It: " + j; msg.className = "msg bad"; return; } }
    }
    if (typeof window.classTurnIn !== "function") { msg.textContent = "Turn-in isn't working right now. Keep this page open and tell your teacher."; msg.className = "msg bad"; return; }
    const P = PL[st.place];
    const checks = [];
    P.q.forEach((q, i) => checks.push({ id: st.place + "-r" + i, q, where: "Research · " + P.name }));
    toVisit().forEach(p => { if (st.visits[p]) PL[p].q.forEach((q, i) => checks.push({ id: "g-" + p + "-" + i, q, where: "Gallery · " + PL[p].name })); });
    const first = checks.filter(c => !st.wrong[c.id]).length;
    const answers = { "Standard": STANDARD, "Counts as": "Unit 6 summative (project is the test)", "First-try correct": first + " of " + checks.length };
    const byStd = {};
    checks.forEach(c => { const k = c.q.std; byStd[k] = byStd[k] || [0, 0]; byStd[k][1]++; if (!st.wrong[c.id]) byStd[k][0]++; });
    answers["First-try by standard"] = Object.keys(byStd).sort().map(k => k + ": " + byStd[k][0] + " of " + byStd[k][1]).join(" · ");
    answers["Exhibit · topic"] = "Room " + P.day + " · " + P.name;
    const miss = checks.filter(c => st.wrong[c.id]).map(c => PL[c.id.replace(/^g-|-\d+$|-r\d+$/g, "")] ? PL[c.id.replace(/^g-|-\d+$|-r\d+$/g, "")].name : "");
    answers["Exhibits to review"] = miss.filter(Boolean).length ? Array.from(new Set(miss.filter(Boolean))).join(", ") : "None";
    answers["Exhibit · title"] = st.ex.t.trim();
    answers["Writing: Exhibit wall intro"] = st.ex.i.trim();
    st.ex.ph.forEach((pi, n) => { if (pi != null) answers["Writing: Artifact label " + (n + 1)] = (st.ex.cp[n] || "").trim() + "  [photo: " + P.photos[pi].cap + "]"; });
    { const E = EXPLAIN.find(e => e.id === (st.explain || {}).pick); if (E) { answers["Explain It · question (" + E.std + ")"] = E.q; answers["Writing: Explain It"] = String(st.explain.text || "").trim(); } }
    answers["Exhibit · design"] = ((LAYOUTS.find(l => l.id === st.ex.l) || {}).name || "") + ", " + ((THEMES.find(t => t.id === st.ex.c) || {}).name || "") + " wall";
    checks.forEach(c => { const w = st.wrong[c.id]; answers[c.q.std + " · " + (c.q.tq ? c.q.tq + " · " : "") + c.where + " · " + c.q.t] = c.q.o[0] + (w ? " (after " + w + " wrong " + (w === 1 ? "try" : "tries") + ")" : " (first try)"); });
    answers["Gallery visits"] = toVisit().map(p => st.visits[p] ? st.visits[p].label : PL[p].name + ": not visited").join(" · ");
    answers["Stars given"] = String(st.starred.length);
    $("sendBtn").disabled = true; msg.textContent = "Sending your work…"; msg.className = "msg";
    try {
      const res = await window.classTurnIn(OLD_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: short(st.name), assignmentId: ID, assignmentTitle: TITLE, answers }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your work did not save. Try again.");
      st.turnedIn = true; save();
      msg.textContent = "✓ Turned in. Your teacher can see your work. Your exhibit stays on the wall."; msg.className = "msg good";
      $("sendBtn").textContent = "✓ Turned in"; route();
    } catch (err) { msg.textContent = err.message || "Could not turn in. Try again."; msg.className = "msg bad"; $("sendBtn").disabled = false; }
  }

  // ---------------- Start over / welcome back ----------------
  $("restartBtn").onclick = () => {
    if (!confirm("Start over? This clears your exhibit and gallery work on this Chromebook.")) return;
    const name = st.name, was = st.turnedIn; st = fresh(); st.name = name; st.turnedIn = was;
    try { window.classFirstTry && window.classFirstTry.reset(); } catch (e) {}
    save(); render();
  };
  if (st.screen > 0 && st.name) { const w = $("welcome"); w.style.display = "block"; w.textContent = "👋 Welcome back, " + st.name + ". Your work was saved."; }
  if (st.screen === 1) st.screen = 2;
  if (st.screen >= 3 && !st.place) st.screen = 2;
  if (st.screen >= 4 && !st.hung) st.screen = 3;
  render();
  if (st.hung) startWall();

  // ---------------- Test T. skip bar (shared/turnin.js) ----------------
  const SCREENS = [["Start", 0], ["Choose + research", 2], ["Design studio", 3], ["Gallery wall", 4]];
  try {
    (window.classTestHooks = window.classTestHooks || []).push({
      count: () => SCREENS.length,
      index: () => Math.max(0, SCREENS.findIndex(x => x[1] === st.screen)),
      label: i => SCREENS[i][0],
      go: i => {
        const scr = SCREENS[i][1];
        if (!st.name) st.name = "Test T.";
        if (scr >= 3 && !st.place) st.place = "sept11";
        if (scr >= 4 && !st.hung) { const c = CUR[st.place]; st.ex = { l: c.l, c: c.c, f: c.f, t: "Test T. preview: " + c.t, i: c.i, ph: c.ph.slice(), cp: c.ph.map(n => PL[st.place].photos[n].cap) }; st.hung = true; }
        if (scr >= 4 && !(st.explain && st.explain.pick)) st.explain = { pick: "e1", text: "Test T. preview answer." };
        if ($("zoom")) { $("zoom").remove(); document.body.classList.remove("zoomed"); }
        st.screen = scr; save(); render();
      },
      solve: () => { const b = document.querySelector('.opt[data-i="0"]:not([disabled])'); if (b) b.click(); }
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}
})();
