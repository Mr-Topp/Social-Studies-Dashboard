// =====================================================================
//  COMBINED DAY: one site, one turn-in (Fynn, 2026-12-01)
//  "If there's ever two assignments for the day, not counting the bellringer, just combine
//  into one site so they don't feel like it's two."
//
//  A day page sets window.DAY_BUNDLE = { id, title, heading, std, parts: [...] } and loads
//  shared/assignments.js, shared/turnin.js, then this file. Each part is one of:
//    { name, path, minutes, pitch }
//        An activity on this site, shown inside the page.
//    { outside: true, name, url, site, minutes, pitch, steps: [...], minOpen, check: {...}, write: {...} }
//        A game on another website (iCivics). Students open it in a new tab, play, come back and answer
//        2 quick questions (Fynn chose "make it a step inside"). The questions open minOpen minutes
//        after they first open the game, so they can't skip the game.
//        check: { q, short, opts: [right, wrong, wrong, wrong], right: "why it's right" }
//        write: { q, short, starter }
//    { live: true, name, url, pitch }
//        A live class game the teacher hosts (Congress Drop, Capitol Crisis). A "Join" button and
//        a Done button. Opens anytime, no questions; students who missed class can skip it (Fynn 12-01).
//    { link: true, name, url, kind, pitch, open }
//        A handout, doc or outside game with nothing to turn in here. Open button + Done.
//  DAY_BUNDLE.noTurnIn: true when every part is live/link (nothing to turn in).
//  DAY_BUNDLE.keepIds: true for days that already had grades (Fynn 12-01, "keep both columns"): each part turns
//    in under its OWN activity id, like before, so no grade column moves. Parts open in any order, and a part the
//    student already turned in shows ✓. Each part needs its id: { id: "…", name, path }.
//  Rules:
//   - Parts go in strict order (live parts open anytime). Test T. can jump anywhere.
//   - Earlier parts say "Finish Part 1 ▶" instead of "Turn in". The last part's turn-in sends ONE
//     turn-in under DAY_BUNDLE.id with every part's answers ("Part 1 · …", "Part 2 · …") and the
//     first-try scores added together. See "ONE SITE, MANY PARTS" in shared/turnin.js.
//   - Each part keeps its own saved progress on the Chromebook, so a student can leave and come back.
//   - ?redo=1 on this page starts every part fresh.
//  DAY_BUNDLE.startOver: true (Fynn 12-14, Gov U5 D1: "started all the way over"): a "↻ Start over" button in the top bar
//    erases EVERY part on this Chromebook (even after turn-in) by reloading with ?redo=1, and the parts' own smaller
//    Start over buttons are hidden so there's only one. Old turn-ins stay in the Sheet; the dashboard counts the best try.
// =====================================================================
(function () {
  "use strict";
  const D = window.DAY_BUNDLE;
  if (!D || !Array.isArray(D.parts) || !D.parts.length) return;
  const OF = D.parts.length;
  const P = n => D.parts[n - 1];
  const KEEP = !!D.keepIds;
  const isLive = n => !!(P(n).live || P(n).link);
  const isOutside = n => !!P(n).outside;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const isTestT = () => !!(window.classIsTestT && window.classIsTestT());
  const short = n => (window.classShortName ? window.classShortName(n || "") : String(n || "").trim());
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const OLD_API = "about:blank";   // classTurnIn needs an address; turn-ins go to the Google Sheet saver

  // ---------- Saved parts (per student, on this Chromebook) ----------
  const nowName = () => { try { return short(localStorage.getItem("site-student-name") || ""); } catch (e) { return ""; } };
  const keyFor = name => "bundle-" + D.id + ":" + (String(name || "").toLowerCase() || "this-device");

  // ---------- Redo: start every part fresh ----------
  // turnin.js clears this page's saves and reloads it without ?redo. This flag (a "site-" name, so the
  // clear keeps it) tells the reloaded page to open each part with ?redo=1 once.
  const REDO_FLAG = "site-bundle-redo:" + D.id;
  if (new URLSearchParams(location.search).has("redo")) {
    ls.set(REDO_FLAG, D.parts.map((p, i) => i + 1));
    ls.del(keyFor(nowName()));
    document.addEventListener("DOMContentLoaded", () => { document.body.innerHTML = ""; });
    return;   // turnin.js reloads the page in a moment
  }
  const needsRedo = n => (ls.get(REDO_FLAG) || []).includes(n);
  const redoUsed = n => { const left = (ls.get(REDO_FLAG) || []).filter(x => x !== n); if (left.length) ls.set(REDO_FLAG, left); else ls.del(REDO_FLAG); };

  const load = name => Object.assign({ parts: {}, live: {}, out: {}, sent: false }, ls.get(keyFor(name)) || {});
  let who = nowName();
  let rec = load(who);
  const save = () => ls.set(keyFor(who), rec);
  const switchTo = name => { name = short(name); if (name && name !== who) { const old = rec; who = name; rec = load(who); if (!Object.keys(rec.out).length && old.out) rec.out = old.out; } };
  if (KEEP) try {
    const c = window.classCourseFor ? window.classCourseFor(D.parts.map(p => p.id).find(Boolean)) : "";
    const mw = JSON.parse(localStorage.getItem("hub-saved:my_work:" + c + ":" + String(who || "").trim().toLowerCase()) || "null");
    const mine = mw && mw.d && mw.d.mine ? [].concat(mw.d.mine).map(x => typeof x === "string" ? x : x && x.id) : [];
    D.parts.forEach((p, i) => { if (p.id && mine.includes(p.id) && !rec.parts[i + 1]) rec.parts[i + 1] = { before: true }; });
  } catch (e) {}
  const isDone = n => isLive(n) ? !!rec.live[n] : !!rec.parts[n];
  const workParts = D.parts.map((p, i) => i + 1).filter(n => !isLive(n));
  const lastWork = workParts[workParts.length - 1] || 0;
  const turnsInHere = n => !D.noTurnIn && !KEEP && n === lastWork;
  // Open when every earlier (non-live) part is done. Live parts open anytime.
  const canOpen = n => KEEP || isTestT() || isLive(n) || workParts.filter(k => k < n).every(isDone);
  const firstOpen = () => { for (let n = 1; n <= OF; n++) if (!isDone(n)) return n; return lastWork || OF; };

  // ---------- Merge every part into one turn-in ----------
  const META = new Set(["Standard", "First-try correct", "First-try by part", "Questions on the page", "Writing check", "Pasted writing", "Rushing", "Receipt"]);
  function merge(lastPart, lastBody) {
    switchTo(lastBody.studentName);
    rec.parts[lastPart] = lastBody; save();
    const bodies = workParts.map(n => ({ n, b: rec.parts[n] || null }));
    const std = new Set(D.std || []);
    let right = 0, total = 0;
    const byPart = [], qs = [], wc = [], pasted = [], rush = [];
    bodies.forEach(({ n, b }) => {
      const a = (b && b.answers) || {};
      String(a.Standard || "").split(/\s*,\s*/).filter(Boolean).forEach(s => std.add(s));
      const m = String(a["First-try correct"] || "").match(/(\d+)\s*of\s*(\d+)/);
      if (m) { right += +m[1]; total += +m[2]; byPart.push("Part " + n + " · " + P(n).name + ": " + m[1] + " of " + m[2]); }
      (a["Questions on the page"] || []).forEach(q => { if (!qs.includes(q)) qs.push(q); });
      if (a["Writing check"]) wc.push("Part " + n + ": " + a["Writing check"]);
      if (a["Pasted writing"]) pasted.push("Part " + n + ": " + a["Pasted writing"]);
      if (a.Rushing) rush.push("Part " + n + ": " + a.Rushing);
    });
    const out = { Standard: [...std].join(", ") };
    if (total) { out["First-try correct"] = right + " of " + total; out["First-try by part"] = byPart.join(" · "); }
    bodies.forEach(({ n, b }) => {
      const tag = "Part " + n;
      out[tag] = P(n).name + (b ? "" : " (not finished)");
      const a = (b && b.answers) || {};
      Object.keys(a).forEach(k => { if (!META.has(k)) out[tag + " · " + k] = a[k]; });
    });
    if (qs.length) out["Questions on the page"] = qs;
    if (wc.length) out["Writing check"] = wc.join(" | ");
    if (pasted.length) out["Pasted writing"] = pasted.join(" | ");
    if (rush.length) out.Rushing = rush.join(" | ");
    return Object.assign({}, lastBody, { assignmentId: D.id, assignmentTitle: D.title, answers: out });
  }

  function partDone(n, body) {
    switchTo(body && body.studentName);
    rec.parts[n] = body; rec.sent = false; save();
    setTimeout(() => showNext(n), 700);   // let the part show "✓ Part N done" for a moment
  }

  // What the parts call (shared/turnin.js, "ONE SITE, MANY PARTS").
  window.classBundle = {
    id: KEEP ? "" : D.id,
    idFor: n => KEEP ? (P(n) && P(n).id) || "" : D.id,
    keepIds: KEEP,
    page: location.pathname,
    partDone,
    merge,
    partSent(n) { rec.parts[n] = { sent: true }; save(); setTimeout(() => showNext(n), 700); },
    finished() { rec.sent = true; save(); drawBar(); }
  };

  // ---------- Page ----------
  const css = document.createElement("style");
  css.textContent = `
    html,body{height:100%;margin:0}
    body{display:flex;flex-direction:column;background:#f6f1e7;color:#22313b;font:16px/1.4 Nunito,system-ui,Segoe UI,Arial,sans-serif}
    .db-bar{flex:none;display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:8px 14px;background:#19364b;color:#fff;box-shadow:0 2px 8px #0003;z-index:5}
    .db-title{font-weight:900;font-size:17px;white-space:nowrap}
    .db-steps{display:flex;gap:6px;flex-wrap:wrap;flex:1}
    .db-step{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:999px;padding:6px 13px;font:800 14px Nunito,system-ui,sans-serif;background:#ffffff1f;color:#dfe8ef;cursor:default}
    .db-step .n{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#ffffff33;font-size:12px}
    .db-step.on{background:#fff;color:#19364b}.db-step.on .n{background:#19364b;color:#fff}
    .db-step.done{background:#2f7d4a;color:#fff;cursor:pointer}.db-step.done .n{background:#ffffff40}
    .db-step.open{cursor:pointer}
    .db-step:focus-visible{outline:3px solid #ffd166}
    .db-arrow{color:#ffffff66;font-weight:900;align-self:center}
    .db-restart{margin-left:auto;border:2px solid #ffffff55;background:transparent;color:#fff;border-radius:999px;padding:5px 13px;font:800 14px Nunito,system-ui,sans-serif;cursor:pointer}
    .db-restart:hover{background:#ffffff1f}.db-restart:focus-visible{outline:3px solid #ffd166}
    .db-card .db-no{background:#fff;color:#19364b;border:2px solid #cfd8de;border-radius:999px;padding:10px 20px;font:800 16px Nunito,system-ui,sans-serif;cursor:pointer;margin:0 6px}
    .db-card .db-yes{background:#8e2a20;color:#fff;border:0;border-radius:999px;padding:12px 22px;font:800 16px Nunito,system-ui,sans-serif;cursor:pointer;margin:0 6px}
    .db-sent{font-weight:900;background:#2f7d4a;border-radius:999px;padding:5px 12px;font-size:14px}
    .db-stage{position:relative;flex:1;min-height:0}
    .db-stage iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}
    .db-cover{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#f6f1e7ee;padding:20px;z-index:3}
    .db-card{background:#fffdf8;border-radius:18px;box-shadow:0 10px 40px #19364b33;padding:26px 28px;max-width:520px;width:100%;text-align:center}
    .db-card .big{font-size:46px;line-height:1}
    .db-card h2{margin:10px 0 6px;color:#19364b;font-size:24px}
    .db-card p{margin:6px 0;font-size:17px}
    .db-card .next{margin:14px 0 4px;padding:14px;border-radius:12px;background:#eef4f8;text-align:left}
    .db-card .next b{color:#19364b}
    .db-go{margin-top:14px;border:0;border-radius:12px;background:#e07a2e;color:#fff;font:900 19px Nunito,system-ui,sans-serif;padding:13px 30px;cursor:pointer}
    .db-go:hover{filter:brightness(1.05)}
    .db-go:disabled{background:#b9c3ca;cursor:not-allowed}
    .db-panel{position:absolute;inset:0;overflow:auto;padding:14px 16px 24px}
    .db-pwrap{max-width:1040px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:16px;align-items:start}
    .db-pwrap.one{grid-template-columns:minmax(0,640px);justify-content:center}
    .db-box{background:#fffdf8;border-radius:16px;box-shadow:0 4px 18px #19364b1f;padding:16px 18px}
    .db-kick{font-weight:900;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#8a5a12}
    .db-box h2{margin:4px 0 6px;color:#19364b;font-size:26px}
    .db-box p{margin:6px 0}
    .db-list{margin:10px 0 14px;padding:0;list-style:none;counter-reset:s}
    .db-list li{counter-increment:s;position:relative;padding-left:36px;margin:8px 0;font-size:17px;min-height:26px}
    .db-list li::before{content:counter(s);position:absolute;left:0;top:-1px;display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#19364b;color:#fff;font-weight:900;font-size:14px}
    .db-open{display:inline-block;text-decoration:none;border-radius:12px;background:#19364b;color:#fff;font:900 19px Nunito,system-ui,sans-serif;padding:13px 26px}
    .db-open:hover{filter:brightness(1.15)}
    .db-open.live{background:#c0392b}
    .db-wait{border-radius:12px;background:#eef4f8;padding:16px;font-size:17px;text-align:center}
    .db-wait b{color:#19364b;font-size:20px;display:block;margin-bottom:4px}
    .db-q{border:2px solid #e3dccb;border-radius:14px;padding:10px 12px 8px;margin:0 0 10px}
    .db-q.ok{border-color:#2f7d4a}
    .db-q .tag{font-weight:900;font-size:13px;color:#536571}
    .db-q .ask{display:block;font-weight:800;font-size:17px;margin:2px 0 8px;color:#19364b}
    .db-opts{display:grid;grid-template-columns:1fr 1fr;gap:6px}
    .db-opt{text-align:left;border:2px solid #cfd8de;background:#fff;border-radius:10px;padding:8px 10px;font:700 15px Nunito,system-ui,sans-serif;color:#22313b;cursor:pointer}
    .db-opt:hover{border-color:#19364b}
    .db-opt.right{border-color:#2f7d4a;background:#dff0e2}
    .db-opt:disabled{cursor:default}
    .db-fb{margin:6px 0 2px;border-radius:10px;padding:7px 10px;font-size:15px}
    .db-fb.good{background:#dff0e2;color:#1f5e2c}
    .db-fb.try{background:#f6ead2;color:#6b4a10}
    .db-q textarea{width:100%;box-sizing:border-box;min-height:74px;border:2px solid #cfd8de;border-radius:10px;padding:10px;font:16px/1.4 Nunito,system-ui,sans-serif}
    .db-q textarea:focus{outline:none;border-color:#19364b}
    .db-name{display:block;margin:0 0 12px}
    .db-name input{display:block;width:100%;box-sizing:border-box;margin-top:4px;border:2px solid #cfd8de;border-radius:10px;padding:10px;font:16px Nunito,system-ui,sans-serif}
    .db-msg{min-height:22px;margin:8px 0 0;font-weight:700}
    .db-msg.good{color:#1f5e2c}.db-msg.bad{color:#8e2a20}
    .db-note{color:#536571;font-size:15px}
    .db-box .db-go{margin-top:4px;padding:11px 26px;font-size:18px}
    @media (max-width:820px){.db-pwrap{grid-template-columns:minmax(0,1fr)}.db-opts{grid-template-columns:1fr}}
    @media (max-width:640px){.db-title{font-size:15px}.db-step{font-size:12px;padding:5px 9px}}
  `;
  document.head.appendChild(css);
  document.title = D.heading || D.title;

  const bar = document.createElement("header"); bar.className = "db-bar";
  const stage = document.createElement("div"); stage.className = "db-stage";
  document.body.appendChild(bar); document.body.appendChild(stage);

  let current = firstOpen();
  const views = {};

  function drawBar() {
    const steps = D.parts.map((p, i) => {
      const n = i + 1, done = isDone(n), on = n === current;
      const cls = on ? "on" : done ? "done" : canOpen(n) ? "open" : "";
      const lock = !on && !canOpen(n) ? ' aria-disabled="true" title="Finish Part ' + (n - 1) + ' first"' : "";
      return (i ? '<span class="db-arrow" aria-hidden="true">→</span>' : "") +
        '<button type="button" class="db-step ' + cls + '" data-n="' + n + '"' + lock + '><span class="n">' + (done && !on ? "✓" : n) + "</span>" +
        "Part " + n + " · " + esc(p.name) + "</button>";
    }).join("");
    bar.innerHTML = '<span class="db-title">' + esc(D.heading || D.title) + '</span><span class="db-steps">' + steps + "</span>" +
      (rec.sent ? '<span class="db-sent">✓ Turned in</span>' : "") +
      (D.startOver ? '<button type="button" class="db-restart" id="dbRestart">↻ Start over</button>' : "");
    bar.querySelectorAll(".db-step").forEach(b => b.onclick = () => { const n = +b.dataset.n; if (n !== current && canOpen(n)) open(n); });
    const rs = bar.querySelector("#dbRestart"); if (rs) rs.onclick = askStartOver;
  }

  // Whole-day Start over: erase every part on this Chromebook and go back to the very beginning.
  function askStartOver() {
    if (stage.querySelector(".db-cover.db-ask")) return;
    const c = document.createElement("div"); c.className = "db-cover db-ask"; c.setAttribute("role", "alertdialog"); c.setAttribute("aria-label", "Start over");
    c.innerHTML = '<div class="db-card"><div class="big">↻</div><h2>Start the whole day over?</h2><p>This erases ' + (OF > 1 ? "every part (Part 1 to Part " + OF + ")" : "your work") +
      ' on this Chromebook and takes you back to the beginning.</p><p><button type="button" class="db-no">Keep my work</button><button type="button" class="db-yes">Yes, start over</button></p></div>';
    stage.appendChild(c);
    c.querySelector(".db-no").onclick = () => c.remove();
    c.querySelector(".db-yes").onclick = () => { location.href = location.pathname + "?redo=1"; };
    c.querySelector(".db-no").focus();
  }
  // With the whole-day button on, hide each part's own smaller Start over so there's only one.
  function hidePartRestart(fr) {
    if (!D.startOver) return;
    const go = () => { try { const d = fr.contentDocument; if (!d || d.getElementById("dbHideRestart")) return; const st = d.createElement("style"); st.id = "dbHideRestart";
      st.textContent = "#restart,#restartBtn,[data-start-over-zone]{display:none!important}"; (d.head || d.documentElement).appendChild(st);
      const f = d.getElementById("restart"); if (f && f.previousSibling && /·\s*$/.test(f.previousSibling.textContent || "")) f.previousSibling.textContent = f.previousSibling.textContent.replace(/\s*·\s*$/, ""); } catch (e) {} };
    fr.addEventListener("load", go);
  }
  function frameSrc(n) {
    const u = new URL(P(n).path, location.href);
    u.searchParams.set("bundle", "1"); u.searchParams.set("part", n); u.searchParams.set("of", lastWork || OF);
    if (needsRedo(n)) { u.searchParams.set("redo", "1"); redoUsed(n); }
    return u.pathname + u.search + u.hash;
  }
  function open(n) {
    current = n;
    const cover = stage.querySelector(".db-cover"); if (cover) cover.remove();
    Object.keys(views).forEach(k => { views[k].hidden = +k !== n; });
    if (!views[n]) {
      let v;
      if (isLive(n)) v = livePanel(n);
      else if (isOutside(n)) v = outsidePanel(n);
      else { v = document.createElement("iframe"); v.title = "Part " + n + ": " + P(n).name; hidePartRestart(v); v.src = frameSrc(n); }
      stage.appendChild(v); views[n] = v;
    }
    drawBar();
    try { (views[n].querySelector && views[n].querySelector("h2") || views[n]).focus(); } catch (e) {}
    if (window.classTestSkip) window.classTestSkip.refresh();
  }

  // After a part: a card that sends them on to the next part.
  function showNext(n) {
    drawBar();
    const next = n + 1 <= OF ? n + 1 : 0;
    const c = document.createElement("div"); c.className = "db-cover"; c.setAttribute("role", "dialog"); c.setAttribute("aria-label", "Part " + n + " done");
    if (!next) {
      if (!D.noTurnIn && !KEEP) return;
      c.innerHTML = '<div class="db-card"><div class="big">✅</div><h2>All done for this day!</h2><p>Nice work. ' + (KEEP ? "Your work is saved for your teacher." : "Nothing to turn in on this one.") + "</p></div>";
      stage.appendChild(c); return;
    }
    const p = P(next);
    const lastNote = turnsInHere(next) ? "<p><b>Last part!</b> When you finish it, you turn in the whole day at once.</p>" : "";
    c.innerHTML = '<div class="db-card"><div class="big">✅</div><h2>Part ' + n + " done!</h2>" +
      "<p>Nice work. Keep going, your work saves as you go.</p>" +
      '<div class="next"><b>Up next · Part ' + next + ": " + esc(p.name) + "</b>" + (p.minutes ? " (about " + p.minutes + " min)" : "") +
      (p.pitch ? "<br>" + esc(p.pitch) : "") + "</div>" + lastNote +
      '<button type="button" class="db-go">Start Part ' + next + " ▶</button></div>";
    stage.appendChild(c);
    c.querySelector(".db-go").onclick = () => open(next);
    c.querySelector(".db-go").focus();
  }

  // ---------- Live class game (teacher hosts) ----------
  function livePanel(n) {
    const p = P(n), live = !!p.live;
    const v = document.createElement("div"); v.className = "db-panel";
    const icon = live ? "🔴" : /game/i.test(p.kind || "") ? "🎮" : "📄";
    const steps = live
      ? '<li>Wait for your teacher to start the game.</li><li>Press <b>Join</b>. The game opens in a new tab.</li><li>When the game ends, come back to this tab and press <b>Done</b>.</li>'
      : (p.steps || ["Press <b>" + esc(p.open || "Open") + "</b>. It opens in a new tab.", "When you're finished, come back to this tab and press <b>Done</b>."]).map(x => "<li>" + x + "</li>").join("");
    v.innerHTML = '<div class="db-pwrap one"><div class="db-box">' +
      '<div class="db-kick">Part ' + n + " · " + esc(live ? "Live class game" : p.kind || "Handout") + "</div>" +
      '<h2 tabindex="-1">' + icon + " " + esc(p.name) + "</h2>" + (p.pitch ? "<p>" + esc(p.pitch) + "</p>" : "") +
      '<ol class="db-list">' + steps + "</ol>" +
      '<p><a class="db-open' + (live ? " live" : "") + '" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + (live ? "Join " + esc(p.name) : esc(p.open || "Open")) + " ↗</a></p>" +
      '<button type="button" class="db-go" data-done>' + (rec.live[n] ? "✓ Done" : "✓ I'm done with this part") + "</button>" +
      (live ? '<p class="db-note">Missed this in class? You can skip it. Just press Done.</p>' : "") + "</div></div>";
    const btn = v.querySelector("[data-done]");
    if (rec.live[n]) btn.disabled = true;
    btn.onclick = () => { rec.live[n] = true; save(); btn.disabled = true; btn.textContent = "✓ Done"; showNext(n); };
    return v;
  }

  // ---------- Game on another website (iCivics): play, then 2 quick questions ----------
  function outsidePanel(n) {
    const p = P(n);
    const st = rec.out[n] = Object.assign({ opened: 0, pick: null, first: null, text: "", order: null }, rec.out[n] || {});
    const v = document.createElement("div"); v.className = "db-panel";
    const steps = (p.steps || []).map(s => "<li>" + s + "</li>").join("");
    v.innerHTML = '<div class="db-pwrap"><div class="db-box">' +
      '<div class="db-kick">Part ' + n + " · " + esc(p.site || "Game") + (p.minutes ? " · about " + p.minutes + " min" : "") + "</div>" +
      '<h2 tabindex="-1">🎮 ' + esc(p.name) + "</h2>" + (p.pitch ? "<p>" + esc(p.pitch) + "</p>" : "") +
      '<ol class="db-list"><li>Press <b>Open the game</b>. It opens in a new tab.</li>' + steps +
      "<li>Come back to this tab and answer 2 quick questions.</li></ol>" +
      '<p><a class="db-open" data-open href="' + esc(p.url) + '" target="_blank" rel="noopener">Open the game ↗</a></p>' +
      "</div>" +
      '<div class="db-box" data-qs aria-live="polite"></div></div>';
    v.querySelector("[data-open]").addEventListener("click", () => { if (!st.opened) { st.opened = Date.now(); save(); } drawQs(); });
    const qs = v.querySelector("[data-qs]");
    let timer = null;

    function minsLeft() { return st.opened ? Math.max(0, Math.ceil(((p.minOpen || 0) * 60000 - (Date.now() - st.opened)) / 60000)) : -1; }
    function drawQs() {
      clearTimeout(timer);
      const left = minsLeft();
      if (!isTestT() && !isDone(n) && left !== 0) {
        qs.innerHTML = '<div class="db-wait">' + (left < 0
          ? "<b>Open the game first</b>Your 2 questions show up here after you play."
          : "<b>Questions open in " + left + " min</b>Keep playing! Come back to this tab when the time is up.") + "</div>";
        timer = setTimeout(drawQs, 15000);
        return;
      }
      const c = p.check, w = p.write;
      if (!st.order) { st.order = shuffle(c.opts.map((o, i) => i)); save(); }
      const solved = st.pick === 0;
      const needName = !nowName() && !who;
      qs.innerHTML =
        '<div class="db-q' + (solved ? " ok" : "") + '"><div class="tag">Question 1</div><div class="ask">' + esc(c.q) + "</div>" +
        '<div class="db-opts">' + st.order.map(i => '<button type="button" class="db-opt' + (solved && i === 0 ? " right" : "") + '" data-i="' + i + '"' + (solved ? " disabled" : "") + ">" + esc(c.opts[i]) + "</button>").join("") + "</div>" +
        '<div data-fb>' + (solved ? '<p class="db-fb good">✅ ' + esc(c.right) + "</p>" : "") + "</div></div>" +
        '<div class="db-q"><div class="tag">Question 2</div><label class="ask" for="dbw' + n + '">' + esc(w.q) + "</label>" +
        '<textarea id="dbw' + n + '" data-junk-source="from your game"' + (isDone(n) && !isTestT() ? " readonly" : "") + ">" + esc(st.text || (w.starter ? w.starter + " " : "")) + "</textarea></div>" +
        (needName ? '<label class="db-name">Your name (first name + last initial)<input data-student-name="1" placeholder="Example: Jordan M." autocomplete="off"></label>' : "") +
        '<button type="button" class="db-go" data-finish>' + (isDone(n) ? (turnsInHere(n) && rec.sent ? "✓ Turned in" : "✓ Part " + n + " done")
          : turnsInHere(n) ? "Turn it in ▶" : "Finish Part " + n + " ▶") + "</button>" +
        '<p class="db-msg" data-msg role="status"></p>';
      qs.querySelectorAll(".db-opt").forEach(b => b.onclick = () => {
        const i = +b.dataset.i;
        if (st.first === null) st.first = i === 0;
        if (i === 0) { st.pick = 0; save(); try { window.classProgress.step("part" + n + "-check", !!st.first); } catch (e) {} drawQs(); return; }
        st.order = shuffle(st.order); save();   // wrong: short note, reshuffle, try again (no red left behind)
        drawQs();
        const f = qs.querySelector("[data-fb]");
        if (f) f.innerHTML = '<p class="db-fb try">Not quite. Think about what happened in your game, then try again.</p>';
      });
      const ta = qs.querySelector("textarea");
      ta.addEventListener("input", () => { st.text = ta.value; save(); });
      const btn = qs.querySelector("[data-finish]"), msg = qs.querySelector("[data-msg]");
      if (isDone(n) && !isTestT()) { btn.disabled = true; return; }
      btn.onclick = () => finish(btn, msg, ta);
    }

    async function finish(btn, msg, ta) {
      const c = p.check, w = p.write, test = isTestT();
      msg.className = "db-msg bad"; msg.textContent = "";
      if (st.pick !== 0 && !test) { msg.textContent = "Answer Question 1 first."; return; }
      st.text = ta.value; save();
      const typed = ta.value.trim();
      if (!test) {
        const stop = window.classJunkStop ? window.classJunkStop(ta, { prompt: w.q, starter: w.starter, source: "from your game" }) : "";
        if (stop) { msg.textContent = stop; ta.focus(); return; }
        if (!typed || (w.starter && typed.replace(/\s+/g, " ") === w.starter.trim())) { msg.textContent = "Finish the sentence in Question 2."; ta.focus(); return; }
      }
      const nameBox = qs.querySelector("[data-student-name]");
      let name = who || nowName() || (nameBox && nameBox.value.trim().replace(/\s+/g, " ")) || "";
      if (!name || (window.classNameState && window.classNameState(name) !== "ok")) { msg.textContent = "Type your first name and last initial, like Jordan M."; if (nameBox) nameBox.focus(); return; }
      name = short(name);
      const mins = st.opened ? Math.round((Date.now() - st.opened) / 60000) : 0;
      const answers = {
        Standard: (D.std || []).join(", "),
        "First-try correct": (st.first ? 1 : 0) + " of 1",
        Game: p.name + " (" + (p.site || "outside site") + ")",
        "Time since opening the game": st.opened ? mins + " min" : "never opened it",
        [c.short || c.q]: c.opts[0] + (st.first ? " (first try)" : " (fixed after a miss)"),
        ["Writing: " + (w.short || w.q)]: typed
      };
      const body = { studentName: name, assignmentId: D.id, assignmentTitle: D.title, answers };
      if (!turnsInHere(n)) { partDone(n, body); drawQs(); return; }
      if (typeof window.classTurnIn !== "function") { msg.textContent = "Turn-in isn't working right now. Keep this page open and tell your teacher."; return; }
      btn.disabled = true; btn.textContent = "Sending…";
      try {
        const res = await window.classTurnIn(OLD_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(merge(n, body)) });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Your work did not save. Try again.");
        rec.sent = true; save(); drawBar();
        btn.textContent = "✓ Turned in"; msg.className = "db-msg good"; msg.textContent = "✓ Turned in. Your teacher can see your work.";
      } catch (err) {
        btn.disabled = false; btn.textContent = "Turn it in ▶"; msg.textContent = err.message || "Could not turn in. Try again.";
      }
    }
    drawQs();
    return v;
  }

  // A different student signs in on this Chromebook: pick up their own progress.
  window.addEventListener("storage", e => {
    if (e.key !== "site-student-name") return;
    const n = nowName(); if (n && n !== who) { who = n; rec = load(who); drawBar(); }
  });

  // ---------- Test T.: jump to any part (shared/turnin.js "TEST T. SKIP MODE") ----------
  try {
    (window.classTestHooks = window.classTestHooks || []).push({
      count: () => OF,
      index: () => current - 1,
      label: i => "Part " + (i + 1) + " · " + D.parts[i].name,
      go: i => open(i + 1)
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}

  open(current);
})();
