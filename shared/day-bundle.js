// =====================================================================
//  COMBINED DAY: one site, one turn-in (Fynn, 2026-12-01)
//  "If there's ever two assignments for the day, not counting the bellringer, just combine
//  into one site so they don't feel like it's two."
//
//  A day page sets window.DAY_BUNDLE = { id, title, heading, goal, std, parts: [...] } and loads
//  shared/assignments.js, shared/turnin.js, then this file. Each part is one of:
//    { name, path, minutes, pitch }      an activity on this site, shown inside the page
//    (outside games come later: { outside: true, ... })
//  Rules:
//   - Parts go in strict order. Part 2 opens only after Part 1 is finished (Test T. can jump).
//   - Earlier parts say "Finish Part 1 ▶" instead of "Turn in". The last part's turn-in sends ONE
//     turn-in under DAY_BUNDLE.id with every part's answers ("Part 1 · …", "Part 2 · …") and the
//     first-try scores added together. See "ONE SITE, MANY PARTS" in shared/turnin.js.
//   - Each part keeps its own saved progress on the Chromebook, so a student can leave and come back.
//   - ?redo=1 on this page starts every part fresh.
// =====================================================================
(function () {
  "use strict";
  const D = window.DAY_BUNDLE;
  if (!D || !Array.isArray(D.parts) || !D.parts.length) return;
  const OF = D.parts.length;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const isTestT = () => !!(window.classIsTestT && window.classIsTestT());
  const short = n => (window.classShortName ? window.classShortName(n || "") : String(n || "").trim());
  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  // ---------- Saved parts (per student, on this Chromebook) ----------
  const nowName = () => { try { return short(localStorage.getItem("site-student-name") || ""); } catch (e) { return ""; } };
  const keyFor = name => "bundle-" + D.id + ":" + String(name || "").toLowerCase();

  // ---------- Redo: start every part fresh ----------
  // turnin.js clears this page's saves and reloads it without ?redo. This flag (a "site-" name, so the
  // clear keeps it) tells the reloaded page to open each part with ?redo=1 once.
  const REDO_FLAG = "site-bundle-redo:" + D.id;
  if (new URLSearchParams(location.search).has("redo")) {
    ls.set(REDO_FLAG, D.parts.map((p, i) => i + 1));
    if (nowName()) ls.del(keyFor(nowName()));
    document.addEventListener("DOMContentLoaded", () => { document.body.innerHTML = ""; });
    return;   // turnin.js reloads the page in a moment
  }
  const needsRedo = n => (ls.get(REDO_FLAG) || []).includes(n);
  const redoUsed = n => { const left = (ls.get(REDO_FLAG) || []).filter(x => x !== n); if (left.length) ls.set(REDO_FLAG, left); else ls.del(REDO_FLAG); };

  const load = name => (name && ls.get(keyFor(name))) || { parts: {}, sent: false };
  let who = nowName();
  let rec = load(who);
  const save = () => { if (who) ls.set(keyFor(who), rec); };
  const doneCount = () => { let n = 0; while (n < OF && rec.parts[n + 1]) n++; return n; };   // parts finished in order
  const isLast = n => n >= OF;

  // ---------- Merge every part into one turn-in ----------
  const META = new Set(["Standard", "First-try correct", "First-try by part", "Questions on the page", "Writing check", "Pasted writing", "Receipt"]);
  function merge(lastPart, lastBody) {
    const bodies = D.parts.map((p, i) => (i + 1 === lastPart ? lastBody : rec.parts[i + 1]) || null);
    const std = new Set(D.std || []);
    let right = 0, total = 0;
    const byPart = [], qs = [], wc = [], pasted = [];
    bodies.forEach((b, i) => {
      const a = (b && b.answers) || {};
      String(a.Standard || "").split(/\s*,\s*/).filter(Boolean).forEach(s => std.add(s));
      const m = String(a["First-try correct"] || "").match(/(\d+)\s*of\s*(\d+)/);
      if (m) { right += +m[1]; total += +m[2]; byPart.push("Part " + (i + 1) + " · " + D.parts[i].name + ": " + m[1] + " of " + m[2]); }
      (a["Questions on the page"] || []).forEach(q => { if (!qs.includes(q)) qs.push(q); });
      if (a["Writing check"]) wc.push("Part " + (i + 1) + ": " + a["Writing check"]);
      if (a["Pasted writing"]) pasted.push("Part " + (i + 1) + ": " + a["Pasted writing"]);
    });
    const out = { Standard: [...std].join(", ") };
    if (total) { out["First-try correct"] = right + " of " + total; out["First-try by part"] = byPart.join(" · "); }
    bodies.forEach((b, i) => {
      const tag = "Part " + (i + 1);
      out[tag] = D.parts[i].name + (b ? "" : " (not finished)");
      const a = (b && b.answers) || {};
      Object.keys(a).forEach(k => { if (!META.has(k)) out[tag + " · " + k] = a[k]; });
    });
    if (qs.length) out["Questions on the page"] = qs;
    if (wc.length) out["Writing check"] = wc.join(" | ");
    if (pasted.length) out["Pasted writing"] = pasted.join(" | ");
    const body = Object.assign({}, lastBody, { assignmentId: D.id, assignmentTitle: D.title, answers: out });
    who = short(body.studentName) || who; rec = load(who); rec.parts[lastPart] = lastBody; save();
    return body;
  }

  // What the parts call (shared/turnin.js, "ONE SITE, MANY PARTS").
  window.classBundle = {
    id: D.id,
    page: location.pathname,
    partDone(n, body) {
      const name = short(body.studentName);
      if (name && name !== who) { who = name; rec = load(who); }
      rec.parts[n] = body; rec.sent = false; save();
      setTimeout(() => showNext(n), 700);   // let the part show "✓ Part N done" for a moment
    },
    merge,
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
    @media (max-width:640px){.db-title{font-size:15px}.db-step{font-size:12px;padding:5px 9px}}
  `;
  document.head.appendChild(css);
  document.title = D.heading || D.title;

  const bar = document.createElement("header"); bar.className = "db-bar";
  const stage = document.createElement("div"); stage.className = "db-stage";
  document.body.appendChild(bar); document.body.appendChild(stage);

  let current = Math.min(doneCount() + 1, OF);
  const frames = {};

  function canOpen(n) { return n <= doneCount() + 1 || isTestT(); }
  function drawBar() {
    const steps = D.parts.map((p, i) => {
      const n = i + 1, done = !!rec.parts[n] && n <= doneCount(), on = n === current;
      const cls = on ? "on" : done ? "done" : canOpen(n) ? "open" : "";
      const lock = !on && !canOpen(n) ? ' aria-disabled="true" title="Finish Part ' + (n - 1) + ' first"' : "";
      return (i ? '<span class="db-arrow" aria-hidden="true">→</span>' : "") +
        '<button type="button" class="db-step ' + cls + '" data-n="' + n + '"' + lock + '><span class="n">' + (done && !on ? "✓" : n) + "</span>" +
        "Part " + n + " · " + esc(p.name) + "</button>";
    }).join("");
    bar.innerHTML = '<span class="db-title">' + esc(D.heading || D.title) + '</span><span class="db-steps">' + steps + "</span>" +
      (rec.sent ? '<span class="db-sent">✓ Turned in</span>' : "");
    bar.querySelectorAll(".db-step").forEach(b => b.onclick = () => { const n = +b.dataset.n; if (n !== current && canOpen(n)) open(n); });
  }

  function frameSrc(n) {
    const p = D.parts[n - 1], u = new URL(p.path, location.href);
    u.searchParams.set("bundle", "1"); u.searchParams.set("part", n); u.searchParams.set("of", OF);
    if (needsRedo(n)) { u.searchParams.set("redo", "1"); redoUsed(n); }
    return u.pathname + u.search + u.hash;
  }
  function open(n) {
    current = n;
    const cover = stage.querySelector(".db-cover"); if (cover) cover.remove();
    Object.keys(frames).forEach(k => { frames[k].hidden = +k !== n; });
    if (!frames[n]) {
      const f = document.createElement("iframe");
      f.title = "Part " + n + ": " + D.parts[n - 1].name;
      f.src = frameSrc(n);
      stage.appendChild(f); frames[n] = f;
    }
    drawBar();
    try { frames[n].focus(); } catch (e) {}
    if (window.classTestSkip) window.classTestSkip.refresh();
  }

  function showNext(n) {
    drawBar();
    if (isLast(n)) return;
    const p = D.parts[n];
    const c = document.createElement("div"); c.className = "db-cover"; c.setAttribute("role", "dialog"); c.setAttribute("aria-label", "Part " + n + " done");
    c.innerHTML = '<div class="db-card"><div class="big">✅</div><h2>Part ' + n + " done!</h2>" +
      "<p>Nice work. Keep going, your work saves as you go.</p>" +
      '<div class="next"><b>Up next · Part ' + (n + 1) + ": " + esc(p.name) + "</b>" + (p.minutes ? " (about " + p.minutes + " min)" : "") +
      (p.pitch ? "<br>" + esc(p.pitch) : "") + "</div>" +
      (n + 1 === OF ? "<p><b>Last part!</b> When you finish it, you turn in the whole day at once.</p>" : "") +
      '<button type="button" class="db-go">Start Part ' + (n + 1) + " ▶</button></div>";
    stage.appendChild(c);
    c.querySelector(".db-go").onclick = () => open(n + 1);
    c.querySelector(".db-go").focus();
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
  if (rec.sent) drawBar();
})();
